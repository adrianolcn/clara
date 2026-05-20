<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('clara:sync-simulated', function () {
    $this->info('Ponto de extensao do Clara para futuras coletas automatizadas.');
})->purpose('Executa a rotina simulada de sincronizacao de dados publicos.');

Schedule::command('clara:sync-simulated')
    ->dailyAt('03:30')
    ->withoutOverlapping();
