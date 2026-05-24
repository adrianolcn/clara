<?php

namespace App\Http\Controllers\Public;

use App\Application\Transparency\TransparencyInsightService;
use App\Domain\Alert\Enums\AlertSeverity;
use App\Domain\Alert\Enums\AlertStatus;
use App\Domain\Alert\Models\TransparencyAlert;
use App\Http\Controllers\Controller;
use App\Http\Requests\Filters\AlertIndexRequest;
use Inertia\Inertia;
use Inertia\Response;

class AlertController extends Controller
{
    public function index(AlertIndexRequest $request, TransparencyInsightService $transparencyInsightService): Response
    {
        $filters = $request->validated();
        $searchTerm = isset($filters['search']) && $filters['search'] !== null
            ? '%'.mb_strtolower($filters['search']).'%'
            : null;

        $alerts = TransparencyAlert::query()
            ->with('municipality:id,name,state')
            ->when($filters['severity'] ?? null, fn ($builder, $severity) => $builder->where('severity', $severity))
            ->when($filters['status'] ?? null, fn ($builder, $status) => $builder->where('status', $status))
            ->when($searchTerm, function ($builder, $searchTerm): void {
                $builder->where(function ($nestedBuilder) use ($searchTerm): void {
                    $nestedBuilder
                        ->whereRaw('LOWER(title) LIKE ?', [$searchTerm])
                        ->orWhereRaw('LOWER(description) LIKE ?', [$searchTerm]);
                });
            })
            ->latest('detected_at')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (TransparencyAlert $alert) => $transparencyInsightService->alertPayload($alert));

        return Inertia::render('alerts/index', [
            'filters' => [
                'severity' => $filters['severity'] ?? null,
                'status' => $filters['status'] ?? null,
                'search' => $filters['search'] ?? null,
            ],
            'options' => [
                'severities' => collect(AlertSeverity::cases())->map(fn (AlertSeverity $severity) => [
                    'value' => $severity->value,
                    'label' => $severity->label(),
                ]),
                'statuses' => collect(AlertStatus::cases())->map(fn (AlertStatus $status) => [
                    'value' => $status->value,
                    'label' => $status->label(),
                ]),
            ],
            'alerts' => $alerts,
        ]);
    }
}
