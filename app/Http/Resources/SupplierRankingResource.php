<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin array<string, mixed> */
class SupplierRankingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this['id'],
            'name' => $this['name'],
            'document' => $this['document'],
            'document_type' => $this['document_type'],
            'document_type_value' => $this['document_type_value'],
            'expense_total' => $this['expense_total'],
            'contract_total' => $this['contract_total'],
            'combined_total' => $this['combined_total'],
            'share' => $this['share'],
        ];
    }
}
