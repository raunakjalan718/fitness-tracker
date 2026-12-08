import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Zap,
  LayoutDashboard,
  PlusCircle,
  History,
  User,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Home,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/log', label: 'Log Activity', icon: PlusCircle },
  { to: '/history', label: 'History', icon: History },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, profile, isDemoMode, signOut } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      navigate('/', { replace: true });
      await signOut();
      showToast('Signed out successfully', 'info');
    } catch (err) {
      showToast(err.message || 'Logout failed', 'error');
    }
  };

  const displayName =
    profile?.full_name || user?.full_name || user?.email || 'Athlete';
  const initials = displayName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden md:flex flex-col shrink-0 sticky top-0 h-screen bg-bg-surface border-r border-white/10 transition-all duration-300 z-30 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Top Header */}
        <div className="p-4 flex items-center justify-between border-b border-white/10">
          <Link to="/" className="flex items-center gap-2 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-accent fill-accent" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <span className="font-heading font-black text-sm tracking-wider text-white block leading-none">
                  VYRO
                </span>
                <span className="text-[10px] text-accent uppercase tracking-widest font-semibold">
                  Athletics
                </span>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="w-8 h-8 rounded-lg bg-bg-elevated hover:bg-accent text-text-muted hover:text-white flex items-center justify-center transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Demo Mode Banner */}
        {isDemoMode && !collapsed && (
          <div className="mx-3 mt-3 px-3 py-2 rounded-xl bg-accent/10 border border-accent/25 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse shrink-0" />
            <span className="text-xs font-semibold text-accent-light">
              Demo Mode Active
            </span>
          </div>
        )}

        {/* Nav Links */}
        <nav className="flex-1 p-3 space-y-1.5" aria-label="Dashboard navigation">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-accent text-white shadow-accent-soft'
                    : 'text-text-muted hover:text-white hover:bg-white/5'
                } ${collapsed ? 'justify-center' : ''}`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}

          <Link
            to="/"
            title={collapsed ? 'Landing Page' : undefined}
            className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium text-text-muted hover:text-white hover:bg-white/5 transition-all ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <Home className="w-5 h-5 shrink-0" />
            {!collapsed && <span>Home Page</span>}
          </Link>
        </nav>

        {/* Bottom User & Logout */}
        <div className="p-3 border-t border-white/10 space-y-2">
          <div
            className={`flex items-center gap-3 p-2 rounded-xl bg-bg-elevated/60 ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <div className="w-9 h-9 rounded-full bg-accent text-white font-heading font-bold text-xs flex items-center justify-center shrink-0">
              {initials}
            </div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-white truncate">
                  {displayName}
                </p>
                <p className="text-[11px] text-text-muted truncate">
                  {profile?.primary_sport || 'Athlete'}
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title={collapsed ? 'Sign Out' : undefined}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 inset-x-0 z-30 h-14 bg-[#111317]/90 backdrop-blur-xl border-b border-white/10 px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center">
            <Zap className="w-4 h-4 text-accent fill-accent" />
          </span>
          <span className="font-heading font-black text-sm sm:text-base text-white tracking-wider whitespace-nowrap">
            VYRO <span className="text-accent">ATHLETICS</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {isDemoMode && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-accent/15 text-accent-light border border-accent/30">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Demo
            </span>
          )}
          <Link
            to="/profile"
            aria-label="Open profile"
            className="w-8 h-8 rounded-full bg-accent text-white font-heading font-bold text-[11px] flex items-center justify-center shadow-accent-soft"
          >
            {initials}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Logout"
            className="w-9 h-9 rounded-full bg-bg-elevated border border-white/10 text-text-muted hover:text-red-400 flex items-center justify-center transition-colors active:scale-95"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Floating Glass Bottom Tab Dock */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-[#15181D]/92 backdrop-blur-2xl border border-white/15 px-2 py-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.7)] flex items-center justify-around"
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-all active:scale-95 min-w-[66px] ${
                isActive
                  ? 'text-white'
                  : 'text-text-muted hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`px-3 py-1 rounded-full transition-colors ${
                    isActive ? 'bg-accent text-white shadow-accent-soft' : ''
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className={isActive ? 'text-accent-light' : ''}>
                  {label.replace(' Activity', '')}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
