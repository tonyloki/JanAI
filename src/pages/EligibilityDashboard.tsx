import React, { useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TrendingUp, AlertTriangle, ArrowRight, Shield, ChevronRight } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { useLanguage } from '../context/LanguageContext';
import { getEligibleSchemes, getTotalBenefit, getBenefitLoss } from '../engine/eligibility';
import PageWrapper from '../components/layout/PageWrapper';
import { motion } from 'framer-motion';

function formatCurrency(amount: number): string {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} Lakh`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`;
  return `₹${amount}`;
}

function ScoreBadge({ score, level }: { score: number; level: string }) {
  const colors = {
    high: { bg: 'var(--success-bg)', color: 'var(--success)', dot: 'score-high' },
    medium: { bg: 'var(--warning-bg)', color: 'var(--warning)', dot: 'score-medium' },
    low: { bg: 'var(--danger-bg)', color: 'var(--danger)', dot: 'score-low' },
  };
  const c = colors[level as keyof typeof colors] || colors.low;

  return (
    <div className="score-indicator" style={{ background: c.bg, padding: '4px 10px', borderRadius: '20px' }}>
      <span className={`score-dot ${c.dot}`} />
      <span style={{ color: c.color, fontSize: '0.85rem' }}>{score}%</span>
    </div>
  );
}

export default function EligibilityDashboard() {
  const { profile } = useProfile();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const results = useMemo(() => {
    if (!profile) return [];
    return getEligibleSchemes(profile, 20);
  }, [profile]);

  const totalBenefit = useMemo(() => getTotalBenefit(results), [results]);
  const benefitLoss = useMemo(() => getBenefitLoss(results), [results]);
  const highCount = results.filter(r => r.level === 'high').length;

  if (!profile) {
    return (
      <PageWrapper>
        <div style={{ textAlign: 'center', paddingTop: '80px' }}>
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>No Profile Found</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Please fill in your profile first to see eligible schemes.
          </p>
          <Link to="/profile" className="btn btn-primary">
            Go to Profile
            <ArrowRight size={18} />
          </Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="section-header" id="dashboard-header">
        <h1>{t('eligibleSchemes')}</h1>
        <p>
          {t('youQualify')} <strong style={{ color: 'var(--accent)' }}>{results.length} {t('schemes')}</strong> {t('worth')} <strong style={{ color: 'var(--secondary)' }}>{formatCurrency(totalBenefit)}{t('perYear')}</strong>
        </p>
      </div>

      {/* Stats Row */}
      <div className="stats-grid" style={{ marginBottom: '28px' }}>
        <motion.div
          className="glass-card stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-value" style={{ color: 'var(--primary-light)' }}>{results.length}</div>
          <div className="stat-label">{t('eligibleSchemes')}</div>
        </motion.div>

        <motion.div
          className="glass-card stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stat-value" style={{ color: 'var(--secondary)' }}>{formatCurrency(totalBenefit)}</div>
          <div className="stat-label">{t('totalBenefit')}</div>
        </motion.div>

        <motion.div
          className="glass-card stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stat-value" style={{ color: 'var(--success)' }}>{highCount}</div>
          <div className="stat-label">{t('highEligibility')}</div>
        </motion.div>

        <motion.div
          className="glass-card stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="stat-value" style={{ color: 'var(--danger)' }}>{formatCurrency(benefitLoss)}</div>
          <div className="stat-label">{t('benefitLoss')}</div>
        </motion.div>
      </div>

      {/* Benefit Loss Alert */}
      {benefitLoss > 0 && (
        <motion.div
          className="alert alert-warning"
          style={{ marginBottom: '24px' }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <AlertTriangle size={20} />
          <span>
            <strong>{t('missingBenefits')} {formatCurrency(benefitLoss)}{t('perYear')}</strong> {t('inBenefits')}. Apply now to claim your entitlements!
          </span>
        </motion.div>
      )}

      {/* Confidence Meter */}
      <div className="confidence-meter" style={{ marginBottom: '24px' }}>
        <Shield size={16} />
        <span>{t('confidence')} — Confidence level: <strong>89%</strong></span>
      </div>

      {/* Scheme Cards */}
      {results.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)' }}>{t('noSchemes')}</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {results.map((result, index) => (
            <motion.div
              key={result.scheme.id}
              className="glass-card scheme-card card-hover"
              style={{ padding: '20px', cursor: 'pointer' }}
              onClick={() => navigate(`/scheme/${result.scheme.id}`)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.01 }}
            >
              <div
                className="scheme-icon"
                style={{ background: `${result.scheme.color}20`, fontSize: '1.5rem' }}
              >
                {result.scheme.icon}
              </div>
              <div className="scheme-info">
                <div className="scheme-name">{result.scheme.name}</div>
                <div className="scheme-benefit">{result.scheme.benefitLabel}</div>
                <div className="scheme-desc">{result.scheme.description.substring(0, 80)}...</div>
              </div>
              <ScoreBadge score={result.score} level={result.level} />
              <ChevronRight size={20} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            </motion.div>
          ))}
        </div>
      )}
    </PageWrapper>
  );
}
