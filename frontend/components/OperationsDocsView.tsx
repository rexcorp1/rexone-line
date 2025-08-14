import React from 'react';

interface OperationsDocsViewProps {
    activeSubView: string | null;
}

const OperationsDocsView: React.FC<OperationsDocsViewProps> = ({ activeSubView }) => {
    const getTitle = () => {
        switch(activeSubView) {
            case 'shipment-management': return 'Shipment Management';
            case 'customs-documents': return 'Customs Documents';
            case 'shipping-documents': return 'Shipping Documents';
            case 'cargo-tracking': return 'Cargo Tracking';
            default: return 'Operations & Docs Dashboard';
        }
    };
    
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-8">
            <h2 className="text-xl font-bold text-gray-800">{getTitle()}</h2>
            <p className="mt-4 text-gray-600">Content for this section will be displayed here. Please select a specific item from the sidebar to view its details.</p>
        </div>
    );
};

export default OperationsDocsView;