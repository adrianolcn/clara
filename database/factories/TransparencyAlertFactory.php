<?php

namespace Database\Factories;

use App\Domain\Alert\Enums\AlertSeverity;
use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Alert\Enums\AlertType;
use App\Domain\Alert\Models\TransparencyAlert;
use App\Domain\Municipality\Models\Municipality;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<TransparencyAlert>
 */
class TransparencyAlertFactory extends Factory
{
    protected $model = TransparencyAlert::class;

    public function definition(): array
    {
        $type = $this->faker->randomElement(AlertType::cases());

        return [
            'municipality_id' => Municipality::factory(),
            'title' => 'Alerta de transparência',
            'description' => $this->faker->sentence(14),
            'severity' => $this->faker->randomElement(AlertSeverity::cases()),
            'type' => $type,
            'status' => $this->faker->randomElement(AlertStatus::cases()),
            'detected_at' => $this->faker->dateTimeBetween('-45 days', 'now'),
        ];
    }
}
