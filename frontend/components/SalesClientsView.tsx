import React from 'react';

interface SalesClientsViewProps {
    activeSubView: string | null;
}

const SalesClientsView: React.FC<SalesClientsViewProps> = ({ activeSubView }) => {
    const getTitle = () => {
        switch(activeSubView) {
            case 'customer-management': return 'Customer Management';
            case 'service-quotes': return 'Service Quotations';
            case 'customer-contracts': return 'Customer Contracts';
            default: return 'Sales & Clients Dashboard';
        }
    };
    
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-8">
            <h2 className="text-xl font-bold text-gray-800">{getTitle()}</h2>
            <p className="mt-4 text-gray-600">Content for this section will be displayed here. Please select a specific item from the sidebar to view its details.</p>
        </div>
    );
};

export default SalesClientsView;