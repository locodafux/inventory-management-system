<?php

namespace Tests\Feature;

use App\Enums\ProductStatus;
use App\Enums\RecordStatus;
use App\Enums\UserStatus;
use App\Models\Category;
use App\Models\InventoryMovement;
use App\Models\InventoryStock;
use App\Models\Product;
use App\Models\Setting;
use App\Models\Unit;
use App\Models\User;
use App\Models\Warehouse;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class InventoryPhaseOneTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed();
    }

    public function test_inactive_user_cannot_log_in(): void
    {
        $user = User::factory()->create([
            'email' => 'inactive@example.com',
            'status' => UserStatus::Inactive,
        ]);

        $response = $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
        ]);

        $response->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_draft_adjustment_does_not_change_stock(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse, $product] = $this->seedInventoryPrerequisites();

        $response = $this->actingAs($admin)->post(route('stock-adjustments.store'), [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'type' => 'opening_balance',
            'quantity' => 10,
            'reason' => 'Initial stock count',
            'notes' => '',
            'status' => 'draft',
        ]);

        $response->assertRedirect(route('stock-adjustments.index'));
        $this->assertDatabaseCount('inventory_stocks', 0);
        $this->assertDatabaseCount('inventory_movements', 0);
    }

    public function test_posted_adjustment_creates_stock_and_movement(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse, $product] = $this->seedInventoryPrerequisites();

        $response = $this->actingAs($admin)->post(route('stock-adjustments.store'), [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'type' => 'opening_balance',
            'quantity' => 10,
            'reason' => 'Initial stock count',
            'notes' => '',
            'status' => 'posted',
        ]);

        $response->assertRedirect(route('stock-adjustments.index'));
        $this->assertDatabaseHas('inventory_stocks', [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => 10,
            'available_quantity' => 10,
        ]);
        $this->assertDatabaseCount('inventory_movements', 1);
    }

    public function test_warehouse_staff_cannot_view_unassigned_warehouse_inventory(): void
    {
        $staff = User::factory()->create();
        $staff->assignRole('warehouse-staff');

        [$assignedWarehouse, $product] = $this->seedInventoryPrerequisites();
        $otherWarehouse = Warehouse::create([
            'name' => 'Overflow Warehouse',
            'code' => 'WH-02',
            'status' => RecordStatus::Active,
        ]);

        $staff->warehouses()->sync([$assignedWarehouse->id]);

        InventoryStock::create([
            'warehouse_id' => $assignedWarehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => 3,
            'available_quantity' => 3,
        ]);

        InventoryStock::create([
            'warehouse_id' => $otherWarehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => 99,
            'available_quantity' => 99,
        ]);

        $response = $this->actingAs($staff)->get(route('inventory.index', [
            'warehouse_id' => $otherWarehouse->id,
        ]));

        $response->assertOk();
        $response->assertDontSee('99');
    }

    public function test_inactive_product_cannot_be_used_in_stock_adjustment(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse, $product] = $this->seedInventoryPrerequisites();
        $product->update(['status' => ProductStatus::Inactive]);

        $response = $this->actingAs($admin)->post(route('stock-adjustments.store'), [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'type' => 'opening_balance',
            'quantity' => 10,
            'reason' => 'Invalid adjustment',
            'status' => 'draft',
        ]);

        $response->assertSessionHasErrors('product_id');
    }

    public function test_inactive_warehouse_cannot_be_used_in_stock_adjustment(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse, $product] = $this->seedInventoryPrerequisites();
        $warehouse->update(['status' => RecordStatus::Inactive]);

        $response = $this->actingAs($admin)->post(route('stock-adjustments.store'), [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'type' => 'opening_balance',
            'quantity' => 10,
            'reason' => 'Invalid adjustment',
            'status' => 'draft',
        ]);

        $response->assertSessionHasErrors('warehouse_id');
    }

    public function test_admin_manager_cannot_assign_super_admin_role(): void
    {
        $manager = User::factory()->create();
        $manager->assignRole('admin-manager');

        $warehouse = Warehouse::create([
            'name' => 'Main Warehouse',
            'code' => 'WH-01',
            'status' => RecordStatus::Active,
        ]);

        $response = $this->actingAs($manager)->post(route('users.store'), [
            'name' => 'Blocked User',
            'email' => 'blocked@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'status' => 'active',
            'role' => 'super-admin',
            'warehouse_ids' => [$warehouse->id],
        ]);

        $response->assertSessionHasErrors('role');
    }

    public function test_product_index_exposes_total_stock_and_product_show_exposes_stock_rows(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse, $product] = $this->seedInventoryPrerequisites();

        InventoryStock::create([
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => 12,
            'available_quantity' => 12,
        ]);

        $this->actingAs($admin)
            ->get(route('products.index'))
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Products/Index')
                ->has('products.data.0', fn (AssertableInertia $productRow) => $productRow
                    ->where('total_stock_quantity', 12)
                    ->etc())
            );

        $this->actingAs($admin)
            ->get(route('products.show', $product))
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Products/Show')
                ->has('product.stocks', 1)
                ->where('product.total_stock_quantity', 12)
            );
    }

    public function test_posted_decrease_adjustment_reduces_stock(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse, $product] = $this->seedInventoryPrerequisites();

        InventoryStock::create([
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => 10,
            'available_quantity' => 10,
        ]);

        $response = $this->actingAs($admin)->post(route('stock-adjustments.store'), [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'type' => 'damage',
            'quantity' => 4,
            'reason' => 'Damaged stock',
            'notes' => '',
            'status' => 'posted',
        ]);

        $response->assertRedirect(route('stock-adjustments.index'));
        $this->assertDatabaseHas('inventory_stocks', [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => 6,
            'available_quantity' => 6,
        ]);
    }

    public function test_negative_inventory_is_blocked_when_setting_is_disabled(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse, $product] = $this->seedInventoryPrerequisites();

        InventoryStock::create([
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => 2,
            'available_quantity' => 2,
        ]);

        Setting::query()->where('key', 'allow_negative_inventory')->update([
            'value' => ['value' => false],
        ]);

        $this->withoutExceptionHandling();

        try {
            $this->actingAs($admin)->post(route('stock-adjustments.store'), [
                'warehouse_id' => $warehouse->id,
                'product_id' => $product->id,
                'type' => 'loss',
                'quantity' => 5,
                'reason' => 'Counted loss',
                'notes' => '',
                'status' => 'posted',
            ]);

            $this->fail('Expected negative inventory to be blocked.');
        } catch (\RuntimeException $exception) {
            $this->assertSame('This adjustment would make stock negative.', $exception->getMessage());
        }
    }

    public function test_negative_inventory_is_allowed_when_setting_is_enabled(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse, $product] = $this->seedInventoryPrerequisites();

        InventoryStock::create([
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => 2,
            'available_quantity' => 2,
        ]);

        Setting::query()->where('key', 'allow_negative_inventory')->update([
            'value' => ['value' => true],
        ]);

        $response = $this->actingAs($admin)->post(route('stock-adjustments.store'), [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'type' => 'loss',
            'quantity' => 5,
            'reason' => 'Approved write-off',
            'notes' => '',
            'status' => 'posted',
        ]);

        $response->assertRedirect(route('stock-adjustments.index'));
        $this->assertDatabaseHas('inventory_stocks', [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => -3,
            'available_quantity' => -3,
        ]);
    }

    public function test_low_stock_status_appears_in_inventory_view(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse, $product] = $this->seedInventoryPrerequisites();

        InventoryStock::create([
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'quantity_on_hand' => 5,
            'available_quantity' => 5,
        ]);

        $this->actingAs($admin)
            ->get(route('inventory.index'))
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Inventory/Index')
                ->has('inventory.data', 1)
                ->where('inventory.data.0.quantity_on_hand', '5.00')
                ->where('inventory.data.0.product.reorder_point', 5)
            );
    }

    public function test_product_creation_and_adjustment_posting_are_audited(): void
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin-manager');

        [$warehouse] = $this->seedInventoryPrerequisites();
        $category = Category::query()->first();
        $unit = Unit::query()->first();

        $this->actingAs($admin)->post(route('products.store'), [
            'category_id' => $category->id,
            'unit_id' => $unit->id,
            'name' => 'Audit Product',
            'sku' => 'AUDIT-001',
            'cost_price' => 12,
            'selling_price' => 18,
            'reorder_point' => 2,
            'reorder_quantity' => 4,
            'status' => 'active',
        ])->assertRedirect();

        $product = Product::query()->where('sku', 'AUDIT-001')->firstOrFail();

        $this->actingAs($admin)->post(route('stock-adjustments.store'), [
            'warehouse_id' => $warehouse->id,
            'product_id' => $product->id,
            'type' => 'opening_balance',
            'quantity' => 8,
            'reason' => 'Audit opening balance',
            'status' => 'posted',
        ])->assertRedirect();

        $this->assertDatabaseHas('audit_logs', [
            'module' => 'products',
            'action' => 'created',
            'record_id' => $product->id,
        ]);

        $this->assertDatabaseHas('audit_logs', [
            'module' => 'stock_adjustments',
            'action' => 'posted',
        ]);
    }

    private function seedInventoryPrerequisites(): array
    {
        $category = Category::create([
            'name' => 'Hardware',
            'status' => RecordStatus::Active,
        ]);

        $unit = Unit::query()->firstOrCreate(
            ['abbreviation' => 'pcx'],
            [
                'name' => 'Piece Custom',
                'status' => RecordStatus::Active,
            ],
        );

        $warehouse = Warehouse::create([
            'name' => 'Main Warehouse',
            'code' => 'WH-01',
            'status' => RecordStatus::Active,
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'unit_id' => $unit->id,
            'name' => 'Socket Set',
            'sku' => 'SKU-001',
            'cost_price' => 20,
            'selling_price' => 35,
            'reorder_point' => 5,
            'reorder_quantity' => 10,
            'status' => ProductStatus::Active,
        ]);

        return [$warehouse, $product];
    }
}
