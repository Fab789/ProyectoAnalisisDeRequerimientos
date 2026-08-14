import React, { useState } from "react";
import {
  LayoutDashboard,
  Package,
  FlaskConical,
  SlidersHorizontal,
  FileBarChart,
  ShieldCheck,
  Search,
  Bell,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Plus,
  Download,
  FileSpreadsheet,
  FileText,
  Filter,
  MoreHorizontal,
  Lock,
  Building2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */
const ink = "#1E2420";
const paper = "#F6F4EF";
const card = "#FFFFFF";
const line = "#E4E0D4";
const muted = "#767A70";
const saffron = "#C8862B";
const saffronDark = "#A66E1E";
const teal = "#2F6F62";
const terracotta = "#B5552F";

/* ------------------------------------------------------------------ */
/* Mock data — todo quemado, sin lógica de negocio real                */
/* ------------------------------------------------------------------ */
const productos = [
  { codigo: "GF-1001", nombre: "Sazonador BBQ Ahumado", categoria: "Sazonadores Sólidos", estado: "Activo", costo: 3.42, margen: 34, moneda: "$/kg" },
  { codigo: "GF-1002", nombre: "Base Cremosa Alfredo", categoria: "Salsas Líquidas", estado: "Activo", costo: 5.18, margen: 28, moneda: "$/kg" },
  { codigo: "GF-1003", nombre: "Marinada Cítrica", categoria: "Marinados", estado: "Activo", costo: 2.95, margen: 41, moneda: "$/kg" },
  { codigo: "GF-1004", nombre: "Empanizador Crujiente", categoria: "Empanizados", estado: "Inactivo", costo: 1.87, margen: null, moneda: "$/kg" },
  { codigo: "GF-1005", nombre: "Saborizante Umami", categoria: "Saborizantes", estado: "Pendiente", costo: 6.02, margen: 22, moneda: "$/kg" },
  { codigo: "GF-1006", nombre: "Glaseado Miel-Mostaza", categoria: "Salsas", estado: "Activo", costo: 4.10, margen: 31, moneda: "$/kg" },
];

const bom = [
  { mp: "Pimentón ahumado", pct: 18, precio: 4.2 },
  { mp: "Azúcar morena", pct: 22, precio: 1.1 },
  { mp: "Sal marina fina", pct: 15, precio: 0.6 },
  { mp: "Ajo en polvo", pct: 12, precio: 3.8 },
  { mp: "Cebolla en polvo", pct: 10, precio: 3.1 },
  { mp: "Pimienta negra molida", pct: 8, precio: 6.4 },
  { mp: "Otros condimentos", pct: 15, precio: 2.9 },
];

const desglose = [
  { label: "Materia prima", pct: 62, color: saffron },
  { label: "Manufactura", pct: 18, color: teal },
  { label: "Fletes", pct: 12, color: "#8B9A8E" },
  { label: "Margen", pct: 8, color: "#D8D2BF" },
];

const costoPorCategoria = [
  { categoria: "Sazonadores", costo: 3.42 },
  { categoria: "Salsas", costo: 4.64 },
  { categoria: "Marinados", costo: 2.95 },
  { categoria: "Empanizados", costo: 1.87 },
  { categoria: "Saborizantes", costo: 6.02 },
];

const escenariosBase = [
  { nombre: "Base", tc: 520, flete: 8, manuf: 15, costo: 3.42, margen: 34 },
  { nombre: "Devaluación +5%", tc: 546, flete: 8, manuf: 15, costo: 3.61, margen: 30 },
  { nombre: "Alza combustible", tc: 520, flete: 13, manuf: 15, costo: 3.58, margen: 31 },
  { nombre: "Optimista", tc: 505, flete: 7, manuf: 14, costo: 3.21, margen: 38 },
];

const reportes = [
  { producto: "Sazonador BBQ Ahumado", fecha: "28 jul 2026", tipo: "PDF", estado: "Generado" },
  { producto: "Base Cremosa Alfredo", fecha: "27 jul 2026", tipo: "Excel", estado: "Generado" },
  { producto: "Marinada Cítrica", fecha: "25 jul 2026", tipo: "PDF", estado: "Generado" },
  { producto: "Glaseado Miel-Mostaza", fecha: "22 jul 2026", tipo: "PDF", estado: "Regenerado" },
];

const usuarios = [
  { nombre: "Michael Enríquez Ruiz", rol: "Analista de Costos", depto: "Finanzas", estado: "Activo" },
  { nombre: "Katherine Solano V.", rol: "Jefatura de Costos", depto: "Finanzas", estado: "Activo" },
  { nombre: "Erick Rodríguez", rol: "Administrador IT", depto: "Tecnologías de Información", estado: "Activo" },
  { nombre: "Diego Salas M.", rol: "Consulta", depto: "Operaciones", estado: "Inactivo" },
];

/* ------------------------------------------------------------------ */
/* UI helpers                                                          */
/* ------------------------------------------------------------------ */
function Eyebrow({ children }) {
  return (
    <div
      className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-2"
      style={{ color: saffronDark }}
    >
      {children}
    </div>
  );
}

function Card({ children, className = "", style = {} }) {
  return (
    <div
      className={`rounded-lg border ${className}`}
      style={{ background: card, borderColor: line, ...style }}
    >
      {children}
    </div>
  );
}

function EstadoBadge({ estado }) {
  const map = {
    Activo: { bg: "#EAF2ED", fg: teal, icon: CheckCircle2 },
    Inactivo: { bg: "#F1F0EC", fg: muted, icon: XCircle },
    Pendiente: { bg: "#FBF0DF", fg: saffronDark, icon: Clock },
    Generado: { bg: "#EAF2ED", fg: teal, icon: CheckCircle2 },
    Regenerado: { bg: "#FBF0DF", fg: saffronDark, icon: Clock },
    "Sin precio": { bg: "#FBEAE2", fg: terracotta, icon: AlertTriangle },
  };
  const s = map[estado] || map.Activo;
  const Icon = s.icon;
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium"
      style={{ background: s.bg, color: s.fg }}
    >
      <Icon size={12} />
      {estado}
    </span>
  );
}

function KpiCard({ label, value, delta, positive, icon: Icon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide" style={{ color: muted }}>
            {label}
          </div>
          <div className="text-3xl font-bold mt-2 font-mono tabular-nums" style={{ color: ink }}>
            {value}
          </div>
        </div>
        <div
          className="w-9 h-9 rounded-md flex items-center justify-center shrink-0"
          style={{ background: "#F6EEE0", color: saffronDark }}
        >
          <Icon size={18} />
        </div>
      </div>
      {delta && (
        <div
          className="flex items-center gap-1 mt-3 text-xs font-medium"
          style={{ color: positive ? teal : terracotta }}
        >
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {delta}
        </div>
      )}
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar                                                             */
/* ------------------------------------------------------------------ */
const NAV = [
  { id: "dashboard", label: "Panel general", icon: LayoutDashboard },
  { id: "productos", label: "Productos", icon: Package },
  { id: "materiaprima", label: "Materias primas", icon: FlaskConical },
  { id: "simulador", label: "Simulador de escenarios", icon: SlidersHorizontal },
  { id: "reportes", label: "Reportes", icon: FileBarChart },
  { id: "admin", label: "Administración", icon: ShieldCheck },
];

function Sidebar({ view, setView }) {
  return (
    <aside
      className="w-64 shrink-0 flex flex-col h-full"
      style={{ background: ink, color: "#EDEAE0" }}
    >
      <div className="px-6 py-6 flex items-center gap-2.5" style={{ borderBottom: "1px solid #2C332C" }}>
        <div
          className="w-8 h-8 rounded-md flex items-center justify-center font-bold text-sm"
          style={{ background: saffron, color: ink }}
        >
          GF
        </div>
        <div>
          <div className="font-bold text-sm leading-tight tracking-tight">Costeo Automático</div>
          <div className="text-[11px]" style={{ color: "#9CA39B" }}>
            Griffith Foods · Costa Rica
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors"
              style={{
                background: active ? "#2B332B" : "transparent",
                color: active ? "#F6F4EF" : "#B4B8AF",
                borderLeft: active ? `2px solid ${saffron}` : "2px solid transparent",
              }}
            >
              <Icon size={17} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="px-3 py-4" style={{ borderTop: "1px solid #2C332C" }}>
        <div className="flex items-center gap-2 px-3 py-2 rounded-md text-xs" style={{ color: "#9CA39B" }}>
          <Lock size={13} />
          Sesión vía Active Directory
        </div>
      </div>
    </aside>
  );
}

function Topbar({ title, subtitle }) {
  return (
    <div
      className="flex items-center justify-between px-8 py-5"
      style={{ borderBottom: `1px solid ${line}`, background: paper }}
    >
      <div>
        <h1 className="text-xl font-bold tracking-tight" style={{ color: ink }}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm mt-0.5" style={{ color: muted }}>
            {subtitle}
          </p>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div
          className="hidden md:flex items-center gap-2 px-3 py-2 rounded-md text-sm"
          style={{ background: card, border: `1px solid ${line}`, color: muted }}
        >
          <Search size={15} />
          <span>Buscar producto o código…</span>
        </div>
        <button
          className="w-9 h-9 rounded-full flex items-center justify-center relative"
          style={{ background: card, border: `1px solid ${line}` }}
        >
          <Bell size={16} style={{ color: ink }} />
          <span
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
            style={{ background: terracotta }}
          >
            3
          </span>
        </button>
        <div className="flex items-center gap-2.5 pl-3" style={{ borderLeft: `1px solid ${line}` }}>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ background: teal }}
          >
            ME
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="text-sm font-semibold" style={{ color: ink }}>
              Michael Enríquez
            </div>
            <div className="text-xs" style={{ color: muted }}>
              Analista de Costos
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Vista: Dashboard                                                     */
/* ------------------------------------------------------------------ */
function DashboardView() {
  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Productos activos" value="128" delta="+6 este mes" positive icon={Package} />
        <KpiCard label="Tiempo promedio de costeo" value="42 min" delta="antes: 4–8 h" positive icon={Clock} />
        <KpiCard label="Escenarios simulados" value="37" delta="+12 esta semana" positive icon={SlidersHorizontal} />
        <KpiCard label="Alertas de precio" value="4" delta="materias primas vencidas" positive={false} icon={AlertTriangle} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <Card className="p-6 lg:col-span-3">
          <Eyebrow>Costo de materia prima</Eyebrow>
          <h3 className="text-base font-bold mb-4" style={{ color: ink }}>
            Costo promedio por categoría de producto
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={costoPorCategoria} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={line} vertical={false} />
              <XAxis dataKey="categoria" tick={{ fontSize: 11, fill: muted }} axisLine={{ stroke: line }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: muted }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: `1px solid ${line}`, fontSize: 12 }}
                formatter={(v) => [`$${v}/kg`, "Costo"]}
              />
              <Bar dataKey="costo" fill={saffron} radius={[4, 4, 0, 0]} barSize={38} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <Eyebrow>Bitácora reciente</Eyebrow>
          <h3 className="text-base font-bold mb-4" style={{ color: ink }}>
            Actividad del sistema
          </h3>
          <div className="space-y-4">
            {[
              { txt: "Costeo aprobado — Marinada Cítrica", who: "M. Enríquez", when: "hace 12 min" },
              { txt: "Precio actualizado — Pimentón ahumado", who: "Carga masiva", when: "hace 1 h" },
              { txt: "Escenario creado — Devaluación +5%", who: "K. Solano", when: "hace 3 h" },
              { txt: "Reporte regenerado — Glaseado Miel-Mostaza", who: "M. Enríquez", when: "ayer" },
            ].map((a, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: saffron }} />
                <div>
                  <div style={{ color: ink }}>{a.txt}</div>
                  <div className="text-xs mt-0.5" style={{ color: muted }}>
                    {a.who} · {a.when}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Vista: Productos                                                    */
/* ------------------------------------------------------------------ */
function ProductosView({ onOpen }) {
  return (
    <div className="p-8 space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium"
            style={{ border: `1px solid ${line}`, color: ink, background: card }}
          >
            <Filter size={14} />
            Categoría: Todas
          </button>
          <button
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium"
            style={{ border: `1px solid ${line}`, color: ink, background: card }}
          >
            Estado: Todos
            <ChevronDown size={14} />
          </button>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold text-white"
          style={{ background: saffronDark }}
        >
          <Plus size={15} />
          Nuevo producto
        </button>
      </div>

      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${line}` }}>
              {["Código", "Producto", "Categoría", "Estado", "Costo total", "Margen", ""].map((h) => (
                <th
                  key={h}
                  className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide"
                  style={{ color: muted }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr
                key={p.codigo}
                onClick={() => onOpen(p)}
                className="cursor-pointer hover:bg-black/[0.02]"
                style={{ borderBottom: `1px solid ${line}` }}
              >
                <td className="px-5 py-4 font-mono text-xs" style={{ color: muted }}>
                  {p.codigo}
                </td>
                <td className="px-5 py-4 font-semibold" style={{ color: ink }}>
                  {p.nombre}
                </td>
                <td className="px-5 py-4" style={{ color: muted }}>
                  {p.categoria}
                </td>
                <td className="px-5 py-4">
                  <EstadoBadge estado={p.estado} />
                </td>
                <td className="px-5 py-4 font-mono tabular-nums" style={{ color: ink }}>
                  ${p.costo.toFixed(2)} {p.moneda.split("/")[1] ? "/" + p.moneda.split("/")[1] : ""}
                </td>
                <td className="px-5 py-4 font-mono tabular-nums" style={{ color: p.margen ? teal : muted }}>
                  {p.margen ? `${p.margen}%` : "—"}
                </td>
                <td className="px-5 py-4 text-right">
                  <ChevronRight size={16} style={{ color: muted }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Vista: Detalle de producto (BOM + desglose de costo)                 */
/* ------------------------------------------------------------------ */
function ProductoDetalleView({ producto, onBack }) {
  return (
    <div className="p-8 space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-medium"
        style={{ color: muted }}
      >
        <ChevronRight size={14} className="rotate-180" />
        Volver a productos
      </button>

      <div className="flex items-start justify-between">
        <div>
          <div className="font-mono text-xs mb-1" style={{ color: muted }}>
            {producto.codigo}
          </div>
          <h2 className="text-2xl font-bold tracking-tight" style={{ color: ink }}>
            {producto.nombre}
          </h2>
          <div className="mt-2">
            <EstadoBadge estado={producto.estado} />
          </div>
        </div>
        <div className="flex gap-2">
          <button
            className="px-4 py-2 rounded-md text-sm font-semibold"
            style={{ border: `1px solid ${line}`, color: ink }}
          >
            Rechazar
          </button>
          <button
            className="px-4 py-2 rounded-md text-sm font-semibold text-white"
            style={{ background: teal }}
          >
            Aprobar costeo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <Card className="p-6 lg:col-span-3">
          <div className="flex items-start justify-between gap-4 mb-1">
            <div>
              <Eyebrow>Lista de materiales · BOM</Eyebrow>
              <h3 className="text-base font-bold" style={{ color: ink }}>
                Fórmula del producto
              </h3>
            </div>
            <button
              className="flex items-center gap-2 px-3 py-2 rounded-md text-xs font-semibold text-white shrink-0"
              style={{ background: saffronDark }}
            >
              <FileSpreadsheet size={14} />
              Importar fórmula (I&D)
            </button>
          </div>
          <p className="text-xs mb-4" style={{ color: muted }}>
            Los precios de cada materia prima se consultan automáticamente contra el catálogo centralizado.
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: `1px solid ${line}` }}>
                <th className="text-left pb-2 text-xs font-semibold uppercase" style={{ color: muted }}>
                  Materia prima
                </th>
                <th className="text-right pb-2 text-xs font-semibold uppercase" style={{ color: muted }}>
                  % fórmula
                </th>
                <th className="text-right pb-2 text-xs font-semibold uppercase" style={{ color: muted }}>
                  Precio vigente
                </th>
              </tr>
            </thead>
            <tbody>
              {bom.map((b) => (
                <tr key={b.mp} style={{ borderBottom: `1px solid ${line}` }}>
                  <td className="py-2.5" style={{ color: ink }}>
                    {b.mp}
                  </td>
                  <td className="py-2.5 text-right font-mono tabular-nums" style={{ color: ink }}>
                    {b.pct}%
                  </td>
                  <td className="py-2.5 text-right font-mono tabular-nums" style={{ color: muted }}>
                    ${b.precio.toFixed(2)}/kg
                  </td>
                </tr>
              ))}
              <tr>
                <td className="pt-3 font-bold" style={{ color: ink }}>
                  Total
                </td>
                <td className="pt-3 text-right font-mono font-bold" style={{ color: ink }}>
                  100%
                </td>
                <td />
              </tr>
            </tbody>
          </table>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <Eyebrow>Motor de cálculo</Eyebrow>
          <h3 className="text-base font-bold mb-1" style={{ color: ink }}>
            Desglose del costo
          </h3>
          <div className="text-3xl font-bold font-mono tabular-nums mt-1 mb-5" style={{ color: ink }}>
            ${producto.costo.toFixed(2)}
            <span className="text-sm font-medium" style={{ color: muted }}>
              {" "}
              /kg
            </span>
          </div>

          <div className="w-full h-3 rounded-full overflow-hidden flex mb-4" style={{ background: "#F1EFE7" }}>
            {desglose.map((d) => (
              <div key={d.label} style={{ width: `${d.pct}%`, background: d.color }} />
            ))}
          </div>
          <div className="space-y-2">
            {desglose.map((d) => (
              <div key={d.label} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                  <span style={{ color: ink }}>{d.label}</span>
                </div>
                <span className="font-mono tabular-nums font-medium" style={{ color: muted }}>
                  {d.pct}%
                </span>
              </div>
            ))}
          </div>

          <div
            className="mt-5 pt-4 flex items-center gap-2 text-xs"
            style={{ borderTop: `1px solid ${line}`, color: muted }}
          >
            <CheckCircle2 size={13} style={{ color: teal }} />
            Margen de error validado &lt; 0.01% vs. cálculo manual
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Vista: Simulador de escenarios                                       */
/* ------------------------------------------------------------------ */
function SimuladorView() {
  const [activo, setActivo] = useState("Devaluación +5%");
  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-6">
          <Eyebrow>Producto base</Eyebrow>
          <h3 className="text-base font-bold mb-5" style={{ color: ink }}>
            Sazonador BBQ Ahumado
          </h3>

          {[
            { label: "Tipo de cambio (₡/$)", value: "520", range: "500 – 560" },
            { label: "Flete (%)", value: "8", range: "5 – 15" },
            { label: "Manufactura (%)", value: "15", range: "10 – 20" },
          ].map((v) => (
            <div key={v.label} className="mb-4">
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span style={{ color: ink }}>{v.label}</span>
                <span className="font-mono font-semibold" style={{ color: saffronDark }}>
                  {v.value}
                </span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ background: "#F1EFE7" }}>
                <div className="h-2 rounded-full" style={{ width: "45%", background: saffron }} />
              </div>
              <div className="text-[11px] mt-1" style={{ color: muted }}>
                Rango: {v.range}
              </div>
            </div>
          ))}

          <button
            className="w-full mt-2 py-2.5 rounded-md text-sm font-semibold text-white"
            style={{ background: saffronDark }}
          >
            Simular escenario
          </button>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <Eyebrow>Comparación</Eyebrow>
          <h3 className="text-base font-bold mb-4" style={{ color: ink }}>
            Impacto sobre el margen de contribución
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={escenariosBase} margin={{ left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={line} vertical={false} />
              <XAxis dataKey="nombre" tick={{ fontSize: 10, fill: muted }} axisLine={{ stroke: line }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: muted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: `1px solid ${line}`, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="margen" name="Margen (%)" stroke={teal} strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="costo" name="Costo ($/kg)" stroke={saffron} strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${line}` }}>
              {["Escenario", "Tipo de cambio", "Flete", "Manufactura", "Costo", "Margen", ""].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: muted }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {escenariosBase.map((e) => (
              <tr
                key={e.nombre}
                onClick={() => setActivo(e.nombre)}
                className="cursor-pointer hover:bg-black/[0.02]"
                style={{ borderBottom: `1px solid ${line}`, background: activo === e.nombre ? "#FBF6EC" : "transparent" }}
              >
                <td className="px-5 py-3.5 font-semibold" style={{ color: ink }}>
                  {e.nombre}
                </td>
                <td className="px-5 py-3.5 font-mono tabular-nums" style={{ color: muted }}>
                  ₡{e.tc}
                </td>
                <td className="px-5 py-3.5 font-mono tabular-nums" style={{ color: muted }}>
                  {e.flete}%
                </td>
                <td className="px-5 py-3.5 font-mono tabular-nums" style={{ color: muted }}>
                  {e.manuf}%
                </td>
                <td className="px-5 py-3.5 font-mono tabular-nums font-semibold" style={{ color: ink }}>
                  ${e.costo.toFixed(2)}
                </td>
                <td
                  className="px-5 py-3.5 font-mono tabular-nums font-semibold"
                  style={{ color: e.margen >= 34 ? teal : e.margen < 25 ? terracotta : saffronDark }}
                >
                  {e.margen}%
                </td>
                <td className="px-5 py-3.5 text-right">
                  {activo === e.nombre && (
                    <span className="text-xs font-semibold" style={{ color: saffronDark }}>
                      Referencia
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Vista: Materias primas                                              */
/* ------------------------------------------------------------------ */
function MateriaPrimaView() {
  const rows = [
    { nombre: "Pimentón ahumado", cat: "Especias", precio: 4.2, vigencia: "01 ago 2026", estado: "Activo" },
    { nombre: "Azúcar morena", cat: "Endulzantes", precio: 1.1, vigencia: "01 ago 2026", estado: "Activo" },
    { nombre: "Sal marina fina", cat: "Sales", precio: 0.6, vigencia: "15 jul 2026", estado: "Activo" },
    { nombre: "Ajo en polvo", cat: "Especias", precio: 3.8, vigencia: "20 jun 2026", estado: "Pendiente" },
    { nombre: "Aceite de canola", cat: "Grasas", precio: 2.4, vigencia: "01 ago 2026", estado: "Activo" },
    { nombre: "Extracto de humo líquido", cat: "Saborizantes", precio: null, vigencia: "—", estado: "Sin precio" },
  ];
  return (
    <div className="p-8 space-y-5">
      <div className="flex items-start justify-between gap-6">
        <p className="text-sm max-w-xl" style={{ color: muted }}>
          El catálogo de materias primas y sus precios se consulta automáticamente desde la base de datos
          centralizada. Solo se agrega manualmente una materia prima cuando su precio no existe o no se
          encuentra en el catálogo, para no bloquear el costeo del producto.
        </p>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold text-white shrink-0"
          style={{ background: saffronDark }}
        >
          <Plus size={15} />
          Agregar materia prima
        </button>
      </div>

      <Card className="p-4 flex items-start gap-3" style={{ background: "#FBEAE2", borderColor: "#F0C9B8" }}>
        <AlertTriangle size={16} style={{ color: terracotta }} className="mt-0.5 shrink-0" />
        <p className="text-sm" style={{ color: "#7A3A21" }}>
          <strong>Extracto de humo líquido</strong> no tiene precio vigente en el catálogo centralizado.
          Agréguelo manualmente para que el motor de cálculo pueda usarlo en las fórmulas (BOM) que lo requieran.
        </p>
      </Card>

      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${line}` }}>
              {["Materia prima", "Categoría", "Precio vigente", "Vigencia desde", "Estado"].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: muted }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.nombre} style={{ borderBottom: `1px solid ${line}` }}>
                <td className="px-5 py-3.5 font-semibold" style={{ color: ink }}>
                  {r.nombre}
                </td>
                <td className="px-5 py-3.5" style={{ color: muted }}>
                  {r.cat}
                </td>
                <td className="px-5 py-3.5 font-mono tabular-nums" style={{ color: r.precio ? ink : terracotta }}>
                  {r.precio ? `$${r.precio.toFixed(2)}/kg` : "Sin registrar"}
                </td>
                <td className="px-5 py-3.5" style={{ color: muted }}>
                  {r.vigencia}
                </td>
                <td className="px-5 py-3.5">
                  <EstadoBadge estado={r.estado} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Vista: Reportes                                                     */
/* ------------------------------------------------------------------ */
function ReportesView() {
  return (
    <div className="p-8 space-y-5">
      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${line}` }}>
              {["Producto", "Fecha de generación", "Formato", "Estado", ""].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: muted }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reportes.map((r, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${line}` }}>
                <td className="px-5 py-4 font-semibold" style={{ color: ink }}>
                  {r.producto}
                </td>
                <td className="px-5 py-4" style={{ color: muted }}>
                  {r.fecha}
                </td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: muted }}>
                    {r.tipo === "PDF" ? <FileText size={14} /> : <FileSpreadsheet size={14} />}
                    {r.tipo}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <EstadoBadge estado={r.estado} />
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md"
                    style={{ border: `1px solid ${line}`, color: ink }}
                  >
                    <Download size={13} />
                    Descargar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Vista: Administración                                               */
/* ------------------------------------------------------------------ */
function AdminView() {
  return (
    <div className="p-8 space-y-5">
      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: `1px solid ${line}` }}>
              {["Usuario", "Rol", "Departamento", "Estado", ""].map((h) => (
                <th key={h} className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide" style={{ color: muted }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${line}` }}>
                <td className="px-5 py-4 font-semibold" style={{ color: ink }}>
                  {u.nombre}
                </td>
                <td className="px-5 py-4" style={{ color: muted }}>
                  {u.rol}
                </td>
                <td className="px-5 py-4" style={{ color: muted }}>
                  {u.depto}
                </td>
                <td className="px-5 py-4">
                  <EstadoBadge estado={u.estado} />
                </td>
                <td className="px-5 py-4 text-right">
                  <MoreHorizontal size={16} style={{ color: muted }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card className="p-5 flex items-center gap-3">
        <Building2 size={18} style={{ color: saffronDark }} />
        <p className="text-sm" style={{ color: muted }}>
          Autenticación centralizada mediante Active Directory corporativo de Griffith Foods. Los roles y permisos se administran desde este módulo (RBAC).
        </p>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                  */
/* ------------------------------------------------------------------ */
const TITLES = {
  dashboard: ["Panel general", "Resumen del proceso de costeo — Griffith Foods Costa Rica"],
  productos: ["Gestión de productos", "Registro, consulta y estado de los productos costeados"],
  materiaprima: ["Materias primas", "Catálogo centralizado de precios"],
  simulador: ["Simulador de escenarios", "Proyección del impacto de variables de costeo"],
  reportes: ["Reportes de costeo", "Historial de reportes generados por producto"],
  admin: ["Administración y seguridad", "Usuarios, roles y bitácora del sistema"],
};

export default function App() {
  const [view, setView] = useState("dashboard");
  const [productoActivo, setProductoActivo] = useState(null);

  const openProducto = (p) => {
    setProductoActivo(p);
    setView("detalle");
  };

  let content;
  if (view === "detalle" && productoActivo) {
    content = <ProductoDetalleView producto={productoActivo} onBack={() => setView("productos")} />;
  } else if (view === "productos") {
    content = <ProductosView onOpen={openProducto} />;
  } else if (view === "materiaprima") {
    content = <MateriaPrimaView />;
  } else if (view === "simulador") {
    content = <SimuladorView />;
  } else if (view === "reportes") {
    content = <ReportesView />;
  } else if (view === "admin") {
    content = <AdminView />;
  } else {
    content = <DashboardView />;
  }

  const [title, subtitle] = view === "detalle" ? ["Detalle de producto", "Costeo, fórmula y desglose"] : TITLES[view];

  return (
    <div className="flex h-full w-full" style={{ background: paper, fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
      <Sidebar view={view === "detalle" ? "productos" : view} setView={setView} />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <Topbar title={title} subtitle={subtitle} />
        {content}
        <div className="px-8 pb-6 pt-2 text-[11px]" style={{ color: muted }}>
          Prototipo de capa de presentación · datos ilustrativos, sin lógica de negocio real · Trabajo final SC-702
        </div>
      </div>
    </div>
  );
}
