<?php

namespace Tests\Feature;

use App\Domain\Expense\Models\Expense;
use App\Domain\Municipality\Models\Municipality;
use App\Domain\Supplier\Models\Supplier;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExpenseRelationshipTest extends TestCase
{
    use RefreshDatabase;

    public function test_expense_can_be_created_with_valid_relationships(): void
    {
        $municipality = Municipality::factory()->create();
        $supplier = Supplier::factory()->create();

        $expense = Expense::factory()
            ->for($municipality, 'municipality')
            ->for($supplier, 'supplier')
            ->create();

        $expense->refresh();

        $this->assertSame($municipality->id, $expense->municipality->id);
        $this->assertSame($supplier->id, $expense->supplier->id);
        $this->assertDatabaseHas('expenses', [
            'id' => $expense->id,
            'municipality_id' => $municipality->id,
            'supplier_id' => $supplier->id,
        ]);
    }
}
