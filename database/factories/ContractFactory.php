<?php

namespace Database\Factories;

use App\Domain\Contract\Enums\ContractStatus;
use App\Domain\Contract\Models\Contract;
use App\Domain\Municipality\Models\Municipality;
use App\Domain\Supplier\Models\Supplier;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Contract>
 */
class ContractFactory extends Factory
{
    protected $model = Contract::class;

    public function definition(): array
    {
        $startedAt = $this->faker->dateTimeBetween('-14 months', '-2 months');
        $endedAt = (clone $startedAt)->modify('+10 months');

        return [
            'municipality_id' => Municipality::factory(),
            'supplier_id' => Supplier::factory(),
            'contract_number' => 'CTR-'.$this->faker->unique()->numerify('####/2026'),
            'object' => $this->faker->sentence(8),
            'amount' => $this->faker->randomFloat(2, 45_000, 900_000),
            'started_at' => $startedAt,
            'ended_at' => $endedAt,
            'status' => $this->faker->randomElement(ContractStatus::cases()),
        ];
    }
}
