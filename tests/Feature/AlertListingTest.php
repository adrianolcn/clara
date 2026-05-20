<?php

namespace Tests\Feature;

use App\Domain\Alert\Enums\AlertSeverity;
use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Alert\Enums\AlertType;
use App\Domain\Alert\Models\TransparencyAlert;
use App\Domain\Municipality\Models\Municipality;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class AlertListingTest extends TestCase
{
    use RefreshDatabase;

    public function test_alert_listing_page_loads_alerts(): void
    {
        $municipality = Municipality::factory()->create();

        TransparencyAlert::factory()->for($municipality, 'municipality')->create([
            'title' => 'Alta concentracao em fornecedor local',
            'severity' => AlertSeverity::High,
            'status' => AlertStatus::Open,
            'type' => AlertType::SupplierConcentration,
        ]);

        $this->get(route('alerts.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('alerts/index')
                ->has('alerts.data', 1)
                ->where('alerts.data.0.title', 'Alta concentracao em fornecedor local'));
    }
}
