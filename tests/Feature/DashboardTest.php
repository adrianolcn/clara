<?php

namespace Tests\Feature;

use App\Domain\Municipality\Models\Municipality;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_dashboard_loads_for_public_access(): void
    {
        Municipality::factory()->create();

        $this->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->has('municipalities')
                ->has('dashboard.summary')
                ->has('dashboard.expenses_by_category'));
    }
}
