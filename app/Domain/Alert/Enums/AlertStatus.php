<?php

namespace App\Domain\Alert\Enums;

enum AlertStatus: string
{
    case Open = 'open';
    case Monitoring = 'monitoring';
    case Resolved = 'resolved';

    /**
     * Status que contam como alerta ativo: tudo que ainda nao foi resolvido.
     *
     * @return array<int, self>
     */
    public static function active(): array
    {
        return [self::Open, self::Monitoring];
    }

    public function label(): string
    {
        return match ($this) {
            self::Open => 'Ativo',
            self::Monitoring => 'Em monitoramento',
            self::Resolved => 'Resolvido',
        };
    }
}
