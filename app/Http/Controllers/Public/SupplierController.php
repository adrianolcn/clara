<?php

namespace App\Http\Controllers\Public;

use App\Application\Transparency\TransparencyInsightService;
use App\Domain\Supplier\Models\Supplier;
use App\Http\Controllers\Controller;
use App\Http\Requests\Filters\SupplierIndexRequest;
use Inertia\Inertia;
use Inertia\Response;

class SupplierController extends Controller
{
    public function index(SupplierIndexRequest $request): Response
    {
        $search = $request->validated('search');
        $searchTerm = $search ? '%'.mb_strtolower($search).'%' : null;
        // Aceita o documento com ou sem pontuacao; letras sao mantidas por causa do CNPJ alfanumerico.
        $normalizedDocument = preg_replace('/[^a-z0-9]/', '', mb_strtolower((string) $search));
        $documentTerm = strlen($normalizedDocument) >= 3 ? '%'.$normalizedDocument.'%' : null;

        $suppliers = Supplier::query()
            ->withSum('expenses', 'amount')
            ->withSum('contracts', 'amount')
            ->when($searchTerm, fn ($builder, $searchTerm) => $builder->where(
                fn ($nestedBuilder) => $nestedBuilder
                    ->whereRaw('LOWER(name) LIKE ?', [$searchTerm])
                    ->when($documentTerm, fn ($documentBuilder, $documentTerm) => $documentBuilder->orWhereRaw(
                        "LOWER(REPLACE(REPLACE(REPLACE(document, '.', ''), '/', ''), '-', '')) LIKE ?",
                        [$documentTerm],
                    )),
            ))
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (Supplier $supplier) => [
                'id' => $supplier->id,
                'name' => $supplier->name,
                'document' => $supplier->document,
                'document_type' => $supplier->document_type->label(),
                'document_type_value' => $supplier->document_type->value,
                'expense_total' => (float) ($supplier->expenses_sum_amount ?? 0),
                'contract_total' => (float) ($supplier->contracts_sum_amount ?? 0),
                'combined_total' => (float) ($supplier->expenses_sum_amount ?? 0) + (float) ($supplier->contracts_sum_amount ?? 0),
            ]);

        return Inertia::render('suppliers/index', [
            'filters' => ['search' => $search],
            'suppliers' => $suppliers,
        ]);
    }

    public function show(Supplier $supplier, TransparencyInsightService $transparencyInsightService): Response
    {
        return Inertia::render('suppliers/show', [
            'supplier' => [
                'id' => $supplier->id,
                'name' => $supplier->name,
                'document' => $supplier->document,
                'document_type' => $supplier->document_type->label(),
                'document_type_value' => $supplier->document_type->value,
            ],
            'insights' => $transparencyInsightService->supplierDetail($supplier),
        ]);
    }
}
