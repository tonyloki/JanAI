import React, { useMemo } from 'react';
import { Clock, AlertTriangle, Calendar, Bell } from 'lucide-react';
import { getAllSchemes } from '../engine/eligibility';
import { useLanguage } from '../context/LanguageContext';
import PageWrapper from '../components/layout/PageWrapper';
import { motion } from 'framer-motion';

export default function DeadlineAlertsPage() {
  const { t } = useLanguage();

  const sortedSchemes = useMemo(() => {
    return [...getAllSchemes()].sort((a, b) => a.deadlineDays - b.deadlineDays);
  }, []);

  const urgentCount = sortedSchemes.filter(s => s.deadlineDays <= 14).length;

  return (
    <PageWrapper>
      <div className="section-header" id="deadlines-header">
        <h1>{t('upcomingDeadlines')}</h1>
        <p>Stay on top of application deadlines to never miss benefits</p>
      </div>

      {urgentCount > 0 && (
        <motion.div
          className="alert alert-danger"
          style={{ marginBottom: '24px' }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Bell size={20} />
          <span><strong>{urgentCount} scheme{urgentCount > 1 ? 's' : ''} closing soon!</strong> Apply immediately to avoid missing benefits.</span>
        </motion.div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {sortedSchemes.map((scheme, index) => {
          const isUrgent = scheme.deadlineDays <= 7;
          const isWarning = scheme.deadlineDays <= 30 && !isUrgent;

          return (
            <motion.div
              key={scheme.id}
              className="glass-card deadline-item"
              style={{
                borderLeft: `4px solid ${isUrgent ? 'var(--danger)' : isWarning ? 'var(--warning)' : 'var(--success)'}`,
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <div
                className="deadline-days"
                style={{
                  color: isUrgent ? 'var(--danger)' : isWarning ? 'var(--warning)' : 'var(--success)',
                }}
              >
                {scheme.deadlineDays}
                <div style={{ fontSize: '0.65rem', fontWeight: 500, color: 'var(--text-muted)' }}>
                  {t('daysLeft')}
                </div>
              </div>

              <div style={{ fontSize: '1.5rem' }}>{scheme.icon}</div>

              <div className="deadline-info" style={{ flex: 1 }}>
                <h4>{scheme.name}</h4>
                <p style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} />
                  {scheme.deadline}
                  <span style={{ marginLeft: '8px', color: 'var(--accent)', fontWeight: 600 }}>
                    {scheme.benefitLabel}
                  </span>
                </p>
              </div>

              {isUrgent && (
                <span className="badge badge-danger">
                  <AlertTriangle size={12} />
                  URGENT
                </span>
              )}
              {isWarning && (
                <span className="badge badge-warning">
                  <Clock size={12} />
                  SOON
                </span>
              )}
              {!isUrgent && !isWarning && (
                <span className="badge badge-success">
                  ON TRACK
                </span>
              )}
            </motion.div>
          );
        })}
      </div>
    </PageWrapper>
  );
}
