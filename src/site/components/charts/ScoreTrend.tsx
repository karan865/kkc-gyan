import * as React from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface ScoreTrendProps {
  data: {
    mockNumber: number;
    score: number;
    maxMarks: number;
    date: string;
    paperTitle?: string;
  }[];
  height?: number;
}

export function ScoreTrend({ data, height = 200 }: ScoreTrendProps) {
  if (data.length === 0) {
    return (
      <div className="grid h-full place-items-center text-xs text-[var(--text-3)]">
        No completed mock attempts yet. Take a mock test to see your score trend.
      </div>
    );
  }

  const maxPossible = Math.max(...data.map((d) => d.maxMarks), 200);

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="mockNumber"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: 'var(--text-3)' }}
            tickFormatter={(v) => `Mock #${v}`}
          />
          <YAxis
            domain={[0, maxPossible]}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: 'var(--text-3)' }}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const item = payload[0].payload;
                return (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-md text-xs">
                    <p className="font-semibold text-[var(--text)]">Mock #{item.mockNumber}</p>
                    <p className="text-emerald-600 font-bold">
                      Score: {item.score} / {item.maxMarks}
                    </p>
                    <p className="text-[var(--text-3)]">{item.date}</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#16a34a"
            strokeWidth={3}
            dot={{ r: 4, fill: '#16a34a' }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
