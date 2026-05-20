<?php

namespace App\Domain\Contract\Enums;

enum ContractStatus: string
{
    case Active = 'active';
    case Expiring = 'expiring';
    case Closed = 'closed';

    public function label(): string
    {
        return match ($this) {
            self::Active => 'Ativo',
            self::Expiring => 'Proximo ao vencimento',
            self::Closed => 'Encerrado',
        };
    }
}
