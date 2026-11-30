import * as React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface SubjectBarItem {
  subjectName: string;
  accuracy: number;
  attempted: number;
}

interface BarBySubjectProps {
  data: SubjectBarItem[];
  height?: number;
}

export function BarBySubject({ data, height = 260 }: BarBySubjectProps) {
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 50 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="subjectName"
            interval={0}
            angle={-30}
            textAnchor="end"
            tickLine={false}
            axisLine={false}
            tickFormatter={(val: string) => (val.length > 15 ? val.slice(0, 13) + '…' : val)}
            tick={{ fontSize: 10.5, fill: 'var(--text-3)' }}
          />
          <YAxis
            domain={[0, 100]}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: 'var(--text-3)' }}
            unit="%"
          />
          <ReferenceLine
            y={85}
            stroke="#10b981"
            strokeDasharray="4 4"
            label={{ value: 'Target 85%', position: 'top', fill: '#10b981', fontSize: 10 }}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const item = payload[0].payload as SubjectBarItem;
                return (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-md text-xs">
                    <p className="font-semibold text-[var(--text)]">{item.subjectName}</p>
                    <p className="text-[var(--brand)] font-bold">Accuracy: {item.accuracy}%</p>
                    <p className="text-[var(--text-3)]">{item.attempted} questions</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar
            dataKey="accuracy"
            fill="var(--brand)"
            radius={[6, 6, 0, 0]}
            maxBarSize={45}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
