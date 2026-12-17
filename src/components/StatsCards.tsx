'use client';

import { Habit } from '@/types/habit';

interface StatsCardsProps {
  habits: Habit[];
}

export default function StatsCards({ habits }: StatsCardsProps) {
  const totalHabits = habits.length;

  const totalCompleted = habits.reduce(
    (sum, h) => sum + h.completedDays.filter(Boolean).length,
    0
  );

  const totalTarget = habits.reduce((sum, h) => sum + h.targetDays, 0);
  const overallPercent =
    totalTarget > 0 ? Math.min(100, Math.round((totalCompleted / totalTarget) * 100)) : 0;

  // Find top category by completed check-ins
  const categoryCounts: Record<string, number> = {};
  habits.forEach((h) => {
    const done = h.completedDays.filter(Boolean).length;
    categoryCounts[h.category] = (categoryCounts[h.category] || 0) + done;
  });

  const topCategory =
    Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';

  const stats = [
    { label: 'Active Habits', value: String(totalHabits), sub: 'Tracked this week' },
    { label: 'Check-ins Done', value: `${totalCompleted} / ${totalTarget}`, sub: 'Weekly target' },
    { label: 'Completion Rate', value: `${overallPercent}%`, sub: 'Overall progress' },
    { label: 'Top Category', value: topCategory, sub: 'Most consistent area' },
  ];

  return (
    <section id="stats" aria-label="Weekly statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((item) => (
        <article
          key={item.label}
          className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {item.label}
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{item.value}</p>
          <p className="mt-1 text-xs text-slate-500">{item.sub}</p>
        </article>
      ))}
    </section>
  );
}