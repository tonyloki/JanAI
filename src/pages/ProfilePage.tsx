import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCheck, AlertCircle } from 'lucide-react';
import { UserProfile } from '../types';
import { useProfile } from '../context/ProfileContext';
import { useLanguage } from '../context/LanguageContext';
import PageWrapper from '../components/layout/PageWrapper';
import { motion } from 'framer-motion';

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const OCCUPATIONS = [
  { value: 'farmer', label: 'Farmer' },
  { value: 'student', label: 'Student' },
  { value: 'worker', label: 'Worker' },
  { value: 'unemployed', label: 'Unemployed' },
  { value: 'senior_citizen', label: 'Senior Citizen' },
  { value: 'homemaker', label: 'Homemaker' },
];

const INCOME_RANGES = [
  { value: 'below_1l', label: 'Below ₹1,00,000' },
  { value: '1l_2l', label: '₹1,00,000 – ₹2,00,000' },
  { value: '2l_3l', label: '₹2,00,000 – ₹3,00,000' },
  { value: '3l_5l', label: '₹3,00,000 – ₹5,00,000' },
  { value: '5l_10l', label: '₹5,00,000 – ₹10,00,000' },
  { value: 'above_10l', label: 'Above ₹10,00,000' },
];

const EDUCATION_LEVELS = [
  { value: 'none', label: 'No Formal Education' },
  { value: 'primary', label: 'Primary School' },
  { value: 'secondary', label: 'Secondary (10th)' },
  { value: 'higher_secondary', label: 'Higher Secondary (12th)' },
  { value: 'graduate', label: 'Graduate' },
  { value: 'postgraduate', label: 'Post Graduate' },
];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { setProfile } = useProfile();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'male' as UserProfile['gender'],
    occupation: '' as UserProfile['occupation'] | '',
    incomeRange: '' as UserProfile['incomeRange'] | '',
    state: '',
    landOwnership: false,
    disabilityStatus: false,
    educationLevel: '' as UserProfile['educationLevel'] | '',
    familyMembersCount: '1',
    maritalStatus: 'single' as UserProfile['maritalStatus'],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.age || parseInt(formData.age) < 1 || parseInt(formData.age) > 120) newErrors.age = 'Enter a valid age (1-120)';
    if (!formData.occupation) newErrors.occupation = 'Select an occupation';
    if (!formData.incomeRange) newErrors.incomeRange = 'Select income range';
    if (!formData.state) newErrors.state = 'Select a state';
    if (!formData.educationLevel) newErrors.educationLevel = 'Select education level';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const profile: UserProfile = {
      name: formData.name.trim(),
      age: parseInt(formData.age),
      gender: formData.gender,
      occupation: formData.occupation as UserProfile['occupation'],
      incomeRange: formData.incomeRange as UserProfile['incomeRange'],
      state: formData.state,
      landOwnership: formData.landOwnership,
      disabilityStatus: formData.disabilityStatus,
      educationLevel: formData.educationLevel as UserProfile['educationLevel'],
      familyMembersCount: parseInt(formData.familyMembersCount),
      maritalStatus: formData.maritalStatus,
    };

    setProfile(profile);
    navigate('/dashboard');
  };

  const updateField = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const n = { ...prev };
        delete n[field];
        return n;
      });
    }
  };

  return (
    <PageWrapper>
      <div className="section-header" id="profile-header">
        <h1>{t('profile')}</h1>
        <p>Enter your details to find eligible government schemes</p>
      </div>

      <motion.form
        onSubmit={handleSubmit}
        className="glass-card"
        style={{ padding: '32px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="form-grid">
          {/* Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="input-name">{t('profile')} Name</label>
            <input
              id="input-name"
              type="text"
              className="form-input"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={e => updateField('name', e.target.value)}
            />
            {errors.name && <span className="form-error"><AlertCircle size={14} /> {errors.name}</span>}
          </div>

          {/* Age */}
          <div className="form-group">
            <label className="form-label" htmlFor="input-age">{t('age')}</label>
            <input
              id="input-age"
              type="number"
              className="form-input"
              placeholder="Enter your age"
              value={formData.age}
              onChange={e => updateField('age', e.target.value)}
              min="1"
              max="120"
            />
            {errors.age && <span className="form-error"><AlertCircle size={14} /> {errors.age}</span>}
          </div>

          {/* Gender */}
          <div className="form-group">
            <label className="form-label" htmlFor="input-gender">{t('gender')}</label>
            <select
              id="input-gender"
              className="form-select"
              value={formData.gender}
              onChange={e => updateField('gender', e.target.value)}
            >
              <option value="male">{t('male')}</option>
              <option value="female">{t('female')}</option>
              <option value="other">{t('other')}</option>
            </select>
          </div>

          {/* Occupation */}
          <div className="form-group">
            <label className="form-label" htmlFor="input-occupation">{t('occupation')}</label>
            <select
              id="input-occupation"
              className="form-select"
              value={formData.occupation}
              onChange={e => updateField('occupation', e.target.value)}
            >
              <option value="">— Select Occupation —</option>
              {OCCUPATIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {errors.occupation && <span className="form-error"><AlertCircle size={14} /> {errors.occupation}</span>}
          </div>

          {/* Income Range */}
          <div className="form-group">
            <label className="form-label" htmlFor="input-income">{t('income')}</label>
            <select
              id="input-income"
              className="form-select"
              value={formData.incomeRange}
              onChange={e => updateField('incomeRange', e.target.value)}
            >
              <option value="">— Select Income Range —</option>
              {INCOME_RANGES.map(i => (
                <option key={i.value} value={i.value}>{i.label}</option>
              ))}
            </select>
            {errors.incomeRange && <span className="form-error"><AlertCircle size={14} /> {errors.incomeRange}</span>}
          </div>

          {/* State */}
          <div className="form-group">
            <label className="form-label" htmlFor="input-state">{t('state')}</label>
            <select
              id="input-state"
              className="form-select"
              value={formData.state}
              onChange={e => updateField('state', e.target.value)}
            >
              <option value="">— Select State —</option>
              {STATES.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.state && <span className="form-error"><AlertCircle size={14} /> {errors.state}</span>}
          </div>

          {/* Education Level */}
          <div className="form-group">
            <label className="form-label" htmlFor="input-education">{t('education')}</label>
            <select
              id="input-education"
              className="form-select"
              value={formData.educationLevel}
              onChange={e => updateField('educationLevel', e.target.value)}
            >
              <option value="">— Select Education Level —</option>
              {EDUCATION_LEVELS.map(e => (
                <option key={e.value} value={e.value}>{e.label}</option>
              ))}
            </select>
            {errors.educationLevel && <span className="form-error"><AlertCircle size={14} /> {errors.educationLevel}</span>}
          </div>

          {/* Family Members */}
          <div className="form-group">
            <label className="form-label" htmlFor="input-family">{t('familySize')}</label>
            <input
              id="input-family"
              type="number"
              className="form-input"
              value={formData.familyMembersCount}
              onChange={e => updateField('familyMembersCount', e.target.value)}
              min="1"
              max="20"
            />
          </div>

          {/* Marital Status */}
          <div className="form-group">
            <label className="form-label" htmlFor="input-marital">Marital Status</label>
            <select
              id="input-marital"
              className="form-select"
              value={formData.maritalStatus}
              onChange={e => updateField('maritalStatus', e.target.value)}
            >
              <option value="single">Single</option>
              <option value="married">Married</option>
              <option value="widowed">Widowed</option>
              <option value="divorced">Divorced</option>
            </select>
          </div>
        </div>

        {/* Toggles */}
        <div style={{ display: 'flex', gap: '32px', marginTop: '24px', flexWrap: 'wrap' }}>
          <label className="toggle-switch" id="toggle-land">
            <div className={`toggle-track ${formData.landOwnership ? 'active' : ''}`} onClick={() => updateField('landOwnership', !formData.landOwnership)}>
              <div className="toggle-thumb" />
            </div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {t('landOwnership')}
            </span>
          </label>

          <label className="toggle-switch" id="toggle-disability">
            <div className={`toggle-track ${formData.disabilityStatus ? 'active' : ''}`} onClick={() => updateField('disabilityStatus', !formData.disabilityStatus)}>
              <div className="toggle-thumb" />
            </div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {t('disability')}
            </span>
          </label>
        </div>

        {/* Submit */}
        <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'center' }}>
          <button type="submit" className="btn btn-primary btn-lg" id="btn-predict-schemes">
            <UserCheck size={20} />
            {t('predictSchemes')}
          </button>
        </div>
      </motion.form>
    </PageWrapper>
  );
}
