<?php

namespace App\Infrastructure\ExternalApis\DataSources;

class FakeMunicipalTransparencySource implements TransparencyDataSource
{
    public function fetchMunicipalExpenses(): array
    {
        return [
            [
                'source' => 'portal-transparencia-simulado',
                'description' => 'Fonte fake preparada para o primeiro ciclo de desenvolvimento.',
            ],
        ];
    }
}
