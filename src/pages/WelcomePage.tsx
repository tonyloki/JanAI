import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Shield, Users, FileCheck, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PageWrapper from '../components/layout/PageWrapper';

export default function WelcomePage() {
  const { t } = useLanguage();

  const features = [
    { icon: <Shield size={28} />, title: 'Smart Eligibility', desc: 'AI-powered scheme matching' },
    { icon: <Users size={28} />, title: 'Family Benefits', desc: 'Household-level analysis' },
    { icon: <FileCheck size={28} />, title: 'Document Check', desc: 'Missing document alerts' },
    { icon: <Clock size={28} />, title: 'Deadline Alerts', desc: 'Never miss a deadline' },
  ];

  return (
    <PageWrapper>
      <div className="hero" id="welcome-hero">
        <div className="hero-icon">🏛️</div>
        <h1>
          <span className="gradient-text">{t('appTitle')}</span>
        </h1>
        <p className="subtitle">{t('appSubtitle')}</p>

        <div className="hero-actions">
          <Link to="/profile" className="btn btn-primary btn-lg" id="btn-check-eligibility">
            {t('checkEligibility')}
            <ArrowRight size={20} />
          </Link>
          <Link to="/chat" className="btn btn-secondary btn-lg" id="btn-ask-assistant">
            <MessageCircle size={20} />
            {t('askAssistant')}
          </Link>
        </div>

        <div className="hero-features">
          {features.map((feature, i) => (
            <div
              key={i}
              className="glass-card hero-feature-card animate-in animate-delay-${i + 1}"
              style={{ animationDelay: `${(i + 1) * 0.15}s` }}
            >
              <div className="feature-icon" style={{ color: 'var(--primary-light)' }}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
