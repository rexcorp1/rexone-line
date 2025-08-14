import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
    SALES_TREND_DATA,
    SELLING_SHORTCUTS,
    SELLING_REPORTS_MASTERS,
    ArrowUpRightIcon,
    FilterIcon,
    DotsHorizontalIcon
} from '../constants';
import type { SellingShortcut, SellingReportCategory } from '../types';

const SalesOrderTrendsChart: React.FC = () => {
    const formatYAxis = (tickItem: number): string => {
        if (tickItem >= 1000000) return `${tickItem / 1000000} M`;
        if (tickItem >= 1000) return `${tickItem / 1000} K`;
        return String(tickItem);
    };

    return (
        <div className="rounded-lg border border-gray-200 bg-white p-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">Sales Order Trends</h3>
                <div className="flex items-center space-x-2">
                    <button className="text-gray-500 hover:text-gray-700">
                        <FilterIcon />
                    </button>
                    <button className="text-gray-500 hover:text-gray-700">
                        <DotsHorizontalIcon />
                    </button>
                </div>
            </div>
            <div className="mt-6 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={SALES_TREND_DATA}
                        margin={{ top: 5, right: 20, left: -20, bottom: 5 }}
                    >
                        <defs>
                            <linearGradient id="salesColorUv" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#EC4899" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#EC4899" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tickLine={false} axisLine={{ stroke: '#E5E7EB' }} dy={10} tick={{ fill: '#6B7280', fontSize: 12 }} />
                        <YAxis tickFormatter={formatYAxis} tickLine={false} axisLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} domain={[0, 2000000]} ticks={[0, 500000, 1000000, 1500000, 2000000]} />
                        <Tooltip
                            contentStyle={{
                                background: '#ffffff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '0.5rem',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                            }}
                            formatter={(value: number) => new Intl.NumberFormat('en-US').format(value)}
                        />
                        <Area type="monotone" dataKey="value" stroke="#EC4899" fillOpacity={1} fill="url(#salesColorUv)" strokeWidth={2} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const ShortcutBadge: React.FC<{ badge: SellingShortcut['badge'] }> = ({ badge }) => {
    if (!badge) return null;

    const colorClasses = {
        gray: 'bg-gray-100 text-gray-800',
        yellow: 'bg-yellow-100 text-yellow-800',
    };

    return (
        <span className={`ml-2 rounded-full px-2.5 py-1 text-xs font-medium ${colorClasses[badge.color]}`}>
            {badge.text}
        </span>
    );
};

const SellingView: React.FC = () => {
    const reportColumns: (SellingReportCategory | undefined)[][] = [
        [
            SELLING_REPORTS_MASTERS.find(c => c.id === 'selling'),
            SELLING_REPORTS_MASTERS.find(c => c.id === 'settings'),
        ],
        [
            SELLING_REPORTS_MASTERS.find(c => c.id === 'point-of-sale'),
            SELLING_REPORTS_MASTERS.find(c => c.id === 'key-reports'),
        ],
        [
            SELLING_REPORTS_MASTERS.find(c => c.id === 'items-and-pricing'),
            SELLING_REPORTS_MASTERS.find(c => c.id === 'other-reports'),
        ],
    ];
    
    return (
        <div className="space-y-8">
            <SalesOrderTrendsChart />

            <div className="space-y-8 rounded-lg border border-gray-200 bg-white p-8">
                {/* Quick Access Section */}
                <div>
                    <h2 className="text-lg font-semibold text-gray-800">Quick Access</h2>
                    <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-3 lg:grid-cols-4">
                        {SELLING_SHORTCUTS.map(shortcut => (
                            <a href="#" key={shortcut.id} className="group flex items-center text-sm font-medium text-gray-700 hover:text-blue-600">
                               <div className="flex items-center">
                                    <span>{shortcut.label}</span>
                                    <ArrowUpRightIcon />
                               </div>
                               <ShortcutBadge badge={shortcut.badge} />
                            </a>
                        ))}
                    </div>
                </div>

                <hr className="border-gray-200" />

                {/* Reports & Masters Section */}
                <div>
                    <h2 className="text-lg font-semibold text-gray-800">Reports & Masters</h2>
                    <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
                        {reportColumns.map((column, colIndex) => (
                            <div key={colIndex} className="space-y-6">
                                {column.map(category => category && (
                                    <div key={category.id}>
                                        <h3 className="font-semibold text-gray-700">{category.title}</h3>
                                        <ul className="mt-3 space-y-2">
                                            {category.links.map(link => (
                                                <li key={link.id}>
                                                    <a href="#" className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600">
                                                        <span>{link.label}</span>
                                                        <ArrowUpRightIcon />
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellingView;