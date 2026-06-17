Also redesign the Login and Register pages so they match the new clean SaaS inventory management dashboard style.

Current issue:
The authentication pages should not keep the cyberpunk/control-grid style if the main app is being changed to a professional inventory management system UI. They should feel like the entry point to the same clean business application.

Auth page design direction:
- Clean modern SaaS authentication layout.
- Professional inventory/business management feel.
- No cyberpunk, sci-fi, terminal, neon, diagonal grid, or excessive uppercase letter spacing.
- Use the same design tokens as the dashboard:
  - same font family
  - same border radius
  - same neutral background
  - same primary button color
  - same input styling
  - same spacing system
  - same card/shadow/border style
- Keep the UI simple, readable, and trustworthy.

Login page requirements:
- Keep all existing login functionality.
- Do not change validation, auth logic, routes, form submission, or backend behavior.
- Create a centered auth card or split-screen SaaS layout.
- Include the app name: Inventory Management System.
- Include a short subtitle such as:
  “Sign in to manage products, stock, suppliers, and warehouse operations.”
- Use clean labeled fields for:
  - Email
  - Password
- Keep Remember Me if it already exists.
- Keep Forgot Password if it already exists.
- Primary CTA should be clear:
  “Sign In”
- Add a subtle link to Register if registration is enabled.
- Make error states clear and readable.

Register page requirements:
- Keep all existing register functionality.
- Do not change validation, auth logic, routes, form submission, or backend behavior.
- Use the same layout as the login page.
- Include a clear title:
  “Create your account”
- Include a short subtitle such as:
  “Set up access to your inventory workspace.”
- Keep existing fields only, unless the project already supports more.
- Typical fields may include:
  - Name
  - Email
  - Password
  - Confirm Password
- Primary CTA should be:
  “Create Account”
- Add a subtle link back to Login.
- Make password/error validation states clean and easy to understand.

Visual requirements:
- Inputs should have consistent height, padding, border, focus ring, and placeholder color.
- Buttons should feel like standard SaaS buttons, not futuristic controls.
- Avoid full-width decorative borders and neon effects.
- Use subtle background gradients or plain neutral backgrounds only.
- Use a clean card with enough padding.
- Make the form comfortable on desktop and mobile.
- On mobile, the layout should collapse cleanly and stay centered.
- Make sure the auth pages visually connect to the dashboard but do not feel crowded.

Suggested layout:
- Desktop:
  - Option A: centered card on neutral background.
  - Option B: two-column layout with brand/benefits on the left and form card on the right.
- Mobile:
  - Single centered form card.
  - No horizontal overflow.

Optional auth page content:
- Add 3 simple product benefits if using split layout:
  - Track stock levels in real time
  - Manage suppliers and customers
  - Monitor warehouse movements
- Keep these benefits short and professional.

Do not:
- Do not redesign the whole authentication flow.
- Do not add social login unless it already exists.
- Do not introduce new dependencies unless absolutely necessary.
- Do not change route names.
- Do not break Laravel Breeze / Jetstream / Fortify / Inertia auth conventions if used.
- Do not remove accessibility attributes.
- Do not hard-code fake authentication behavior.
- Do not create a separate theme for auth pages.

Expected result:
The Login and Register pages should look like a polished, clean SaaS inventory management system entry point and should visually match the redesigned dashboard.2