# CLARA — Inteligência Pública e Transparência Cidadã

[![CI](https://github.com/adrianolcn/clara/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/adrianolcn/clara/actions/workflows/ci.yml)
[![PHP](https://img.shields.io/badge/PHP-8.4%2B-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![Laravel](https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel&logoColor=white)](https://laravel.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=111827)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

CLARA é uma plataforma de inteligência pública e transparência cidadã criada para transformar dados governamentais complexos em informação clara, acessível e útil para controle social.

Nesta primeira fase, o projeto entrega uma fundação sólida em Laravel 13 com Inertia.js, React, TypeScript, PostgreSQL, Redis preparado para evolução, dados simulados realistas e uma interface inicial pensada como produto, não como painel administrativo genérico.

## Status do projeto

- Fase 1 concluída e validada
- PostgreSQL validado como banco principal
- Testes automatizados passando
- Build do frontend funcionando
- GitHub Actions preparado para validar testes PHP e build frontend
- Docker Compose disponível para ambiente local com PostgreSQL e Redis
- SQLite mantido apenas para testes e desenvolvimento rápido

## Visão de produto

### O problema que o Clara enfrenta

Dados públicos costumam estar disponíveis em formatos técnicos, extensos e pouco amigáveis. Isso dificulta o uso prático dessas informações por cidadãs e cidadãos, estudantes, jornalistas, organizações da sociedade civil, coletivos, conselhos comunitários e lideranças locais.

O Clara nasce para reduzir essa barreira. Em vez de expor apenas tabelas, arquivos brutos e relatórios difíceis de interpretar, a plataforma traduz gastos, contratos, fornecedores e alertas em leituras compreensíveis para acompanhamento social.

### Para quem o Clara é pensado

- Cidadãs e cidadãos interessados em acompanhar a gestão pública
- Estudantes, pesquisadores e observatórios sociais
- Jornalistas e comunicadores
- ONGs, coletivos e organizações de incidência
- Conselhos comunitários e lideranças territoriais
- Equipes técnicas que precisem de uma camada pública de interpretação

### Por que linguagem cidadã importa

Transparência sem compreensão gera pouco impacto. O Clara propõe uma camada de leitura cidadã para contextualizar concentração de gastos, participação de fornecedores, variações por categoria e sinais de atenção, sem transformar indicadores em acusações automáticas.

## Funcionalidades já disponíveis

- Landing page institucional com proposta de valor clara
- Dashboard inicial com visão geral dos dados simulados
- Filtro por município
- Totais de despesas, contratos, fornecedores e alertas ativos
- Visualização de despesas por categoria
- Ranking de fornecedores
- Busca de fornecedores por nome ou CNPJ, com ou sem pontuação
- Lista de alertas recentes
- Leitura cidadã com tradução de indicadores técnicos
- Páginas de municípios, fornecedores e alertas
- Página de detalhe de município
- Página de detalhe de fornecedor
- Camada de análise com concentração, categoria dominante, contratos próximos do vencimento e alertas por severidade
- Endpoints internos para dados do dashboard
- Seeders com dados fictícios de municípios da Bahia, fornecedores, despesas, contratos e alertas

## Stack

- PHP 8.4+
- Laravel 13
- PostgreSQL como banco principal
- Redis preparado para cache, filas e jobs
- Laravel Sanctum
- Laravel Fortify
- Inertia.js
- React 19
- TypeScript
- Tailwind CSS 4
- Vite
- PHPUnit
- Docker Compose

## Arquitetura

O Clara foi estruturado como um monólito modular para manter clareza arquitetural desde o início e evitar o acoplamento comum de um MVC sem fronteiras bem definidas.

### Organização principal

```text
app/
├── Application/
│   └── Dashboard/
├── Domain/
│   ├── Alert/
│   ├── Contract/
│   ├── Expense/
│   ├── Municipality/
│   ├── Shared/
│   └── Supplier/
├── Http/
│   ├── Controllers/
│   ├── Requests/
│   └── Resources/
├── Infrastructure/
│   ├── ExternalApis/
│   └── Jobs/
└── Models/
```

### Responsabilidades por camada

- `app/Domain`: entidades, enums, relacionamentos e regras centrais do domínio
- `app/Application`: serviços de orquestração, como o `DashboardService`
- `app/Infrastructure`: integrações futuras, fontes externas e jobs
- `app/Http`: controllers, requests, resources e entrega web/API

### Decisões técnicas relevantes

- PostgreSQL é o banco principal do projeto
- SQLite é usado apenas como apoio para testes e desenvolvimento rápido
- Enums PHP foram adotados para dar consistência a status, tipos e categorias
- Controllers foram mantidos leves, com lógica concentrada em serviços
- A camada visual foi construída com foco em legibilidade, hierarquia e experiência cidadã

## Internacionalização

O frontend do Clara já está preparado para dois idiomas:

- `pt-BR`
- `en-US`

### Comportamento atual

- O idioma padrão é `pt-BR`
- A escolha do usuário é persistida em `localStorage`
- A chave utilizada é `clara_locale`
- A troca de idioma acontece no frontend, sem recarregamento completo da aplicação

### Onde ficam os dicionários

```text
resources/js/i18n/
├── index.ts
├── provider.tsx
└── locales/
    ├── pt-BR.ts
    └── en-US.ts
```

### Como adicionar um novo idioma

1. Crie um novo arquivo em `resources/js/i18n/locales`
2. Siga a mesma estrutura de chaves já usada em `pt-BR` e `en-US`
3. Registre o novo locale no provider em `resources/js/i18n/provider.tsx`
4. Adicione a opção ao seletor de idioma reutilizando a mesma infraestrutura

## Como rodar localmente

### Requisitos

- PHP 8.4 ou superior
- Composer 2.x
- Node.js 22+ e npm
- Extensões PHP para CLI: `fileinfo`, `pdo_pgsql`, `pgsql`, `pdo_sqlite`, `sqlite3`, `intl` e `zip`
- Docker Desktop com Docker Compose

### 1. Instale as dependências

```powershell
composer install
npm install
```

### 2. Configure o ambiente

```powershell
Copy-Item .env.example .env
php artisan key:generate
```

### 3. Suba PostgreSQL e Redis

```powershell
docker compose up -d
```

O projeto usa, por padrão:

- PostgreSQL em `127.0.0.1:55432`
- Redis em `127.0.0.1:56379`

Essas portas foram escolhidas para reduzir conflito com instalações locais já existentes.

### 4. Rode migrations e seeders

```powershell
php artisan migrate:fresh --seed
```

### 5. Inicie a aplicação

```powershell
composer run dev
```

Se preferir executar os processos separadamente:

```powershell
php artisan serve
php artisan queue:listen
npm run dev
```

### 6. Encerrando os containers

```powershell
docker compose down
```

## Ambiente de desenvolvimento

### Banco principal

O banco principal do Clara é PostgreSQL. O arquivo [`.env.example`](C:/dev/clara/.env.example) já vem configurado para esse cenário.

### SQLite

SQLite continua documentado apenas para:

- testes automatizados rápidos
- desenvolvimento pontual sem PostgreSQL
- cenários de bootstrap local simplificado

Não é o banco principal do projeto.

### Redis

Redis já está previsto para:

- cache
- filas
- jobs
- futuras rotinas de coleta e sincronização

## Rotas principais

### Rotas web

- `/`
- `/dashboard`
- `/municipios`
- `/municipios/{id}`
- `/fornecedores`
- `/fornecedores/{id}`
- `/alertas`

### Endpoints internos

- `/api/dashboard/summary`
- `/api/dashboard/expenses-by-category`
- `/api/dashboard/supplier-ranking`
- `/api/dashboard/recent-alerts`

## Validação da Fase 1

A Fase 1 foi validada com PostgreSQL real e ambiente local reproduzível via Docker Compose.

### Comandos validados

```powershell
composer install
npm install
docker compose up -d
php artisan migrate:fresh --seed
php artisan test
npm run build
docker compose down
```

### Resultado da validação da base

- `composer install`: ok
- `npm install`: ok
- `php artisan migrate:fresh --seed`: ok em PostgreSQL real
- `php artisan test`: ok
- `npm run build`: ok

### Observações

- A suíte de testes usa SQLite em memória por padrão para manter velocidade e isolamento
- A aplicação de runtime foi validada com PostgreSQL real
- O frontend gera build de produção normalmente

## Validação automática

O Clara possui validação automática no GitHub Actions para `push` na branch `main` e para `pull_request` com destino a `main`.

### O que o CI executa

- job PHP/Laravel com PHP 8.4
- `composer install`
- geração de `APP_KEY`
- `php artisan test`
- job frontend com Node.js 22.12+
- PHP 8.4 e `composer install` também no job frontend, porque o build gera rotas tipadas com o Wayfinder
- `npm ci`
- `npm run build`

### Observações do pipeline

- Os testes automatizados usam SQLite em memória no CI
- O runtime principal continua validado localmente com PostgreSQL via Docker Compose
- O workflow inclui cache para Composer e npm para reduzir tempo de execução

## Testes

Para executar a suíte localmente:

```powershell
php artisan test
```

No estado atual do projeto, os testes existentes cobrem:

- carregamento da landing page
- carregamento do dashboard
- coerência dos totais do `DashboardService`
- coerência dos cálculos da `TransparencyInsightService`
- relacionamentos válidos de despesas
- listagem de alertas
- detalhe de município
- detalhe de fornecedor

## Usuário local de desenvolvimento

O seeder cria um usuário apenas para uso local:

- E-mail: `dev@clara.local`
- Senha: `clara-dev-2026`

Esse usuário existe somente para desenvolvimento. Não deve ser tratado como credencial de produção.

## Fontes de dados futuras

O projeto já possui espaço arquitetural para futuras integrações em `app/Infrastructure/ExternalApis`, mas esta fase ainda não implementa integração real com Portais da Transparência ou bases públicas externas.

Nesta etapa, o Clara funciona integralmente com dados simulados.

## Próximos passos

- Importação de dados por CSV
- Conectores para bases públicas e dados abertos
- Filtros por período e séries históricas
- Indicadores comparativos entre municípios
- Evolução de autorização e perfis administrativos
- Processos assíncronos mais avançados com filas e scheduler

## Propósito

O Clara existe para tornar a transparência pública mais compreensível, acionável e próxima das pessoas. A proposta do projeto não é apenas organizar dados, mas ampliar a capacidade de leitura cidadã sobre como recursos públicos são distribuídos, concentrados e acompanhados ao longo do tempo.
