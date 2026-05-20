<?php

namespace Tests\Unit;

use App\Application\Dashboard\DashboardService;
use App\Domain\Alert\Enums\AlertSeverity;
use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Alert\Enums\AlertType;
use App\Domain\Alert\Models\TransparencyAlert;
use App\Domain\Contract\Models\Contract;
use App\Domain\Expense\Enums\ExpenseCategory;
use App\Domain\Expense\Models\Expense;
use App\Domain\Municipality\Models\Municipality;
use App\Domain\Supplier\Models\Supplier;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_dashboard_service_returns_coherent_totals(): void
    {
        $municipality = Municipality::factory()->create();
        $supplier = Supplier::factory()->create();

        Expense::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
            'category' => ExpenseCategory::Health,
            'amount' => 120000,
        ]);

        Expense::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
            'category' => ExpenseCategory::Education,
            'amount' => 80000,
        ]);

        Contract::factory()->for($municipality, 'municipality')->for($supplier, 'supplier')->create([
            'amount' => 350000,
        ]);

        TransparencyAlert::factory()->for($municipality, 'municipality')->create([
            'severity' => AlertSeverity::Medium,
            'status' => AlertStatus::Open,
            'type' => AlertType::CategoryGrowth,
        ]);

        $dashboard = app(DashboardService::class)->build($municipality);

        $this->assertSame(200000.0, $dashboard['summary']['total_expenses']);
        $this->assertSame(350000.0, $dashboard['summary']['total_contracts']);
        $this->assertSame(1, $dashboard['summary']['supplier_count']);
        $this->assertSame(1, $dashboard['summary']['active_alerts']);
        $this->assertCount(2, $dashboard['expenses_by_category']);
    }
}
