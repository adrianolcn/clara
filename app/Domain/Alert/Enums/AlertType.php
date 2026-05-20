<?php

namespace App\Domain\Alert\Enums;

enum AlertType: string
{
    case SupplierConcentration = 'supplier_concentration';
    case CategoryGrowth = 'category_growth';
    case ContractExpiring = 'contract_expiring';
    case SupplierDominance = 'supplier_dominance';

    public function label(): string
    {
        return match ($this) {
            self::SupplierConcentration => 'Concentracao de fornecedores',
            self::CategoryGrowth => 'Crescimento por categoria',
            self::ContractExpiring => 'Contrato proximo do vencimento',
            self::SupplierDominance => 'Participacao elevada de fornecedor',
        };
    }
}
