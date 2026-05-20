<?php

namespace App\Domain\Supplier\Enums;

enum DocumentType: string
{
    case Cnpj = 'cnpj';
    case Association = 'association';
    case Cooperative = 'cooperative';

    public function label(): string
    {
        return match ($this) {
            self::Cnpj => 'CNPJ institucional',
            self::Association => 'Associacao civil',
            self::Cooperative => 'Cooperativa',
        };
    }
}
