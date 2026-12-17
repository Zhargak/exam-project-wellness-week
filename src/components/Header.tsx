'use client';

import { useState } from 'react';

interface HeaderProps {
  onOpenModal: () => void;
  onResetDemo: () => void;
}

export default function Header({ onOpenModal, onResetDemo }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <a
          href="#top"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-emerald-600"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
            W
          </span>
          <span>Wellness Week</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          <a href="#stats" className="text-sm font-medium text-slate-600 transition hover:text-emerald-700">
            Progress
          </a>
          <a href="#habits" className="text-sm font-medium text-slate-600 transition hover:text-emerald-700">
            Habits
          </a>
          <a href="#tips" className="text-sm font-medium text-slate-600 transition hover:text-emerald-700">
            Wellness Tips
          </a>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onResetDemo}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Reset Demo
          </button>
          <button
            type="button"
            onClick={onOpenModal}
            className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            + Add Habit
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 md:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            <a
              href="#stats"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-emerald-700"
            >
              Progress
            </a>
            <a
              href="#habits"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-emerald-700"
            >
              Habits
            </a>
            <a
              href="#tips"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-emerald-700"
            >
              Wellness Tips
            </a>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetDemo();
                  setMenuOpen(false);
                }}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700"
              >
                Reset Demo
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenModal();
                  setMenuOpen(false);
                }}
                className="flex-1 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white"
              >
                + Add Habit
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}