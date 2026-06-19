# Codex Prompt: Migrate the Entire Inventory Management System UI to Material UI

You are working on an existing Inventory Management System application.

The current frontend UI needs to be migrated to **Material UI (MUI)** and redesigned into a professional, production-ready SaaS inventory management interface.

This task is focused on frontend UI migration, design consistency, reusable components, accessibility, and maintainability.

Do **not** change backend logic, database structure, authentication behavior, routes, permissions, validation rules, API contracts, or existing business workflows.

---

## Main Objective

Migrate the entire application UI to Material UI and make the application look like a professional inventory management system used by real businesses.

The final UI should be:

- Clean
- Professional
- Business-friendly
- Consistent
- Responsive
- Accessible
- Maintainable
- Data-focused
- Suitable for inventory, warehouse, supplier, customer, and admin workflows

The app should no longer look cyberpunk, futuristic, neon-heavy, or like a generated concept dashboard.

---

## Tech Requirements

Use Material UI as the primary UI component system.

Install and configure the required packages if they are not already installed:

```bash
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
```

If the project uses TypeScript, make sure all MUI components are typed properly.

If the project uses Laravel + Inertia + React, keep all Inertia conventions intact.

Do not replace Inertia routing, Laravel routes, backend controllers, form requests, policies, models, or database logic.

---

## Important Migration Rules

Follow these rules strictly:

- Do not rewrite the application from scratch.
- Do not change backend behavior.
- Do not remove existing features.
- Do not change route names.
- Do not change form submission behavior.
- Do not change authentication logic.
- Do not change permission logic.
- Do not change API response structures.
- Do not introduce fake data.
- Do not add unnecessary dependencies.
- Do not leave mixed design systems unless temporarily required during migration.
- Do not use random AI-generated dashboard visuals.
- Do not use neon, cyberpunk, grid, terminal, glassmorphism, or futuristic styling.

The goal is a clean Material UI-based business application.

---

## Design Direction

Use Material UI to create a modern SaaS admin dashboard inspired by professional tools such as:

- Odoo
- Zoho Inventory
- Shopify Admin
- NetSuite
- Cin7
- Sortly
- Linear
- Notion-style admin interfaces

Do not copy these products directly. Use them only as references for clarity, spacing, hierarchy, and usability.

The application should feel practical, restrained, and professional.

---

## Material UI Theme Setup

Create a centralized MUI theme file.

Suggested location:

```txt
resources/js/theme.ts
```

or, if the project already has a theme folder:

```txt
resources/js/theme/index.ts
```

Configure a professional Material UI theme with:

- Palette
- Typography
- Shape
- Spacing
- Shadows
- Component overrides
- Button styles
- Input styles
- Table styles
- Card styles
- Dialog styles

Use a calm professional palette.

Suggested palette direction:

- Primary: professional blue, indigo, teal, or slate-based color
- Background: neutral light gray
- Paper: white or dark-neutral surface if dark mode exists
- Text primary: high-contrast neutral
- Text secondary: muted gray
- Divider: subtle gray
- Success: green
- Warning: amber
- Error: red
- Info: blue

Avoid neon cyan as the main identity color.

---

## Theme Provider

Wrap the application with MUI `ThemeProvider`.

Use:

```tsx
import { ThemeProvider, CssBaseline } from '@mui/material';
```

Apply:

- `ThemeProvider`
- `CssBaseline`
- The centralized custom theme

Make sure this is applied at the correct root level so all pages use the same Material UI design system.

For Laravel + Inertia + React, check the current app entry file, likely one of:

```txt
resources/js/app.tsx
resources/js/App.tsx
resources/js/main.tsx
```

Do not break Inertia page rendering.

---

## Replace Existing UI Components with MUI

Replace current custom HTML/Tailwind-heavy UI with MUI components where appropriate.

Use MUI components such as:

- `Box`
- `Container`
- `Stack`
- `Grid`
- `Paper`
- `Card`
- `CardContent`
- `Typography`
- `Button`
- `IconButton`
- `TextField`
- `Select`
- `MenuItem`
- `FormControl`
- `InputLabel`
- `FormHelperText`
- `Checkbox`
- `Switch`
- `Chip`
- `Badge`
- `Avatar`
- `Divider`
- `Alert`
- `Snackbar`
- `Dialog`
- `DialogTitle`
- `DialogContent`
- `DialogActions`
- `Drawer`
- `AppBar`
- `Toolbar`
- `List`
- `ListItemButton`
- `ListItemIcon`
- `ListItemText`
- `Table`
- `TableHead`
- `TableBody`
- `TableRow`
- `TableCell`
- `TableContainer`
- `TablePagination`
- `Skeleton`
- `CircularProgress`
- `Breadcrumbs`
- `Menu`
- `Tooltip`

Use MUI icons only when useful. Do not overload the UI with icons.

---

## Reusable Component System

Create reusable application components based on MUI.

Suggested components:

```txt
resources/js/Components/Layout/AppLayout.tsx
resources/js/Components/Layout/Sidebar.tsx
resources/js/Components/Layout/TopBar.tsx
resources/js/Components/UI/PageHeader.tsx
resources/js/Components/UI/PageActions.tsx
resources/js/Components/UI/SectionCard.tsx
resources/js/Components/UI/DataTable.tsx
resources/js/Components/UI/EmptyState.tsx
resources/js/Components/UI/StatusChip.tsx
resources/js/Components/UI/FormField.tsx
resources/js/Components/UI/SearchField.tsx
resources/js/Components/UI/FilterBar.tsx
resources/js/Components/UI/ConfirmDialog.tsx
resources/js/Components/UI/AppDialog.tsx
resources/js/Components/UI/AppAlert.tsx
resources/js/Components/UI/Pagination.tsx
```

Only create files that fit the current project structure.

Avoid over-engineering.

Use reusable components for repeated patterns instead of duplicating page-level styling.

---

## Layout Migration

Migrate the authenticated application layout to Material UI.

### Sidebar

Use MUI `Drawer`, `List`, `ListItemButton`, `ListItemIcon`, and `ListItemText`.

Requirements:

- Keep all existing navigation links.
- Keep active route highlighting.
- Use a clean compact layout.
- Avoid large boxed sidebar buttons.
- Avoid excessive uppercase and letter spacing.
- Use subtle hover states.
- Use clear selected states.
- Support responsive behavior.
- On mobile, sidebar should become temporary drawer.
- On desktop, sidebar can be permanent or persistent.

Expected result:

The sidebar should feel like a modern admin dashboard sidebar.

---

### Top Bar

Use MUI `AppBar`, `Toolbar`, `Box`, `Stack`, `Button`, `IconButton`, `Avatar`, and `Menu` if needed.

Requirements:

- Keep logged-in user information.
- Keep Profile action.
- Keep Log Out action.
- Make the top bar clean and compact.
- Keep account actions easy to find.
- Avoid decorative styling.
- Ensure mobile compatibility.

---

### Page Container

Use consistent page padding and content width.

Use MUI `Box` or `Container` for main content.

Every page should follow this structure:

1. Page header
2. Page description
3. Main action buttons
4. Filters/search
5. Main table/card content
6. Empty state
7. Pagination if applicable

---

## Authentication Pages

Migrate Login and Register pages to Material UI.

Use:

- `Box`
- `Paper`
- `Typography`
- `TextField`
- `Button`
- `Checkbox`
- `FormControlLabel`
- `Alert`
- `Link`

Requirements:

- Keep existing auth logic.
- Keep existing validation.
- Keep existing routes.
- Keep existing form fields.
- Use clean SaaS auth card or split layout.
- Include the application name.
- Include clear title and subtitle.
- Use professional spacing.
- Make errors readable.
- Make mobile layout clean.
- Do not add social login unless it already exists.

Suggested login title:

```txt
Sign in to Inventory Management System
```

Suggested login subtitle:

```txt
Manage products, stock, suppliers, customers, and warehouse operations from one workspace.
```

Suggested register title:

```txt
Create your account
```

Suggested register subtitle:

```txt
Set up access to your inventory workspace.
```

---

## Tables and List Pages

Most inventory pages should use MUI tables.

Use:

- `TableContainer`
- `Paper`
- `Table`
- `TableHead`
- `TableBody`
- `TableRow`
- `TableCell`
- `TablePagination`
- `Chip`
- `IconButton`
- `Tooltip`
- `Menu`

Requirements:

- Clean table headers.
- Readable rows.
- Compact but comfortable spacing.
- Subtle row hover state.
- Clear action column.
- Responsive horizontal scrolling where needed.
- Statuses should use MUI `Chip`.
- Empty states should use reusable `EmptyState` component.
- Search/filter should use reusable `FilterBar`.

Apply this to:

- Products
- Inventory
- Adjustments
- Movements
- Warehouses
- Suppliers
- Customers
- Categories
- Brands
- Units
- Users
- Audit Logs

---

## Forms

Migrate forms to Material UI form components.

Use:

- `TextField`
- `Select`
- `MenuItem`
- `FormControl`
- `InputLabel`
- `FormHelperText`
- `TextareaAutosize` or multiline `TextField`
- `Checkbox`
- `Switch`
- `Button`
- `Stack`
- `Grid`

Requirements:

- Keep existing form values.
- Keep existing validation behavior.
- Display Laravel/Inertia validation errors correctly.
- Use consistent input sizing.
- Use `fullWidth` where appropriate.
- Use logical field grouping.
- Use responsive grids.
- Make required fields clear.
- Keep submit and cancel actions consistent.

---

## Dashboard Page

Migrate dashboard UI to Material UI cards and layout.

Use:

- `Grid`
- `Card`
- `CardContent`
- `Typography`
- `Stack`
- `Chip`
- `Divider`

Requirements:

- Use KPI cards if existing data exists.
- Keep dashboard data real.
- Do not invent fake analytics.
- Avoid decorative widgets.
- Prioritize operational inventory insights.

Possible sections if data already exists:

- Total products
- Low stock items
- Active suppliers
- Active customers
- Recent stock movements
- Recent adjustments
- Warehouse overview
- Audit activity

---

## Products Page

Migrate product UI to Material UI.

Requirements:

- Use a clean product table.
- Use MUI chips for stock/status indicators if available.
- Use search/filter controls.
- Use primary button for create product.
- Use action menu or icon buttons for edit/delete/view if existing.
- Keep product data easy to scan.

---

## Inventory Page

Migrate inventory UI to Material UI.

Requirements:

- Prioritize product, warehouse, stock quantity, reserved quantity, and availability if available.
- Use status chips for low stock or out-of-stock states if available.
- Keep filters clear.
- Use readable table layout.

---

## Adjustments Page

Migrate adjustments UI to Material UI.

Requirements:

- Clearly display product, adjustment type, quantity, reason, date, and user if available.
- Use clean forms for creating adjustments.
- Use confirmation dialog for important inventory changes if existing behavior requires confirmation.

---

## Movements Page

Migrate stock movement UI to Material UI.

Requirements:

- Clearly show source warehouse, destination warehouse, product, quantity, status, and date if available.
- Use chips for movement status.
- Keep create/edit movement forms clean.

---

## Warehouses Page

Migrate warehouse UI to Material UI.

Requirements:

- Use table or card list depending on current functionality.
- Show warehouse name, location, status, and actions if available.
- Use clean empty state.
- Keep warehouse forms simple.

---

## Suppliers Page

Migrate supplier UI to Material UI.

Requirements:

- Use professional table layout.
- Keep search and status filters.
- Keep Create Supplier action.
- Empty state should be simple and helpful.
- Table should support supplier information such as:
  - Supplier name
  - Contact person
  - Email
  - Phone
  - Status
  - Actions

Do not keep the current cyberpunk control-grid design.

---

## Customers Page

Migrate customer UI to Material UI.

Requirements:

- Use clean table layout.
- Use consistent action buttons.
- Use helpful empty state.
- Match Suppliers page styling.

---

## Categories, Brands, and Units Pages

Migrate these pages to simple MUI CRUD layouts.

Requirements:

- Use compact tables.
- Use clean create/edit forms.
- Use confirmation dialogs for delete actions if existing.
- Keep these pages lightweight.

---

## Users Page

Migrate user management UI to Material UI.

Requirements:

- Use clean user table.
- Show name, email, role, status, and actions if available.
- Use MUI `Chip` for roles/statuses.
- Keep admin actions clear.
- Do not change role or permission logic.

---

## Audit Logs Page

Migrate audit logs UI to Material UI.

Requirements:

- Make logs easy to scan.
- Use compact table rows.
- Clearly show actor, action, entity, timestamp, and details if available.
- Use chips for event types if appropriate.
- Keep filters clean.
- Do not change audit logic.

---

## Settings Page

Migrate settings UI to Material UI.

Requirements:

- Use grouped cards or sections.
- Use clear labels and descriptions.
- Use switches, selects, and text fields where appropriate.
- Use consistent save actions.
- Do not change settings behavior.

---

## Modals and Dialogs

Replace custom modals with MUI `Dialog` components.

Requirements:

- Use consistent dialog widths.
- Use `DialogTitle`, `DialogContent`, and `DialogActions`.
- Keep forms readable.
- Keep action buttons aligned.
- Use confirmation dialogs for destructive actions.
- Ensure dialogs are responsive.
- Ensure dialogs are keyboard accessible.

---

## Alerts, Toasts, and Feedback

Use MUI `Alert`, `Snackbar`, and related components.

Requirements:

- Use success, info, warning, and error variants properly.
- Display validation errors clearly.
- Keep alerts concise.
- Avoid large disruptive alert blocks.

---

## Empty States

Create a reusable MUI-based `EmptyState` component.

Requirements:

- Use `Paper` or `Box`.
- Use `Typography` for title and description.
- Use optional `Button` for primary action.
- Keep empty states calm and helpful.

Example copy:

```txt
No suppliers yet
Create your first supplier to start tracking purchasing relationships.
```

---

## Loading States

Use MUI loading components where needed.

Use:

- `Skeleton`
- `CircularProgress`
- Disabled button loading states

Requirements:

- Do not leave blank screens during loading.
- Keep loading states subtle.
- Do not add unnecessary animations.

---

## Responsive Behavior

The whole application must work on:

- Desktop
- Laptop
- Tablet
- Mobile

Requirements:

- Sidebar becomes mobile drawer on small screens.
- Tables scroll horizontally when needed.
- Forms stack vertically on mobile.
- Dialogs fit within viewport.
- Header actions remain usable.
- Buttons do not overflow.
- No horizontal page overflow.

Use MUI breakpoints consistently.

---

## Accessibility Requirements

Use Material UI accessibility features properly.

Requirements:

- Use semantic buttons.
- Use labeled form fields.
- Use visible focus states.
- Use sufficient contrast.
- Do not rely only on color for status.
- Ensure dialogs are keyboard accessible.
- Use `aria-label` for icon-only buttons.
- Keep page structure logical.

---

## Styling Rules

Prefer MUI `sx` prop, theme overrides, and reusable components.

Avoid:

- Large duplicated className strings
- One-off hardcoded colors everywhere
- Inline styles that bypass the theme
- Overly complex CSS
- Mixing too many styling systems
- Random gradients
- Neon glows
- Decorative grid backgrounds
- Fake glassmorphism
- Unnecessary animations

Use the MUI theme as the source of truth.

---

## Tailwind / Existing CSS Cleanup

If the project currently uses Tailwind or custom CSS:

- Do not remove Tailwind configuration unless it is safe and unused.
- Gradually replace page-level Tailwind-heavy UI with MUI components.
- Remove unused cyberpunk/control-grid CSS classes.
- Remove unused decorative background styles.
- Keep global styles minimal.
- Do not break existing layout during migration.

Final UI should primarily use Material UI components and theme tokens.

---

## File Organization

Follow the current project structure.

Suggested organization:

```txt
resources/js/theme.ts
resources/js/Components/Layout/AppLayout.tsx
resources/js/Components/Layout/Sidebar.tsx
resources/js/Components/Layout/TopBar.tsx
resources/js/Components/UI/PageHeader.tsx
resources/js/Components/UI/SectionCard.tsx
resources/js/Components/UI/DataTable.tsx
resources/js/Components/UI/EmptyState.tsx
resources/js/Components/UI/StatusChip.tsx
resources/js/Components/UI/AppDialog.tsx
resources/js/Components/UI/ConfirmDialog.tsx
resources/js/Components/UI/SearchField.tsx
resources/js/Components/UI/FilterBar.tsx
```

Do not force this structure if the project already has a better existing convention.

---

## QA Checklist

After migration, verify the following:

- App runs without TypeScript or build errors.
- MUI packages are installed correctly.
- ThemeProvider is applied globally.
- CssBaseline is applied globally.
- Login page uses MUI.
- Register page uses MUI.
- Dashboard uses MUI.
- Sidebar uses MUI.
- Header/top bar uses MUI.
- All main CRUD pages use MUI components.
- Forms submit correctly.
- Validation errors display correctly.
- Tables are readable and responsive.
- Empty states look professional.
- Dialogs work correctly.
- Alerts and snackbars look consistent.
- Mobile layout works.
- No horizontal overflow exists.
- No cyberpunk/grid/neon styling remains.
- Existing backend functionality still works.
- Existing routes still work.
- Existing permissions still work.
- No unnecessary dependencies were added.

---

## Final Expected Result

The entire Inventory Management System UI should be migrated to Material UI and should look like a polished, professional SaaS application.

It should feel suitable for real business users managing products, suppliers, customers, warehouses, inventory adjustments, movements, users, settings, and audit logs.

The design should be clean, restrained, consistent, accessible, and production-ready.

Do not make it look like generic generated UI. Do not make it look futuristic. Make it look like a real inventory management system.
