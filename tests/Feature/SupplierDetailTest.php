<?php

namespace Tests\Feature;

use App\Domain\Alert\Enums\AlertSeverity;
use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Alert\Enums\AlertType;
use App\Domain\Alert\Models\TransparencyAlert;
use App\Domain\Contract\Enums\ContractStatus;
use App\Domain\Contract\Models\Contract;
use App\Domain\Expense\Enums\ExpenseCategory;
use App\Domain\Expense\Models\Expense;
use App\Domain\Municipality\Models\Municipality;
use App\Domain\Supplier\Models\Supplier;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SupplierDetailTest extends TestCase
{
    use RefreshDatabase;

    public function test_supplier_detail_page_loads_with_civic_insights(): void
    {
        $municipality = Municipality::factory()->create(['name' => 'Clara do Norte']);
        $supplier = Supplier::factory()->create(['name' => 'Instituto Ponte Publica']);

        Expense::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
            'category' => ExpenseCategory::Education,
            'amount' => 95000,
        ]);

        Contract::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
            'status' => ContractStatus::Expiring,
            'ended_at' => now()->addDays(18),
        ]);

        TransparencyAlert::factory()->for($municipality, 'municipality')->create([
            'severity' => AlertSeverity::High,
            'status' => AlertStatus::Open,
            'type' => AlertType::SupplierConcentration,
        ]);

        $this->get(route('suppliers.show', $supplier))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('suppliers/show')
                ->where('supplier.name', 'Instituto Ponte Publica')
                ->has('insights.summary')
                ->has('insights.municipalities', 1)
                ->has('insights.contracts', 1)
                ->has('insights.alerts', 1));
    }
}
