import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, IndianRupee, FileText, UserCheck, Shield, Clock } from 'lucide-react';
import { getSchemeById } from '../engine/eligibility';
import { useLanguage } from '../context/LanguageContext';
import PageWrapper from '../components/layout/PageWrapper';
import { motion } from 'framer-motion';

export default function SchemeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useLanguage();
  const scheme = id ? getSchemeById(id) : undefined;

  if (!scheme) {
    return (
      <PageWrapper>
        <div style={{ textAlign: 'center', paddingTop: '80px' }}>
          <h2 style={{ color: 'var(--text-primary)', marginBottom: '16px' }}>Scheme Not Found</h2>
          <Link to="/dashboard" className="btn btn-primary">
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>
        </div>
      </PageWrapper>
    );
  }

  const eligCriteria: string[] = [];
  if (scheme.eligibility.minAge || scheme.eligibility.maxAge) {
    eligCriteria.push(`Age: ${scheme.eligibility.minAge || 0} – ${scheme.eligibility.maxAge || '∞'} years`);
  }
  if (scheme.eligibility.occupations) {
    eligCriteria.push(`Occupation: ${scheme.eligibility.occupations.join(', ')}`);
  }
  if (scheme.eligibility.genders) {
    eligCriteria.push(`Gender: ${scheme.eligibility.genders.join(', ')}`);
  }
  if (scheme.eligibility.maxIncomeRange) {
    eligCriteria.push(`Maximum Income: ${scheme.eligibility.maxIncomeRange.replace(/_/g, ' to ₹').replace('below', 'Below ₹')}`);
  }
  if (scheme.eligibility.requiresLandOwnership) {
    eligCriteria.push('Land ownership required');
  }
  if (scheme.eligibility.educationLevels) {
    eligCriteria.push(`Education: ${scheme.eligibility.educationLevels.join(', ')}`);
  }
  if (scheme.eligibility.states) {
    eligCriteria.push(`States: ${scheme.eligibility.states.join(', ')}`);
  }
  if (scheme.eligibility.maritalStatus) {
    eligCriteria.push(`Marital status: ${scheme.eligibility.maritalStatus.join(', ')}`);
  }

  return (
    <PageWrapper>
      <Link to="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.9rem' }}>
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      <motion.div
        className="glass-card"
        style={{ padding: '32px', marginBottom: '24px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-lg)', background: `${scheme.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
            {scheme.icon}
          </div>
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)' }}>{scheme.name}</h1>
            <span className={`badge badge-${scheme.category === 'agriculture' ? 'success' : scheme.category === 'education' ? 'primary' : 'warning'}`}>
              {scheme.category}
            </span>
          </div>
        </div>

        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '24px' }}>
          {scheme.description}
        </p>

        {/* Confidence Meter */}
        <div className="confidence-meter" style={{ marginBottom: '24px' }}>
          <Shield size={16} />
          <span>{t('confidence')} — Confidence level: <strong>89%</strong></span>
        </div>
      </motion.div>

      {/* Info Cards Grid */}
      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        <motion.div className="glass-card stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <IndianRupee size={24} style={{ color: 'var(--secondary)', marginBottom: '8px' }} />
          <div className="stat-value" style={{ color: 'var(--secondary)', fontSize: '1.5rem' }}>{scheme.benefitLabel}</div>
          <div className="stat-label">{t('benefit')}</div>
        </motion.div>

        <motion.div className="glass-card stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Calendar size={24} style={{ color: 'var(--warning)', marginBottom: '8px' }} />
          <div className="stat-value" style={{ color: scheme.deadlineDays <= 7 ? 'var(--danger)' : scheme.deadlineDays <= 30 ? 'var(--warning)' : 'var(--success)', fontSize: '1.5rem' }}>
            {scheme.deadlineDays} days
          </div>
          <div className="stat-label">{t('deadline')}</div>
        </motion.div>

        <motion.div className="glass-card stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <FileText size={24} style={{ color: 'var(--primary-light)', marginBottom: '8px' }} />
          <div className="stat-value" style={{ color: 'var(--primary-light)', fontSize: '1.5rem' }}>{scheme.requiredDocuments.length}</div>
          <div className="stat-label">Documents Needed</div>
        </motion.div>
      </div>

      {/* Who Can Apply */}
      <motion.div
        className="glass-card"
        style={{ padding: '24px', marginBottom: '16px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--text-primary)' }}>
          <UserCheck size={20} style={{ color: 'var(--primary-light)' }} />
          {t('whoCanApply')}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {eligCriteria.map((criteria, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              <span style={{ color: 'var(--success)' }}>✓</span>
              {criteria}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Documents Required */}
      <motion.div
        className="glass-card"
        style={{ padding: '24px', marginBottom: '16px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--text-primary)' }}>
          <FileText size={20} style={{ color: 'var(--accent)' }} />
          {t('requiredDocuments')}
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {scheme.requiredDocuments.map((doc, i) => (
            <span key={i} className="chip">📄 {doc}</span>
          ))}
        </div>
      </motion.div>

      {/* Deadline Warning */}
      {scheme.deadlineDays <= 14 && (
        <motion.div
          className={`alert ${scheme.deadlineDays <= 7 ? 'alert-danger' : 'alert-warning'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Clock size={20} />
          <span>
            <strong>{t('applyWithin')} {scheme.deadlineDays} {t('daysLeft')}</strong> {t('toReceive')}!
          </span>
        </motion.div>
      )}
    </PageWrapper>
  );
}
