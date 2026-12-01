import * as React from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface AreaTrendProps {
  data: { dateKey: string; attempted: number; accuracy: number | null }[];
  height?: number;
}

export function AreaTrend({ data, height = 200 }: AreaTrendProps) {
  const chartData = data.map((d) => ({
    date: d.dateKey.slice(5), // MM-DD
    accuracy: d.accuracy !== null ? d.accuracy : undefined,
    attempted: d.attempted,
  }));

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 13, fill: 'var(--text-3)' }}
          />
          <YAxis
            domain={[0, 100]}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 13, fill: 'var(--text-3)' }}
            unit="%"
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const item = payload[0].payload;
                return (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-md text-xs">
                    <p className="font-semibold text-[var(--text)]">{item.date}</p>
                    <p className="text-[var(--brand)] font-bold">
                      Accuracy: {item.accuracy !== undefined ? `${item.accuracy}%` : 'No attempts'}
                    </p>
                    <p className="text-[var(--text-3)]">{item.attempted} questions attempted</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="accuracy"
            stroke="#2563eb"
            strokeWidth={2.5}
            fill="url(#accGrad)"
            connectNulls
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
