import React from 'react';
import { Users, Home, FileText, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageWrapper from '../components/layout/PageWrapper';
import { motion } from 'framer-motion';

const VILLAGE_DATA = {
  peopleChecked: 247,
  eligibleFamilies: 178,
  pendingApplications: 43,
  totalBenefitsDistributed: 2340000,
  schemesMatched: 6,
  avgBenefitPerFamily: 58500,
};

const RECENT_ENTRIES = [
  { id: 1, name: 'Rajan K.', schemes: 3, benefit: '₹31,000', time: '2 hours ago' },
  { id: 2, name: 'Lakshmi S.', schemes: 2, benefit: '₹28,000', time: '3 hours ago' },
  { id: 3, name: 'Murugan P.', schemes: 4, benefit: '₹72,000', time: '5 hours ago' },
  { id: 4, name: 'Devi M.', schemes: 2, benefit: '₹18,000', time: '6 hours ago' },
  { id: 5, name: 'Senthil R.', schemes: 3, benefit: '₹45,000', time: '8 hours ago' },
];

const DEADLINE_ALERTS = [
  { scheme: 'PM-Kisan', days: 6, icon: '🌾' },
  { scheme: 'National Scholarship', days: 10, icon: '🎓' },
  { scheme: 'Free Laptop (TN)', days: 15, icon: '💻' },
];

export default function VillageDashboardPage() {
  const { t } = useLanguage();

  return (
    <PageWrapper>
      <div className="section-header" id="village-header">
        <h1>{t('village')}</h1>
        <p>NGO / Panchayat level overview of scheme eligibility checks in your area</p>
      </div>

      {/* Main Stats */}
      <div className="village-grid" style={{ marginBottom: '28px' }}>
        {[
          { icon: <Users size={24} />, value: VILLAGE_DATA.peopleChecked, label: t('peopleChecked'), color: 'var(--primary-light)' },
          { icon: <Home size={24} />, value: VILLAGE_DATA.eligibleFamilies, label: t('eligibleFamilies'), color: 'var(--secondary)' },
          { icon: <FileText size={24} />, value: VILLAGE_DATA.pendingApplications, label: t('pendingApps'), color: 'var(--warning)' },
          { icon: <TrendingUp size={24} />, value: `₹${(VILLAGE_DATA.totalBenefitsDistributed / 100000).toFixed(1)}L`, label: 'Total Benefits', color: 'var(--accent)' },
          { icon: <CheckCircle2 size={24} />, value: VILLAGE_DATA.schemesMatched, label: 'Schemes Active', color: 'var(--success)' },
          { icon: <TrendingUp size={24} />, value: `₹${(VILLAGE_DATA.avgBenefitPerFamily / 1000).toFixed(0)}K`, label: 'Avg/Family', color: 'var(--primary-light)' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            className="glass-card stat-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
          >
            <div style={{ color: stat.color, marginBottom: '8px' }}>{stat.icon}</div>
            <div className="stat-value" style={{ color: stat.color, fontSize: '1.8rem' }}>{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Recent Entries */}
        <motion.div
          className="glass-card"
          style={{ padding: '24px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={18} style={{ color: 'var(--primary-light)' }} />
            Recent Checks
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {RECENT_ENTRIES.map((entry, i) => (
              <motion.div
                key={entry.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-secondary)',
                }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
              >
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--bg-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary-light)' }}>
                  {entry.name.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{entry.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{entry.schemes} schemes · {entry.time}</div>
                </div>
                <span style={{ fontWeight: 600, color: 'var(--secondary)', fontSize: '0.88rem' }}>{entry.benefit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Deadlines */}
        <motion.div
          className="glass-card"
          style={{ padding: '24px' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={18} style={{ color: 'var(--warning)' }} />
            Upcoming Deadlines
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {DEADLINE_ALERTS.map((alert, i) => (
              <motion.div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  background: alert.days <= 7 ? 'var(--danger-bg)' : 'var(--warning-bg)',
                  border: `1px solid ${alert.days <= 7 ? 'hsla(0, 75%, 55%, 0.2)' : 'hsla(40, 90%, 55%, 0.2)'}`,
                }}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <span style={{ fontSize: '1.5rem' }}>{alert.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.92rem' }}>{alert.scheme}</div>
                </div>
                <span style={{
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  color: alert.days <= 7 ? 'var(--danger)' : 'var(--warning)',
                }}>
                  {alert.days}d
                </span>
              </motion.div>
            ))}
          </div>

          {/* Reminder Panel */}
          <div style={{ marginTop: '20px', padding: '16px', borderRadius: 'var(--radius-sm)', background: 'hsla(230, 85%, 60%, 0.08)', border: '1px solid hsla(230, 85%, 60%, 0.15)' }}>
            <h4 style={{ fontSize: '0.88rem', color: 'var(--primary-light)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🔔 Reminders
            </h4>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              • PM-Kisan deadline in <strong style={{ color: 'var(--danger)' }}>6 days</strong><br />
              • Scholarship window closes <strong style={{ color: 'var(--warning)' }}>April 20</strong><br />
              • 43 pending applications need follow-up
            </div>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
