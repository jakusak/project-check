# Agent Rules

- Admin password resets go through the `admin-set-password` edge function (service role, admin/super_admin or self only) — auth emails are unreliable for this project, so admins must be able to unlock users without email.
- Facilities planning and completion lists use the shared `facilityPlanningItems` selector to keep supply records out of every hub's planning boards without changing Supply dashboard data.
- Facility task edit dialogs load active owners using the task's hub, never the global team list, to prevent cross-hub assignments and duplicate Contractor choices.
- Shared facility assignment options use hub-scoped team records so existing project owner menus and filters resolve them consistently.
- New closed-system accounts are created through `admin-create-user`, restricted to server-validated admin/super_admin callers with a fixed baseline user role; password setup remains a separate admin action to avoid unreliable invitation emails.
