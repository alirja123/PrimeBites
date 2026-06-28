import { useState, type ReactNode, type CSSProperties } from "react";
import {
  LayoutGrid, ShoppingBag, ChefHat, Users, Settings, Bell,
  Search, TrendingUp, Clock, ChevronRight, Plus, Pencil,
  Package, CreditCard, Tag, Flame, Salad, Eye, EyeOff,
  type LucideIcon,
} from "lucide-react";

/* ============================================================
   THEME TOKENS
   Edit these values to re-theme the whole dashboard.
   ============================================================ */
const theme = {
  sidebarBg: "#FFFFFF",
  sidebarText: "#5C6B5E",
  sidebarTextActive: "#1B6B3C",
  sidebarActiveBg: "#EAF6EE",
  sidebarBorder: "#E9EDE9",
  pageBg: "#F7F9F7",
  cardBg: "#FFFFFF",
  cardBorder: "#E9EDE9",
  textPrimary: "#16241A",
  textSecondary: "#6B7A6D",
  textMuted: "#94A398",
  accent: "#1B6B3C",
  accentSoft: "#E5F4EA",
  success: "#1B6B3C",
  successSoft: "#E5F4EA",
  danger: "#B3503F",
  dangerSoft: "#FBEAE6",
  info: "#3A6FA8",
  infoSoft: "#EAF1F9",
};

type SectionKey = "overview" | "orders" | "menu" | "promos" | "customers" | "payments" | "settings";

const navItems: { key: SectionKey; label: string; icon: LucideIcon }[] = [
  { key: "overview", label: "Overview", icon: LayoutGrid },
  { key: "orders", label: "Orders", icon: ShoppingBag },
  { key: "menu", label: "Menu Items", icon: ChefHat },
  { key: "promos", label: "Promo Codes", icon: Tag },
  { key: "customers", label: "Customers", icon: Users },
  { key: "payments", label: "Payments", icon: CreditCard },
  { key: "settings", label: "Settings", icon: Settings },
];

type OrderStatus = "preparing" | "out_for_delivery" | "delivered" | "cancelled";

interface Order {
  id: string;
  customer: string;
  area: string;
  items: string;
  total: number;
  status: OrderStatus;
  time: string;
  brand: "pure" | "fit";
}

const orders: Order[] = [
  { id: "PB-1042", customer: "Sarah Mitchell", area: "Dubai Marina", items: "Classic Wagyu Burger ×2", total: 70, status: "preparing", time: "2 min ago", brand: "pure" },
  { id: "PB-1041", customer: "Khaled Al-Mansoori", area: "JLT", items: "Salmon, Sweet Potato & Green Beans", total: 48, status: "out_for_delivery", time: "8 min ago", brand: "fit" },
  { id: "PB-1040", customer: "Elena Romanova", area: "Downtown Dubai", items: "Margherita Pizza ×1, Tiramisu ×1", total: 62, status: "delivered", time: "22 min ago", brand: "pure" },
  { id: "PB-1039", customer: "Omar Yousef", area: "Business Bay", items: "Grilled Beef & Quinoa Salad ×2", total: 90, status: "preparing", time: "25 min ago", brand: "fit" },
  { id: "PB-1038", customer: "Fatima Hassan", area: "Al Barsha", items: "Grill Mix Meat w/ Vermicelli Rice", total: 48, status: "cancelled", time: "40 min ago", brand: "pure" },
  { id: "PB-1037", customer: "James Carter", area: "Dubai Marina", items: "Chicken & Roasted Cauliflower", total: 38, status: "delivered", time: "1 hr ago", brand: "fit" },
];

const statusStyle: Record<OrderStatus, { label: string; color: string; bg: string }> = {
  preparing: { label: "Preparing", color: "#B5651D", bg: "#FBEFE4" },
  out_for_delivery: { label: "Out for delivery", color: theme.info, bg: theme.infoSoft },
  delivered: { label: "Delivered", color: theme.success, bg: theme.successSoft },
  cancelled: { label: "Cancelled", color: theme.danger, bg: theme.dangerSoft },
};

interface Stat {
  label: string;
  value: string;
  delta: string;
  icon: LucideIcon;
}

const stats: Stat[] = [
  { label: "Today's Orders", value: "184", delta: "+12%", icon: Package },
  { label: "Revenue Today", value: "AED 6,420", delta: "+8%", icon: TrendingUp },
  { label: "Avg. Prep Time", value: "18 min", delta: "-2 min", icon: Clock },
  { label: "Active Orders", value: "9", delta: "live", icon: Flame },
];

interface MenuItem {
  name: string;
  brand: "pure" | "fit";
  price: number;
  available: boolean;
}

const menuItems: MenuItem[] = [
  { name: "Classic Wagyu Burger", brand: "pure", price: 35, available: true },
  { name: "Grilled Chicken & Zucchini Roasted Cauliflower", brand: "fit", price: 38, available: true },
  { name: "Salmon, Sweet Potato & Green Beans", brand: "fit", price: 48, available: true },
  { name: "Grilled Beef with Beetroot & Quinoa Salad", brand: "fit", price: 45, available: false },
  { name: "Grill Mix Meat with Vermicelli Rice", brand: "pure", price: 48, available: true },
];

interface PromoCode {
  code: string;
  desc: string;
  scope: string;
  active: boolean;
}

const promoCodes: PromoCode[] = [
  { code: "PURE15", desc: "15% off orders over AED 80", scope: "Pure Bite", active: true },
  { code: "FITPLAN10", desc: "10% off weekly healthy prep plan", scope: "Fit Bite", active: true },
];

interface Customer {
  name: string;
  area: string;
  orders: number;
  spent: number;
}

const customers: Customer[] = [
  { name: "Sarah Mitchell", area: "Dubai Marina", orders: 14, spent: 612 },
  { name: "Khaled Al-Mansoori", area: "JLT", orders: 9, spent: 388 },
  { name: "Elena Romanova", area: "Downtown Dubai", orders: 21, spent: 940 },
];

/* ---------- shared small components ---------- */

function StatCard({ s }: { s: Stat }) {
  const Icon = s.icon;
  return (
    <div style={{ background: theme.cardBg, border: `1px solid ${theme.cardBorder}`, borderRadius: 12, padding: "16px 18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: theme.accentSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={16} color={theme.accent} />
        </div>
        <span style={{ fontSize: 11.5, color: theme.success, fontWeight: 600 }}>{s.delta}</span>
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 12, color: theme.textPrimary }}>{s.value}</div>
      <div style={{ fontSize: 12.5, color: theme.textMuted, marginTop: 2 }}>{s.label}</div>
    </div>
  );
}

interface CardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

function Card({ title, action, children }: CardProps) {
  return (
    <div style={{ background: theme.cardBg, border: `1px solid ${theme.cardBorder}`, borderRadius: 12, overflow: "hidden" }}>
      <div style={{ padding: "16px 20px", borderBottom: `1px solid ${theme.cardBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, margin: 0, color: theme.textPrimary }}>{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

function Th({ children }: { children?: ReactNode }) {
  return (
    <th style={{ textAlign: "left", padding: "10px 20px", fontSize: 11.5, color: theme.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4 }}>
      {children}
    </th>
  );
}

function Td({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <td style={{ padding: "12px 20px", fontSize: 13, color: theme.textPrimary, ...style }}>{children}</td>;
}

/* ---------- section views ---------- */

function OverviewView() {
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {stats.map((s) => <StatCard key={s.label} s={s} />)}
      </div>
      <Card title="Today's Order Mix">
        <div style={{ padding: 20, display: "flex", gap: 24 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Flame size={14} color={theme.accent} /> Pure Bite</span>
              <span style={{ fontWeight: 600 }}>108 orders</span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: theme.accentSoft, overflow: "hidden" }}>
              <div style={{ width: "59%", height: "100%", background: theme.accent }} />
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Salad size={14} color={theme.success} /> Fit Bite</span>
              <span style={{ fontWeight: 600 }}>76 orders</span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: theme.successSoft, overflow: "hidden" }}>
              <div style={{ width: "41%", height: "100%", background: theme.success }} />
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}

interface OrdersViewProps {
  query: string;
  setQuery: (q: string) => void;
}

function OrdersView({ query }: OrdersViewProps) {
  const filtered = orders.filter(
    (o) => o.customer.toLowerCase().includes(query.toLowerCase()) || o.id.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <Card
      title="Live & Recent Orders"
      action={
        <button style={{ fontSize: 12.5, color: theme.accent, fontWeight: 600, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
          View all <ChevronRight size={14} />
        </button>
      }
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: theme.pageBg }}>
            <Th>Order</Th><Th>Customer</Th><Th>Area</Th><Th>Items</Th><Th>Total</Th><Th>Status</Th><Th>Time</Th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((o) => {
            const st = statusStyle[o.status];
            return (
              <tr key={o.id} style={{ borderTop: `1px solid ${theme.cardBorder}` }}>
                <Td>
                  <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 600 }}>
                    {o.brand === "fit" ? <Salad size={13} color={theme.success} /> : <Flame size={13} color={theme.accent} />}
                    {o.id}
                  </div>
                </Td>
                <Td>{o.customer}</Td>
                <Td style={{ color: theme.textSecondary }}>{o.area}</Td>
                <Td style={{ color: theme.textSecondary, maxWidth: 220 }}>{o.items}</Td>
                <Td style={{ fontWeight: 600 }}>AED {o.total}</Td>
                <Td>
                  <span style={{ fontSize: 11.5, fontWeight: 600, padding: "4px 10px", borderRadius: 20, color: st.color, background: st.bg }}>
                    {st.label}
                  </span>
                </Td>
                <Td style={{ color: theme.textMuted, fontSize: 12.5 }}>{o.time}</Td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}

function MenuView() {
  return (
    <Card
      title="Menu Items"
      action={
        <button style={{ fontSize: 12.5, color: theme.accent, fontWeight: 600, background: theme.accentSoft, border: "none", borderRadius: 7, padding: "6px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
          <Plus size={14} /> Add item
        </button>
      }
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: theme.pageBg }}>
            <Th>Dish</Th><Th>Brand</Th><Th>Price</Th><Th>Availability</Th><Th></Th>
          </tr>
        </thead>
        <tbody>
          {menuItems.map((m) => (
            <tr key={m.name} style={{ borderTop: `1px solid ${theme.cardBorder}` }}>
              <Td style={{ fontWeight: 600 }}>{m.name}</Td>
              <Td>
                <span style={{ display: "flex", alignItems: "center", gap: 6, color: theme.textSecondary }}>
                  {m.brand === "fit" ? <Salad size={13} color={theme.success} /> : <Flame size={13} color={theme.accent} />}
                  {m.brand === "fit" ? "Fit Bite" : "Pure Bite"}
                </span>
              </Td>
              <Td style={{ fontWeight: 600 }}>AED {m.price}</Td>
              <Td>
                <span style={{
                  fontSize: 11.5, fontWeight: 600, padding: "4px 10px", borderRadius: 20,
                  color: m.available ? theme.success : theme.danger,
                  background: m.available ? theme.successSoft : theme.dangerSoft,
                  display: "inline-flex", alignItems: "center", gap: 5,
                }}>
                  {m.available ? <Eye size={12} /> : <EyeOff size={12} />}
                  {m.available ? "Available" : "Sold out"}
                </span>
              </Td>
              <Td><Pencil size={14} color={theme.textMuted} style={{ cursor: "pointer" }} /></Td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function PromosView() {
  return (
    <Card
      title="Promo Codes"
      action={
        <button style={{ fontSize: 12.5, color: theme.accent, fontWeight: 600, background: theme.accentSoft, border: "none", borderRadius: 7, padding: "6px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
          <Plus size={14} /> New code
        </button>
      }
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: theme.pageBg }}>
            <Th>Code</Th><Th>Description</Th><Th>Scope</Th><Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {promoCodes.map((p) => (
            <tr key={p.code} style={{ borderTop: `1px solid ${theme.cardBorder}` }}>
              <Td style={{ fontWeight: 700, letterSpacing: 0.3 }}>{p.code}</Td>
              <Td style={{ color: theme.textSecondary }}>{p.desc}</Td>
              <Td>{p.scope}</Td>
              <Td>
                <span style={{ fontSize: 11.5, fontWeight: 600, padding: "4px 10px", borderRadius: 20, color: theme.success, background: theme.successSoft }}>
                  Active
                </span>
              </Td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function CustomersView() {
  return (
    <Card title="Customers">
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: theme.pageBg }}>
            <Th>Name</Th><Th>Area</Th><Th>Orders</Th><Th>Lifetime Spend</Th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.name} style={{ borderTop: `1px solid ${theme.cardBorder}` }}>
              <Td style={{ fontWeight: 600 }}>{c.name}</Td>
              <Td style={{ color: theme.textSecondary }}>{c.area}</Td>
              <Td>{c.orders}</Td>
              <Td style={{ fontWeight: 600 }}>AED {c.spent}</Td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function PaymentsView() {
  return (
    <Card title="Payment Transactions">
      <div style={{ padding: 20, fontSize: 13, color: theme.textSecondary, lineHeight: 1.6 }}>
        Gateway transaction log connects here once the payment integration is live —
        each order's charge, status (captured / refunded / failed), and settlement
        reference will list in this panel.
      </div>
    </Card>
  );
}

function SettingsView() {
  return (
    <Card title="Kitchen Settings">
      <div style={{ padding: 20, fontSize: 13, color: theme.textSecondary, lineHeight: 1.6 }}>
        Delivery zones, minimum order value (AED 50), operating hours (11AM–11PM),
        and a kitchen pause toggle for rush periods will live here.
      </div>
    </Card>
  );
}

const viewMap: Record<SectionKey, (props: OrdersViewProps) => ReactNode> = {
  overview: OverviewView,
  orders: OrdersView,
  menu: MenuView,
  promos: PromosView,
  customers: CustomersView,
  payments: PaymentsView,
  settings: SettingsView,
};

const sectionMeta: Record<SectionKey, { title: string; subtitle: string }> = {
  overview: { title: "Overview", subtitle: "Today's performance across Pure Bite & Fit Bite" },
  orders: { title: "Order Management", subtitle: "Pure Bite & Fit Bite · Dubai Kitchen" },
  menu: { title: "Menu Items", subtitle: "Manage dishes, pricing, and availability" },
  promos: { title: "Promo Codes", subtitle: "Discounts and offers across both brands" },
  customers: { title: "Customers", subtitle: "Order history and repeat customers" },
  payments: { title: "Payments", subtitle: "Transactions, refunds, and settlements" },
  settings: { title: "Settings", subtitle: "Delivery zones, hours, and kitchen status" },
};

export default function Dashboard() {
  const [active, setActive] = useState<SectionKey>("orders");
  const [query, setQuery] = useState("");

  const ActiveView = viewMap[active];
  const meta = sectionMeta[active];

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", display: "flex", minHeight: "100vh", background: theme.pageBg, color: theme.textPrimary }}>
      {/* Sidebar */}
      <aside style={{ width: 248, background: theme.sidebarBg, color: theme.sidebarText, display: "flex", flexDirection: "column", flexShrink: 0, borderRight: `1px solid ${theme.sidebarBorder}` }}>
        <div style={{ padding: "24px 22px", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${theme.sidebarBorder}` }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: theme.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Flame size={18} color="#fff" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: 0.3, color: theme.textPrimary }}>PRIME BITES</div>
            <div style={{ fontSize: 11, color: theme.textMuted }}>Kitchen Console</div>
          </div>
        </div>

        <nav style={{ padding: 14, flex: 1 }}>
          {navItems.map((n) => {
            const Icon = n.icon;
            const isActive = active === n.key;
            return (
              <button
                key={n.key}
                type="button"
                onClick={() => setActive(n.key)}
                aria-current={isActive ? "page" : undefined}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 11,
                  padding: "10px 12px", marginBottom: 3, borderRadius: 8, border: "none",
                  background: isActive ? theme.sidebarActiveBg : "transparent",
                  color: isActive ? theme.sidebarTextActive : theme.sidebarText,
                  fontSize: 13.5, fontWeight: isActive ? 600 : 500, cursor: "pointer",
                  textAlign: "left", transition: "background 0.15s, color 0.15s",
                }}
              >
                <Icon size={17} />
                {n.label}
              </button>
            );
          })}
        </nav>

        <div style={{ padding: 16, borderTop: `1px solid ${theme.sidebarBorder}`, display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: theme.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: theme.accent }}>RA</div>
          <div style={{ fontSize: 12.5 }}>
            <div style={{ fontWeight: 600, color: theme.textPrimary }}>Raja</div>
            <div style={{ color: theme.textMuted }}>Kitchen Admin</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: "26px 32px", overflow: "auto" }}>
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{meta.title}</h1>
            <p style={{ fontSize: 13, color: theme.textSecondary, margin: "3px 0 0" }}>{meta.subtitle}</p>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <Search size={15} style={{ position: "absolute", left: 11, top: 10, color: theme.textMuted }} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search order or customer"
                style={{
                  padding: "8px 12px 8px 32px", borderRadius: 8, border: `1px solid ${theme.cardBorder}`,
                  fontSize: 13, width: 230, background: theme.cardBg, outline: "none", color: theme.textPrimary,
                }}
              />
            </div>
            <button type="button" style={{ position: "relative", background: theme.cardBg, border: `1px solid ${theme.cardBorder}`, borderRadius: 8, padding: 8, cursor: "pointer" }}>
              <Bell size={16} color={theme.textSecondary} />
              <span style={{ position: "absolute", top: -3, right: -3, width: 8, height: 8, borderRadius: "50%", background: theme.danger }} />
            </button>
          </div>
        </div>

        {ActiveView({ query, setQuery })}

        <p style={{ marginTop: 18, fontSize: 12, color: theme.textMuted, textAlign: "center" }}>
          Mockup for client review — data shown is sample data, not live.
        </p>
      </main>
    </div>
  );
}