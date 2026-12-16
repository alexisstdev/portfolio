---
title: "Rapimex - B2B Logistics Platform"
category: "Fullstack Application"
order: 2
featured: true
summary: "B2B logistics platform that centralizes shipping and parcel operations, replacing Excel/WhatsApp workflows with automated shipping label generation, shipment tracking, bulk Excel uploads, and integrations with multiple carriers."
cover: ../../assets/projects/rapimex/preview.png
stack: ["NestJS", "React", "TypeScript", "PostgreSQL", "Prisma", "BullMQ", "Redis", "Stripe", "Twilio", "Google Maps API", "PWA", "RBAC", "Excel Processing", "Real-time Notifications"]
---

B2B logistics platform designed to centralize and automate shipping and parcel operations that were previously managed manually using Excel and WhatsApp. The system allows companies to manage the entire shipment lifecycle from a single interface.

**Key Features:**

- **Smart Bulk Upload:** Processing of customized Excel templates per client with permissive logic, automated alerts, and data normalization using the Sepomex catalog.
- **Multi-Carrier Integration:** Integration with multiple shipping providers (Logiboost, J&T Express) featuring real-time quoting and price-compared shipping label generation.
- **Real-Time Tracking:** End-to-end package tracking with barcode scanning, photo capture, and push notifications via PWA.
- **Address Validation:** Interactive map with a configurable PIN, QR export with links to Google Maps, and automated postal code validation.
- **Automated Notifications:** SMS/WhatsApp via Twilio and web push notifications for shipment status updates.
- **Metrics Dashboard:** Real-time analytics with metrics for label generation, provider analysis, and operational costs.
- **RBAC:**Role-based access control and configurable business rules.

The system processes hundreds of records weekly, significantly reducing manual errors and improving operational efficiency in shipment management.

![Metrics dashboard with label and carrier analytics](../../assets/projects/rapimex/dashboard.png)

![Shipment list with filters and statuses](../../assets/projects/rapimex/list.png)

![Package list on the mobile app](../../assets/projects/rapimex/phone-list-packages.png)

![Barcode scanning on the mobile app](../../assets/projects/rapimex/phone-scan.png)
