<?php

namespace Database\Seeders\Domain;

use App\Domain\Supplier\Enums\DocumentType;
use App\Domain\Supplier\Models\Supplier;
use Illuminate\Database\Seeder;

class SupplierSeeder extends Seeder
{
    public function run(): void
    {
        $suppliers = [
            ['name' => 'Vida Plena Solucoes Hospitalares', 'document' => '10.111.222/0001-01', 'document_type' => DocumentType::Cnpj],
            ['name' => 'Instituto Ponte Cidada', 'document' => '10.111.222/0001-02', 'document_type' => DocumentType::Association],
            ['name' => 'Construtora Via Aberta Regional', 'document' => '10.111.222/0001-03', 'document_type' => DocumentType::Cnpj],
            ['name' => 'Rede Saber Material Educacional', 'document' => '10.111.222/0001-04', 'document_type' => DocumentType::Cnpj],
            ['name' => 'Cooperativa Terra Firme', 'document' => '10.111.222/0001-05', 'document_type' => DocumentType::Cooperative],
            ['name' => 'Nucleo Apoio Social Integrado', 'document' => '10.111.222/0001-06', 'document_type' => DocumentType::Association],
            ['name' => 'Lumina Tecnologia Publica', 'document' => '10.111.222/0001-07', 'document_type' => DocumentType::Cnpj],
            ['name' => 'Bahia Infra Urbana Projetos', 'document' => '10.111.222/0001-08', 'document_type' => DocumentType::Cnpj],
            ['name' => 'Coopervale Alimentacao Institucional', 'document' => '10.111.222/0001-09', 'document_type' => DocumentType::Cooperative],
            ['name' => 'Clinica Popular Horizonte', 'document' => '10.111.222/0001-10', 'document_type' => DocumentType::Cnpj],
        ];

        foreach ($suppliers as $supplier) {
            Supplier::query()->create($supplier);
        }
    }
}
