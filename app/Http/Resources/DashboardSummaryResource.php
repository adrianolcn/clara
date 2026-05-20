<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin array<string, mixed> */
class DashboardSummaryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'total_expenses' => $this['total_expenses'],
            'expense_count' => $this['expense_count'],
            'total_contracts' => $this['total_contracts'],
            'contract_count' => $this['contract_count'],
            'supplier_count' => $this['supplier_count'],
            'active_alerts' => $this['active_alerts'],
        ];
    }
}
