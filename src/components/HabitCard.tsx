'use client';

import { DAYS_OF_WEEK, Habit, HabitCategory } from '@/types/habit';

interface HabitCardProps {
  habit: Habit;
  onToggleDay: (habitId: string, dayIndex: number) => void;
  onDelete: (habitId: string) => void;
}

const CATEGORY_BADGES: Record<HabitCategory, string> = {
  Health: 'bg-sky-100 text-sky-800',
  Fitness: 'bg-emerald-100 text-emerald-800',
  Mindfulness: 'bg-violet-100 text-violet-800',
  Nutrition: 'bg-amber-100 text-amber-800',
  Sleep: 'bg-indigo-100 text-indigo-800',
};

export default function HabitCard({ habit, onToggleDay, onDelete }: HabitCardProps) {
  const completedCount = habit.completedDays.filter(Boolean).length;
  const percent = Math.min(100, Math.round((completedCount / habit.targetDays) * 100));

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md">
      <div>
        {/* Top Row: Category Badge & Delete */}
        <div className="flex items-start justify-between gap-2">
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${CATEGORY_BADGES[habit.category]}`}
          >
            {habit.category}
          </span>
          <button
            type="button"
            onClick={() => onDelete(habit.id)}
            aria-label={`Delete habit ${habit.title}`}
            className="rounded-md px-2 py-0.5 text-xs font-medium text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            Remove
          </button>
        </div>

        {/* Title & Description */}
        <h3 className="mt-3 text-lg font-bold text-slate-900">{habit.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{habit.description}</p>
      </div>

      {/* Days Grid */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
          <span>Weekly check-ins</span>
          <span className="font-semibold text-emerald-700">
            {completedCount}/{habit.targetDays} days ({percent}%)
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {DAYS_OF_WEEK.map((day, index) => {
            const isDone = habit.completedDays[index];
            return (
              <button
                key={day}
                type="button"
                onClick={() => onToggleDay(habit.id, index)}
                aria-pressed={isDone}
                aria-label={`${habit.title} on ${day}: ${isDone ? 'completed' : 'not completed'}`}
                className={`flex flex-col items-center justify-center rounded-lg border py-1.5 text-xs font-semibold transition ${
                  isDone
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm hover:bg-emerald-700'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-300 hover:bg-emerald-50'
                }`}
              >
                <span>{day}</span>
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}