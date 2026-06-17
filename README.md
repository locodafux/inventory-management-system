# Inventory Management System

A Laravel + Inertia.js + React inventory management application for managing products, stock, warehouses, suppliers, customers, and operational audit trails through a clean SaaS-style admin dashboard.

## Stack

- PHP 8.3
- Laravel 13
- Inertia.js
- React 18
- Vite
- Tailwind CSS
- `spatie/laravel-permission` for roles and permissions

## Current Scope

The application currently includes:

- Dashboard with inventory summary cards and operational tables
- Product management
- Category, brand, and unit management
- Warehouse management
- Supplier and customer management
- Inventory stock visibility by warehouse
- Stock adjustment posting flow
- Inventory movement history
- Audit logs
- User management with role-based access control
- Settings management
- Redesigned SaaS-style auth and admin UI

## Roles

Seeded roles:

- `super-admin`
- `admin-manager`
- `warehouse-staff`
- `viewer-auditor`

Permissions are enforced in Laravel routes and the UI only shows features the signed-in user can access.

## Authentication Notes

- Self-registration is currently disabled.
- Login is limited to active users.
- The seeded admin user is:

```txt
Email: admin@example.com
Password: password
```

Change this password after first login in any non-local environment.

## Getting Started

### 1. Install dependencies

```bash
composer install
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
php artisan key:generate
```

Update your database settings in `.env`.

### 3. Run migrations and seeders

```bash
php artisan migrate --seed
```

### 4. Start development servers

Option A:

```bash
composer run dev
```

Option B:

```bash
php artisan serve
npm run dev
```

## Useful Commands

```bash
php artisan migrate
php artisan migrate:fresh --seed
php artisan test
./vendor/bin/pint
npm run dev
npm run build
```

## Project Structure

```txt
app/
  Actions/
  Enums/
  Http/
    Controllers/
    Requests/
    Middleware/
  Models/
  Services/
  Support/

database/
  migrations/
  seeders/

resources/
  css/
  js/
    Components/
    Layouts/
    Pages/

routes/
  web.php
  auth.php
```

## Key Behavior

- Root path redirects to the dashboard.
- Protected routes require authentication and an active user.
- Stock adjustments drive inventory changes and movement history.
- Audit logs record key create, update, and adjustment actions.
- Negative inventory behavior is controlled through settings.
- Low-stock indicators are available in inventory views and dashboard summaries.

## Frontend Notes

The UI uses a consistent dark SaaS admin style across:

- dashboard pages
- CRUD list and form screens
- auth pages

Shared UI building blocks live in `resources/js/Components/App` and shared page wrappers live in `resources/js/Pages/Shared`.

## Testing

Run the test suite with:

```bash
php artisan test
```

Build the frontend with:

```bash
npm run build
```

## License

This project is built on Laravel and follows the MIT license model used by the framework unless your deployment or organization applies different internal terms.
