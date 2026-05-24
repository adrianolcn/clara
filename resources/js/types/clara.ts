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
    citizen_context: {
        top_three_share: number | null;
        lead_supplier_name: string | null;
        lead_supplier_share: number | null;
        dominant_category_key: string | null;
        dominant_category_share: number | null;
        expiring_contract_number: string | null;
        expiring_contract_days_remaining: number | null;
        expiring_contract_supplier_name: string | null;
        elevated_supplier_name: string | null;
        elevated_supplier_share: number | null;
    };
};

export type ContractListItem = {
    id: number;
    contract_number: string;
    object: string;
    amount: number;
    started_at: string | null;
    ended_at: string | null;
    status: string;
    status_label: string;
    supplier: {
        id: number;
        name: string;
    } | null;
    municipality: {
        id: number;
        name: string;
        state: string;
    } | null;
    days_to_expire: number | null;
};

export type AlertSeverityBreakdownItem = {
    severity: string;
    count: number;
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
    detail: {
        top_suppliers: SupplierRankingItem[];
        active_contracts: ContractListItem[];
        expiring_contracts: ContractListItem[];
        elevated_suppliers: SupplierRankingItem[];
        alerts_by_severity: AlertSeverityBreakdownItem[];
        citizen_reading_meta: {
            municipality_name: string;
            top_three_share: number;
            lead_supplier_name: string | null;
            lead_supplier_share: number;
            leading_category_key: string | null;
            leading_category_share: number;
            expiring_contracts_count: number;
            active_contracts_count: number;
            elevated_suppliers_count: number;
        };
    } | null;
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

export type SupplierPresenceItem = {
    id: number;
    name: string;
    state: string;
    expense_total: number;
    contract_total: number;
    combined_total: number;
    share_of_supplier_expenses: number;
};

export type SupplierDetailPayload = {
    summary: {
        expense_total: number;
        contract_total: number;
        combined_total: number;
        municipality_count: number;
        category_count: number;
        associated_alert_count: number;
    };
    municipalities: SupplierPresenceItem[];
    top_categories: Array<ExpenseCategoryBreakdown & { share: number }>;
    contracts: ContractListItem[];
    alerts: TransparencyAlertItem[];
    citizen_reading_meta: {
        supplier_name: string;
        municipality_count: number;
        top_municipality_name: string | null;
        top_municipality_share: number;
        top_category_key: string | null;
        top_category_share: number;
        expiring_contracts_count: number;
        associated_alert_count: number;
    };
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
