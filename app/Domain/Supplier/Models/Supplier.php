<?php

namespace App\Domain\Supplier\Models;

use App\Domain\Contract\Models\Contract;
use App\Domain\Expense\Models\Expense;
use App\Domain\Supplier\Enums\DocumentType;
use Database\Factories\SupplierFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'document', 'document_type'])]
class Supplier extends Model
{
    /** @use HasFactory<SupplierFactory> */
    use HasFactory;

    protected static function newFactory(): Factory
    {
        return SupplierFactory::new();
    }

    public function expenses(): HasMany
    {
        return $this->hasMany(Expense::class);
    }

    public function contracts(): HasMany
    {
        return $this->hasMany(Contract::class);
    }

    protected function casts(): array
    {
        return [
            'document_type' => DocumentType::class,
        ];
    }
}
