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

class MunicipalityDetailTest extends TestCase
{
    use RefreshDatabase;

    public function test_municipality_detail_page_loads_deeper_analysis(): void
    {
        $municipality = Municipality::factory()->create(['name' => 'Vale do Clara']);
        $supplier = Supplier::factory()->create(['name' => 'Cooperativa Horizonte Cidada']);

        Expense::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
            'category' => ExpenseCategory::Health,
            'amount' => 88000,
        ]);

        Contract::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
            'status' => ContractStatus::Active,
            'amount' => 190000,
        ]);

        TransparencyAlert::factory()->for($municipality, 'municipality')->create([
            'severity' => AlertSeverity::Medium,
            'status' => AlertStatus::Monitoring,
            'type' => AlertType::CategoryGrowth,
        ]);

        $this->get(route('municipalities.show', $municipality))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('municipalities/show')
                ->where('municipality.name', 'Vale do Clara')
                ->has('dashboard.detail')
                ->has('dashboard.detail.top_suppliers', 1)
                ->has('dashboard.detail.active_contracts', 1)
                ->has('dashboard.recent_alerts', 1));
    }
}
