"use client";

import { 
  BarChart, Bar, 
  LineChart, Line, 
  PieChart, Pie, 
  XAxis, YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  AreaChart,
  Area,
  Legend,
  RadialBarChart,
  RadialBar
} from "recharts";
import { Download, Maximize2, Info, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

const COLORS = [
  "#6366f1", "#8b5cf6", "#a855f7", "#d946ef", 
  "#ec4899", "#f43f5e", "#f97316", "#eab308",
  "#22c55e", "#14b8a6", "#06b6d4", "#3b82f6"
];

const GRADIENT_PAIRS = [
  { start: "#6366f1", end: "#8b5cf6" },
  { start: "#3b82f6", end: "#06b6d4" },
  { start: "#8b5cf6", end: "#d946ef" },
  { start: "#14b8a6", end: "#22c55e" },
];

interface ChartCardProps {
  config: any;
  data: any[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-popover/95 backdrop-blur-xl border border-border/50 rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-xs font-semibold text-foreground mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-sm font-bold" style={{ color: entry.color || COLORS[0] }}>
          {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
        </p>
      ))}
    </div>
  );
};

export function ChartCard({ config, data }: ChartCardProps) {
  if (!config) return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="bg-card/50 backdrop-blur-sm rounded-3xl border border-dashed border-border/50 p-12 flex items-center justify-center min-h-[420px]"
    >
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto">
          <BarChart3 size={28} className="text-muted-foreground" />
        </div>
        <p className="text-muted-foreground text-sm">Chart configuration is missing.</p>
      </div>
    </motion.div>
  );

  const { 
    chart_type = "bar", 
    title = "Analysis Results", 
    x_axis = "", 
    y_axis = "", 
    reasoning = "AI analysis provided" 
  } = config;

  if (!data || data.length === 0) return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="bg-card/50 backdrop-blur-sm rounded-3xl border border-dashed border-border/50 p-12 flex items-center justify-center min-h-[420px]"
    >
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto">
          <BarChart3 size={28} className="text-muted-foreground" />
        </div>
        <h3 className="font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground text-sm">No data available to display this chart.</p>
      </div>
    </motion.div>
  );

  const gradientId = "chartGradient";
  const grad = GRADIENT_PAIRS[0];

  const renderChart = () => {
    switch (chart_type) {
      case "bar":
        return (
          <BarChart data={data} barCategoryGap="20%">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={grad.start} stopOpacity={1} />
                <stop offset="100%" stopColor={grad.end} stopOpacity={0.8} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" strokeOpacity={0.3} />
            <XAxis 
              dataKey={x_axis} 
              fontSize={11} 
              tickLine={false} 
              axisLine={false} 
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              dy={8}
            />
            <YAxis 
              fontSize={11} 
              tickLine={false} 
              axisLine={false} 
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              tickFormatter={(v) => typeof v === 'number' ? v.toLocaleString() : v}
              dx={-4}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--accent))', opacity: 0.3 }} />
            <Bar 
              dataKey={y_axis} 
              fill={`url(#${gradientId})`} 
              radius={[8, 8, 0, 0]} 
              maxBarSize={60}
              animationBegin={0}
              animationDuration={800}
              animationEasing="ease-out"
            />
          </BarChart>
        );
      case "line":
        return (
          <LineChart data={data}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={grad.start} stopOpacity={1} />
                <stop offset="100%" stopColor={grad.end} stopOpacity={1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" strokeOpacity={0.3} />
            <XAxis dataKey={x_axis} fontSize={11} tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} dy={8} />
            <YAxis fontSize={11} tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(v) => typeof v === 'number' ? v.toLocaleString() : v} />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey={y_axis} 
              stroke={`url(#${gradientId})`}
              strokeWidth={3} 
              dot={{ r: 5, fill: grad.start, stroke: '#fff', strokeWidth: 2 }} 
              activeDot={{ r: 8, fill: grad.end, stroke: '#fff', strokeWidth: 3, className: "drop-shadow-lg" }}
              animationBegin={0}
              animationDuration={1200}
              animationEasing="ease-out"
            />
          </LineChart>
        );
      case "pie":
        return (
          <PieChart>
            <Pie
              data={data}
              dataKey={y_axis}
              nameKey={x_axis}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={100}
              paddingAngle={3}
              strokeWidth={0}
              animationBegin={0}
              animationDuration={800}
              label={({ name, percent }: any) => `${name} (${(percent * 100).toFixed(0)}%)`}
              labelLine={{ stroke: 'hsl(var(--muted-foreground))', strokeWidth: 1 }}
            >
              {data.map((_, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]} 
                  className="drop-shadow-sm"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              iconType="circle" 
              iconSize={8} 
              wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }}
            />
          </PieChart>
        );
      case "area":
        return (
          <AreaChart data={data}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={grad.start} stopOpacity={0.4} />
                <stop offset="100%" stopColor={grad.end} stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="strokeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={grad.start} stopOpacity={1} />
                <stop offset="100%" stopColor={grad.end} stopOpacity={1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" strokeOpacity={0.3} />
            <XAxis dataKey={x_axis} fontSize={11} tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} dy={8} />
            <YAxis fontSize={11} tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} tickFormatter={(v) => typeof v === 'number' ? v.toLocaleString() : v} />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey={y_axis} 
              stroke="url(#strokeGrad)"
              strokeWidth={3}
              fill={`url(#${gradientId})`} 
              animationBegin={0}
              animationDuration={1000}
              animationEasing="ease-out"
            />
          </AreaChart>
        );
      default:
        return <p className="text-muted-foreground text-center py-8">Unsupported chart type: {chart_type}</p>;
    }
  };

  const chartTypeLabel = chart_type?.charAt(0).toUpperCase() + chart_type?.slice(1);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-3xl border border-border/50 p-6 flex flex-col gap-4 shadow-lg shadow-black/5 group overflow-hidden relative"
    >
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-80" />

      <div className="flex items-start justify-between pt-1">
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-lg text-foreground tracking-tight">{title}</h3>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground bg-accent/60 px-2 py-0.5 rounded-full">
              {chartTypeLabel}
            </span>
          </div>
          <div className="flex items-start gap-2 text-xs text-muted-foreground bg-accent/30 w-fit px-3 py-1.5 rounded-lg max-w-lg">
            <Info size={12} className="mt-0.5 flex-shrink-0" />
            <span className="leading-relaxed">{reasoning}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button className="p-2 hover:bg-accent rounded-xl transition-all duration-200 hover:scale-105">
            <Maximize2 size={15} className="text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-accent rounded-xl transition-all duration-200 hover:scale-105">
            <Download size={15} className="text-muted-foreground" />
          </button>
        </div>
      </div>
      
      <div className="h-80 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
