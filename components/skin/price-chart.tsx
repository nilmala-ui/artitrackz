"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { formatCurrency } from "@/lib/utils";
import type { PricePoint } from "@/types/skin";

export function PriceChart({ data }: { data: PricePoint[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-border bg-black/20 text-sm text-muted-foreground">
        Price chart unavailable for this skin.
      </div>
    );
  }

  return (
    <div className="h-80 w-full pt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: -20, right: 10, top: 20, bottom: 0 }}>
          <defs>
            <linearGradient id="priceFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#f6bd2b" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#f6bd2b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#ffffff08" vertical={false} strokeDasharray="3 3" />
          <XAxis 
            dataKey="label" 
            tickLine={false} 
            axisLine={false} 
            tick={{ fill: "#666", fontSize: 10, fontWeight: 600 }} 
            dy={10}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={70}
            tick={{ fill: "#666", fontSize: 10, fontWeight: 600 }}
            tickFormatter={value => formatCurrency(Number(value), 0)}
          />
          <Tooltip
            cursor={{ stroke: "#ffffff15", strokeWidth: 1 }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              const value = Number(payload[0].value);

              return (
                <div className="rounded-xl border border-white/10 bg-[#0c0b0a]/90 px-4 py-3 shadow-[0_16px_32px_rgba(0,0,0,0.4)] backdrop-blur-md">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{label}</p>
                  <p className="mt-1 font-display text-xl font-black text-primary">
                    {formatCurrency(value, value < 100 ? 2 : 0)}
                  </p>
                </div>
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke="#f6bd2b"
            strokeWidth={3}
            fill="url(#priceFill)"
            animationDuration={1500}
            activeDot={{ r: 6, fill: "#f6bd2b", stroke: "#040404", strokeWidth: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
