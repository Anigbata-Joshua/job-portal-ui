import {
  BarChart as RBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

// Thin wrapper around recharts. Uses our brand tokens so charts match the rest
// of the UI without us having to remember the colors each time.
const AMBER = '#F5B92E';
const TEAL = '#0E7C6B';
const INK = '#12131A';

export default function BarChart({ data, dataKey = 'count', xKey = 'label', color = AMBER, height = 240 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RBarChart data={data} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E2D9" vertical={false} />
        <XAxis
          dataKey={xKey}
          tick={{ fontSize: 12, fill: '#5B5E6B', fontFamily: 'IBM Plex Mono, monospace' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 12, fill: '#5B5E6B', fontFamily: 'IBM Plex Mono, monospace' }}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
        />
        <Tooltip
          cursor={{ fill: 'rgba(18,19,26,0.04)' }}
          contentStyle={{
            background: INK,
            border: 'none',
            borderRadius: 8,
            fontSize: 13,
            color: '#fff',
            padding: '8px 12px',
          }}
          itemStyle={{ color: '#fff' }}
        />
        <Bar dataKey={dataKey} fill={color} radius={[6, 6, 0, 0]} maxBarSize={48} />
      </RBarChart>
    </ResponsiveContainer>
  );
}

export const ChartColors = { AMBER, TEAL, INK };
