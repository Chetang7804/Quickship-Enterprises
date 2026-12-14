import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpDown,
  BarChart3,
  Bell,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Eye,
  FileText,
  Filter,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  Trash2,
  Upload,
  User,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import {
  ADMIN_DATA,
  MERCHANT_DATA,
  PageRoute,
  PARTNER_COURIERS,
  SAMPLE_SHIPMENTS,
  ShipmentRecord,
  SITE_INFO,
} from '../data/quickshipData';
import { QuickShipLogo } from '../components/BrandMark';

interface DashboardPageProps {
  onNavigate: (route: PageRoute) => void;
  pendingBooking?: {
    courier: string;
    rate: number;
    mode: string;
    eta: string;
    paymentMode: 'Prepaid' | 'COD';
    weight: string;
    pickupPin: string;
    deliveryPin: string;
  } | null;
  onClearPendingBooking?: () => void;
}

type WorkspaceMode = 'merchant' | 'admin';
type StatusTab = 'All' | 'Picked Up' | 'In Transit' | 'Delivered' | 'NDR Raised';

interface OperationalOrder extends ShipmentRecord {
  merchantName: string;
  pickupAddress: string;
  timeLabel: string;
  channel: string;
}

const MERCHANT_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'shipments', label: 'Forward Orders', icon: Package },
  { id: 'ndr-alerts', label: 'NDR & Exceptions', icon: AlertTriangle },
  { id: 'invoices', label: 'Finances & Invoices', icon: FileText },
  { id: 'wallet', label: 'Wallet', icon: Wallet },
  { id: 'bulk-upload', label: 'Bulk Upload', icon: Upload },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'support', label: 'Support', icon: HelpCircle },
];

const ADMIN_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'shipments', label: 'Forward Orders', icon: Package },
  { id: 'merchants', label: 'Merchants', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'support', label: 'Support', icon: HelpCircle },
];

const INITIAL_ORDERS: OperationalOrder[] = SAMPLE_SHIPMENTS.map((item, idx) => ({
  ...item,
  merchantName:
    ADMIN_DATA.merchantsList[idx % ADMIN_DATA.merchantsList.length]?.name ||
    'QuickShip Merchant',
  pickupAddress: 'Indore Lig Sector-B · 452001',
  timeLabel: item.steps[0]?.time || item.date,
  channel: 'QuickShip Connect',
}));

export function DashboardPage({
  onNavigate,
  pendingBooking,
  onClearPendingBooking,
}: DashboardPageProps) {
  const [workspace, setWorkspace] = useState<WorkspaceMode>('merchant');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  const [orders, setOrders] = useState<OperationalOrder[]>(INITIAL_ORDERS);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<OperationalOrder | null>(null);

  // Filter controls matching the operational table layout
  const [dateFilterType, setDateFilterType] = useState('Manifested Date');
  const [fromDate, setFromDate] = useState('2026-11-20');
  const [toDate, setToDate] = useState('2026-11-30');
  const [paymentFilter, setPaymentFilter] = useState<'All' | 'Prepaid' | 'COD'>('All');
  const [courierFilter, setCourierFilter] = useState<string>('All');
  const [statusTab, setStatusTab] = useState<StatusTab>('All');
  const [orderIdQuery, setOrderIdQuery] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [entriesLimit, setEntriesLimit] = useState<number>(10);
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [statusNotice, setStatusNotice] = useState<string>('');

  // Analytics & volume range toggles
  const [volumeRange, setVolumeRange] = useState<'6m' | '3m'>('6m');
  const [analyticsRange, setAnalyticsRange] = useState<'year' | 'q4'>('year');

  // Create shipment modal state
  const [createOpen, setCreateOpen] = useState(Boolean(pendingBooking));
  const [newDest, setNewDest] = useState('Jaipur');
  const [newCourier, setNewCourier] = useState(
    pendingBooking?.courier || 'Delhivery'
  );
  const [newPayment, setNewPayment] = useState<'Prepaid' | 'COD'>(
    pendingBooking?.paymentMode || 'Prepaid'
  );
  const [newWeight, setNewWeight] = useState(pendingBooking?.weight || '1.0 kg');
  const [walletBalance, setWalletBalance] = useState(12500);
  const [rechargeDone, setRechargeDone] = useState(false);

  const navItems = workspace === 'merchant' ? MERCHANT_NAV : ADMIN_NAV;

  const handleWorkspaceSwitch = (mode: WorkspaceMode) => {
    setWorkspace(mode);
    setActiveTab('dashboard');
    setStatusNotice('');
  };

  const statusCounts = useMemo(() => {
    const counts: Record<StatusTab, number> = {
      All: orders.length,
      'Picked Up': 0,
      'In Transit': 0,
      Delivered: 0,
      'NDR Raised': 0,
    };
    orders.forEach((o) => {
      counts[o.status] = (counts[o.status] || 0) + 1;
    });
    return counts;
  }, [orders]);

  const parseOrderIsoDate = (dateStr: string): string => {
    if (dateStr === 'Today') return '2026-11-30';
    const match = dateStr.match(/^(\d{1,2})\s+([A-Za-z]{3})/);
    if (!match) return '2026-11-25';
    const day = match[1].padStart(2, '0');
    const months: Record<string, string> = {
      Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
      Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12',
    };
    const mon = months[match[2]] || '11';
    return `2026-${mon}-${day}`;
  };

  const filteredOrders = useMemo(() => {
    const searchQ = tableSearch.trim().toLowerCase();
    const idQ = orderIdQuery.trim().toLowerCase();

    const list = orders.filter((o) => {
      const orderIso = parseOrderIsoDate(o.date);
      if (fromDate && orderIso < fromDate) return false;
      if (toDate && orderIso > toDate) return false;
      if (statusTab !== 'All' && o.status !== statusTab) return false;
      if (paymentFilter !== 'All' && o.payment !== paymentFilter) return false;
      if (courierFilter !== 'All' && o.courier !== courierFilter) return false;
      if (idQ && !o.id.toLowerCase().includes(idQ)) return false;
      if (
        searchQ &&
        !(
          o.id.toLowerCase().includes(searchQ) ||
          o.destination.toLowerCase().includes(searchQ) ||
          o.courier.toLowerCase().includes(searchQ) ||
          o.status.toLowerCase().includes(searchQ) ||
          o.merchantName.toLowerCase().includes(searchQ) ||
          o.payment.toLowerCase().includes(searchQ)
        )
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list].sort((a, b) =>
      sortAsc ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id)
    );
    return sorted.slice(0, entriesLimit);
  }, [
    orders,
    fromDate,
    toDate,
    statusTab,
    paymentFilter,
    courierFilter,
    orderIdQuery,
    tableSearch,
    entriesLimit,
    sortAsc,
  ]);

  const volumePoints = useMemo(() => {
    return volumeRange === '3m'
      ? MERCHANT_DATA.volumeSeries.slice(-3)
      : MERCHANT_DATA.volumeSeries;
  }, [volumeRange]);

  const adminBars = useMemo(() => {
    return analyticsRange === 'q4'
      ? ADMIN_DATA.monthlyBars.slice(-3)
      : ADMIN_DATA.monthlyBars;
  }, [analyticsRange]);

  const allVisibleSelected =
    filteredOrders.length > 0 &&
    filteredOrders.every((o) => selectedIds.includes(o.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredOrders.map((o) => o.id));
    }
  };

  const toggleRowSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetFilters = () => {
    setDateFilterType('Manifested Date');
    setFromDate('2026-11-20');
    setToDate('2026-11-30');
    setPaymentFilter('All');
    setCourierFilter('All');
    setStatusTab('All');
    setOrderIdQuery('');
    setTableSearch('');
    setStatusNotice('All table filters reset.');
  };

  const handleCloneOrder = (order: OperationalOrder) => {
    const newId = `QST${Math.floor(10000000 + Math.random() * 89999999)}`;
    const cloned: OperationalOrder = {
      ...order,
      id: newId,
      status: 'Picked Up',
      date: 'Today',
      timeLabel: 'Just now',
    };
    setOrders((prev) => [cloned, ...prev]);
    setStatusNotice(`Cloned ${order.id} as ${newId}.`);
  };

  const handleCancelOrder = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    setStatusNotice(`Removed order ${id} from active queue.`);
  };

  const handleExportCsv = () => {
    const headers = [
      'Order ID',
      'Date',
      'Status',
      'Amount',
      'Payment Mode',
      'Destination',
      'Pickup Hub',
      'Weight',
      'Courier',
    ];
    const rows = filteredOrders.map((o) => [
      o.id,
      o.date,
      o.status,
      o.amount,
      o.payment,
      o.destination,
      o.pickupAddress,
      o.weight,
      o.courier,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `quickship-${workspace}-orders.csv`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusNotice(`Exported ${filteredOrders.length} rows to CSV.`);
  };

  const handleCreateShipment = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `QST${Math.floor(10000000 + Math.random() * 89999999)}`;
    const created: OperationalOrder = {
      id,
      origin: 'Indore, MP',
      destination: newDest.trim() || 'Delhi',
      courier: newCourier,
      status: 'Picked Up',
      date: 'Today',
      weight: newWeight,
      amount: '₹1,150',
      payment: newPayment,
      merchantName: workspace === 'admin' ? 'ABC Logistics' : 'QuickShip Merchant',
      pickupAddress: 'Indore Lig Sector-B · 452001',
      timeLabel: 'Just now',
      channel: 'QuickShip Connect',
      steps: [
        { label: 'Order Manifested', location: 'Indore Hub (452001)', time: 'Just now', completed: true },
        { label: 'Picked Up by Courier', location: 'Indore Lig Sector-B', time: 'Scheduled Today', completed: false },
        { label: 'In Transit', location: 'Line Haul', time: 'Pending', completed: false },
        { label: 'Delivered', location: newDest.trim() || 'Delhi', time: 'Est. 2-3 Days', completed: false },
      ],
    };
    setOrders((prev) => [created, ...prev]);
    setCreateOpen(false);
    setStatusNotice(`Created shipment ${id} via ${newCourier}.`);
    if (onClearPendingBooking) onClearPendingBooking();
  };

  const statusTabs: { key: StatusTab; label: string }[] = [
    { key: 'All', label: 'All' },
    { key: 'Picked Up', label: 'Picked Up' },
    { key: 'In Transit', label: 'In Transit' },
    { key: 'Delivered', label: 'Delivered' },
    { key: 'NDR Raised', label: 'NDR Raised' },
  ];

  const renderOperationalTableSection = (title: string) => (
    <div className="rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
      {/* Header Title + Action Buttons Row */}
      <div className="px-5 sm:px-6 py-4 border-b border-violet-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-extrabold text-[#1E0B3B]">
            {title}
          </h2>
          <p className="text-xs text-slate-500">
            {workspace === 'merchant'
              ? 'Merchant order fulfillment queue, live tracking statuses & COD breakdown'
              : 'Platform-wide merchant shipments, courier allocation & exception monitoring'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setStatusTab('All');
              setStatusNotice('Live shipment statuses refreshed.');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-100 px-3 py-2 text-xs font-semibold text-violet-900 hover:bg-violet-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5 text-violet-700" />
            <span>Live Statuses ({orders.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/rate-calculator')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Check Rates</span>
          </button>

          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#240E4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Order</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Orders (CSV)</span>
          </button>
        </div>
      </div>

      {/* Multi-Field Filter Bar */}
      <div className="px-5 sm:px-6 py-4 border-b border-violet-100 bg-[#F7F4FF]/45 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Filter By Date :
            </label>
            <select
              value={dateFilterType}
              onChange={(e) => setDateFilterType(e.target.value)}
              className="w-full rounded-lg border border-violet-200 bg-white px-2.5 py-2 text-xs text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
            >
              <option value="Manifested Date">Manifested Date</option>
              <option value="Pickup Date">Pickup Date</option>
              <option value="Delivery Date">Delivery Date</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              From :
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full rounded-lg border border-violet-200 bg-white px-2.5 py-1.5 text-xs font-mono text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              To :
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full rounded-lg border border-violet-200 bg-white px-2.5 py-1.5 text-xs font-mono text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Payment Mode :
            </label>
            <select
              value={paymentFilter}
              onChange={(e) =>
                setPaymentFilter(e.target.value as 'All' | 'Prepaid' | 'COD')
              }
              className="w-full rounded-lg border border-violet-200 bg-white px-2.5 py-2 text-xs text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
            >
              <option value="All">All</option>
              <option value="Prepaid">Prepaid</option>
              <option value="COD">COD</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Courier Partner :
            </label>
            <select
              value={courierFilter}
              onChange={(e) => setCourierFilter(e.target.value)}
              className="w-full rounded-lg border border-violet-200 bg-white px-2.5 py-2 text-xs text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
            >
              <option value="All">All Couriers</option>
              {PARTNER_COURIERS.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Order ID / Tracking :
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={orderIdQuery}
                onChange={(e) => setOrderIdQuery(e.target.value)}
                placeholder="e.g. QST2345"
                className="w-full min-w-0 rounded-lg border border-violet-200 bg-white px-2.5 py-2 text-xs font-mono text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  setStatusNotice(
                    `Filtered ${filteredOrders.length} matching orders.`
                  )
                }
                className="rounded-lg bg-violet-700 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Filter
              </button>
              <button
                type="button"
                onClick={handleResetFilters}
                title="Reset filters"
                aria-label="Reset filters"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-200 bg-white text-violet-700 hover:bg-violet-50 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Status Filter Strip */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {statusTabs.map((tab) => {
            const active = statusTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusTab(tab.key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#240E4A] text-white shadow-xs'
                    : 'bg-white border border-violet-200/80 text-[#1E0B3B] hover:bg-violet-50'
                }`}
              >
                {tab.label} ({statusCounts[tab.key]})
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Bar + Show Entries + Table Search */}
      <div className="px-5 sm:px-6 py-3.5 border-b border-violet-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-3 py-1.5 text-xs font-semibold text-white tabular-nums">
            <Filter className="h-3 w-3" />
            <span>
              Selected : {selectedIds.length}/{filteredOrders.length}
            </span>
          </span>

          <label className="inline-flex items-center gap-2 text-xs text-slate-600">
            <span>Show</span>
            <select
              value={entriesLimit}
              onChange={(e) => setEntriesLimit(Number(e.target.value))}
              className="rounded-md border border-violet-200 bg-white px-2 py-1 text-xs font-mono font-semibold text-[#1E0B3B]"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span>entries</span>
          </label>

          {statusNotice && (
            <span className="text-xs font-medium text-violet-700">
              {statusNotice}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-600">Search:</span>
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              placeholder="Filter orders..."
              aria-label="Search orders table"
              className="rounded-lg border border-violet-200 bg-[#F7F4FF]/50 pl-8 pr-3 py-1.5 text-xs text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Main Orders Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
              <th className="py-3 px-4 w-10">
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={toggleSelectAll}
                  aria-label="Select all visible orders"
                  className="h-4 w-4 rounded border-violet-300 text-violet-700 focus:ring-violet-600 cursor-pointer"
                />
              </th>
              <th className="py-3 px-4 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => setSortAsc((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-bold text-[#1E0B3B] hover:text-violet-700 cursor-pointer"
                >
                  <span>Order ID</span>
                  <ArrowUpDown className="h-3 w-3 text-slate-400" />
                </button>
              </th>
              <th className="py-3 px-4 whitespace-nowrap">Order Details</th>
              <th className="py-3 px-4 whitespace-nowrap">Order Amount</th>
              <th className="py-3 px-4 whitespace-nowrap">Pay Mode</th>
              <th className="py-3 px-4 whitespace-nowrap">
                {workspace === 'admin' ? 'Merchant / Dest' : 'Destination'}
              </th>
              <th className="py-3 px-4 whitespace-nowrap">Pickup Address</th>
              <th className="py-3 px-4 whitespace-nowrap">Weight</th>
              <th className="py-3 px-4 whitespace-nowrap">Courier</th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-violet-100">
            {filteredOrders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-violet-50/50 transition-colors"
              >
                <td className="py-3.5 px-4">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(order.id)}
                    onChange={() => toggleRowSelection(order.id)}
                    aria-label={`Select order ${order.id}`}
                    className="h-4 w-4 rounded border-violet-300 text-violet-700 focus:ring-violet-600 cursor-pointer"
                  />
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="font-mono font-bold text-violet-700 hover:underline tabular-nums cursor-pointer"
                  >
                    {order.id}
                  </button>
                  <div className="text-[11px] font-mono text-slate-500 tabular-nums mt-0.5">
                    {order.date} · {order.timeLabel}
                  </div>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <div className="font-semibold text-[#1E0B3B]">{order.status}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {order.channel}
                  </div>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap font-mono tabular-nums">
                  <div className="font-bold text-[#1E0B3B]">{order.amount}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    COD : {order.payment === 'COD' ? order.amount : '₹0'}
                  </div>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${
                      order.payment === 'Prepaid'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                        : 'bg-rose-50 text-rose-700 border border-rose-200/70'
                    }`}
                  >
                    {order.payment}
                  </span>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <div className="font-semibold text-[#1E0B3B]">
                    {order.destination}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {workspace === 'admin' ? order.merchantName : order.origin}
                  </div>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-600">
                  {order.pickupAddress}
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap font-mono font-semibold text-[#1E0B3B] tabular-nums">
                  {order.weight}
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap font-semibold text-violet-800">
                  {order.courier}
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="inline-flex items-center gap-1 rounded-md border border-violet-200 bg-white px-2.5 py-1 text-xs font-semibold text-violet-800 hover:bg-violet-50 cursor-pointer"
                    >
                      <Eye className="h-3 w-3" />
                      <span>View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCloneOrder(order)}
                      className="inline-flex items-center gap-1 rounded-md bg-violet-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-violet-800 cursor-pointer"
                    >
                      <Copy className="h-3 w-3" />
                      <span>Clone</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCancelOrder(order.id)}
                      className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={10} className="py-10 text-center text-sm text-slate-500">
                  No shipments match the current filters.{' '}
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="font-semibold text-violet-700 hover:underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-100px)] bg-[#F7F4FF] flex flex-col lg:flex-row">
      {/* Dark Royal Purple Sidebar */}
      {sidebarOpen && (
        <aside className="w-full lg:w-64 shrink-0 bg-[#240E4A] text-violet-100 flex flex-col justify-between p-5 border-b lg:border-b-0 lg:border-r border-violet-900/60">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <QuickShipLogo dark compact />
            </div>

            {/* Workspace Switcher: Merchant vs Admin */}
            <div className="rounded-xl bg-white/10 p-1 grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => handleWorkspaceSwitch('merchant')}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  workspace === 'merchant'
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-violet-200 hover:text-white'
                }`}
              >
                Merchant
              </button>
              <button
                type="button"
                onClick={() => handleWorkspaceSwitch('admin')}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  workspace === 'admin'
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-violet-200 hover:text-white'
                }`}
              >
                Admin
              </button>
            </div>

            <div className="space-y-2">
              <div className="px-3 text-[11px] font-bold tracking-wider text-violet-300/70">
                MAIN
              </div>
              <nav
                className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1"
                aria-label="Workspace Navigation"
              >
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-violet-600 text-white shadow-sm'
                          : 'text-violet-200/85 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {isActive ? (
                        <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-80 hidden lg:block" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50 hidden lg:block" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-violet-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              <span>Back to Website</span>
            </button>
          </div>
        </aside>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Header Bar matching Screenshot */}
        <header className="bg-white border-b border-violet-200/80 px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle workspace sidebar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-violet-200 text-[#1E0B3B] hover:bg-violet-50 cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <span className="text-[11px] font-semibold text-violet-700 block">
                {workspace === 'merchant' ? 'Merchant Workspace' : 'Admin Workspace'}
              </span>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#1E0B3B] leading-tight">
                {workspace === 'merchant' ? 'Merchant Dashboard' : 'Admin Dashboard'}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setActiveTab(workspace === 'merchant' ? 'wallet' : 'analytics')}
              className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#1E0B3B] cursor-pointer whitespace-nowrap"
            >
              {workspace === 'merchant' ? (
                <>
                  Wallet Balance :{' '}
                  <span className="font-mono font-bold text-emerald-600 tabular-nums">
                    ₹{walletBalance.toLocaleString('en-IN')}
                  </span>
                </>
              ) : (
                <>
                  Platform Revenue :{' '}
                  <span className="font-mono font-bold text-violet-700 tabular-nums">
                    {ADMIN_DATA.kpis[2].value}
                  </span>
                </>
              )}
            </button>

            <div className="relative hidden sm:block">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                placeholder="Search AWB / City / Courier / Order ID"
                aria-label="Global workspace search"
                className="w-64 rounded-lg border border-violet-200 bg-[#F7F4FF]/60 pl-8 pr-3 py-1.5 text-xs text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveTab(workspace === 'merchant' ? 'ndr-alerts' : 'support')
              }
              aria-label="View alerts"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-violet-200 bg-white text-violet-800 hover:bg-violet-50 transition-colors cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white tabular-nums">
                {workspace === 'merchant' ? '5' : '45'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                handleWorkspaceSwitch(workspace === 'merchant' ? 'admin' : 'merchant')
              }
              title="Switch workspace"
              className="flex items-center gap-2 rounded-lg border border-violet-200 bg-[#F7F4FF] px-3 py-1.5 hover:bg-violet-100/70 transition-colors cursor-pointer"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-700 text-[11px] font-bold text-white">
                {workspace === 'merchant' ? 'M' : 'A'}
              </span>
              <span className="text-xs font-semibold text-[#1E0B3B]">
                {workspace === 'merchant' ? 'Merchant' : 'Admin'}
              </span>
            </button>
          </div>
        </header>

        {/* Main Workspace Viewport */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* MERCHANT DASHBOARD (All data represented in Table Form) */}
          {workspace === 'merchant' && activeTab === 'dashboard' && (
            <div className="space-y-6">
              {renderOperationalTableSection('All Forward Orders')}

              {/* Merchant KPI & COD Remittance Table */}
              <div className="rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                <div className="px-6 py-4 border-b border-violet-100 flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-[#1E0B3B]">
                    Merchant Account &amp; COD Remittance Summary
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('invoices')}
                    className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
                  >
                    View Invoices
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                        <th className="py-3 px-5">Metric</th>
                        <th className="py-3 px-5">Current Value</th>
                        <th className="py-3 px-5">Trend / Settlement Note</th>
                        <th className="py-3 px-5 text-right">Quick Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-violet-100">
                      {MERCHANT_DATA.kpis.map((kpi, idx) => (
                        <tr key={kpi.label} className="hover:bg-violet-50/40">
                          <td className="py-3.5 px-5 font-semibold text-[#1E0B3B]">
                            {kpi.label}
                          </td>
                          <td className="py-3.5 px-5 font-mono font-bold text-[#1E0B3B] tabular-nums">
                            {idx === 2
                              ? `₹${walletBalance.toLocaleString('en-IN')}`
                              : idx === 0
                              ? (1250 + (orders.length - SAMPLE_SHIPMENTS.length)).toLocaleString('en-IN')
                              : kpi.value}
                          </td>
                          <td
                            className={`py-3.5 px-5 text-xs font-semibold tabular-nums ${
                              kpi.positive ? 'text-emerald-700' : 'text-amber-700'
                            }`}
                          >
                            {kpi.trend}
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                if (idx === 0) setActiveTab('shipments');
                                else if (idx === 1) setActiveTab('invoices');
                                else if (idx === 2) setActiveTab('wallet');
                                else setActiveTab('ndr-alerts');
                              }}
                              className="rounded-lg border border-violet-200 px-3 py-1 text-xs font-semibold text-violet-700 hover:bg-violet-50 cursor-pointer"
                            >
                              Open
                            </button>
                          </td>
                        </tr>
                      ))}
                      <tr className="hover:bg-violet-50/40 bg-amber-50/25">
                        <td className="py-3.5 px-5 font-semibold text-[#1E0B3B]">
                          COD Remittance ({MERCHANT_DATA.codRemittance.status})
                        </td>
                        <td className="py-3.5 px-5 font-mono font-bold text-[#1E0B3B] tabular-nums">
                          {MERCHANT_DATA.codRemittance.pendingAmount}
                        </td>
                        <td className="py-3.5 px-5 text-xs text-slate-600">
                          {MERCHANT_DATA.codRemittance.cycle} · {MERCHANT_DATA.codRemittance.lastSettled}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => setActiveTab('invoices')}
                            className="rounded-lg border border-violet-200 px-3 py-1 text-xs font-semibold text-violet-700 hover:bg-violet-50 cursor-pointer"
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Monthly Shipment Volume Table + Invoices Table */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-4 border-b border-violet-100 flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-[#1E0B3B]">
                      Shipment Volume Breakdown
                    </h2>
                    <select
                      aria-label="Shipment volume range"
                      value={volumeRange}
                      onChange={(e) =>
                        setVolumeRange(e.target.value as '6m' | '3m')
                      }
                      className="rounded-lg border border-violet-200 bg-violet-50/40 px-3 py-1 text-xs font-semibold text-[#1E0B3B] focus:outline-none"
                    >
                      <option value="6m">Last 6 Months</option>
                      <option value="3m">Last 3 Months</option>
                    </select>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                          <th className="py-3 px-5">Month</th>
                          <th className="py-3 px-5">Shipments</th>
                          <th className="py-3 px-5 text-right">Share of Period</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-violet-100">
                        {volumePoints.map((pt) => {
                          const total = volumePoints.reduce((s, p) => s + p.value, 0);
                          const share = Math.round((pt.value / total) * 100);
                          return (
                            <tr key={pt.month} className="hover:bg-violet-50/40">
                              <td className="py-3 px-5 font-semibold text-[#1E0B3B]">
                                {pt.month}
                              </td>
                              <td className="py-3 px-5 font-mono font-bold text-violet-700 tabular-nums">
                                {pt.value}
                              </td>
                              <td className="py-3 px-5 text-right font-mono text-xs text-slate-600 tabular-nums">
                                {share}%
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-4 border-b border-violet-100 flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-[#1E0B3B]">
                      Recent Billing Invoices
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('bulk-upload')}
                      className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
                    >
                      Bulk Upload CSV
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                          <th className="py-3 px-5">Invoice ID</th>
                          <th className="py-3 px-5">Period</th>
                          <th className="py-3 px-5">Shipments</th>
                          <th className="py-3 px-5">Amount</th>
                          <th className="py-3 px-5 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-violet-100">
                        {MERCHANT_DATA.invoices.map((inv) => (
                          <tr key={inv.id} className="hover:bg-violet-50/40">
                            <td className="py-3 px-5 font-mono font-semibold text-[#1E0B3B] tabular-nums">
                              {inv.id}
                            </td>
                            <td className="py-3 px-5 text-xs text-slate-600">
                              {inv.period}
                            </td>
                            <td className="py-3 px-5 font-mono tabular-nums">
                              {inv.shipments}
                            </td>
                            <td className="py-3 px-5 font-mono font-bold text-[#1E0B3B] tabular-nums">
                              {inv.amount}
                            </td>
                            <td className="py-3 px-5 text-right text-xs font-semibold text-emerald-700">
                              {inv.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ADMIN DASHBOARD (All data represented in Table Form) */}
          {workspace === 'admin' && activeTab === 'dashboard' && (
            <div className="space-y-6">
              {renderOperationalTableSection('All Forward Orders — Platform Queue')}

              {/* Platform KPI Summary Table + Revenue Mix Table */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-4 border-b border-violet-100">
                    <h2 className="font-display text-base font-bold text-[#1E0B3B]">
                      Platform Performance Summary
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                          <th className="py-3 px-5">Platform Metric</th>
                          <th className="py-3 px-5">Value</th>
                          <th className="py-3 px-5 text-right">Growth / SLA</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-violet-100">
                        {ADMIN_DATA.kpis.map((kpi) => (
                          <tr key={kpi.label} className="hover:bg-violet-50/40">
                            <td className="py-3.5 px-5 font-semibold text-[#1E0B3B]">
                              {kpi.label}
                            </td>
                            <td className="py-3.5 px-5 font-mono font-bold text-[#1E0B3B] tabular-nums">
                              {kpi.value}
                            </td>
                            <td
                              className={`py-3.5 px-5 text-right text-xs font-semibold tabular-nums ${
                                kpi.positive ? 'text-emerald-700' : 'text-violet-700'
                              }`}
                            >
                              {kpi.trend}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-4 border-b border-violet-100">
                    <h2 className="font-display text-base font-bold text-[#1E0B3B]">
                      Revenue Overview by Mode
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                          <th className="py-3 px-5">Transit Mode</th>
                          <th className="py-3 px-5 text-right">Revenue Share</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-violet-100">
                        {ADMIN_DATA.revenueMix.map((item) => (
                          <tr key={item.label} className="hover:bg-violet-50/40">
                            <td className="py-3.5 px-5 font-semibold text-[#1E0B3B]">
                              {item.label}
                            </td>
                            <td className="py-3.5 px-5 text-right font-mono font-bold text-violet-700 tabular-nums">
                              {item.percent}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Monthly Shipment Analytics Table + Courier Performance Table */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-4 border-b border-violet-100 flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-[#1E0B3B]">
                      Shipment Analytics by Month
                    </h2>
                    <select
                      aria-label="Shipment analytics timeframe"
                      value={analyticsRange}
                      onChange={(e) =>
                        setAnalyticsRange(e.target.value as 'year' | 'q4')
                      }
                      className="rounded-lg border border-violet-200 bg-violet-50/40 px-3 py-1 text-xs font-semibold text-[#1E0B3B] focus:outline-none"
                    >
                      <option value="year">This Year</option>
                      <option value="q4">Oct – Dec</option>
                    </select>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                          <th className="py-3 px-5">Month</th>
                          <th className="py-3 px-5 text-right">Shipments Volume</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-violet-100">
                        {adminBars.map((bar) => (
                          <tr key={bar.month} className="hover:bg-violet-50/40">
                            <td className="py-3 px-5 font-semibold text-[#1E0B3B]">
                              {bar.month}
                            </td>
                            <td className="py-3 px-5 text-right font-mono font-bold text-violet-700 tabular-nums">
                              {bar.value}K
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-4 border-b border-violet-100">
                    <h2 className="font-display text-base font-bold text-[#1E0B3B]">
                      Courier Performance SLA
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                          <th className="py-3 px-5">Courier Partner</th>
                          <th className="py-3 px-5">Service Tier</th>
                          <th className="py-3 px-5 text-right">On-Time SLA</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-violet-100">
                        {PARTNER_COURIERS.map((partner) => (
                          <tr key={partner.name} className="hover:bg-violet-50/40">
                            <td className="py-3 px-5 font-semibold text-[#1E0B3B]">
                              {partner.name}
                            </td>
                            <td className="py-3 px-5 text-xs text-slate-600">
                              {partner.tag}
                            </td>
                            <td className="py-3 px-5 text-right font-mono font-bold text-violet-700 tabular-nums">
                              {partner.performance}%
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Merchants Directory Table + Recent Activity Table */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-4 border-b border-violet-100 flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-[#1E0B3B]">
                      Active Merchants Directory
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('merchants')}
                      className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
                    >
                      Manage Merchants
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                          <th className="py-3 px-5">Merchant</th>
                          <th className="py-3 px-5">City</th>
                          <th className="py-3 px-5">Monthly Orders</th>
                          <th className="py-3 px-5">Plan</th>
                          <th className="py-3 px-5 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-violet-100">
                        {ADMIN_DATA.merchantsList.map((m) => (
                          <tr key={m.name} className="hover:bg-violet-50/40">
                            <td className="py-3 px-5 font-semibold text-[#1E0B3B]">
                              {m.name}
                            </td>
                            <td className="py-3 px-5 text-slate-600">{m.city}</td>
                            <td className="py-3 px-5 font-mono tabular-nums">
                              {m.monthlyOrders}
                            </td>
                            <td className="py-3 px-5 text-xs text-slate-600">
                              {m.plan}
                            </td>
                            <td className="py-3 px-5 text-right text-xs font-semibold text-emerald-700">
                              {m.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-4 border-b border-violet-100">
                    <h2 className="font-display text-base font-bold text-[#1E0B3B]">
                      Recent System Activity
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                          <th className="py-3 px-5">Event</th>
                          <th className="py-3 px-5 text-right">Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-violet-100">
                        {ADMIN_DATA.recentActivity.map((act) => (
                          <tr key={act.title} className="hover:bg-violet-50/40">
                            <td className="py-3.5 px-5 font-medium text-[#1E0B3B]">
                              {act.title}
                            </td>
                            <td className="py-3.5 px-5 text-right font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                              {act.time}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECONDARY WORKSPACE TABS (Working tabular views for all sidebar links) */}
          {activeTab !== 'dashboard' && (
            <div className="space-y-6">
              {activeTab === 'shipments' &&
                renderOperationalTableSection('Forward Orders Queue')}

              {activeTab !== 'shipments' && (
                <div className="rounded-2xl border border-violet-200/80 bg-white overflow-hidden">
                  <div className="px-6 py-4 border-b border-violet-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h2 className="font-display text-lg font-extrabold text-[#1E0B3B] capitalize">
                      {activeTab.replace('-', ' ')}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('dashboard')}
                      className="text-xs font-semibold text-violet-700 hover:underline self-start sm:self-auto cursor-pointer"
                    >
                      Back to Dashboard Overview
                    </button>
                  </div>

                  {activeTab === 'wallet' && (
                    <div className="p-6 space-y-5">
                      <table className="w-full text-left border-collapse text-sm border border-violet-100 rounded-xl overflow-hidden">
                        <thead>
                          <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                            <th className="py-3 px-5">Wallet Account</th>
                            <th className="py-3 px-5">Available Balance</th>
                            <th className="py-3 px-5">COD Pending</th>
                            <th className="py-3 px-5 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="py-4 px-5 font-semibold text-[#1E0B3B]">
                              QuickShip Shipping Credits
                            </td>
                            <td className="py-4 px-5 font-mono text-lg font-extrabold text-[#1E0B3B] tabular-nums">
                              ₹{walletBalance.toLocaleString('en-IN')}
                            </td>
                            <td className="py-4 px-5 font-mono font-semibold text-amber-700 tabular-nums">
                              {MERCHANT_DATA.codRemittance.pendingAmount}
                            </td>
                            <td className="py-4 px-5 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  setWalletBalance((w) => w + 5000);
                                  setRechargeDone(true);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-800 cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                <span>Add ₹5,000 Credit</span>
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      {rechargeDone && (
                        <p className="text-xs font-semibold text-emerald-700">
                          Wallet credited by ₹5,000. Ready for shipment booking.
                        </p>
                      )}
                    </div>
                  )}

                  {activeTab === 'invoices' && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                            <th className="py-3 px-5">Invoice ID</th>
                            <th className="py-3 px-5">Billing Period</th>
                            <th className="py-3 px-5">Shipments</th>
                            <th className="py-3 px-5">Amount</th>
                            <th className="py-3 px-5 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-violet-100">
                          {MERCHANT_DATA.invoices.map((inv) => (
                            <tr key={inv.id} className="hover:bg-violet-50/40">
                              <td className="py-3.5 px-5 font-mono font-semibold text-[#1E0B3B]">
                                {inv.id}
                              </td>
                              <td className="py-3.5 px-5">{inv.period}</td>
                              <td className="py-3.5 px-5 font-mono tabular-nums">
                                {inv.shipments}
                              </td>
                              <td className="py-3.5 px-5 font-mono font-bold tabular-nums">
                                {inv.amount}
                              </td>
                              <td className="py-3.5 px-5 text-right font-semibold text-emerald-700">
                                {inv.status}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activeTab === 'merchants' && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                            <th className="py-3 px-5">Merchant</th>
                            <th className="py-3 px-5">City</th>
                            <th className="py-3 px-5">Monthly Orders</th>
                            <th className="py-3 px-5">Plan</th>
                            <th className="py-3 px-5 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-violet-100">
                          {ADMIN_DATA.merchantsList.map((m) => (
                            <tr key={m.name} className="hover:bg-violet-50/40">
                              <td className="py-3.5 px-5 font-semibold text-[#1E0B3B]">
                                {m.name}
                              </td>
                              <td className="py-3.5 px-5">{m.city}</td>
                              <td className="py-3.5 px-5 font-mono tabular-nums">
                                {m.monthlyOrders}
                              </td>
                              <td className="py-3.5 px-5">{m.plan}</td>
                              <td className="py-3.5 px-5 text-right font-semibold text-emerald-700">
                                {m.status}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activeTab === 'analytics' && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                            <th className="py-3 px-5">Month</th>
                            <th className="py-3 px-5">Volume</th>
                            <th className="py-3 px-5 text-right">Top Courier SLA</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-violet-100">
                          {ADMIN_DATA.monthlyBars.map((b, idx) => (
                            <tr key={b.month} className="hover:bg-violet-50/40">
                              <td className="py-3.5 px-5 font-semibold text-[#1E0B3B]">
                                {b.month}
                              </td>
                              <td className="py-3.5 px-5 font-mono font-bold text-violet-700 tabular-nums">
                                {b.value}K
                              </td>
                              <td className="py-3.5 px-5 text-right text-xs text-slate-600">
                                {PARTNER_COURIERS[idx % PARTNER_COURIERS.length].name} (
                                {PARTNER_COURIERS[idx % PARTNER_COURIERS.length].performance}%)
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {!['wallet', 'invoices', 'merchants', 'analytics'].includes(activeTab) && (
                    <div className="p-6 space-y-4">
                      <div className="overflow-x-auto border border-violet-100 rounded-xl">
                        <table className="w-full text-left border-collapse text-sm">
                          <thead>
                            <tr className="bg-[#F7F4FF] border-b border-violet-100 text-xs font-bold text-[#1E0B3B]">
                              <th className="py-3 px-5">Module</th>
                              <th className="py-3 px-5">Details</th>
                              <th className="py-3 px-5 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="py-4 px-5 font-semibold text-[#1E0B3B] capitalize">
                                {activeTab.replace('-', ' ')}
                              </td>
                              <td className="py-4 px-5 text-slate-600">
                                {activeTab === 'bulk-upload' &&
                                  'Upload CSV order manifests for automated multi-courier allocation across 29,000+ pin codes.'}
                                {activeTab === 'ndr-alerts' &&
                                  'Auto NDR Followups active for 5 shipments — reducing RTO losses by up to 30%.'}
                                {activeTab === 'profile' &&
                                  `Account linked to QuickShip Enterprises (${SITE_INFO.email} · ${SITE_INFO.phone}).`}
                                {activeTab === 'support' &&
                                  `Dedicated support desk available ${SITE_INFO.hours} at ${SITE_INFO.phone} or ${SITE_INFO.email}.`}
                                {['reports', 'settings'].includes(activeTab) &&
                                  'System-wide courier SLAs, revenue analytics, and merchant configurations are synchronized.'}
                              </td>
                              <td className="py-4 px-5 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => onNavigate('/rate-calculator')}
                                  className="rounded-lg bg-violet-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-800 cursor-pointer"
                                >
                                  Open Rate Calculator
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Create Shipment Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0938]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-shipment-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-violet-100 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between bg-[#240E4A] px-6 py-4 text-white">
              <h2 id="create-shipment-title" className="font-display text-lg font-bold">
                Create New Shipment
              </h2>
              <button
                type="button"
                onClick={() => {
                  setCreateOpen(false);
                  if (onClearPendingBooking) onClearPendingBooking();
                }}
                aria-label="Close modal"
                className="rounded-lg p-1 text-violet-200 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateShipment} className="p-6 space-y-4">
              {pendingBooking && (
                <div className="rounded-xl bg-violet-50 border border-violet-200 p-3 text-xs text-violet-900">
                  Pre-filled from Rate Calculator: <strong>{pendingBooking.courier}</strong> (₹{pendingBooking.rate} · {pendingBooking.mode})
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#1E0B3B] mb-1">
                  Destination City
                </label>
                <input
                  type="text"
                  value={newDest}
                  onChange={(e) => setNewDest(e.target.value)}
                  required
                  className="w-full rounded-xl border border-violet-200 px-3.5 py-2 text-sm text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1E0B3B] mb-1">
                    Courier Partner
                  </label>
                  <select
                    value={newCourier}
                    onChange={(e) => setNewCourier(e.target.value)}
                    className="w-full rounded-xl border border-violet-200 px-3 py-2 text-sm text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
                  >
                    {PARTNER_COURIERS.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E0B3B] mb-1">
                    Payment Mode
                  </label>
                  <select
                    value={newPayment}
                    onChange={(e) =>
                      setNewPayment(e.target.value as 'Prepaid' | 'COD')
                    }
                    className="w-full rounded-xl border border-violet-200 px-3 py-2 text-sm text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
                  >
                    <option value="Prepaid">Prepaid</option>
                    <option value="COD">COD</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E0B3B] mb-1">
                  Weight
                </label>
                <input
                  type="text"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  className="w-full rounded-xl border border-violet-200 px-3.5 py-2 text-sm font-mono text-[#1E0B3B] focus:border-violet-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-violet-700 py-3 text-sm font-semibold text-white hover:bg-violet-800 transition-colors cursor-pointer"
              >
                Confirm &amp; Generate AWB
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Summary Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0938]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-summary-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-violet-100 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between bg-[#240E4A] px-6 py-4 text-white">
              <h2 id="order-summary-title" className="font-display text-lg font-bold">
                Order Details · {selectedOrder.id}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="rounded-lg p-1 text-violet-200 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#F7F4FF] p-4 border border-violet-100">
                <div>
                  <div className="text-xs text-slate-500">Origin</div>
                  <div className="font-semibold text-[#1E0B3B]">{selectedOrder.origin}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Destination</div>
                  <div className="font-semibold text-[#1E0B3B]">{selectedOrder.destination}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Courier Partner</div>
                  <div className="font-semibold text-[#1E0B3B]">{selectedOrder.courier}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Status</div>
                  <div className="font-semibold text-violet-700">{selectedOrder.status}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Weight</div>
                  <div className="font-mono font-semibold text-[#1E0B3B]">{selectedOrder.weight}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Amount ({selectedOrder.payment})</div>
                  <div className="font-mono font-semibold text-[#1E0B3B]">{selectedOrder.amount}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="w-full rounded-xl bg-violet-700 py-2.5 text-sm font-semibold text-white hover:bg-violet-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
