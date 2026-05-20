<?php

namespace App\Domain\Alert\Enums;

enum AlertSeverity: string
{
    case Low = 'low';
    case Medium = 'medium';
    case High = 'high';
    case Critical = 'critical';

    public function label(): string
    {
        return match ($this) {
            self::Low => 'Baixa',
            self::Medium => 'Moderada',
            self::High => 'Alta',
            self::Critical => 'Critica',
        };
    }
}
