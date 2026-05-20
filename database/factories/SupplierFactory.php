<?php

namespace Database\Factories;

use App\Domain\Supplier\Enums\DocumentType;
use App\Domain\Supplier\Models\Supplier;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Supplier>
 */
class SupplierFactory extends Factory
{
    protected $model = Supplier::class;

    public function definition(): array
    {
        $documentType = $this->faker->randomElement(DocumentType::cases());

        return [
            'name' => $this->faker->unique()->company(),
            'document' => $this->faker->unique()->numerify('##.###.###/####-##'),
            'document_type' => $documentType,
        ];
    }
}
