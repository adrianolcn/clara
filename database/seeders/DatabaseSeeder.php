<?php

namespace Database\Seeders;

use App\Domain\Municipality\Models\Municipality;
use App\Models\User;
use Database\Seeders\Domain\MunicipalitySeeder;
use Database\Seeders\Domain\SupplierSeeder;
use Database\Seeders\Domain\TransparencyDataSeeder;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            MunicipalitySeeder::class,
            SupplierSeeder::class,
            TransparencyDataSeeder::class,
        ]);

        User::query()->updateOrCreate([
            'email' => 'dev@clara.local',
        ], [
            'name' => 'Clara Desenvolvimento',
            'password' => Hash::make('clara-dev-2026'),
            'email_verified_at' => now(),
        ]);
    }
}
