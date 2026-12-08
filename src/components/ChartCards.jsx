import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ReferenceLine,
} from 'recharts';
import { formatShortDate, getDaysAgoISO } from '../utils/helpers';

const PIE_COLORS = [
  '#FF4A1C',
  '#FF8A4C',
  '#F59E0B',
  '#10B981',
  '#38BDF8',
  '#A855F7',
];

function DarkTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-[#0B0D10]/95 border border-white/15 px-3.5 py-2.5 shadow-xl text-xs">
      {label && <p className="font-bold text-white mb-1">{label}</p>}
      {payload.map((entry, idx) => (
        <p key={idx} className="flex items-center gap-2 text-text-muted">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color || '#FF4A1C' }}
          />
          <span>{entry.name}:</span>
          <span className="font-semibold text-white">{entry.value}</span>
        </p>
      ))}
    </div>
  );
}

export default function ChartCards({
  activityLogs = [],
  dietLogs = [],
  weightLogs = [],
  proteinTarget = 140,
}) {
  // 1) Weekly workout minutes (last 7 days)
  const weeklyData = [];
  for (let i = 6; i >= 0; i -= 1) {
    const iso = getDaysAgoISO(i);
    const mins = activityLogs
      .filter((a) => a.log_date === iso)
      .reduce((s, a) => s + Number(a.duration_min || 0), 0);
    weeklyData.push({
      day: formatShortDate(iso),
      Minutes: mins,
    });
  }

  // 2) Calories burned vs consumed over last 30 days
  const thirtyDayCalData = [];
  for (let i = 29; i >= 0; i -= 1) {
    const iso = getDaysAgoISO(i);
    const burned = activityLogs
      .filter((a) => a.log_date === iso)
      .reduce((s, a) => s + Number(a.calories_burned || 0), 0);
    const diet = dietLogs.find((d) => d.log_date === iso);
    thirtyDayCalData.push({
      date: formatShortDate(iso),
      Burned: burned,
      Consumed: diet ? Number(diet.calories_total || 0) : 0,
    });
  }

  // 3) Weight progress over time
  const weightData = [...weightLogs]
    .sort((a, b) => a.log_date.localeCompare(b.log_date))
    .map((w) => ({
      date: formatShortDate(w.log_date),
      Weight: Number(w.weight_kg),
    }));

  // 4) Sport distribution (donut chart)
  const sportCounts = {};
  activityLogs.forEach((a) => {
    sportCounts[a.sport] = (sportCounts[a.sport] || 0) + 1;
  });
  const sportDistData = Object.entries(sportCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);

  // 5) Protein intake vs target (last 7 days)
  const proteinWeekData = [];
  for (let i = 6; i >= 0; i -= 1) {
    const iso = getDaysAgoISO(i);
    const diet = dietLogs.find((d) => d.log_date === iso);
    proteinWeekData.push({
      day: formatShortDate(iso),
      Protein: diet ? Math.round(Number(diet.protein_g || 0)) : 0,
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      {/* 1. Weekly Workout Minutes */}
      <div className="rounded-3xl bg-bg-surface border border-white/10 p-4 sm:p-6">
        <div className="mb-4">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white">
            Weekly Workout Minutes
          </h3>
          <p className="text-xs text-text-muted">Active training time over the last 7 days</p>
        </div>
        <div className="h-52 sm:h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="day" stroke="#A7ADB6" fontSize={11} tickLine={false} />
              <YAxis stroke="#A7ADB6" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip content={<DarkTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="Minutes" fill="#FF4A1C" radius={[8, 8, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Calories Burned vs Consumed (30 Days) */}
      <div className="rounded-3xl bg-bg-surface border border-white/10 p-4 sm:p-6">
        <div className="mb-4">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white">
            Calories Consumed vs Burned (30 Days)
          </h3>
          <p className="text-xs text-text-muted">Daily nutrition intake compared with workout burn</p>
        </div>
        <div className="h-52 sm:h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={thirtyDayCalData}>
              <defs>
                <linearGradient id="consumedFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF4A1C" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#FF4A1C" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="burnedFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="date" stroke="#A7ADB6" fontSize={11} minTickGap={22} tickLine={false} />
              <YAxis stroke="#A7ADB6" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip content={<DarkTooltip />} />
              <Area
                type="monotone"
                dataKey="Consumed"
                stroke="#FF4A1C"
                strokeWidth={2.5}
                fill="url(#consumedFill)"
              />
              <Area
                type="monotone"
                dataKey="Burned"
                stroke="#38BDF8"
                strokeWidth={2.5}
                fill="url(#burnedFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Weight Progress Over Time */}
      <div className="rounded-3xl bg-bg-surface border border-white/10 p-4 sm:p-6">
        <div className="mb-4">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white">
            Weight Progress (kg)
          </h3>
          <p className="text-xs text-text-muted">Body weight trajectory across logged weigh-ins</p>
        </div>
        <div className="h-52 sm:h-64 w-full">
          {weightData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightData}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="date" stroke="#A7ADB6" fontSize={11} tickLine={false} />
                <YAxis
                  domain={['dataMin - 1', 'dataMax + 1']}
                  stroke="#A7ADB6"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<DarkTooltip />} />
                <Line
                  type="monotone"
                  dataKey="Weight"
                  stroke="#FF6B3D"
                  strokeWidth={3}
                  dot={{ r: 3.5, fill: '#FF4A1C', strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#FFFFFF', stroke: '#FF4A1C', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-sm text-text-muted">
              No weight measurements logged yet.
            </div>
          )}
        </div>
      </div>

      {/* 4. Sport Distribution (Donut) & 5. Protein vs Target */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Sport Distribution Donut */}
        <div className="rounded-3xl bg-bg-surface border border-white/10 p-5 flex flex-col">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white mb-1">
            Sport Mix
          </h3>
          <p className="text-xs text-text-muted mb-3">Sessions by discipline</p>
          <div className="h-44 w-full">
            {sportDistData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sportDistData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={42}
                    outerRadius={68}
                    paddingAngle={3}
                  >
                    {sportDistData.map((_, idx) => (
                      <Cell
                        key={idx}
                        fill={PIE_COLORS[idx % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<DarkTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-text-muted">
                Log a sport to see mix
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
            {sportDistData.map((s, idx) => (
              <span
                key={s.name}
                className="inline-flex items-center gap-1.5 text-[11px] text-text-muted"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                />
                {s.name} ({s.value})
              </span>
            ))}
          </div>
        </div>

        {/* Protein Intake vs Target (7 days) */}
        <div className="rounded-3xl bg-bg-surface border border-white/10 p-5 flex flex-col">
          <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-white mb-1">
            7-Day Protein (g)
          </h3>
          <p className="text-xs text-text-muted mb-3">
            Target: {proteinTarget}g / day
          </p>
          <div className="h-52 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={proteinWeekData}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" stroke="#A7ADB6" fontSize={10} tickLine={false} />
                <YAxis stroke="#A7ADB6" fontSize={10} tickLine={false} axisLine={false} width={30} />
                <Tooltip content={<DarkTooltip />} />
                <ReferenceLine
                  y={proteinTarget}
                  stroke="#10B981"
                  strokeDasharray="4 4"
                />
                <Bar
                  dataKey="Protein"
                  fill="#FF6B3D"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={26}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
