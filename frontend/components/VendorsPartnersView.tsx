import React from 'react';

interface VendorsPartnersViewProps {
    activeSubView: string | null;
}

const VendorsPartnersView: React.FC<VendorsPartnersViewProps> = ({ activeSubView }) => {
    const getTitle = () => {
        switch(activeSubView) {
            case 'vendor-database': return 'Vendor Database';
            case 'vendor-contracts': return 'Vendor Contract Management';
            case 'vendor-payments': return 'Vendor Payments';
            default: return 'Vendors & Partners Dashboard';
        }
    };
    
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-8">
            <h2 className="text-xl font-bold text-gray-800">{getTitle()}</h2>
            <p className="mt-4 text-gray-600">Content for this section will be displayed here. Please select a specific item from the sidebar to view its details.</p>
        </div>
    );
};

export default VendorsPartnersView;
