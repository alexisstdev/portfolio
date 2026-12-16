import emailjs from "@emailjs/browser";
import { SITE } from "../data/site";

const FORM_SELECTOR = "#contact-form";
const FIELD_SELECTOR = "input, select, textarea";
const STORAGE_KEY = "contact-attempts";
const MAX_ATTEMPTS = 3;
const WINDOW_MS = 24 * 60 * 60 * 1000;
const ANNOUNCE_DELAY_MS = 500;

const STATUS = {
  sent: "Message sent. I’ll get back to you soon.",
  failed: `Your message couldn’t be sent. Try again, or email ${SITE.email}.`,
  limited: `You’ve reached today’s limit of ${MAX_ATTEMPTS} messages. Email ${SITE.email} instead.`,
} as const;

type StatusKey = keyof typeof STATUS;

interface Attempts {
  count: number;
  since: number;
}

const readAttempts = (): Attempts => {
  const now = Date.now();
  const fresh: Attempts = { count: 0, since: now };

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Attempts | null;
    if (!stored || now - stored.since > WINDOW_MS) return fresh;

    return stored;
  } catch {
    return fresh;
  }
};

const saveAttempts = (attempts: Attempts) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
};

const isField = (target: EventTarget | null): target is HTMLInputElement | HTMLTextAreaElement =>
  target instanceof HTMLElement && target.matches(FIELD_SELECTOR);

const linkError = (field: HTMLElement, shown: boolean) => {
  const errorId = field.dataset.error;
  if (!errorId) return;

  const ids = (field.getAttribute("aria-describedby") ?? "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);

  if (shown) ids.push(errorId);

  if (ids.length > 0) field.setAttribute("aria-describedby", ids.join(" "));
  else field.removeAttribute("aria-describedby");
};

const initValidationA11y = (form: HTMLFormElement) => {
  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.className = "visually-hidden";
  document.body.append(announcer);

  const announced = new WeakSet<Element>();
  let announceTimer: number | undefined;

  const announceError = (field: HTMLInputElement | HTMLTextAreaElement) => {
    const error = field.dataset.error ? document.getElementById(field.dataset.error) : null;
    if (!error) return;

    const label = field.labels?.[0]?.textContent?.trim() ?? "";
    const message = error.textContent?.replace(/\s+/g, " ").trim() ?? "";

    window.clearTimeout(announceTimer);
    announcer.textContent = "";
    announceTimer = window.setTimeout(() => {
      announcer.textContent = `${label}: Error: ${message}`;
    }, ANNOUNCE_DELAY_MS);
  };

  const sync = (field: HTMLInputElement | HTMLTextAreaElement, announce = false) => {
    const invalid = field.matches(":user-invalid");

    field.setAttribute("aria-invalid", String(invalid));
    linkError(field, invalid);

    if (!invalid) {
      announced.delete(field);
      return;
    }

    if (announce && !announced.has(field)) {
      announceError(field);
      announced.add(field);
    }
  };

  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(FIELD_SELECTOR).forEach((field) => sync(field));

  form.addEventListener("blur", (event) => isField(event.target) && sync(event.target, true), true);
  form.addEventListener("input", (event) => isField(event.target) && sync(event.target));
  form.addEventListener(
    "invalid",
    (event) => {
      if (!isField(event.target)) return;

      announced.add(event.target);
      sync(event.target);
    },
    true,
  );
  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(FIELD_SELECTOR).forEach((field) => sync(field));
    });
  });
};

export const initContactForm = () => {
  const form = document.querySelector<HTMLFormElement>(FORM_SELECTOR);
  if (!form) return;

  const status = form.querySelector<HTMLElement>("[data-form-status]");
  const submit = form.querySelector<HTMLButtonElement>("button[type='submit']");
  const submitLabel = form.querySelector<HTMLElement>("[data-submit-label]");

  const setStatus = (key: StatusKey | null) => {
    if (!status) return;

    status.textContent = key ? STATUS[key] : "";
    status.classList.toggle("text-danger", key === "failed" || key === "limited");
    status.classList.toggle("text-signal", key === "sent");
  };

  const setBusy = (busy: boolean) => {
    if (submit) submit.disabled = busy;
    if (submitLabel) submitLabel.textContent = busy ? "Sending…" : "Send";
  };

  initValidationA11y(form);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const attempts = readAttempts();

    if (attempts.count >= MAX_ATTEMPTS) {
      setStatus("limited");
      return;
    }

    setBusy(true);
    setStatus(null);

    try {
      await emailjs.sendForm(import.meta.env.PUBLIC_SERVICE_ID, import.meta.env.PUBLIC_TEMPLATE_ID, form, {
        publicKey: import.meta.env.PUBLIC_USER_ID,
      });

      saveAttempts({ ...attempts, count: attempts.count + 1 });
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    } finally {
      setBusy(false);
    }
  });
};
