import React from 'react';
import AccountingDashboard from './AccountingDashboard';
import PayablesView from './PayablesView';
import ReceivablesView from './ReceivablesView';
import FinancialReportsView from './FinancialReportsView';

// A simple placeholder for the Invoicing & Billing view for completeness.
const InvoicingBillingView: React.FC = () => (
    <div className="rounded-lg border border-gray-200 bg-white p-8">
        <h2 className="text-xl font-bold text-gray-800">Invoicing & Billing</h2>
        <p className="mt-4 text-gray-600">Content for Invoicing & Billing will be displayed here.</p>
    </div>
);


interface FinanceAccountingViewProps {
    activeSubView: string | null;
}

const FinanceAccountingView: React.FC<FinanceAccountingViewProps> = ({ activeSubView }) => {
    switch(activeSubView) {
        case 'invoicing-billing':
            return <InvoicingBillingView />;
        case 'accounts-payable':
            return <PayablesView />;
        case 'accounts-receivable':
            return <ReceivablesView />;
        case 'financial-reports':
            return <FinancialReportsView />;
        case 'dashboard':
        default:
            return <AccountingDashboard />;
    }
};

export default FinanceAccountingView;