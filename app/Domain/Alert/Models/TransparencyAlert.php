<?php

namespace App\Domain\Alert\Models;

use App\Domain\Alert\Enums\AlertSeverity;
use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Alert\Enums\AlertType;
use App\Domain\Municipality\Models\Municipality;
use Database\Factories\TransparencyAlertFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['municipality_id', 'title', 'description', 'severity', 'type', 'status', 'detected_at'])]
class TransparencyAlert extends Model
{
    /** @use HasFactory<TransparencyAlertFactory> */
    use HasFactory;

    protected static function newFactory(): Factory
    {
        return TransparencyAlertFactory::new();
    }

    public function municipality(): BelongsTo
    {
        return $this->belongsTo(Municipality::class);
    }

    protected function casts(): array
    {
        return [
            'severity' => AlertSeverity::class,
            'status' => AlertStatus::class,
            'type' => AlertType::class,
            'detected_at' => 'datetime',
        ];
    }
}
