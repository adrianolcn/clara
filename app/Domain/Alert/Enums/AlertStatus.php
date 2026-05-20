<?php

namespace App\Domain\Alert\Enums;

enum AlertStatus: string
{
    case Open = 'open';
    case Monitoring = 'monitoring';
    case Resolved = 'resolved';

    public function label(): string
    {
        return match ($this) {
            self::Open => 'Ativo',
            self::Monitoring => 'Em monitoramento',
            self::Resolved => 'Resolvido',
        };
    }
}
