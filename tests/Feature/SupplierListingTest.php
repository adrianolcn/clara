<?php

namespace Tests\Feature;

use App\Domain\Supplier\Models\Supplier;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class SupplierListingTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @return array<string, array{string, array<int, string>}>
     */
    public static function searches(): array
    {
        return [
            'nome' => ['ponte', ['Instituto Ponte Cidada']],
            'documento formatado' => ['10.111.222/0001-02', ['Instituto Ponte Cidada']],
            'documento sem pontuacao' => ['10111222000102', ['Instituto Ponte Cidada']],
            'raiz compartilhada' => ['10.111.222', ['Construtora Via Aberta', 'Instituto Ponte Cidada']],
            'CNPJ alfanumerico' => ['12abc34501de35', ['Lumina Tecnologia']],
            'sem correspondencia' => ['99.999.999', []],
            'trecho curto nao busca documento' => ['10', []],
        ];
    }

    /**
     * @param  array<int, string>  $expectedNames
     */
    #[DataProvider('searches')]
    public function test_supplier_listing_searches_by_name_or_document(string $search, array $expectedNames): void
    {
        Supplier::factory()->create(['name' => 'Instituto Ponte Cidada', 'document' => '10.111.222/0001-02']);
        Supplier::factory()->create(['name' => 'Construtora Via Aberta', 'document' => '10.111.222/0001-03']);
        Supplier::factory()->create(['name' => 'Lumina Tecnologia', 'document' => '12.ABC.345/01DE-35']);

        $this->get(route('suppliers.index', ['search' => $search]))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('suppliers/index')
                ->where('suppliers.data', fn ($suppliers): bool => collect($suppliers)->pluck('name')->all() === $expectedNames));
    }
}
