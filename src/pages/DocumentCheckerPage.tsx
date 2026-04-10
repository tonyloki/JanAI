import React, { useState, useMemo } from 'react';
import { Check, AlertTriangle, FileCheck, ChevronDown } from 'lucide-react';
import { getAllSchemes } from '../engine/eligibility';
import { checkDocuments, getAllRequiredDocuments } from '../engine/documentChecker';
import { useLanguage } from '../context/LanguageContext';
import PageWrapper from '../components/layout/PageWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { Scheme } from '../types';

export default function DocumentCheckerPage() {
  const { t } = useLanguage();
  const schemes = getAllSchemes();
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);

  const result = useMemo(() => {
    if (!selectedScheme) return null;
    return checkDocuments(selectedScheme, checkedDocs);
  }, [selectedScheme, checkedDocs]);

  const handleSchemeSelect = (scheme: Scheme) => {
    setSelectedScheme(scheme);
    setCheckedDocs([]);
  };

  const toggleDoc = (doc: string) => {
    setCheckedDocs(prev =>
      prev.includes(doc) ? prev.filter(d => d !== doc) : [...prev, doc]
    );
  };

  return (
    <PageWrapper>
      <div className="section-header" id="documents-header">
        <h1>{t('documents')}</h1>
        <p>Select a scheme and check which documents you have ready</p>
      </div>

      {/* Scheme Selector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '24px' }}>
        {schemes.map(scheme => (
          <motion.button
            key={scheme.id}
            className="glass-card"
            style={{
              padding: '16px',
              cursor: 'pointer',
              border: selectedScheme?.id === scheme.id ? `2px solid ${scheme.color}` : '1px solid var(--border-subtle)',
              background: selectedScheme?.id === scheme.id ? `${scheme.color}15` : 'var(--bg-glass)',
              textAlign: 'left',
            }}
            onClick={() => handleSchemeSelect(scheme)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{scheme.icon}</div>
            <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.88rem' }}>{scheme.name}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>{scheme.requiredDocuments.length} documents</div>
          </motion.button>
        ))}
      </div>

      {/* Document Checklist */}
      <AnimatePresence>
        {selectedScheme && result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="glass-card" style={{ padding: '24px', marginBottom: '16px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--text-primary)' }}>
                <FileCheck size={20} style={{ color: 'var(--primary-light)' }} />
                {t('requiredDocuments')} — {selectedScheme.name}
              </h3>

              {/* Progress */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {result.available.length} / {result.required.length} documents ready
                  </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: result.isComplete ? 'var(--success)' : 'var(--warning)' }}>
                    {Math.round((result.available.length / result.required.length) * 100)}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${result.isComplete ? 'high' : result.available.length > 0 ? 'medium' : 'low'}`}
                    style={{ width: `${(result.available.length / result.required.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Checklist */}
              <div className="doc-checklist">
                {result.required.map((doc, i) => {
                  const isChecked = checkedDocs.includes(doc);
                  return (
                    <motion.div
                      key={doc}
                      className={`doc-item ${isChecked ? 'checked' : ''}`}
                      onClick={() => toggleDoc(doc)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div className="doc-checkbox">
                        {isChecked && <Check size={14} />}
                      </div>
                      <span style={{ color: 'var(--text-primary)', fontSize: '0.92rem' }}>📄 {doc}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Result Message */}
            {result.isComplete ? (
              <motion.div
                className="alert alert-success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Check size={20} />
                <span><strong>{t('allDocsReady')}</strong> You can proceed with your application for {selectedScheme.name}.</span>
              </motion.div>
            ) : result.missing.length > 0 && checkedDocs.length > 0 ? (
              <motion.div
                className="alert alert-warning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <AlertTriangle size={20} />
                <div>
                  <strong>{t('missingDocuments')}:</strong>
                  <ul style={{ margin: '8px 0 0 16px' }}>
                    {result.missing.map(doc => (
                      <li key={doc} style={{ fontSize: '0.9rem' }}>{doc}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
