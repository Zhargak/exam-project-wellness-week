'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import StatsCards from '@/components/StatsCards';
import HabitCard from '@/components/HabitCard';
import AddHabitModal from '@/components/AddHabitModal';
import { initialHabits } from '@/data/initialHabits';
import { CATEGORIES, Habit, HabitCategory } from '@/types/habit';

const STORAGE_KEY = 'wellness_week_habits_v1';

export default function HomePage() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [selectedCategory, setSelectedCategory] = useState<'All' | HabitCategory>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load saved state from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setHabits(JSON.parse(saved));
      }
    } catch {
      // Fallback to initialHabits if storage is unavailable
    }
  }, []);

  // Persist changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    } catch {
      // Ignore write errors
    }
  }, [habits]);

  const handleToggleDay = (habitId: string, dayIndex: number) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const updatedDays = [...h.completedDays];
        updatedDays[dayIndex] = !updatedDays[dayIndex];
        return { ...h, completedDays: updatedDays };
      })
    );
  };

  const handleAddHabit = (newHabit: Omit<Habit, 'id' | 'completedDays'>) => {
    const habit: Habit = {
      ...newHabit,
      id: `h-${Date.now()}`,
      completedDays: [false, false, false, false, false, false, false],
    };
    setHabits((prev) => [habit, ...prev]);
  };

  const handleDeleteHabit = (habitId: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
  };

  const handleResetDemo = () => {
    setHabits(initialHabits);
    setSelectedCategory('All');
    localStorage.removeItem(STORAGE_KEY);
  };

  const filteredHabits =
    selectedCategory === 'All'
      ? habits
      : habits.filter((h) => h.category === selectedCategory);

  const totalCompleted = habits.reduce(
    (sum, h) => sum + h.completedDays.filter(Boolean).length,
    0
  );
  const totalTarget = habits.reduce((sum, h) => sum + h.targetDays, 0);
  const overallPercent =
    totalTarget > 0 ? Math.min(100, Math.round((totalCompleted / totalTarget) * 100)) : 0;

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Header
        onOpenModal={() => setIsModalOpen(true)}
        onResetDemo={handleResetDemo}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
        {/* Welcome Panel & Weekly Progress */}
        <section className="rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-600 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                Weekly Wellness Dashboard
              </span>
              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Build Better Habits, One Day at a Time
              </h1>
              <p className="mt-2 text-sm text-emerald-50 sm:text-base">
                Track gym workouts, boxing sessions, 10,000 daily steps, nutrition, and sleep in one simple weekly view.
              </p>
            </div>

            <div className="w-full max-w-xs rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Weekly Progress</span>
                <span>{overallPercent}%</span>
              </div>
              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-white transition-all duration-300"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-emerald-50">
                {totalCompleted} of {totalTarget} weekly check-ins completed
              </p>
            </div>
          </div>
        </section>

        {/* Statistics Cards */}
        <StatsCards habits={habits} />

        {/* Category Filters & Habit Grid */}
        <section id="habits" className="space-y-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2 className="text-2xl font-bold text-slate-900">Your Weekly Habits</h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter habits by category">
              {(['All', ...CATEGORIES] as const).map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredHabits.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-700">
                No habits in this category yet.
              </p>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="mt-4 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                + Add Habit
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredHabits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggleDay={handleToggleDay}
                  onDelete={handleDeleteHabit}
                />
              ))}
            </div>
          )}
        </section>

        {/* Wellness Tips Section */}
        <section id="tips" className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Practical Wellness Tips</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-sm">
              <h3 className="font-bold text-slate-900">1. Start Small & Consistent</h3>
              <p className="mt-2 text-sm text-slate-600">
                Focus on hitting your weekly target days for Gym Workout and Boxing Training before adding more volume.
              </p>
            </article>
            <article className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-sm">
              <h3 className="font-bold text-slate-900">2. Break Up 10,000 Steps</h3>
              <p className="mt-2 text-sm text-slate-600">
                A 20-minute walk after lunch and another in the evening makes reaching 10k steps effortless.
              </p>
            </article>
            <article className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-sm">
              <h3 className="font-bold text-slate-900">3. Protect Your Recovery</h3>
              <p className="mt-2 text-sm text-slate-600">
                Quality sleep (7.5+ hours) and hydration are just as important as intense training sessions.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t border-[var(--border-subtle)] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6">
          <p>© 2026 Wellness Week — Introduction to Web Design Final Project by Zhanat Zhargakov</p>
          <a
            href="https://github.com/Zhargak/exam-project-wellness-week"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-700 hover:underline"
          >
            GitHub Repository
          </a>
        </div>
      </footer>

      <AddHabitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddHabit}
      />
    </div>
  );
}