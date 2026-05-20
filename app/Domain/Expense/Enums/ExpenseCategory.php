<?php

namespace App\Domain\Expense\Enums;

enum ExpenseCategory: string
{
    case Health = 'health';
    case Education = 'education';
    case SocialAssistance = 'social_assistance';
    case Infrastructure = 'infrastructure';
    case Administration = 'administration';

    public function label(): string
    {
        return match ($this) {
            self::Health => 'Saude',
            self::Education => 'Educacao',
            self::SocialAssistance => 'Assistencia social',
            self::Infrastructure => 'Infraestrutura',
            self::Administration => 'Administracao',
        };
    }
}
