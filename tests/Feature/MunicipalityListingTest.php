<?php

namespace Tests\Feature;

use App\Application\Dashboard\DashboardService;
use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Alert\Models\TransparencyAlert;
use App\Domain\Municipality\Models\Municipality;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class MunicipalityListingTest extends TestCase
{
    use RefreshDatabase;

    public function test_listing_counts_the_same_active_alerts_as_the_dashboard(): void
    {
        $municipality = Municipality::factory()->create();

        foreach ([AlertStatus::Open, AlertStatus::Monitoring, AlertStatus::Resolved] as $status) {
            TransparencyAlert::factory()->for($municipality, 'municipality')->create(['status' => $status]);
        }

        $this->assertSame(2, app(DashboardService::class)->activeAlertsCount($municipality));

        $this->get(route('municipalities.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('municipalities/index')
                ->where('municipalities.data.0.active_alerts_count', 2));
    }
}
