<?php

namespace App\Domain\Contract\Models;

use App\Domain\Contract\Enums\ContractStatus;
use App\Domain\Municipality\Models\Municipality;
use App\Domain\Supplier\Models\Supplier;
use Database\Factories\ContractFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['municipality_id', 'supplier_id', 'contract_number', 'object', 'amount', 'started_at', 'ended_at', 'status'])]
class Contract extends Model
{
    /** @use HasFactory<ContractFactory> */
    use HasFactory;

    protected static function newFactory(): Factory
    {
        return ContractFactory::new();
    }

    public function municipality(): BelongsTo
    {
        return $this->belongsTo(Municipality::class);
    }

    public function supplier(): BelongsTo
    {
        return $this->belongsTo(Supplier::class);
    }

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'started_at' => 'date',
            'ended_at' => 'date',
            'status' => ContractStatus::class,
        ];
    }
}
