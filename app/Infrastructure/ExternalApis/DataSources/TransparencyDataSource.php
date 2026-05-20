<?php

namespace App\Infrastructure\ExternalApis\DataSources;

interface TransparencyDataSource
{
    /**
     * @return array<int, array<string, mixed>>
     */
    public function fetchMunicipalExpenses(): array;
}
