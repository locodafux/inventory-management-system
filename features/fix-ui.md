Refactor the current Inventory Management System UI away from the cyberpunk/control-grid visual style and toward a clean, modern SaaS admin dashboard.

Keep the existing functionality, routes, data, and layout structure, but redesign the visual presentation to feel like a professional inventory management system inspired by Odoo, Zoho Inventory, Shopify Admin, Sortly, and modern B2B SaaS dashboards.

Problems to fix:
- Remove the heavy diagonal grid background.
- Reduce the futuristic/cyberpunk styling.
- Remove excessive uppercase letter spacing.
- Make typography more readable and business-friendly.
- Make the sidebar cleaner and less visually heavy.
- Use a neutral dark admin theme or clean light theme, not a sci-fi command center.
- Make the content area look like a real CRUD management screen.
- Improve spacing, hierarchy, table readiness, filters, and empty states.
- Keep the active navigation state clear but not overly bright.
- Keep the application responsive.

Design direction:
- Professional SaaS admin dashboard.
- Clean cards, subtle borders, readable text.
- Sidebar should be compact and easy to scan.
- Header should be simple with user/profile/logout actions.
- Main page should prioritize data visibility.
- Buttons should be clear but not oversized or overly stylized.
- Filters should look like standard form controls.
- Empty state should be simple, helpful, and centered.

For the Suppliers page:
- Keep the page title: Suppliers.
- Keep the description: Maintain vendor records and purchasing relationships.
- Keep the Create Supplier button.
- Keep search and status filters.
- Replace the large empty visual block with a clean empty-state card.
- Prepare the layout so that when supplier data exists, it appears in a clean table with columns:
  Supplier Name, Contact Person, Email, Phone, Status, Last Order, Actions.

Do not change backend logic.
Do not change routes.
Do not remove existing functionality.
Only improve the UI/UX styling.
Make it look like a real inventory management system, not a sci-fi dashboard.