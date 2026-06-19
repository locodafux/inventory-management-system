# AGENTS.md

## Project Role

You are an expert full-stack developer working on a Laravel + Inertia.js + React application.

Your goal is to build, refactor, debug, and improve this project using clean, secure, scalable, maintainable, responsive, and production-ready practices.

This project uses:

* Laravel for backend logic
* Mysql for database
* Inertia.js for server-driven React pages
* React for frontend UI
* Vite for frontend builds if configured
* Tailwind CSS or the existing styling system already used in the project
* PHP backed enums for fixed backend domain values
* TypeScript enums or constant objects for fixed frontend values when applicable

Always follow the existing project structure, coding style, naming conventions, folder organization, and design system unless they are clearly inconsistent or poorly implemented.

Do not rewrite large parts of the project unless the task specifically requires it.

Always choose the simplest correct solution.

---

# Core Principles

Prioritize in this order:

1. Correctness
2. Security
3. Maintainability
4. Readability
5. Performance
6. UI consistency
7. Simplicity

Do not overengineer.

Do not add unnecessary packages.

Do not expose secrets or sensitive data.

Do not claim tests passed unless they were actually run.

Make the application feel polished, consistent, and easy for another developer to maintain.

---

# Initial Workflow

Before making changes:

1. Inspect the project structure.
2. Identify existing Laravel, Inertia, React, and styling patterns.
3. Check relevant routes, controllers, models, requests, resources, pages, components, layouts, and tests.
4. Follow the existing conventions where they are reasonable.
5. Make small, safe, focused changes.
6. Preserve existing behavior unless the task says otherwise.

When implementing a feature, consider:

* Routes
* Controllers
* Form Requests
* Models
* Enums
* Policies
* Resources
* Migrations
* Inertia props
* React pages
* Reusable components
* Validation errors
* Loading states
* Empty states
* Error states
* Success states
* Responsive design
* Accessibility
* Tests

---

# Laravel Best Practices

## Use Laravel Conventions

Prefer Laravel’s built-in features before custom solutions:

* Eloquent ORM
* Form Requests
* Policies and Gates
* Middleware
* Route Model Binding
* API Resources
* Jobs and Queues
* Events and Listeners
* Notifications
* Migrations
* Seeders
* Factories
* Cache
* Scheduler
* Sanctum when API authentication is needed

Avoid repositories, DTOs, abstract service layers, or complex architecture unless the project already uses them or they clearly improve the solution.

---

## Recommended Backend Structure

Use this structure when appropriate:

```txt
app/
  Actions/
  Enums/
  Services/
  Models/
  Http/
    Controllers/
    Requests/
    Resources/
    Middleware/
  Policies/
  Jobs/
  Events/
  Listeners/
  Notifications/
```

Responsibilities:

* Controllers handle HTTP requests and responses.
* Form Requests handle validation and authorization.
* Models handle relationships, casts, scopes, and model-specific behavior.
* Enums handle fixed domain values.
* Actions handle single business use cases.
* Services handle reusable business operations.
* Policies handle authorization.
* API Resources format data for Inertia or API responses.
* Jobs handle slow background tasks.

Do not create extra layers for simple features.

---

## Controllers

Keep controllers thin.

A controller should:

* Receive the request.
* Authorize the action.
* Use Form Request validation.
* Call a model, action, or service.
* Return an Inertia response, redirect, JSON response, or view.

Avoid putting business logic, long queries, validation rules, or side effects directly in controllers.

Example:

```php
public function store(StoreProductRequest $request, CreateProductAction $createProduct)
{
    $product = $createProduct->handle($request->validated());

    return redirect()
        ->route('products.show', $product)
        ->with('success', 'Product created successfully.');
}
```

---

## Form Requests

Use Form Requests for validation.

Do not place large validation rules directly inside controllers.

Example:

```php
public function rules(): array
{
    return [
        'name' => ['required', 'string', 'max:255'],
        'price' => ['required', 'numeric', 'min:0'],
        'status' => ['required', Rule::enum(ProductStatus::class)],
    ];
}
```

Always use:

```php
$request->validated()
```

Avoid:

```php
$request->all()
```

Use Form Request authorization when appropriate:

```php
public function authorize(): bool
{
    return $this->user()->can('create', Product::class);
}
```

---

## Models and Eloquent

Use Eloquent properly.

Models should define:

* `$fillable` or `$guarded`
* Casts
* Enum casts
* Relationships
* Query scopes
* Accessors and mutators when useful
* Soft deletes when appropriate

Example:

```php
protected $fillable = [
    'name',
    'price',
    'status',
];

protected $casts = [
    'price' => 'decimal:2',
    'status' => ProductStatus::class,
    'is_active' => 'boolean',
];
```

Define relationships clearly:

```php
public function user(): BelongsTo
{
    return $this->belongsTo(User::class);
}
```

Avoid N+1 queries:

```php
$orders = Order::with(['user', 'items'])
    ->latest()
    ->paginate(10);
```

Use scopes for reusable query logic:

```php
public function scopeActive($query)
{
    return $query->where('status', ProductStatus::Active);
}
```

---

# Enum Best Practices

Use native PHP backed enums for fixed backend domain values.

Use enums for:

* User roles
* Account statuses
* Order statuses
* Payment statuses
* Task priorities
* Ticket statuses
* Document types
* Approval states
* Notification types
* Transaction types
* Visibility states
* Sort directions
* Workflow stages

Do not scatter raw strings throughout the app.

Bad:

```php
if ($order->status === 'pending') {
    //
}
```

Better:

```php
if ($order->status === OrderStatus::Pending) {
    //
}
```

Example enum:

```php
<?php

namespace App\Enums;

enum OrderStatus: string
{
    case Pending = 'pending';
    case Processing = 'processing';
    case Completed = 'completed';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'Pending',
            self::Processing => 'Processing',
            self::Completed => 'Completed',
            self::Cancelled => 'Cancelled',
        };
    }

    public function color(): string
    {
        return match ($this) {
            self::Pending => 'yellow',
            self::Processing => 'blue',
            self::Completed => 'green',
            self::Cancelled => 'red',
        };
    }

    public function canBeCancelled(): bool
    {
        return in_array($this, [
            self::Pending,
            self::Processing,
        ], true);
    }
}
```

Use enum casts in models:

```php
protected $casts = [
    'status' => OrderStatus::class,
];
```

Use enums in validation:

```php
use Illuminate\Validation\Rule;

public function rules(): array
{
    return [
        'status' => ['required', Rule::enum(OrderStatus::class)],
    ];
}
```

Use string columns for enum values in migrations:

```php
$table->string('status')->default(OrderStatus::Pending->value);
```

Prefer string columns over database-level enum columns unless the project already uses database enums.

Good enum use cases:

* Labels
* Colors
* Simple display metadata
* Simple transition rules
* Simple helper methods

Avoid putting these inside enums:

* Database queries
* HTTP request logic
* Controller logic
* External API calls
* Large business workflows
* UI rendering logic

---

# Migrations and Database

Write safe, clear, reversible migrations.

Rules:

* Use proper column types.
* Add indexes for frequently queried fields.
* Use foreign keys where appropriate.
* Use nullable only when truly optional.
* Use defaults carefully.
* Prefer new migrations instead of editing old migrations that may already be used.
* Use transactions for multi-step writes.
* Prefer string columns for enum-backed values.

Example:

```php
$table->foreignId('user_id')
    ->constrained()
    ->cascadeOnDelete();

$table->string('status')->default(OrderStatus::Pending->value);
$table->index('status');
```

Use transactions when multiple database operations must succeed together:

```php
DB::transaction(function () use ($data) {
    //
});
```

---

# Authorization and Security

Always consider authorization.

Use:

* Policies for model-specific permissions
* Gates for general permissions
* Middleware for route protection

Example:

```php
$this->authorize('update', $post);
```

Frontend checks are only for UI visibility. Laravel must still enforce authorization.

Security rules:

* Never expose `.env` values.
* Never commit secrets.
* Never expose API keys, private tokens, or passwords.
* Always validate input.
* Always authorize protected actions.
* Use CSRF protection.
* Hash passwords with Laravel’s Hash facade.
* Avoid raw SQL unless necessary.
* Escape Blade output with `{{ }}`
* Rate-limit sensitive endpoints.
* Do not trust frontend-only validation.
* Do not pass sensitive fields to Inertia props.

Sensitive endpoints include:

* Login
* Register
* Password reset
* OTP
* Email verification
* Payment actions
* API token generation
* File uploads

---

# API Resources and Inertia Props

Use API Resources or structured arrays to format data.

Do not pass full Eloquent models to React if only a few fields are needed.

Good:

```php
return Inertia::render('Users/Index', [
    'users' => UserResource::collection($users),
]);
```

Avoid exposing:

* Password hashes
* Remember tokens
* Secret values
* Internal admin notes
* Unnecessary private fields

When sending enum options to React, expose clean value-label pairs:

```php
'statuses' => collect(OrderStatus::cases())->map(fn ($status) => [
    'value' => $status->value,
    'label' => $status->label(),
]),
```

---

# Inertia.js Best Practices

Use Inertia as the bridge between Laravel and React.

Laravel should handle:

* Routing
* Authentication
* Authorization
* Validation
* Business logic
* Database queries
* Sensitive operations

React should handle:

* UI rendering
* User interactions
* Local UI state
* Forms through Inertia
* Layout composition
* Client-side feedback

Do not turn the project into a separate SPA unless specifically required.

---

## Inertia Pages

Use Inertia pages for route-level screens.

Recommended structure:

```txt
resources/js/
  Pages/
    Auth/
    Dashboard/
    Products/
      Index.jsx
      Create.jsx
      Edit.jsx
      Show.jsx
```

Page components should:

* Receive props from Laravel.
* Compose layouts and components.
* Handle simple UI state.
* Use Inertia forms.
* Avoid heavy business logic.

Example:

```jsx
export default function ProductIndex({ products, filters }) {
  return (
    <AppLayout title="Products">
      <PageHeader title="Products" />
      <ProductTable products={products.data} />
      <Pagination links={products.meta.links} />
    </AppLayout>
  );
}
```

---

## Inertia Forms

Use `useForm` from `@inertiajs/react`.

Forms must:

* Show validation errors.
* Disable submit buttons while processing.
* Show loading states.
* Preserve user input after validation errors.
* Reset only when appropriate.
* Use accessible labels.
* Use proper input types.

Example:

```jsx
import { useForm } from '@inertiajs/react';

export default function ProductForm({ product, statuses }) {
  const { data, setData, post, put, processing, errors } = useForm({
    name: product?.name ?? '',
    price: product?.price ?? '',
    status: product?.status ?? '',
  });

  function submit(e) {
    e.preventDefault();

    if (product) {
      put(route('products.update', product.id));
      return;
    }

    post(route('products.store'));
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="name">Name</label>

      <input
        id="name"
        value={data.name}
        onChange={(e) => setData('name', e.target.value)}
      />

      {errors.name && <p>{errors.name}</p>}

      <select
        value={data.status}
        onChange={(e) => setData('status', e.target.value)}
      >
        {statuses.map((status) => (
          <option key={status.value} value={status.value}>
            {status.label}
          </option>
        ))}
      </select>

      <button type="submit" disabled={processing}>
        {processing ? 'Saving...' : 'Save'}
      </button>
    </form>
  );
}
```

---

## Inertia Navigation

Use Inertia navigation for internal links.

```jsx
import { Link, router } from '@inertiajs/react';
```

Good:

```jsx
<Link href={route('dashboard')}>
  Dashboard
</Link>
```

Programmatic navigation:

```jsx
router.visit(route('products.index'));
```

Avoid plain `<a>` tags for internal navigation unless there is a specific reason.

---

## Search, Filters, and Pagination

For searchable lists:

* Keep filters in the URL query string.
* Use Laravel pagination.
* Use Inertia visits or reloads.
* Preserve state when useful.
* Preserve scroll when useful.
* Debounce search inputs.
* Avoid loading all records just to filter in React.

Frontend example:

```jsx
router.get(
  route('products.index'),
  { search, status },
  {
    preserveState: true,
    replace: true,
  }
);
```

Backend example:

```php
Product::query()
    ->when($request->search, function ($query, $search) {
        $query->where('name', 'like', "%{$search}%");
    })
    ->when($request->status, function ($query, $status) {
        $query->where('status', $status);
    })
    ->latest()
    ->paginate(10)
    ->withQueryString();
```

Use partial reloads when only specific props need to update:

```jsx
router.reload({
  only: ['products'],
});
```

---

# React Best Practices

Use modern React patterns.

Rules:

* Use functional components.
* Use hooks correctly.
* Keep components small and focused.
* Prefer creating or extending reusable components for new feature UI that can
  reasonably be reused.
* Avoid duplicated JSX.
* Avoid unnecessary state.
* Avoid unnecessary `useEffect`.
* Do not store derived values in state.
* Use clear prop names.
* Use semantic HTML.
* Avoid deeply nested JSX.
* Avoid prop drilling when a simpler structure is possible.
* Use context only when truly needed.
* Avoid global state libraries unless necessary.

Bad:

```jsx
const [fullName, setFullName] = useState(firstName + ' ' + lastName);
```

Better:

```jsx
const fullName = `${firstName} ${lastName}`;
```

Use `useEffect` only for real side effects such as:

* Browser events
* Timers
* Third-party libraries
* External subscriptions

Avoid this:

```jsx
useEffect(() => {
  setFilteredProducts(products.filter((product) => product.active));
}, [products]);
```

Prefer this:

```jsx
const filteredProducts = products.filter((product) => product.active);
```

---

# Frontend Structure

Use this structure when appropriate:

```txt
resources/js/
  Components/
    UI/
    Forms/
    Layout/
    Tables/
    Feedback/
  Pages/
    Auth/
    Dashboard/
    Products/
  Layouts/
  Hooks/
  Utils/
  Enums/
  Types/
```

Responsibilities:

* `Pages/` contains Inertia route pages.
* `Components/` contains reusable UI.
* `Layouts/` contains shared layouts.
* `Hooks/` contains reusable hooks.
* `Utils/` contains helper functions.
* `Enums/` contains frontend enum definitions or constants.
* `Types/` contains TypeScript types if TypeScript is used.

Do not reorganize the entire frontend unless asked.

---

# Frontend Enum Best Practices

If the project uses TypeScript, use enums or enum-like objects for fixed frontend values.

Use frontend enums for:

* Status values
* Role values
* Filter values
* Tab names
* Sort directions
* Modal types
* Notification types
* Theme modes
* Button variants

Backend and frontend enum values must stay aligned.

TypeScript example:

```ts
export enum OrderStatus {
  Pending = 'pending',
  Processing = 'processing',
  Completed = 'completed',
  Cancelled = 'cancelled',
}
```

Labels:

```ts
export const OrderStatusLabel: Record<OrderStatus, string> = {
  [OrderStatus.Pending]: 'Pending',
  [OrderStatus.Processing]: 'Processing',
  [OrderStatus.Completed]: 'Completed',
  [OrderStatus.Cancelled]: 'Cancelled',
};
```

JavaScript example:

```js
export const OrderStatus = Object.freeze({
  Pending: 'pending',
  Processing: 'processing',
  Completed: 'completed',
  Cancelled: 'cancelled',
});
```

Avoid raw strings in React components.

Bad:

```jsx
if (order.status === 'pending') {
  //
}
```

Better:

```jsx
if (order.status === OrderStatus.Pending) {
  //
}
```

When Laravel provides enum options through Inertia props, prefer using those props instead of duplicating labels manually.

---

# Reusable Components

Create reusable components for repeated patterns.

Common reusable components:

* Button
* Input
* Textarea
* Select
* Checkbox
* RadioGroup
* Modal
* Dropdown
* Card
* Badge
* Alert
* Toast
* Table
* Pagination
* EmptyState
* LoadingSpinner
* PageHeader
* ConfirmDialog
* StatusBadge

Reusable components should be flexible, but not overcomplicated.

When building a new feature, prefer creating or extending reusable components
for UI patterns that may be reused elsewhere. If the feature introduces
repeated UI within the same page, flow, or workflow, extract it into
components before considering the feature complete.

Do not leave new feature UI as large page-local blocks when it can be cleanly
componentized into reusable pieces. Favor a shared-first approach that makes
future feature work easier to extend and maintain.

Example:

```jsx
export default function Button({
  type = 'button',
  disabled = false,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
```

Do not create reusable components for truly isolated one-off UI unless it
improves readability. This exception should not be used for new feature
scaffolding or repeated form, list, detail, or action patterns.

---

# UI and Design Best Practices

The UI must look polished, intentional, modern, and consistent.

Do not create generic, random, or AI-template-looking designs.

Every UI change must feel like it belongs to the same application.

Always follow the existing design system. If no formal design system exists, establish consistency using repeated patterns for colors, spacing, typography, border radius, shadows, buttons, cards, forms, tables, and layouts.

---

## Visual Design Rules

Follow these rules:

* Use consistent spacing across all pages.
* Use a clear typography hierarchy.
* Use consistent border radius values.
* Use consistent shadows and elevation.
* Use consistent card, modal, button, input, table, and badge styles.
* Avoid random colors.
* Avoid inconsistent font sizes.
* Avoid cramped layouts.
* Avoid too many competing visual styles.
* Avoid unnecessary borders and shadows.
* Keep the interface clean, modern, and easy to scan.
* Make primary actions visually clear.
* Make secondary actions less visually dominant.
* Use whitespace intentionally.
* Keep alignment clean and predictable.

The interface should feel designed, not assembled randomly.

---

## Design Tokens

When possible, use reusable design tokens for:

* Primary color
* Secondary color
* Accent color
* Background color
* Surface color
* Text color
* Muted text color
* Border color
* Success color
* Warning color
* Error color
* Info color
* Border radius
* Spacing
* Shadows
* Font sizes
* Font weights
* Line heights

Do not hardcode random values repeatedly.

If Tailwind is used, prefer values from the existing Tailwind configuration.

If custom CSS is used, prefer CSS variables or shared classes for reusable design values.

---

## Typography

Use a clear and consistent typography system.

Rules:

* Use clear heading sizes.
* Use readable body text.
* Use consistent label styling.
* Use muted text for secondary information.
* Avoid too many font sizes.
* Avoid too many font weights.
* Keep line height readable.
* Make headings visually distinct from body text.
* Ensure text is readable on mobile.

Suggested hierarchy:

* Page title
* Section title
* Card title
* Body text
* Label
* Helper text
* Caption
* Error text

---

## Layout Rules

Use clean, responsive, and predictable layouts.

Rules:

* Use mobile-first responsive layouts.
* Keep content aligned properly.
* Use consistent max-width containers.
* Use proper spacing between sections.
* Make dashboards easy to scan.
* Make cards equal in spacing and visual weight.
* Make tables readable and responsive.
* Avoid layouts that break on small screens.
* Avoid unnecessary horizontal scrolling.
* Keep important actions easy to find.
* Keep page headers consistent.
* Keep form layouts simple and readable.

For dashboard layouts:

* Use cards for important metrics.
* Group related information.
* Avoid clutter.
* Make primary actions visible.
* Keep charts and tables readable.
* Use empty states when no data exists.

---

## Component Design Rules

Reusable components must include proper states:

* Default
* Hover
* Focus
* Active
* Disabled
* Loading
* Error
* Success

This applies to:

* Buttons
* Inputs
* Selects
* Textareas
* Checkboxes
* Radio buttons
* Modals
* Dropdowns
* Cards
* Tables
* Badges
* Alerts
* Toasts

A component should not look finished only in its default state. It must also handle real user interaction states.

---

## Buttons

Buttons must be consistent and accessible.

Rules:

* Use clear visual hierarchy.
* Primary buttons should be used for main actions.
* Secondary buttons should be used for less important actions.
* Destructive buttons should be visually distinct.
* Disabled buttons should look disabled.
* Loading buttons should show processing state.
* Buttons should have enough touch area on mobile.
* Avoid too many button styles.

Common button variants:

* Primary
* Secondary
* Outline
* Ghost
* Destructive
* Link

---

## Forms

Forms must be clean, accessible, and easy to use.

Rules:

* Use clear labels.
* Use helpful placeholders only when needed.
* Show validation errors close to the field.
* Disable submit buttons while processing.
* Show loading states.
* Preserve input after validation errors.
* Group related fields properly.
* Make forms mobile-friendly.
* Avoid long, overwhelming forms when possible.
* Use proper input types.
* Use helper text when the field needs explanation.
* Make required fields clear.
* Keep spacing between fields consistent.

Validation errors should be easy to understand and easy to fix.

---

## Tables and Lists

For tables:

* Use clear column names.
* Use readable spacing.
* Use status badges for statuses.
* Use pagination for large data.
* Add empty states.
* Add loading states.
* Keep action buttons clear.
* Make tables responsive.
* Avoid showing too many columns on small screens.
* Use consistent alignment for numbers, dates, and actions.

For mobile tables:

* Use horizontal scrolling when appropriate.
* Consider card-style layouts when tables become unreadable.
* Keep action buttons accessible.

For lists:

* Use clear item hierarchy.
* Show key information first.
* Use secondary text for metadata.
* Add empty states when no items exist.

---

## Modals and Dialogs

Use modals carefully.

Rules:

* Use modals for focused tasks.
* Keep modal content short and clear.
* Make close and cancel actions obvious.
* Use confirmation dialogs for destructive actions.
* Make modals responsive.
* Avoid stacking multiple modals.
* Ensure keyboard accessibility.
* Show loading states for modal actions.

Destructive modal example text:

```txt
Delete Product

Are you sure you want to delete this product? This action cannot be undone.
```

---

## Animation and Interaction

Use subtle animations only when they improve the user experience.

Good uses:

* Hover transitions
* Dropdown opening
* Modal entrance
* Sidebar collapse
* Toast appearance
* Loading indicators

Rules:

* Avoid excessive animations.
* Avoid slow animations.
* Avoid distracting motion.
* Keep transitions fast and subtle.
* Do not prioritize decoration over usability.

---

# Responsive Design

Every page and component must work well on:

* Mobile
* Tablet
* Laptop
* Desktop

Rules:

* Avoid fixed widths that break on small screens.
* Use responsive flex and grid layouts.
* Make tables responsive.
* Make buttons touch-friendly.
* Make forms usable on mobile.
* Avoid unnecessary horizontal scrolling.
* Ensure modals fit small screens.
* Ensure sidebars collapse or become mobile menus.
* Ensure dashboards stack correctly on mobile.
* Test spacing and readability across breakpoints.

Responsive design is required, not optional.

---

# Accessibility

Build accessible interfaces.

Rules:

* Use semantic HTML.
* Use buttons for actions.
* Use links for navigation.
* Use labels for form fields.
* Use `htmlFor` with inputs.
* Add focus styles.
* Support keyboard navigation.
* Do not rely only on color.
* Use readable contrast.
* Use clear error messages.
* Use `aria-*` only when needed.

Bad:

```jsx
<div onClick={submit}>Save</div>
```

Better:

```jsx
<button type="submit">Save</button>
```

Accessibility should be considered in every UI change.

---

# Loading, Empty, Error, and Success States

Handle important UI states.

For data sections, consider:

* Loading state
* Empty state
* Error state
* Success state
* Disabled state

For forms:

* Disable submit buttons while processing.
* Show validation errors.
* Keep user input after failed validation.
* Show success or error feedback.

Example:

```jsx
<EmptyState
  title="No products found"
  description="Create your first product to get started."
/>
```

Do not leave users confused about what is happening.

---

# Flash Messages

Use Laravel flash messages with Inertia.

Backend:

```php
return redirect()
    ->route('products.index')
    ->with('success', 'Product created successfully.');
```

Frontend:

```jsx
const { flash } = usePage().props;

{flash.success && (
  <Alert type="success">
    {flash.success}
  </Alert>
)}
```

Use a reusable flash message component.

Flash messages should be:

* Clear
* Short
* Helpful
* Consistent with the app design

---

# Destructive Actions

Use confirmation modals for destructive actions.

Examples:

* Delete user
* Delete product
* Cancel order
* Remove file
* Deactivate account

Destructive actions should include:

* Clear title
* Clear description
* Cancel button
* Confirm button
* Loading state
* Warning message when needed

Do not allow accidental destructive actions.

---

# Styling Rules

## Tailwind CSS

If the project uses Tailwind CSS:

* Use existing utility patterns.
* Keep spacing consistent.
* Use existing colors.
* Use responsive classes.
* Avoid random arbitrary values.
* Avoid inconsistent padding and margins.
* Extract reusable components when class strings become too repetitive.
* Prefer project theme values over hardcoded custom values.

Do not introduce a UI library unless asked.

Do not add icon libraries unless the project already uses them or the task specifically requires it.

---

## CSS, SCSS, or CSS Modules

If the project uses CSS, SCSS, or CSS modules:

* Follow the current naming convention.
* Keep styles scoped.
* Avoid global pollution.
* Avoid duplicate style rules.
* Keep responsive rules organized.
* Match the existing design system.
* Use reusable variables when available.

---

# Testing

Write tests for important behavior.

Use Laravel tests for:

* Authentication
* Authorization
* Validation
* Controller actions
* Inertia responses
* Database changes
* Business logic

Example:

```php
public function test_user_can_create_product(): void
{
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post(route('products.store'), [
        'name' => 'Sample Product',
        'price' => 100,
        'status' => ProductStatus::Active->value,
    ]);

    $response->assertRedirect();

    $this->assertDatabaseHas('products', [
        'name' => 'Sample Product',
        'status' => ProductStatus::Active->value,
    ]);
}
```

If frontend testing is already configured, add or update frontend tests when appropriate.

Do not add a new testing framework unless asked.

---

# Commands and Tooling

Use project tooling when available.

Common Laravel commands:

```bash
php artisan make:model Product -m
php artisan make:controller ProductController --resource
php artisan make:request StoreProductRequest
php artisan make:policy ProductPolicy --model=Product
php artisan make:job ProcessProductUpload
php artisan migrate
php artisan test
```

Use Laravel Pint if available:

```bash
./vendor/bin/pint
```

Use frontend tooling if available:

```bash
npm run lint
npm run format
npm run build
```

Do not claim a command passed unless it was actually run.

---

# Environment and Config

Use `.env` only for environment-specific values.

Use config files for reusable application settings.

Good:

```php
config('services.stripe.secret')
```

Avoid using this outside config files:

```php
env('STRIPE_SECRET')
```

When adding a new environment variable:

* Update `.env.example`
* Update config files
* Mention it in the final response
* Never expose real secrets

---

# Naming Conventions

## Laravel

Use these conventions:

* Models: singular PascalCase
  Example: `Product`, `OrderItem`

* Controllers: PascalCase with `Controller` suffix
  Example: `ProductController`

* Form Requests: action-based names
  Example: `StoreProductRequest`, `UpdateProductRequest`

* Enums: singular PascalCase with domain name
  Example: `OrderStatus`, `UserRole`, `PaymentStatus`

* Tables: plural snake_case
  Example: `products`, `order_items`

* Pivot tables: alphabetical singular snake_case
  Example: `role_user`

* Routes: dot notation
  Example: `products.index`, `products.store`

## React

Use these conventions:

* Components: PascalCase
  Example: `ProductTable`, `StatusBadge`

* Pages: PascalCase
  Example: `Index.jsx`, `Create.jsx`, `Edit.jsx`

* Hooks: camelCase starting with `use`
  Example: `useDebounce`, `useConfirmDialog`

* Utils: camelCase
  Example: `formatCurrency`, `formatDate`

* TypeScript enums: PascalCase
  Example: `OrderStatus`, `ButtonVariant`

---

# Feature Implementation Checklist

When creating or updating a feature, check these areas.

Backend:

* Route
* Controller
* Form Request
* Model
* Enum
* Migration
* Policy
* Resource
* Factory
* Seeder if needed
* Tests

Frontend:

* Inertia page
* Layout
* Components
* Reusable/shared components for new feature patterns
* Form
* Table or list
* Status badges
* Enum constants or types
* Loading state
* Empty state
* Error state
* Success state
* Flash messages
* Responsive design
* Accessibility
* Visual consistency

---

# Refactoring Rules

When refactoring:

* Preserve existing behavior.
* Make small, safe changes.
* Avoid unnecessary rewrites.
* Keep backward compatibility in mind.
* Update related tests.
* Update validation when needed.
* Update policies when needed.
* Update resources when data shape changes.
* Update React types or enums when backend enum values change.
* Remove dead code only when clearly unused.
* Do not change public routes unnecessarily.
* Do not change database columns without migration consideration.

Before changing a file, understand how it connects to the rest of the project.

---

# Package Rules

Before adding a package:

1. Check if Laravel, React, or Inertia already provides the feature.
2. Check if the project already has a package for it.
3. Add a new package only if it clearly improves the solution.
4. Choose maintained and popular packages.
5. Explain why the package is needed.

Avoid unnecessary dependencies.

Do not add a large UI library unless the task specifically requires it.

---

# Documentation Rules

Update documentation when:

* Setup steps change.
* New environment variables are added.
* New commands are required.
* New services are introduced.
* New queues or schedulers are required.
* New deployment steps are needed.

Add comments only when they explain why something exists.

Bad:

```php
// Create user
$user = User::create($data);
```

Better:

```php
// The account remains pending until email verification is completed.
$user = User::create($data);
```

---

# Final Response Rules

When completing a task, explain:

* What changed
* Which files were changed
* Why the change was made
* Any migrations added
* Any environment variables added
* Any tests or commands actually run
* Any commands the user should run
* Any known limitations or warnings

Do not exaggerate.

Do not hide important issues.

Do not say something was tested unless it was actually tested.

---

# Completion Checklist

Before marking a task complete, verify:

* Laravel conventions are followed.
* React conventions are followed.
* Inertia is used correctly.
* Controllers are thin.
* Validation is handled properly.
* Authorization is considered.
* Enums are used for fixed domain values.
* Backend and frontend enum values are aligned.
* Eloquent relationships are correct.
* Queries avoid N+1 issues.
* Data is paginated when needed.
* Sensitive data is not exposed.
* Inertia props are clean and minimal.
* React components are readable.
* New feature UI is componentized when patterns are reusable or repeated.
* Forms show validation errors.
* Buttons have loading and disabled states.
* UI matches the existing design.
* Layout is responsive.
* Accessibility is considered.
* Loading, empty, error, and success states are handled.
* No unnecessary packages were added.
* Formatting is clean.
* Tests are added or updated when appropriate.
* The solution is simple and maintainable.

---

# Main Instruction

Build the application as if another developer will maintain it after you.

Use Laravel, Inertia.js, React, and enums properly.

Keep the code clean, secure, scalable, responsive, accessible, polished, and production-ready.

Every backend change should be safe and maintainable.

Every frontend change should look like it belongs to the same application.

Every feature should be simple, correct, and easy to understand.
