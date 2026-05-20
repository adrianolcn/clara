<?php

namespace App\Domain\Municipality\Models;

use App\Domain\Alert\Models\TransparencyAlert;
use App\Domain\Contract\Models\Contract;
use App\Domain\Expense\Models\Expense;
use Database\Factories\MunicipalityFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'state', 'ibge_code', 'population'])]
class Municipality extends Model
{
    /** @use HasFactory<MunicipalityFactory> */
    use HasFactory;

    protected static function newFactory(): Factory
    {
        return MunicipalityFactory::new();
    }

    public function expenses(): HasMany
    {
        return $this->hasMany(Expense::class);
    }

    public function contracts(): HasMany
    {
        return $this->hasMany(Contract::class);
    }

    public function transparencyAlerts(): HasMany
    {
        return $this->hasMany(TransparencyAlert::class);
    }

    protected function casts(): array
    {
        return [
            'population' => 'integer',
        ];
    }
}
