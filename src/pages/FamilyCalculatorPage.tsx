import React, { useState, useMemo } from 'react';
import { UserPlus, Trash2, Users, TrendingUp } from 'lucide-react';
import { FamilyMember, UserProfile } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { calculateFamilyBenefits, getTotalFamilyBenefit, getFamilySchemeCount } from '../engine/benefitCalculator';
import PageWrapper from '../components/layout/PageWrapper';
import { motion, AnimatePresence } from 'framer-motion';

const ROLE_CONFIG = {
  father: { icon: '👨', color: 'hsl(230, 85%, 60%)' },
  mother: { icon: '👩', color: 'hsl(330, 70%, 55%)' },
  student: { icon: '🧑‍🎓', color: 'hsl(260, 70%, 60%)' },
  grandparent: { icon: '👴', color: 'hsl(35, 95%, 55%)' },
};

function formatCurrency(amount: number): string {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} Lakh`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`;
  return `₹${amount}`;
}

export default function FamilyCalculatorPage() {
  const { t } = useLanguage();
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    role: 'father' as FamilyMember['role'],
    name: '',
    age: '',
    gender: 'male' as FamilyMember['gender'],
    occupation: 'farmer' as UserProfile['occupation'],
    incomeRange: 'below_1l' as UserProfile['incomeRange'],
    landOwnership: false,
    disabilityStatus: false,
    educationLevel: 'secondary' as UserProfile['educationLevel'],
  });

  const familyResults = useMemo(() => calculateFamilyBenefits(members), [members]);
  const totalBenefit = useMemo(() => getTotalFamilyBenefit(familyResults), [familyResults]);
  const totalSchemes = useMemo(() => getFamilySchemeCount(familyResults), [familyResults]);

  const addMember = () => {
    if (!formData.name.trim() || !formData.age) return;
    const member: FamilyMember = {
      id: Date.now().toString(),
      role: formData.role,
      name: formData.name.trim(),
      age: parseInt(formData.age),
      gender: formData.gender,
      occupation: formData.occupation,
      incomeRange: formData.incomeRange,
      landOwnership: formData.landOwnership,
      disabilityStatus: formData.disabilityStatus,
      educationLevel: formData.educationLevel,
    };
    setMembers(prev => [...prev, member]);
    setShowForm(false);
    setFormData({
      role: 'father',
      name: '',
      age: '',
      gender: 'male',
      occupation: 'farmer',
      incomeRange: 'below_1l',
      landOwnership: false,
      disabilityStatus: false,
      educationLevel: 'secondary',
    });
  };

  const removeMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  return (
    <PageWrapper>
      <div className="section-header" id="family-header">
        <h1>{t('familyBenefit')}</h1>
        <p>Add family members to calculate total household benefits</p>
      </div>

      {/* Family Stats */}
      {members.length > 0 && (
        <div className="stats-grid" style={{ marginBottom: '28px' }}>
          <motion.div className="glass-card stat-card" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="stat-value" style={{ color: 'var(--primary-light)' }}>{members.length}</div>
            <div className="stat-label">Family Members</div>
          </motion.div>
          <motion.div className="glass-card stat-card" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
            <div className="stat-value" style={{ color: 'var(--secondary)' }}>{formatCurrency(totalBenefit)}</div>
            <div className="stat-label">{t('totalHousehold')}</div>
          </motion.div>
          <motion.div className="glass-card stat-card" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
            <div className="stat-value" style={{ color: 'var(--accent)' }}>{totalSchemes}</div>
            <div className="stat-label">Total Schemes</div>
          </motion.div>
        </div>
      )}

      {/* Total Family Benefit */}
      {members.length > 0 && (
        <motion.div
          className="alert alert-success"
          style={{ marginBottom: '24px' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <TrendingUp size={20} />
          <span>
            Your family qualifies for <strong>{formatCurrency(totalBenefit)}/year</strong> support across {totalSchemes} schemes!
          </span>
        </motion.div>
      )}

      {/* Member Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
        <AnimatePresence>
          {familyResults.map((fr, index) => {
            const config = ROLE_CONFIG[fr.member.role];
            return (
              <motion.div
                key={fr.member.id}
                className="glass-card member-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="member-avatar" style={{ background: `${config.color}20`, fontSize: '1.5rem' }}>
                  {config.icon}
                </div>
                <div className="member-info" style={{ flex: 1 }}>
                  <h4>{fr.member.name} <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.85rem' }}>({t(fr.member.role)}, {fr.member.age} yrs)</span></h4>
                  <p>{fr.results.length} schemes · <span style={{ color: 'var(--secondary)', fontWeight: 600 }}>{formatCurrency(fr.totalBenefit)}/year</span></p>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                    {fr.results.slice(0, 3).map(r => (
                      <span key={r.scheme.id} className="chip">{r.scheme.icon} {r.scheme.name.split(' ')[0]}</span>
                    ))}
                    {fr.results.length > 3 && <span className="chip">+{fr.results.length - 3} more</span>}
                  </div>
                </div>
                <button className="btn-icon" onClick={() => removeMember(fr.member.id)} aria-label="Remove member">
                  <Trash2 size={18} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Add Member Form */}
      {showForm ? (
        <motion.div
          className="glass-card"
          style={{ padding: '24px', marginBottom: '16px' }}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
        >
          <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>{t('addMember')}</h3>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-select" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value as FamilyMember['role'] })}>
                <option value="father">{t('father')}</option>
                <option value="mother">{t('mother')}</option>
                <option value="student">{t('student')}</option>
                <option value="grandparent">{t('grandparent')}</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-input" placeholder="Member name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Age</label>
              <input className="form-input" type="number" placeholder="Age" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} min="1" max="120" />
            </div>
            <div className="form-group">
              <label className="form-label">Gender</label>
              <select className="form-select" value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value as FamilyMember['gender'] })}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Occupation</label>
              <select className="form-select" value={formData.occupation} onChange={e => setFormData({ ...formData, occupation: e.target.value as UserProfile['occupation'] })}>
                <option value="farmer">Farmer</option>
                <option value="student">Student</option>
                <option value="worker">Worker</option>
                <option value="unemployed">Unemployed</option>
                <option value="senior_citizen">Senior Citizen</option>
                <option value="homemaker">Homemaker</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Income Range</label>
              <select className="form-select" value={formData.incomeRange} onChange={e => setFormData({ ...formData, incomeRange: e.target.value as UserProfile['incomeRange'] })}>
                <option value="below_1l">Below ₹1L</option>
                <option value="1l_2l">₹1L – ₹2L</option>
                <option value="2l_3l">₹2L – ₹3L</option>
                <option value="3l_5l">₹3L – ₹5L</option>
                <option value="5l_10l">₹5L – ₹10L</option>
                <option value="above_10l">Above ₹10L</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Education</label>
              <select className="form-select" value={formData.educationLevel} onChange={e => setFormData({ ...formData, educationLevel: e.target.value as UserProfile['educationLevel'] })}>
                <option value="none">No Education</option>
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="higher_secondary">Higher Secondary</option>
                <option value="graduate">Graduate</option>
                <option value="postgraduate">Post Graduate</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '32px', marginTop: '16px', flexWrap: 'wrap' }}>
            <label className="toggle-switch">
              <div className={`toggle-track ${formData.landOwnership ? 'active' : ''}`} onClick={() => setFormData({ ...formData, landOwnership: !formData.landOwnership })}>
                <div className="toggle-thumb" />
              </div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Land Ownership</span>
            </label>
            <label className="toggle-switch">
              <div className={`toggle-track ${formData.disabilityStatus ? 'active' : ''}`} onClick={() => setFormData({ ...formData, disabilityStatus: !formData.disabilityStatus })}>
                <div className="toggle-thumb" />
              </div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Disability</span>
            </label>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <button className="btn btn-success" onClick={addMember}>
              <UserPlus size={18} />
              Add Member
            </button>
            <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </motion.div>
      ) : (
        <button className="btn btn-primary" onClick={() => setShowForm(true)} id="btn-add-member">
          <UserPlus size={18} />
          {t('addMember')}
        </button>
      )}
    </PageWrapper>
  );
}
