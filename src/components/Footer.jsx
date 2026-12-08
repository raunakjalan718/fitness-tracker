import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Instagram, Youtube, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg-base border-t border-white/10 pt-14 pb-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-accent fill-accent" />
              <span className="font-heading font-black text-xl tracking-wider text-white">
                FFL <span className="text-accent">HEALTH TRACKER</span>
              </span>
            </Link>
            <p className="text-sm text-text-muted max-w-md leading-relaxed">
              FFL Fitness Tracker is a smart personal health and sports
              analytics web app—helping users log daily workouts, nutrition,
              hydration, and sleep with instant macro and diet guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-text-muted">
              <li>
                <a href="#about" className="hover:text-accent transition-colors">
                  About The App
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Core Modules
                </a>
              </li>
              <li>
                <a href="#project" className="hover:text-accent transition-colors">
                  Tracker Features
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-accent transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* App Links & Socials */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-white mb-4">
              Get Started
            </h4>
            <ul className="space-y-2.5 text-sm text-text-muted mb-5">
              <li>
                <Link to="/login" className="hover:text-accent transition-colors">
                  Member Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-accent transition-colors">
                  Create Free Account
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-accent transition-colors">
                  Health Dashboard
                </Link>
              </li>
            </ul>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Youtube, label: 'YouTube' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Mail, label: 'Email' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-bg-surface border border-white/10 flex items-center justify-center text-text-muted hover:text-white hover:bg-accent hover:border-accent transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© 2026 FFL Fitness Tracker – College Project</p>
          <p>Built with React, Tailwind CSS, Recharts &amp; Supabase</p>
        </div>
      </div>
    </footer>
  );
}
