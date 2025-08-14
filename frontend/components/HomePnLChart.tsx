
import React from 'react';
import { 
    ComposedChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer, 
    Legend
} from 'recharts';
import { HOME_PNL_DATA, FilterIcon, DotsHorizontalIcon } from '../constants';

const formatYAxis = (tickItem: number) => `${tickItem} M`;

export const HomePnLChart: React.FC = () => {
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">P&L</h3>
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
                    <ComposedChart
                        data={HOME_PNL_DATA}
                        margin={{ top: 5, right: 20, left: -20, bottom: 20 }}
                        barGap={10}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis 
                            dataKey="name" 
                            tickLine={false} 
                            axisLine={{ stroke: '#E5E7EB' }} 
                            dy={10} 
                            tick={{ fill: '#6B7280', fontSize: 12 }} 
                        />
                        <YAxis
                            yAxisId="left"
                            orientation="left"
                            tickFormatter={formatYAxis}
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: '#6B7280', fontSize: 12 }}
                            domain={[-10, 25]}
                        />
                        <Tooltip
                            contentStyle={{
                                background: '#ffffff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '0.5rem',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                            }}
                            formatter={(value: number, name: string) => [`${value} M`, name.charAt(0).toUpperCase() + name.slice(1)]}
                        />
                        <Legend
                            verticalAlign="bottom"
                            align="center"
                            wrapperStyle={{ paddingTop: '20px' }}
                            iconType="circle"
                            iconSize={8}
                        />
                        <Bar yAxisId="left" dataKey="income" fill="#F472B6" name="Income" barSize={20} />
                        <Bar yAxisId="left" dataKey="expense" fill="#3B82F6" name="Expense" barSize={20} />
                        <Bar yAxisId="left" dataKey="net" fill="#22C55E" name="Net Profit/Loss" barSize={20} />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
