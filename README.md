# CLARA — Inteligencia Publica e Transparencia Cidada

CLARA e uma plataforma de transparencia publica e controle social pensada para transformar dados governamentais complexos em informacoes claras, acessiveis e uteis para acompanhamento cidadao.

Nesta primeira fase, o projeto entrega uma fundacao Laravel 13 com Inertia.js, React, TypeScript, Tailwind CSS, autenticacao preparada, estrutura modular de dominio, dados simulados e um dashboard inicial navegavel.

## Visao de Produto

### Qual problema social o Clara resolve

Dados publicos costumam ser publicados em formatos tecnicos, extensos e pouco amigaveis. Isso dificulta o uso efetivo dessas informacoes por cidadas, estudantes, jornalistas, conselhos comunitarios, coletivos, observatorios sociais e organizacoes da sociedade civil.

O Clara nasce para reduzir essa barreira. Em vez de apresentar apenas tabelas e arquivos brutos, a plataforma traduz gastos, contratos, fornecedores e alertas em leituras compreensiveis.

### Quem sao os usuarios

- Cidadas interessadas em acompanhar a gestao local
- Estudantes e pesquisadores
- Jornalistas e comunicadores
- ONGs e coletivos de incidencia
- Conselhos comunitarios e liderancas sociais
- Equipes tecnicas que precisem de uma camada publica de interpretacao

### Quais dados o Clara pretende analisar futuramente

- Despesas liquidadas e empenhadas
- Contratos e aditivos
- Fornecedores recorrentes
- Series historicas por area
- Dados abertos municipais
- Portais da transparencia
- Arquivos CSV importados manualmente

### Por que a plataforma precisa traduzir informacoes tecnicas em linguagem cidada

Transparencia sem compreensao pratica gera pouco impacto. O Clara adota uma camada de leitura cidada para contextualizar concentracao de gastos, variacoes por categoria e sinais de atencao sem transformar indicadores em acusacoes automaticas.

## Stack

- PHP 8.3+
- Laravel 13
- Laravel Fortify para autenticacao do starter kit
- Laravel Sanctum preparado para APIs e futuras integracoes SPA
- PostgreSQL preparado como banco principal
- SQLite configurado como fallback local rapido para desenvolvimento
- Redis preparado para cache, filas e jobs
- Laravel Queues
- Laravel Scheduler
- Inertia.js + React 19 + TypeScript
- Tailwind CSS 4
- Vite
- PHPUnit
- ESLint + Prettier
- Laravel Sail ja incluido como dependencia de desenvolvimento
- Docker Compose com PostgreSQL e Redis para ambiente local reproduzivel

## O que esta implementado nesta fase

- Landing page institucional com linguagem de produto
- Dashboard inicial com:
  - total de despesas analisadas
  - total em contratos
  - quantidade de fornecedores
  - alertas ativos
  - despesas por categoria
  - ranking de fornecedores
  - alertas recentes
  - leitura cidada
  - filtro por municipio
- Paginas iniciais de municipios, fornecedores e alertas
- Pagina de detalhe de municipio
- Estrutura modular de dominio em `app/Domain`, `app/Application` e `app/Infrastructure`
- Models, enums, migrations, factories e seeders para:
  - Municipality
  - Supplier
  - Expense
  - Contract
  - TransparencyAlert
- Dados simulados de municipios ficticios da Bahia
- Endpoints internos em `/api/dashboard/*`
- Scheduler preparado com comando `clara:sync-simulated`
- Job placeholder para futuras coletas

## Estrutura de Pastas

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
database/
├── factories/
├── migrations/
└── seeders/
resources/
├── css/
└── js/
    ├── components/
    ├── layouts/
    ├── lib/
    ├── pages/
    └── types/
```

## Decisoes Arquiteturais

### Base do projeto

O projeto foi iniciado a partir do starter kit oficial `laravel/react-starter-kit`, porque ele fornece uma base moderna e consistente com Laravel 13, React, Inertia e autenticacao. A partir dessa base, a camada de produto foi totalmente adaptada ao Clara.

### Monolito modular

Em vez de concentrar tudo em MVC puro, o projeto separa:

- `Domain`: entidades, enums e regras centrais do negocio
- `Application`: servicos de orquestracao, como o `DashboardService`
- `Infrastructure`: pontos de integracao externa e jobs
- `Http`: controllers, requests e resources

### Banco e ambiente

O projeto usa PostgreSQL como banco principal e o `.env.example` ja vem coerente com essa escolha. Para um bootstrap local reproduzivel, o repositório inclui `docker-compose.yml` com PostgreSQL e Redis. SQLite continua documentado apenas como alternativa para testes rapidos ou desenvolvimento pontual.

### Autenticacao

O starter kit oficial utiliza Fortify para login e fluxos basicos de autenticacao. Sanctum foi adicionado para preparar a camada de APIs e futuras integracoes autenticadas.

### Frontend

O frontend usa Inertia + React + TypeScript, mantendo o fluxo server-driven do Laravel com componentes ricos no cliente. A identidade visual evita cara de painel administrativo generico e prioriza linguagem civica, clareza e hierarquia visual.

## Requisitos

- PHP 8.3 ou superior
- Composer 2.x
- Node.js 22+ e npm
- Extensoes PHP para CLI: `fileinfo`, `pdo_pgsql`, `pgsql`, `pdo_sqlite`, `sqlite3`, `intl` e `zip`
- Docker e Docker Compose para o fluxo recomendado com PostgreSQL real
- SQLite apenas para bootstrap rapido local ou testes pontuais

## Instalacao

### 1. Instale as dependencias PHP

```bash
composer install
```

### 2. Instale as dependencias frontend

```bash
npm install
```

### 3. Configure o ambiente

```bash
cp .env.example .env
php artisan key:generate
```

Fluxo recomendado com PostgreSQL real:

```bash
docker compose up -d
```

O `.env.example` ja aponta para PostgreSQL local com:

- `DB_CONNECTION=pgsql`
- `DB_HOST=127.0.0.1`
- `DB_PORT=55432`
- `DB_DATABASE=clara`
- `DB_USERNAME=postgres`
- `DB_PASSWORD=postgres`

As portas host `55432` e `56379` foram escolhidas para reduzir conflito com instalacoes locais ja existentes de PostgreSQL e Redis.

Se voce preferir SQLite localmente, ajuste o `.env` e confirme que o arquivo `database/database.sqlite` existe.

### 4. Rode migrations e seeders

```bash
php artisan migrate:fresh --seed
```

### 5. Rode a aplicacao

```bash
composer run dev
```

Ou, separadamente:

```bash
php artisan serve
npm run dev
php artisan queue:listen
```

## Como configurar PostgreSQL

Fluxo recomendado:

1. Copie o arquivo de ambiente
2. Gere a chave da aplicacao
3. Suba os containers
4. Rode migrations e seeders

```bash
cp .env.example .env
php artisan key:generate
docker compose up -d
php artisan migrate:fresh --seed
```

Se o seu PHP local ainda nao tiver `pdo_pgsql`/`pgsql` habilitados, ative essas extensoes antes de rodar as migrations.

## Redis, filas e scheduler

O projeto ja esta preparado para:

- cache com Redis
- filas com Redis ou database
- jobs futuros de coleta
- agendamento com scheduler

Para executar o scheduler localmente:

```bash
php artisan schedule:work
```

Para testar o comando placeholder:

```bash
php artisan clara:sync-simulated
```

## Usuario padrao de desenvolvimento

Seeder de desenvolvimento:

- Email: `dev@clara.local`
- Senha: `clara-dev-2026`

Use apenas em ambiente local.

## Rotas principais

- `/`
- `/dashboard`
- `/municipios`
- `/municipios/{id}`
- `/fornecedores`
- `/alertas`

### Endpoints internos

- `/api/dashboard/summary`
- `/api/dashboard/expenses-by-category`
- `/api/dashboard/supplier-ranking`
- `/api/dashboard/recent-alerts`

## Testes

Rodar a suite:

```bash
php artisan test
```

Observacao: nesta Fase 1, a suite automatizada usa SQLite em memoria por padrao para manter os testes rapidos e isolados. A aplicacao de runtime continua validada para PostgreSQL como banco principal.

## Build frontend

```bash
npm run build
```

## Sail / Docker

O projeto inclui `docker-compose.yml` como caminho principal para a Fase 1. Se preferir Laravel Sail:

```bash
./vendor/bin/sail up -d
./vendor/bin/sail artisan migrate:fresh --seed
./vendor/bin/sail test
./vendor/bin/sail npm run build
```

Observacao: nesta etapa o projeto ja fica preparado para Sail, mas o uso efetivo depende de Docker instalado no ambiente local.

## Validacao pedida desta fase

Comandos esperados:

```bash
composer install
php artisan migrate:fresh --seed
php artisan test
npm install
npm run build
```

## Privacidade e LGPD

- Nenhum dado pessoal real foi utilizado
- Nenhum CNPJ real foi utilizado
- Os municipios e fornecedores seedados sao ficticios
- A base foi estruturada para futura evolucao com preocupacoes de privacidade desde o inicio

## Futuras Integracoes

Espacos preparados em `app/Infrastructure/ExternalApis/DataSources` para futuras fontes:

- Portal da Transparencia
- Dados abertos governamentais
- Bases municipais
- Importacao por CSV

## Proximos passos sugeridos

1. Adicionar ingestao real via CSV e conectores de dados abertos
2. Criar filtros temporais por periodo
3. Incluir visoes detalhadas por fornecedor e contrato
4. Acrescentar testes de integracao para APIs
5. Introduzir indicadores comparativos historicos
6. Adicionar autorizacao granular para camadas administrativas futuras
7. Evoluir para PostgreSQL + Redis em ambiente compartilhado
