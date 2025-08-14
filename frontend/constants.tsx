import React from 'react';
import { 
    SidebarNavItem, 
    HomePnlData, 
    DashboardSummaryCardData, 
    DashboardQuickAccessLink, 
    DashboardReportCategory,
    SetupStep,
    ProfitLossData,
    SimpleShortcut,
    ReportCategory,
    ReceivablesShortcut,
    TrendData,
    BuyingShortcut,
    BuyingReportCategory,
    SellingShortcut,
    SellingReportCategory,
    RexOneShortcut,
    RexOneSettingsCategory,
} from './types';
import {
    Menu,
    Home,
    Library,
    Users,
    Banknote,
    UsersRound,
    Ship,
    Settings,
    ChevronDown,
    Search,
    Bell,
    CheckCircle2,
    Filter,
    MoreHorizontal,
    ChevronsLeft,
    ChevronsRight,
    CircleDollarSign,
    Building2,
    ArrowLeft,
    ArrowRight,
    FileText,
    ArrowUpRight,
    Briefcase,
    ClipboardList,
    Sparkles,
    CircleDot,
    XCircle,
} from 'lucide-react';


// Icons as React Components, now using Lucide-React
export const MenuIcon: React.FC<{className?: string}> = ({className}) => (<Menu className={className || "h-6 w-6"} strokeWidth={2} />);
export const HomeIcon: React.FC = () => (<Home className="h-5 w-5" strokeWidth={1.5} />);
export const AccountingIcon: React.FC = () => (<Library className="h-5 w-5" strokeWidth={1.5} />);
export const HRIcon: React.FC = () => (<Users className="h-5 w-5" strokeWidth={1.5} />);
export const PayrollIcon: React.FC = () => (<Banknote className="h-5 w-5" strokeWidth={1.5} />);
export const CRMIcon: React.FC = () => (<UsersRound className="h-5 w-5" strokeWidth={1.5} />);
export const ProjectsIcon: React.FC = () => (<Ship className="h-5 w-5" strokeWidth={1.5} />);
export const SettingsIcon: React.FC = () => (<Settings className="h-5 w-5" strokeWidth={1.5} />);
export const ChevronDownIcon: React.FC<{className?: string}> = ({className}) => (<ChevronDown className={className || "h-5 w-5"} strokeWidth={1.5} />);
export const SearchIcon: React.FC<{className?: string}> = ({className}) => (<Search className={className || "h-5 w-5 text-gray-400"} strokeWidth={2} />);
export const BellIcon: React.FC = () => (<Bell className="h-6 w-6" strokeWidth={1.5} />);
export const CheckCircleIcon: React.FC<{className?:string}> = ({className}) => (<CheckCircle2 className={className || "h-5 w-5"} />);
export const FilterIcon: React.FC<{className?: string}> = ({className}) => (<Filter className={className || "h-5 w-5"} strokeWidth={2} />);
export const DotsHorizontalIcon: React.FC<{className?: string}> = ({className}) => (<MoreHorizontal className={className || "h-5 w-5"} strokeWidth={2} />);
export const ChevronDoubleLeftIcon: React.FC<{className?: string}> = ({className}) => (<ChevronsLeft className={className || "w-6 h-6"} strokeWidth={1.5} />);
export const ChevronDoubleRightIcon: React.FC<{className?: string}> = ({className}) => (<ChevronsRight className={className || "w-6 h-6"} strokeWidth={1.5} />);
export const CurrencyDollarIcon: React.FC<{className?: string}> = ({className}) => (<CircleDollarSign className={className || "h-5 w-5"} strokeWidth={1.5} />);
export const UserGroupIcon: React.FC<{className?: string}> = ({className}) => (<Building2 className={className || "h-5 w-5"} strokeWidth={1.5} />);
export const ArrowLeftIcon: React.FC = () => (<ArrowLeft className="h-5 w-5" strokeWidth={2} />);
export const ArrowRightIcon: React.FC = () => (<ArrowRight className="h-5 w-5" strokeWidth={2} />);
export const DocumentReportIcon: React.FC<{className?: string}> = ({className}) => (<FileText className={className || "h-5 w-5"} strokeWidth={1.5} />);
export const ArrowUpRightIcon: React.FC = () => (<ArrowUpRight className="h-4 w-4" strokeWidth={2} />);
export const BriefcaseIcon: React.FC<{className?: string}> = ({className}) => (<Briefcase className={className || "h-5 w-5"} strokeWidth={1.5} />);
export const UsersIcon: React.FC<{className?: string}> = ({className}) => (<Users className={className || "h-5 w-5"} strokeWidth={1.5} />);
export const ClipboardDocumentListIcon: React.FC<{className?: string}> = ({className}) => (<ClipboardList className={className || "h-5 w-5"} strokeWidth={1.5} />);

export const SparklesIcon: React.FC<{className?: string}> = ({className}) => (<Sparkles className={className || "w-6 h-6"} strokeWidth={1.5} />);
export const DotCircleIcon: React.FC = () => (<CircleDot className="w-5 h-5 text-blue-500" />);
export const XCircleIcon: React.FC = () => (<XCircle className="w-5 h-5 text-gray-400" />);


// Data
export const SIDEBAR_ITEMS: SidebarNavItem[] = [
    { id: 'home', label: 'Home', icon: <HomeIcon />, href: '#' },
    { 
      id: 'sales-clients', 
      label: 'Sales & Clients', 
      icon: <CRMIcon />, 
      subItems: [
        { id: 'customer-management', label: 'Customer Management', icon: <UsersIcon /> },
        { id: 'service-quotes', label: 'Service Quotations', icon: <DocumentReportIcon /> },
        { id: 'customer-contracts', label: 'Customer Contracts', icon: <BriefcaseIcon /> }
      ] 
    },
    { 
      id: 'operations-docs', 
      label: 'Operations & Docs', 
      icon: <ProjectsIcon />,
      subItems: [
        { id: 'shipment-management', label: 'Shipment Management', icon: <BriefcaseIcon /> },
        { id: 'customs-documents', label: 'Customs Documents', icon: <DocumentReportIcon /> },
        { id: 'shipping-documents', label: 'Shipping Documents', icon: <ClipboardDocumentListIcon /> },
        { id: 'cargo-tracking', label: 'Cargo Tracking', icon: <SearchIcon /> },
      ]
    },
    { 
      id: 'finance-accounting', 
      label: 'Finance & Accounting', 
      icon: <AccountingIcon />, 
      subItems: [
        { id: 'invoicing-billing', label: 'Invoicing & Billing', icon: <CurrencyDollarIcon /> },
        { id: 'accounts-receivable', label: 'Accounts Receivable', icon: <ArrowRightIcon /> },
        { id: 'accounts-payable', label: 'Accounts Payable', icon: <ArrowLeftIcon /> },
        { id: 'financial-reports', label: 'Financial Reports', icon: <DocumentReportIcon /> }
      ] 
    },
    { 
      id: 'vendors-partners', 
      label: 'Vendors & Partners', 
      icon: <UserGroupIcon />, 
      subItems: [
        { id: 'vendor-database', label: 'Vendor Database', icon: <UsersIcon /> },
        { id: 'vendor-contracts', label: 'Vendor Contract Mgmt', icon: <BriefcaseIcon /> },
        { id: 'vendor-payments', label: 'Vendor Payments', icon: <CurrencyDollarIcon /> },
      ]
    },
    { 
      id: 'hr', 
      label: 'HR', 
      icon: <HRIcon />, 
      subItems: [
        { id: 'employee-data', label: 'Employee Data', icon: <UsersIcon /> },
        { id: 'payroll', label: 'Payroll', icon: <PayrollIcon /> },
        { id: 'attendance', label: 'Attendance', icon: <CheckCircleIcon /> },
      ]
    },
    { id: 'system-settings', label: 'System Settings', icon: <SettingsIcon /> },
];

export const HOME_PNL_DATA: HomePnlData[] = [
    { name: '2020-2021', income: 0, expense: 0, net: 0 },
    { name: '2021-2022', income: 5, expense: -8, net: 4 },
    { name: '2022-2023', income: 2, expense: 0, net: 0 },
    { name: '2023-2024', income: 15, expense: 22, net: -8 },
    { name: '2024-2025', income: 6, expense: 5, net: 1 },
    { name: '2025-2026', income: 2, expense: 3, net: 1 },
];

export const DASHBOARD_SUMMARY_CARDS: DashboardSummaryCardData[] = [
    {
      id: 'pending-shipments',
      title: 'Pending Shipments',
      value: '24',
      icon: BriefcaseIcon,
    },
    {
      id: 'unpaid-invoices',
      title: 'Unpaid Invoices',
      value: '$125,768',
      icon: CurrencyDollarIcon,
    },
    {
      id: 'docs-validation',
      title: 'Docs Need Validation',
      value: '18',
      icon: DocumentReportIcon,
    },
    {
      id: 'new-clients',
      title: 'New Clients This Month',
      value: '12',
      icon: UsersIcon,
    },
];

export const DASHBOARD_QUICK_ACCESS: DashboardQuickAccessLink[] = [
    { id: 'clients', label: 'Clients', icon: UsersIcon, count: 86 },
    { id: 'vendors', label: 'Vendors', icon: BriefcaseIcon, count: 26 },
    { id: 'sales-invoices', label: 'Sales Invoices', icon: ClipboardDocumentListIcon, count: 128 },
];

export const DASHBOARD_REPORTS_MASTERS: DashboardReportCategory[] = [
    {
        id: 'sales-clients', title: 'Sales & Clients',
        links: [
            { id: 'quote-report', label: 'Quotation Report' },
            { id: 'client-contract-analysis', label: 'Client Contract Analysis' },
        ],
    },
    {
        id: 'operations-documents', title: 'Operations & Documents',
        links: [
            { id: 'shipping-status-report', label: 'Shipment Status Report' },
            { id: 'customs-doc-report', label: 'Customs Document Report' },
        ],
    },
    {
        id: 'finance-accounting', title: 'Finance & Accounting',
        links: [
            { id: 'ar-summary', label: 'A/R Invoice Summary' },
            { id: 'vendor-expense-report', label: 'Vendor Expense Report' },
        ],
    },
];

export const SETUP_STEPS: SetupStep[] = [
    { id: '1', label: 'Company Details', status: 'completed' },
    { id: '2', label: 'Tax Settings', status: 'current' },
    { id: '3', label: 'Chart of Accounts', status: 'pending' },
    { id: '4', label: 'Opening Balances', status: 'pending' },
];

export const PROFIT_LOSS_DATA: ProfitLossData[] = [
    { name: 'Jan', value: 12 },
    { name: 'Feb', value: 19 },
    { name: 'Mar', value: 3 },
    { name: 'Apr', value: 5 },
    { name: 'May', value: 2 },
    { name: 'Jun', value: 3 },
];

export const PAYABLES_SHORTCUTS: SimpleShortcut[] = [
    { id: 'purchase-invoice', label: 'Purchase Invoice' },
    { id: 'payment-entry', label: 'Payment Entry' },
    { id: 'supplier', label: 'Supplier' },
];

export const PAYABLES_REPORTS_MASTERS: ReportCategory[] = [
    {
        id: 'bills-and-payments', title: 'Bills and Payments',
        links: [
            { id: 'purchase-invoice-report', label: 'Purchase Invoice' },
            { id: 'payment-entry-report', label: 'Payment Entry' },
        ],
    },
    {
        id: 'supplier-reports', title: 'Supplier',
        links: [
            { id: 'supplier-ledger', label: 'Supplier Ledger Summary' },
            { id: 'accounts-payable-report', label: 'Accounts Payable' },
        ],
    },
];

export const RECEIVABLES_SHORTCUTS: ReceivablesShortcut[] = [
    { id: 'sales-invoice', label: 'Sales Invoice', count: 12 },
    { id: 'payment-request', label: 'Payment Request' },
    { id: 'customer', label: 'Customer' },
];

export const RECEIVABLES_REPORTS_MASTERS_MAIN: ReportCategory[] = [
    {
        id: 'orders-and-invoices', title: 'Orders and Invoices',
        links: [
            { id: 'sales-invoice-report', label: 'Sales Invoice' },
            { id: 'payment-request-report', label: 'Payment Request' },
        ],
    },
    {
        id: 'customer-reports', title: 'Customer',
        links: [
            { id: 'customer-ledger', label: 'Customer Ledger Summary' },
            { id: 'accounts-receivable-report', label: 'Accounts Receivable' },
        ],
    },
];

export const RECEIVABLES_REPORTS_MASTERS_REPORTS_ONLY: ReportCategory = {
    id: 'other-reports',
    title: 'Other Reports',
    links: [
        { id: 'sales-register', label: 'Sales Register' },
        { id: 'item-wise-sales', label: 'Item-wise Sales Register' },
    ],
};

export const FINANCIAL_REPORTS_DATA: ReportCategory[] = [
    {
        id: 'financial-statements',
        title: 'Financial Statements',
        links: [
            { id: 'balance-sheet', label: 'Balance Sheet' },
            { id: 'profit-and-loss', label: 'Profit and Loss Statement' },
            { id: 'cash-flow', label: 'Cash Flow' },
        ],
    },
    {
        id: 'general-ledger',
        title: 'General Ledger',
        links: [
            { id: 'general-ledger-report', label: 'General Ledger' },
            { id: 'trial-balance', label: 'Trial Balance' },
        ],
    },
    {
        id: 'taxes',
        title: 'Taxes',
        links: [
            { id: 'tax-report', label: 'Sales and Purchase Tax Register' },
        ],
    },
    {
        id: 'other-reports',
        title: 'Other Reports',
        links: [
            { id: 'gross-profit', label: 'Gross Profit' },
            { id: 'budget-variance', label: 'Budget Variance Report' },
        ],
    },
];

export const PURCHASE_TREND_DATA: TrendData[] = [
    { name: 'Jan', value: 2.5 },
    { name: 'Feb', value: 3.8 },
    { name: 'Mar', value: 2.1 },
    { name: 'Apr', value: 4.5 },
    { name: 'May', value: 3.2 },
    { name: 'Jun', value: 5.1 },
];

export const BUYING_SHORTCUTS: BuyingShortcut[] = [
    { id: 'purchase-order', label: 'Purchase Order', badge: { text: '2 to receive', color: 'green' } },
    { id: 'material-request', label: 'Material Request', badge: { text: '5 pending', color: 'yellow' } },
    { id: 'supplier-quotation', label: 'Supplier Quotation' },
];

export const BUYING_REPORTS_MASTERS: BuyingReportCategory[] = [
    {
        id: 'buying', title: 'Buying',
        links: [{ id: 'purchase-order-analysis', label: 'Purchase Order Analysis' }],
    },
    {
        id: 'supplier', title: 'Supplier',
        links: [{ id: 'supplier-list', label: 'Supplier List' }],
    },
    {
        id: 'items-pricing', title: 'Items & Pricing',
        links: [{ id: 'item-price-report', label: 'Item Price Report' }],
    },
    {
        id: 'key-reports', title: 'Key Reports',
        links: [{ id: 'purchase-analytics', label: 'Purchase Analytics' }],
    },
    {
        id: 'settings', title: 'Settings',
        links: [{ id: 'buying-settings', label: 'Buying Settings' }],
    },
    {
        id: 'other-reports', title: 'Other Reports',
        links: [{ id: 'procurement-tracker', label: 'Procurement Tracker' }],
    },
];

export const SALES_TREND_DATA: TrendData[] = [
    { name: 'Jan', value: 800000 },
    { name: 'Feb', value: 1200000 },
    { name: 'Mar', value: 950000 },
    { name: 'Apr', value: 1500000 },
    { name: 'May', value: 1300000 },
    { name: 'Jun', value: 1800000 },
];

export const SELLING_SHORTCUTS: SellingShortcut[] = [
    { id: 'sales-order', label: 'Sales Order', badge: { text: '3 to deliver', color: 'yellow' } },
    { id: 'customer-link', label: 'Customer', badge: { text: '2 new', color: 'gray' } },
    { id: 'quotation', label: 'Quotation' },
];

export const SELLING_REPORTS_MASTERS: SellingReportCategory[] = [
    {
        id: 'selling', title: 'Selling',
        links: [{ id: 'sales-order-analysis', label: 'Sales Order Analysis' }],
    },
    {
        id: 'settings', title: 'Settings',
        links: [{ id: 'selling-settings', label: 'Selling Settings' }],
    },
    {
        id: 'point-of-sale', title: 'Point of Sale',
        links: [{ id: 'pos-profile', label: 'POS Profile' }],
    },
    {
        id: 'key-reports', title: 'Key Reports',
        links: [{ id: 'sales-analytics', label: 'Sales Analytics' }],
    },
    {
        id: 'items-and-pricing', title: 'Items and Pricing',
        links: [{ id: 'price-list', label: 'Price List' }],
    },
    {
        id: 'other-reports', title: 'Other Reports',
        links: [{ id: 'customer-acquisition', label: 'Customer Acquisition' }],
    },
];

export const REXONE_SETTINGS_SHORTCUTS: RexOneShortcut[] = [
    { id: 'users', label: 'Users & Permissions' },
    { id: 'company', label: 'Company Profile' },
    { id: 'customization', label: 'Customization' },
];

export const REXONE_SETTINGS_CATEGORIES: RexOneSettingsCategory[] = [
    {
        id: 'user-access', title: 'User and Access',
        links: [{ id: 'user-list', label: 'User List' }, { id: 'role-permissions', label: 'Role Permissions Manager' }],
    },
    {
        id: 'data', title: 'Data',
        links: [{ id: 'import-data', label: 'Data Import' }, { id: 'export-data', label: 'Data Export' }],
    },
    {
        id: 'customization', title: 'Customization',
        links: [{ id: 'doctype', label: 'DocType' }, { id: 'custom-field', label: 'Custom Field' }],
    },
];