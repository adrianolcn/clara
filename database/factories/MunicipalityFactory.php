<?php

namespace Database\Factories;

use App\Domain\Municipality\Models\Municipality;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Municipality>
 */
class MunicipalityFactory extends Factory
{
    protected $model = Municipality::class;

    public function definition(): array
    {
        return [
            'name' => $this->faker->unique()->city().' do Claro',
            'state' => 'BA',
            'ibge_code' => $this->faker->unique()->numerify('29#####'),
            'population' => $this->faker->numberBetween(18_000, 220_000),
        ];
    }
}
