<?php

namespace App\Infrastructure\Jobs;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SyncMunicipalityTransparencyData implements ShouldQueue
{
    use Queueable;

    public function handle(): void
    {
        // Placeholder intencional para futuras coletas automatizadas.
    }
}
