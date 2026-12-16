import type { YearMonth } from "../data/experience";

const MONTH_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const toDate = ({ year, month }: YearMonth) =>
  new Date(Date.UTC(year, month - 1, 1));

export const toIsoMonth = ({ year, month }: YearMonth) =>
  `${year}-${String(month).padStart(2, "0")}`;

export const formatMonth = (value: YearMonth) => MONTH_FORMAT.format(toDate(value));

export const isSameMonth = (a: YearMonth, b: YearMonth) =>
  a.year === b.year && a.month === b.month;
