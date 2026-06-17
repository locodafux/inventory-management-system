# Codex Prompt: Inventory Management System Phase 1 Implementation

You are a senior full-stack developer. Implement **Phase 1** of the Inventory Management System.

This phase should focus only on the core foundation and minimum usable inventory workflow. Do not implement advanced modules yet. Build the system in a clean, scalable way so future phases can add purchase orders, sales orders, barcode scanning, reports, mobile support, and integrations without major rewrites.

## Phase 1 Goal

Create the first working version of the Inventory Management System with the following core features:

- Authentication and user access control
- Dashboard overview
- Product and SKU management
- Category management
- Brand management
- Unit of measurement management
- Warehouse management
- Supplier management
- Basic customer management
- Basic inventory stock tracking
- Manual stock adjustment
- Inventory movement history
- Low-stock alerts
- Audit logging for important actions

Phase 1 should allow a business to create products, assign them to categories/brands/units, create warehouses, record stock manually through adjustments, track stock quantity, view movement history, and identify low-stock or out-of-stock items.

---

# Important Implementation Rules

## Do Not Implement Yet

Do not implement these in Phase 1:

- Purchase orders
- Sales orders
- Stock reservation
- Warehouse transfers
- Batch tracking
- Lot tracking
- Serial number tracking
- Expiry tracking
- Barcode scanning
- QR generation
- Cycle counting
- Customer returns
- Supplier returns
- Advanced reports
- POS integration
- E-commerce integration
- Accounting integration
- Mobile app
- AI forecasting
- Multi-company support

However, structure the database and code so these can be added later.

---

# Phase 1 Modules

## 1. Authentication and User Management

Implement secure authentication.

Users must be able to:

- Log in
- Log out
- View their profile
- Update their profile
- Change password

Admins must be able to:

- View users
- Create users
- Edit users
- Deactivate users
- Assign user role
- Assign warehouse access

## Required Roles

Create these roles:

### Super Admin

Can access everything.

### Admin / Manager

Can manage:

- Dashboard
- Products
- Categories
- Brands
- Units
- Warehouses
- Suppliers
- Customers
- Inventory
- Stock adjustments
- Movement history

Cannot manage:

- Super Admin users
- Critical system settings unless allowed

### Warehouse Staff

Can manage:

- Assigned warehouse inventory
- Stock adjustments if permitted
- Movement history for assigned warehouse

Cannot manage:

- Users
- Roles
- System settings

### Viewer / Auditor

Can only view:

- Dashboard
- Products
- Inventory
- Movement history
- Audit logs if permitted

Cannot create, update, or delete records.

## Permission Requirements

Use role-based access control.

Every protected action must check permissions on the backend, not only on the frontend.

Example permissions:

- view_dashboard
- view_users
- create_users
- update_users
- deactivate_users
- view_products
- create_products
- update_products
- deactivate_products
- view_categories
- manage_categories
- view_brands
- manage_brands
- view_units
- manage_units
- view_warehouses
- manage_warehouses
- view_suppliers
- manage_suppliers
- view_customers
- manage_customers
- view_inventory
- adjust_inventory
- view_inventory_movements
- view_audit_logs

## Acceptance Criteria

- Unauthorized users cannot access restricted pages.
- Unauthorized users cannot perform restricted backend actions.
- Deactivated users cannot log in.
- Warehouse Staff can only access assigned warehouse data.
- Role and permission logic is reusable for future modules.

---

# 2. Dashboard

Create a dashboard page that gives a clear inventory overview.

## Dashboard Cards

Show:

- Total products
- Total active products
- Total SKUs
- Total categories
- Total brands
- Total warehouses
- Total suppliers
- Total customers
- Total stock quantity
- Total stock value
- Low-stock items
- Out-of-stock items

## Dashboard Tables or Sections

Show:

- Recent inventory movements
- Low-stock products
- Out-of-stock products
- Recently added products

## Filters

Allow dashboard filtering by:

- Warehouse
- Category
- Brand

## Acceptance Criteria

- Dashboard data respects user warehouse access.
- Low-stock count is based on product reorder point.
- Out-of-stock count is based on zero available stock.
- Recent movements show the latest stock-impacting transactions.
- Dashboard should not be slow when records increase.

---

# 3. Product Management

Create a Product module.

## Product Fields

Each product must have:

- Product name
- SKU
- Barcode value, optional
- Category
- Brand, optional
- Unit of measurement
- Description, optional
- Cost price
- Selling price
- Reorder point
- Reorder quantity
- Minimum stock level, optional
- Maximum stock level, optional
- Product image, optional
- Status: Active, Inactive, Discontinued

## Product List Page

The product list must include:

- Search
- Filter by category
- Filter by brand
- Filter by status
- Pagination
- Sort by name, SKU, category, status, created date
- Product status badge
- Current total stock quantity
- Low-stock indicator

## Product Detail Page

The product detail page must show:

- Product information
- Current stock by warehouse
- Total stock on hand
- Recent inventory movements
- Created date
- Updated date

## Product Create/Edit Form

The form must include validation.

## Validation Rules

- Product name is required.
- SKU is required.
- SKU must be unique.
- Barcode must be unique if provided.
- Category is required.
- Unit of measurement is required.
- Cost price cannot be negative.
- Selling price cannot be negative.
- Reorder point cannot be negative.
- Reorder quantity cannot be negative.
- Inactive or discontinued products should not be selectable in stock adjustment forms unless explicitly allowed.

## Acceptance Criteria

- Duplicate SKU cannot be saved.
- Product stock cannot be edited directly from the product form.
- Stock must only change through inventory adjustment.
- Every product create, update, deactivate, or status change is logged in the audit log.
- Product list remains readable and responsive.

---

# 4. Category Management

Create a Category module.

## Category Fields

- Name
- Parent category, optional
- Description, optional
- Status: Active or Inactive

## Features

Users with permission can:

- Create category
- Edit category
- Deactivate category
- View category list
- Search categories
- Filter by status

## Validation Rules

- Category name is required.
- Category name must be unique.
- A category assigned to products cannot be permanently deleted.
- Inactive categories should not appear when creating new products.

## Acceptance Criteria

- Categories can be reused across products.
- Category status affects product forms.
- Category changes are logged in the audit log.

---

# 5. Brand Management

Create a Brand module.

## Brand Fields

- Name
- Description, optional
- Status: Active or Inactive

## Features

Users with permission can:

- Create brand
- Edit brand
- Deactivate brand
- View brand list
- Search brands
- Filter by status

## Validation Rules

- Brand name is required.
- Brand name must be unique.
- A brand assigned to products cannot be permanently deleted.
- Inactive brands should not appear when creating new products.

## Acceptance Criteria

- Brands can be assigned to products.
- Brand status affects product forms.
- Brand changes are logged in the audit log.

---

# 6. Unit of Measurement Management

Create a Unit module.

## Unit Fields

- Unit name
- Abbreviation
- Description, optional
- Status: Active or Inactive

Example units:

- Piece / pcs
- Box / box
- Case / case
- Kilogram / kg
- Gram / g
- Liter / L
- Meter / m

## Phase 1 Scope

Only implement basic units.

Do not implement unit conversion yet, but design the structure so conversion can be added later.

## Validation Rules

- Unit name is required.
- Unit abbreviation is required.
- Unit name must be unique.
- Unit abbreviation must be unique.
- Units assigned to products cannot be permanently deleted.
- Inactive units should not appear when creating new products.

## Acceptance Criteria

- Products must be assigned a unit.
- Unit changes are logged.
- Unit module is ready for future conversion support.

---

# 7. Warehouse Management

Create a Warehouse module.

## Warehouse Fields

- Warehouse name
- Warehouse code
- Address, optional
- Contact person, optional
- Contact number, optional
- Status: Active or Inactive

## Features

Users with permission can:

- Create warehouse
- Edit warehouse
- Deactivate warehouse
- View warehouse list
- Search warehouses
- Filter by status
- View warehouse inventory

## Warehouse Inventory Page

Show:

- Products in the warehouse
- SKU
- Category
- Brand
- Quantity on hand
- Reorder point
- Stock status: In Stock, Low Stock, Out of Stock

## Validation Rules

- Warehouse name is required.
- Warehouse code is required.
- Warehouse code must be unique.
- Inactive warehouses cannot be used in new stock adjustments.
- Warehouse with stock cannot be permanently deleted.

## Acceptance Criteria

- Inventory is separated by warehouse.
- Warehouse Staff can only access assigned warehouses.
- Warehouse inventory accurately reflects stock adjustments.
- Warehouse changes are logged.

---

# 8. Supplier Management

Create a Supplier module.

## Supplier Fields

- Supplier name
- Supplier code, optional but recommended
- Contact person, optional
- Email, optional
- Phone number, optional
- Address, optional
- Payment terms, optional
- Lead time in days, optional
- Status: Active or Inactive
- Notes, optional

## Features

Users with permission can:

- Create supplier
- Edit supplier
- Deactivate supplier
- View supplier list
- Search suppliers
- Filter by status
- View supplier profile

## Supplier Profile

Show:

- Supplier details
- Products linked to this supplier, if supported in Phase 1
- Created date
- Updated date

## Validation Rules

- Supplier name is required.
- Supplier email must be valid if provided.
- Supplier code must be unique if provided.
- Inactive suppliers should not appear in future purchase workflows.

## Acceptance Criteria

- Supplier records can be managed.
- Supplier module is ready for purchase order integration in Phase 2.
- Supplier changes are logged.

---

# 9. Customer Management

Create a basic Customer module.

## Customer Fields

- Customer name
- Customer code, optional
- Contact person, optional
- Email, optional
- Phone number, optional
- Billing address, optional
- Shipping address, optional
- Status: Active or Inactive
- Notes, optional

## Features

Users with permission can:

- Create customer
- Edit customer
- Deactivate customer
- View customer list
- Search customers
- Filter by status
- View customer profile

## Validation Rules

- Customer name is required.
- Customer email must be valid if provided.
- Customer code must be unique if provided.
- Inactive customers should not appear in future sales workflows.

## Acceptance Criteria

- Customer records can be managed.
- Customer module is ready for sales order integration in Phase 2.
- Customer changes are logged.

---

# 10. Inventory Stock Management

Create the core inventory stock system.

## Inventory Record

Each inventory stock record must track:

- Product
- Warehouse
- Quantity on hand
- Available quantity
- Average cost, optional for Phase 1
- Last movement date

## Phase 1 Stock Formula

Since stock reservation is not yet implemented:

Available Quantity = Quantity on Hand

## Inventory List Page

Show:

- Product name
- SKU
- Category
- Brand
- Warehouse
- Quantity on hand
- Available quantity
- Reorder point
- Stock status
- Last movement date

## Stock Status Logic

Use:

- Out of Stock: quantity on hand is 0
- Low Stock: quantity on hand is greater than 0 and less than or equal to reorder point
- In Stock: quantity on hand is greater than reorder point

## Features

Users with permission can:

- View inventory by warehouse
- View inventory by product
- Search by product name or SKU
- Filter by warehouse
- Filter by category
- Filter by brand
- Filter by stock status
- Export inventory list as CSV, optional for Phase 1

## Acceptance Criteria

- Inventory quantity cannot be edited directly.
- Inventory changes only through stock adjustment.
- Inventory values update immediately after posted adjustment.
- Inventory respects warehouse permissions.
- Low-stock and out-of-stock statuses are accurate.

---

# 11. Manual Stock Adjustment

Create a Stock Adjustment module.

This is the only stock-changing workflow in Phase 1.

## Adjustment Types

Support:

- Opening Balance
- Stock Increase
- Stock Decrease
- Damage
- Loss
- Found Stock
- Correction
- Expired Stock

## Adjustment Fields

- Adjustment number
- Warehouse
- Product
- Adjustment type
- Quantity
- Direction: Increase or Decrease
- Reason
- Notes, optional
- Status
- Created by
- Posted by
- Posted date

## Adjustment Statuses

Use:

- Draft
- Posted
- Cancelled

## Behavior

- Draft adjustments do not affect stock.
- Posted adjustments affect stock.
- Cancelled adjustments do not affect stock.
- Posted adjustments cannot be edited.
- Posted adjustments cannot be deleted.
- To correct a posted adjustment, users must create another adjustment.

## Validation Rules

- Warehouse is required.
- Product is required.
- Quantity is required.
- Quantity must be greater than zero.
- Adjustment type is required.
- Reason is required.
- Decrease adjustment cannot make stock negative unless negative inventory is allowed in system settings.
- Inactive warehouses cannot be selected.
- Inactive products cannot be selected.

## Acceptance Criteria

- Creating a draft adjustment does not change stock.
- Posting an increase adjustment increases stock.
- Posting a decrease adjustment decreases stock.
- Posting an adjustment creates inventory movement history.
- Posted adjustments are locked.
- Adjustment numbers are unique.
- Stock cannot become negative unless allowed by setting.
- Adjustment actions are logged.

---

# 12. Inventory Movement History

Create an Inventory Movement module.

Every posted stock adjustment must create a movement record.

## Movement Types for Phase 1

- Opening Balance
- Stock Increase
- Stock Decrease
- Damage
- Loss
- Found Stock
- Correction
- Expired Stock

## Movement Fields

- Movement number
- Product
- SKU
- Warehouse
- Quantity before
- Quantity changed
- Quantity after
- Movement type
- Reference number
- Reference type
- Performed by
- Date and time
- Reason
- Notes

## Movement List Page

Show:

- Movement number
- Date
- Product
- SKU
- Warehouse
- Movement type
- Quantity before
- Quantity changed
- Quantity after
- Performed by
- Reference number

## Filters

Allow filtering by:

- Date range
- Product
- SKU
- Warehouse
- Movement type
- User

## Acceptance Criteria

- Movement logs cannot be edited.
- Movement logs cannot be deleted by normal users.
- Every posted stock adjustment creates one movement log.
- Movement logs show correct before and after quantity.
- Users can trace all stock changes.

---

# 13. Low Stock and Out-of-Stock Alerts

Implement basic inventory alerts.

## Alert Rules

A product should be marked:

- Out of Stock when quantity on hand is 0
- Low Stock when quantity on hand is greater than 0 and less than or equal to reorder point
- In Stock when quantity on hand is greater than reorder point

## Alert Locations

Show alerts in:

- Dashboard
- Inventory list
- Product detail page
- Warehouse inventory page

## Optional In-App Notification

If the project already has a notification system, create in-app notifications when:

- Product becomes low stock
- Product becomes out of stock

If notification system does not exist yet, skip in-app notification and only show visual alerts.

## Acceptance Criteria

- Low-stock products are visually marked.
- Out-of-stock products are visually marked.
- Alerts respect warehouse-specific stock.
- Dashboard count matches inventory list count.

---

# 14. Audit Logs

Create an Audit Log module.

## Actions to Log

Log these actions:

- User created
- User updated
- User deactivated
- Product created
- Product updated
- Product status changed
- Category created
- Category updated
- Category deactivated
- Brand created
- Brand updated
- Brand deactivated
- Unit created
- Unit updated
- Unit deactivated
- Warehouse created
- Warehouse updated
- Warehouse deactivated
- Supplier created
- Supplier updated
- Supplier deactivated
- Customer created
- Customer updated
- Customer deactivated
- Stock adjustment created
- Stock adjustment posted
- Stock adjustment cancelled

## Audit Log Fields

- User
- Action
- Module
- Record ID
- Record label
- Old values
- New values
- IP address
- User agent
- Date and time

## Audit Log Page

Only authorized users can view audit logs.

Allow filtering by:

- Date range
- User
- Module
- Action

## Acceptance Criteria

- Critical actions are logged.
- Audit logs cannot be edited.
- Audit logs cannot be deleted by normal users.
- Audit log page respects permissions.

---

# 15. System Settings for Phase 1

Create basic settings.

## Settings

- Company name
- Company logo, optional
- Currency
- Time zone
- Date format
- Allow negative inventory: true or false
- Low-stock alert enabled: true or false
- Default reorder point, optional

## Acceptance Criteria

- Only Super Admin or permitted Admin can update settings.
- Negative inventory setting affects stock adjustment validation.
- Settings changes are logged.

---

# Suggested Phase 1 Database Tables

Create or update database structure for these entities:

- users
- roles
- permissions
- role_permissions
- user_warehouses
- products
- categories
- brands
- units
- warehouses
- suppliers
- customers
- inventory_stocks
- stock_adjustments
- stock_adjustment_items, optional if multiple adjustment lines are supported
- inventory_movements
- audit_logs
- system_settings

## Entity Notes

### products

Must not store editable stock quantity directly as the source of truth. Stock is tracked through inventory_stocks and inventory_movements.

### inventory_stocks

Represents current stock per product and warehouse.

Unique key should be:

- product_id
- warehouse_id

### inventory_movements

Immutable stock movement history.

### stock_adjustments

Represents manual stock correction workflow.

### audit_logs

Stores non-stock system activity and important business actions.

---

# UI Requirements

Create a clean professional inventory management UI.

## Layout

Use:

- Sidebar navigation
- Topbar
- Page headers
- Breadcrumbs where helpful
- Data tables
- Search bars
- Filters
- Status badges
- Form modals or dedicated form pages
- Confirmation dialogs
- Empty states
- Loading states
- Error states

## Sidebar Menu

Include:

- Dashboard
- Products
- Inventory
- Stock Adjustments
- Movement History
- Warehouses
- Suppliers
- Customers
- Categories
- Brands
- Units
- Users
- Audit Logs
- Settings

Only show menu items the user has permission to access.

## Design Requirements

- Match the existing application design.
- Do not introduce a completely different visual style.
- Use consistent spacing, typography, cards, buttons, badges, and forms.
- Use clear status colors for Active, Inactive, Low Stock, Out of Stock, Posted, Draft, and Cancelled.
- Make tables readable and responsive.
- Use confirmation modals for destructive or irreversible actions.
- Do not overdesign.
- Prioritize usability for daily inventory operations.

---

# Backend Requirements

## Validation

All forms must have backend validation.

Do not rely only on frontend validation.

## Authorization

Every protected backend route/action must check permissions.

## Transactions

Use database transactions for stock-impacting operations.

Posting a stock adjustment must be atomic:

1. Validate adjustment.
2. Lock or safely retrieve current inventory stock.
3. Calculate new quantity.
4. Update inventory stock.
5. Create inventory movement.
6. Mark adjustment as posted.
7. Create audit log.

If any step fails, rollback the entire transaction.

## Data Integrity

- Use unique constraints for SKU, barcode, warehouse code, category name, brand name, and unit abbreviation where applicable.
- Use foreign keys.
- Use soft deletes or status-based deactivation for important records.
- Do not delete historical stock data.

## Performance

- Paginate all list pages.
- Add indexes for frequently searched fields.
- Avoid loading unnecessary relationships.
- Use eager loading where needed.
- Keep dashboard queries optimized.

---

# Frontend Requirements

## Forms

All create/edit forms must show:

- Required field indicators
- Inline validation errors
- Loading state while saving
- Success message after save
- Error message if save fails

## Tables

All major tables must support:

- Search
- Filter
- Pagination
- Sort where useful
- Empty state

## Confirmation Dialogs

Show confirmation before:

- Deactivating records
- Cancelling stock adjustments
- Posting stock adjustments
- Changing critical settings

## User Experience

- After creating a record, redirect to detail page or list page with success message.
- After posting adjustment, show updated stock and movement record.
- Prevent double submission.
- Keep navigation consistent.

---

# Phase 1 User Flows

Implement and verify these flows.

## Flow 1: Create Product

Actor: Admin / Manager

Steps:

1. User opens Products.
2. User clicks Create Product.
3. User enters product details.
4. User saves the form.
5. System validates required fields and uniqueness.
6. System creates the product.
7. System logs the action.
8. Product appears in product list.

Expected result:

- Product is created with zero stock.

Error cases:

- Duplicate SKU
- Missing required fields
- Negative prices

---

## Flow 2: Create Warehouse

Actor: Super Admin or Admin

Steps:

1. User opens Warehouses.
2. User clicks Create Warehouse.
3. User enters warehouse details.
4. User saves.
5. System validates warehouse code uniqueness.
6. System creates warehouse.
7. System logs the action.

Expected result:

- Warehouse is available for stock adjustment.

---

## Flow 3: Add Opening Stock

Actor: Admin / Manager or Warehouse Staff with permission

Steps:

1. User opens Stock Adjustments.
2. User clicks Create Adjustment.
3. User selects Opening Balance.
4. User selects warehouse and product.
5. User enters quantity.
6. User enters reason.
7. User saves as draft or posts immediately.
8. If posted, system updates inventory stock.
9. System creates movement history.
10. System logs action.

Expected result:

- Product stock increases in selected warehouse.

Error cases:

- Product inactive
- Warehouse inactive
- Quantity is zero or negative

---

## Flow 4: Decrease Stock Due to Damage

Actor: Warehouse Staff with permission

Steps:

1. User opens Stock Adjustments.
2. User creates adjustment.
3. User selects Damage as adjustment type.
4. User selects product and warehouse.
5. User enters decrease quantity.
6. User enters reason.
7. User posts adjustment.
8. System checks available stock.
9. System decreases inventory.
10. System creates movement history.

Expected result:

- Stock decreases.
- Movement history records damage.

Error cases:

- Decrease quantity exceeds current stock.
- Reason is missing.

---

## Flow 5: View Inventory

Actor: Any authorized user

Steps:

1. User opens Inventory.
2. User searches or filters by warehouse, category, brand, or stock status.
3. User views quantity on hand and stock status.

Expected result:

- Inventory data is accurate and permission-filtered.

---

## Flow 6: View Movement History

Actor: Admin, Manager, Warehouse Staff, or Auditor

Steps:

1. User opens Movement History.
2. User filters by product, warehouse, movement type, user, or date.
3. User views movement details.

Expected result:

- User can trace all stock changes.

---

# Testing Requirements

Create tests for important Phase 1 behavior.

## Required Test Coverage

Include tests for:

- Authentication access
- Role-based permissions
- Product creation validation
- SKU uniqueness
- Barcode uniqueness
- Category creation
- Brand creation
- Unit creation
- Warehouse creation
- Warehouse access restriction
- Supplier creation
- Customer creation
- Stock adjustment draft behavior
- Stock adjustment posting behavior
- Stock increase
- Stock decrease
- Prevent negative stock when disabled
- Allow negative stock when enabled
- Inventory movement creation
- Inventory quantity calculation
- Low-stock detection
- Out-of-stock detection
- Audit log creation

## Critical Test Cases

- A draft adjustment should not affect stock.
- A posted increase adjustment should increase stock.
- A posted decrease adjustment should decrease stock.
- A posted adjustment should create movement history.
- A posted adjustment cannot be edited.
- A Warehouse Staff user cannot access unassigned warehouse inventory.
- A Viewer cannot create or edit records.
- Duplicate SKU should fail validation.
- Low-stock alert should appear when quantity is less than or equal to reorder point.

---

# Deliverables

Codex must create:

- Database migrations
- Models
- Relationships
- Seeders for roles, permissions, default units, and default settings
- Controllers or backend actions
- Form requests or validation classes
- Authorization policies or gates
- Frontend pages/components
- Sidebar navigation updates
- Dashboard page
- Product module
- Category module
- Brand module
- Unit module
- Warehouse module
- Supplier module
- Customer module
- Inventory module
- Stock Adjustment module
- Movement History module
- Audit Log module
- Settings module
- Tests for critical workflows

---

# Final Instruction

Implement Phase 1 only.

Keep the code clean, modular, and scalable.

Do not hardcode business logic in the frontend.

Do not allow direct stock editing.

All stock changes must go through stock adjustments and must create inventory movement records.

Respect permissions on both frontend and backend.

Use database transactions for stock updates.

Match the existing application design.

After implementation, provide a concise summary of:

- What was created
- Files changed
- How to test the Phase 1 workflow
- Any assumptions made
- Recommended next steps for Phase 2