<?php

namespace Database\Seeders\Domain;

use App\Domain\Municipality\Models\Municipality;
use Illuminate\Database\Seeder;

class MunicipalitySeeder extends Seeder
{
    public function run(): void
    {
        $municipalities = [
            ['name' => 'Santa Aurora do Sertao', 'state' => 'BA', 'ibge_code' => '2901101', 'population' => 48210],
            ['name' => 'Boa Esperanca das Veredas', 'state' => 'BA', 'ibge_code' => '2901102', 'population' => 73340],
            ['name' => 'Nova Luzia do Reconcavo', 'state' => 'BA', 'ibge_code' => '2901103', 'population' => 118920],
            ['name' => 'Vale do Jacuipe Verde', 'state' => 'BA', 'ibge_code' => '2901104', 'population' => 62980],
            ['name' => 'Porto do Dende Novo', 'state' => 'BA', 'ibge_code' => '2901105', 'population' => 91570],
            ['name' => 'Serra Clara da Bahia', 'state' => 'BA', 'ibge_code' => '2901106', 'population' => 144300],
        ];

        foreach ($municipalities as $municipality) {
            Municipality::query()->create($municipality);
        }
    }
}
