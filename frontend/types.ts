import type { ReactNode } from 'react';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: ReactNode;
  subItems?: SidebarNavItem[];
  href?: string;
}

export interface HomePnlData {
    name: string;
    income: number;
    expense: number;
    net: number;
}

export interface DashboardSummaryCardData {
  id: string;
  title: string;
  value: string;
  icon: React.FC<{ className?: string }>;
}

export interface DashboardQuickAccessLink {
    id: string;
    label: string;
    icon: React.FC<{ className?: string }>;
    count?: number;
}

export interface DashboardReportCategory {
    id: string;
    title: string;
    links: { id: string; label: string; }[];
}

export interface SetupStep {
    id: string;
    label:string;
    status: 'completed' | 'current' | 'pending';
}

export interface ProfitLossData {
    name: string;
    value: number;
}

export interface SimpleShortcut {
    id: string;
    label: string;
}

export interface ReportCategory {
    id: string;
    title: string;
    links: { id: string; label: string; }[];
}

export interface ReceivablesShortcut {
    id: string;
    label: string;
    count?: number;
}

export interface TrendData {
    name: string;
    value: number;
}

export interface BuyingShortcut {
    id: string;
    label: string;
    badge?: {
        text: string;
        color: 'green' | 'yellow' | 'orange';
    };
}

export type BuyingReportCategory = ReportCategory;

export interface SellingShortcut {
    id: string;
    label: string;
    badge?: {
        text: string;
        color: 'gray' | 'yellow';
    };
}

export type SellingReportCategory = ReportCategory;

export type RexOneShortcut = SimpleShortcut;
export type RexOneSettingsCategory = ReportCategory;
