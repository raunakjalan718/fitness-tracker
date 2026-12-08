import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Trash2,
  PlusCircle,
  Calendar,
  Filter,
  ArrowUpDown,
  Flame,
  Clock,
  Droplets,
  Moon,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  deleteActivityLog,
  getActivityLogs,
  getDietLogs,
} from '../services/dataService';
import { SPORTS_LIST, getSportByName } from '../data/sports';
import { formatReadableDate, getDaysAgoISO } from '../utils/helpers';

export default function History() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState('activities');
  const [activityLogs, setActivityLogs] = useState([]);
  const [dietLogs, setDietLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & sorting
  const [sportFilter, setSportFilter] = useState('All');
  const [dateRange, setDateRange] = useState('all'); // all | 7 | 30
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Delete confirmation state
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const [acts, diets] = await Promise.all([
        getActivityLogs(user.id),
        getDietLogs(user.id),
      ]);
      setActivityLogs(acts);
      setDietLogs(diets);
    } catch (err) {
      showToast(err.message || 'Could not load history', 'error');
    } finally {
      setLoading(false);
    }
  }, [user?.id, showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredActivities = useMemo(() => {
    const cutoff7 = getDaysAgoISO(6);
    const cutoff30 = getDaysAgoISO(29);
    const q = searchQuery.trim().toLowerCase();

    const list = activityLogs.filter((item) => {
      if (sportFilter !== 'All' && item.sport !== sportFilter) return false;
      if (dateRange === '7' && item.log_date < cutoff7) return false;
      if (dateRange === '30' && item.log_date < cutoff30) return false;
      if (q) {
        const hay = `${item.sport} ${item.position || ''} ${
          item.notes || ''
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'oldest') return a.log_date.localeCompare(b.log_date);
      if (sortBy === 'calories')
        return Number(b.calories_burned) - Number(a.calories_burned);
      if (sortBy === 'duration')
        return Number(b.duration_min) - Number(a.duration_min);
      return b.log_date.localeCompare(a.log_date);
    });
  }, [activityLogs, sportFilter, dateRange, searchQuery, sortBy]);

  const filteredDiets = useMemo(() => {
    const cutoff7 = getDaysAgoISO(6);
    const cutoff30 = getDaysAgoISO(29);
    return dietLogs
      .filter((d) => {
        if (dateRange === '7' && d.log_date < cutoff7) return false;
        if (dateRange === '30' && d.log_date < cutoff30) return false;
        return true;
      })
      .sort((a, b) =>
        sortBy === 'oldest'
          ? a.log_date.localeCompare(b.log_date)
          : b.log_date.localeCompare(a.log_date)
      );
  }, [dietLogs, dateRange, sortBy]);

  const confirmDelete = async () => {
    if (!deleteTarget || !user?.id) return;
    setDeleting(true);
    try {
      await deleteActivityLog(user.id, deleteTarget.id);
      setActivityLogs((prev) => prev.filter((i) => i.id !== deleteTarget.id));
      showToast('Activity log deleted', 'info');
      setDeleteTarget(null);
    } catch (err) {
      showToast(err.message || 'Failed to delete log', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-1">
              Training Archive
            </p>
            <h1 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
              Activity &amp; Diet <span className="text-accent">History</span>
            </h1>
          </div>

          <Link
            to="/log"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-light px-6 py-3 text-sm font-bold text-white shadow-accent-soft transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            Add New Log
          </Link>
        </div>

        {/* Tabs & Filter Controls */}
        <div className="rounded-3xl bg-bg-surface border border-white/10 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-full bg-bg-elevated p-1 border border-white/10">
              <button
                type="button"
                onClick={() => setTab('activities')}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  tab === 'activities'
                    ? 'bg-accent text-white shadow-accent-soft'
                    : 'text-text-muted hover:text-white'
                }`}
              >
                Sport Logs ({filteredActivities.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('diet')}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  tab === 'diet'
                    ? 'bg-accent text-white shadow-accent-soft'
                    : 'text-text-muted hover:text-white'
                }`}
              >
                Diet Logs ({filteredDiets.length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sport, position, notes..."
                disabled={tab !== 'activities'}
                className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-10 pr-3 text-sm text-white placeholder:text-text-muted/60 outline-none disabled:opacity-40"
              />
            </div>

            {/* Sport Filter */}
            <div className="relative">
              <Filter className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={sportFilter}
                onChange={(e) => setSportFilter(e.target.value)}
                disabled={tab !== 'activities'}
                aria-label="Filter by sport"
                className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-10 pr-3 text-sm text-white outline-none disabled:opacity-40"
              >
                <option value="All">All Sports</option>
                {SPORTS_LIST.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.emoji} {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Range */}
            <div className="relative">
              <Calendar className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                aria-label="Filter by date range"
                className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-10 pr-3 text-sm text-white outline-none"
              >
                <option value="all">All Time</option>
                <option value="7">Last 7 Days</option>
                <option value="30">Last 30 Days</option>
              </select>
            </div>

            {/* Sort */}
            <div className="relative">
              <ArrowUpDown className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort logs"
                className="w-full min-h-[44px] rounded-xl bg-bg-elevated border border-white/10 focus:border-accent pl-10 pr-3 text-sm text-white outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                {tab === 'activities' && (
                  <>
                    <option value="calories">Highest Calories</option>
                    <option value="duration">Longest Duration</option>
                  </>
                )}
              </select>
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="space-y-3 animate-pulse">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-20 rounded-2xl bg-bg-surface border border-white/5"
              />
            ))}
          </div>
        ) : tab === 'activities' ? (
          filteredActivities.length === 0 ? (
            <div className="rounded-3xl bg-bg-surface border border-white/10 p-10 text-center">
              <p className="font-heading font-bold text-lg text-white mb-1">
                No Matching Sport Logs
              </p>
              <p className="text-sm text-text-muted mb-5">
                Try clearing your filters or log a new workout session.
              </p>
              <Link
                to="/log"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-white"
              >
                <PlusCircle className="w-4 h-4" />
                Log Activity
              </Link>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block rounded-3xl bg-bg-surface border border-white/10 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-text-muted bg-bg-elevated/50">
                        <th className="py-4 px-5">Date</th>
                        <th className="py-4 px-5">Sport &amp; Position</th>
                        <th className="py-4 px-5">Duration</th>
                        <th className="py-4 px-5">Intensity</th>
                        <th className="py-4 px-5">Burned</th>
                        <th className="py-4 px-5">Notes</th>
                        <th className="py-4 px-5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-sm">
                      {filteredActivities.map((act) => {
                        const meta = getSportByName(act.sport);
                        return (
                          <tr
                            key={act.id}
                            className="hover:bg-white/[0.02] transition-colors"
                          >
                            <td className="py-4 px-5 text-text-muted whitespace-nowrap">
                              {formatReadableDate(act.log_date)}
                            </td>
                            <td className="py-4 px-5">
                              <div className="flex items-center gap-2.5">
                                <span className="text-lg">{meta.emoji}</span>
                                <div>
                                  <p className="font-semibold text-white">
                                    {act.sport}
                                  </p>
                                  {act.position && (
                                    <p className="text-xs text-text-muted">
                                      {act.position}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-5 text-white font-medium whitespace-nowrap">
                              {act.duration_min} min
                            </td>
                            <td className="py-4 px-5">
                              <span
                                className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                                  act.intensity === 'Very High' ||
                                  act.intensity === 'High'
                                    ? 'bg-accent/15 text-accent-light'
                                    : 'bg-white/10 text-text-muted'
                                }`}
                              >
                                {act.intensity}
                              </span>
                            </td>
                            <td className="py-4 px-5 font-heading font-bold text-accent whitespace-nowrap">
                              {act.calories_burned} kcal
                            </td>
                            <td className="py-4 px-5 text-xs text-text-muted max-w-[220px] truncate">
                              {act.notes || '—'}
                            </td>
                            <td className="py-4 px-5 text-right">
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(act)}
                                aria-label={`Delete ${act.sport} log from ${act.log_date}`}
                                className="p-2 rounded-xl bg-bg-elevated hover:bg-red-500/20 text-text-muted hover:text-red-400 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="md:hidden space-y-3">
                {filteredActivities.map((act) => {
                  const meta = getSportByName(act.sport);
                  return (
                    <div
                      key={act.id}
                      className="rounded-2xl bg-bg-surface border border-white/10 p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center text-xl">
                            {meta.emoji}
                          </span>
                          <div>
                            <p className="font-semibold text-white">
                              {act.sport}
                            </p>
                            <p className="text-xs text-text-muted">
                              {act.position || 'General'} •{' '}
                              {formatReadableDate(act.log_date)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(act)}
                          aria-label="Delete log"
                          className="p-2.5 rounded-xl bg-bg-elevated text-text-muted hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-bg-elevated text-white">
                          <Clock className="w-3.5 h-3.5 text-accent" />
                          {act.duration_min} min
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-bg-elevated text-accent font-bold">
                          <Flame className="w-3.5 h-3.5" />
                          {act.calories_burned} kcal
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white/10 text-text-muted">
                          {act.intensity}
                        </span>
                      </div>

                      {act.notes && (
                        <p className="text-xs text-text-muted border-t border-white/5 pt-2">
                          {act.notes}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )
        ) : /* Diet Logs View */
        filteredDiets.length === 0 ? (
          <div className="rounded-3xl bg-bg-surface border border-white/10 p-10 text-center">
            <p className="font-heading font-bold text-lg text-white mb-1">
              No Diet Logs Found
            </p>
            <p className="text-sm text-text-muted">
              Log your daily meals to see your nutritional archive here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDiets.map((d) => (
              <div
                key={d.id}
                className="rounded-2xl bg-bg-surface border border-white/10 p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-sm text-white">
                    {formatReadableDate(d.log_date)}
                  </span>
                  <span className="font-heading font-extrabold text-base text-accent">
                    {d.calories_total} kcal
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl bg-bg-elevated p-2.5 text-center">
                    <p className="text-text-muted">Protein</p>
                    <p className="font-bold text-accent-light">
                      {Math.round(d.protein_g)}g
                    </p>
                  </div>
                  <div className="rounded-xl bg-bg-elevated p-2.5 text-center">
                    <p className="text-text-muted">Carbs</p>
                    <p className="font-bold text-amber-300">
                      {Math.round(d.carbs_g)}g
                    </p>
                  </div>
                  <div className="rounded-xl bg-bg-elevated p-2.5 text-center">
                    <p className="text-text-muted">Fat</p>
                    <p className="font-bold text-emerald-300">
                      {Math.round(d.fat_g)}g
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-text-muted pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-sky-400" />
                    {d.water_glasses} glasses water
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Moon className="w-3.5 h-3.5 text-indigo-400" />
                    {d.sleep_hours}h sleep
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Activity Log"
        maxWidth="max-w-md"
      >
        <p className="text-sm text-text-muted mb-6">
          Are you sure you want to delete your{' '}
          <strong className="text-white">{deleteTarget?.sport}</strong> log from{' '}
          <strong className="text-white">
            {formatReadableDate(deleteTarget?.log_date)}
          </strong>
          ? This action cannot be undone.
        </p>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setDeleteTarget(null)}
            className="px-5 py-2.5 rounded-full bg-bg-elevated text-sm font-semibold text-white hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            disabled={deleting}
            className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-sm font-bold text-white disabled:opacity-60"
          >
            {deleting ? 'Deleting...' : 'Delete Log'}
          </button>
        </div>
      </Modal>
    </AppShell>
  );
}
