<?php

namespace Database\Factories;

use App\Domain\Expense\Enums\ExpenseCategory;
use App\Domain\Expense\Models\Expense;
use App\Domain\Municipality\Models\Municipality;
use App\Domain\Supplier\Models\Supplier;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Expense>
 */
class ExpenseFactory extends Factory
{
    protected $model = Expense::class;

    public function definition(): array
    {
        return [
            'municipality_id' => Municipality::factory(),
            'supplier_id' => Supplier::factory(),
            'description' => $this->faker->sentence(6),
            'category' => $this->faker->randomElement(ExpenseCategory::cases()),
            'amount' => $this->faker->randomFloat(2, 8_000, 180_000),
            'spent_at' => $this->faker->dateTimeBetween('-10 months', 'now'),
            'source' => 'Portal Transparencia Simulado',
        ];
    }
}
