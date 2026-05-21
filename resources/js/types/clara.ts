export type DashboardSummary = {
    total_expenses: number;
    expense_count: number;
    total_contracts: number;
    contract_count: number;
    supplier_count: number;
    active_alerts: number;
};

export type ExpenseCategoryBreakdown = {
    key: string;
    label: string;
    total: number;
};

export type SupplierRankingItem = {
    id: number;
    name: string;
    document: string;
    document_type: string;
    document_type_value: string;
    expense_total: number;
    contract_total: number;
    combined_total: number;
    share: number;
};

export type TransparencyAlertItem = {
    id: number;
    title: string;
    description: string;
    severity: string;
    severity_label: string;
    type: string;
    type_label: string;
    status: string;
    status_label: string;
    detected_at: string | null;
    municipality: string | null;
};

export type DashboardPayload = {
    summary: DashboardSummary;
    expenses_by_category: ExpenseCategoryBreakdown[];
    supplier_ranking: SupplierRankingItem[];
    recent_alerts: TransparencyAlertItem[];
    citizen_reading: string;
    citizen_reading_meta: {
        municipality_name: string | null;
        top_three_share: number;
        lead_supplier_name: string | null;
        lead_supplier_share: number;
        has_sufficient_data: boolean;
    };
    concentration: {
        top_three_share: number;
        top_suppliers: SupplierRankingItem[];
    };
};

export type MunicipalityOption = {
    id: number;
    name: string;
};

export type MunicipalityItem = {
    id: number;
    name: string;
    state: string;
    ibge_code: string;
    population: number;
    expense_total: number;
    contract_total: number;
    active_alerts_count: number;
};

export type SupplierItem = {
    id: number;
    name: string;
    document: string;
    document_type: string;
    document_type_value: string;
    expense_total: number;
    contract_total: number;
    combined_total: number;
};

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    links: PaginationLink[];
};
