// ─── Core Types ───

export interface UserProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  occupation: 'farmer' | 'student' | 'worker' | 'unemployed' | 'senior_citizen' | 'homemaker';
  incomeRange: 'below_1l' | '1l_2l' | '2l_3l' | '3l_5l' | '5l_10l' | 'above_10l';
  state: string;
  district?: string;
  landOwnership: boolean;
  disabilityStatus: boolean;
  educationLevel: 'none' | 'primary' | 'secondary' | 'higher_secondary' | 'graduate' | 'postgraduate';
  familyMembersCount: number;
  maritalStatus?: 'single' | 'married' | 'widowed' | 'divorced';
}

export interface FamilyMember {
  id: string;
  role: 'father' | 'mother' | 'student' | 'grandparent';
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  occupation: UserProfile['occupation'];
  incomeRange: UserProfile['incomeRange'];
  landOwnership: boolean;
  disabilityStatus: boolean;
  educationLevel: UserProfile['educationLevel'];
}

export interface Scheme {
  id: string;
  name: string;
  description: string;
  eligibility: SchemeEligibility;
  requiredDocuments: string[];
  benefitAmount: number;
  benefitLabel: string;
  deadline: string;         // ISO date string
  deadlineDays: number;     // days remaining
  state: string;            // 'all' = nationwide
  category: SchemeCategory;
  icon: string;
  color: string;
}

export type SchemeCategory = 'agriculture' | 'education' | 'housing' | 'pension' | 'subsidy' | 'welfare';

export interface SchemeEligibility {
  minAge?: number;
  maxAge?: number;
  genders?: ('male' | 'female' | 'other')[];
  occupations?: UserProfile['occupation'][];
  maxIncomeRange?: UserProfile['incomeRange'];
  requiresLandOwnership?: boolean;
  requiresDisability?: boolean;
  educationLevels?: UserProfile['educationLevel'][];
  states?: string[];
  maritalStatus?: ('single' | 'married' | 'widowed' | 'divorced')[];
}

export interface EligibilityResult {
  scheme: Scheme;
  score: number;            // 0-100
  level: 'high' | 'medium' | 'low';
  matchDetails: string[];
  missingCriteria: string[];
}

export interface FamilyEligibilityResult {
  member: FamilyMember;
  results: EligibilityResult[];
  totalBenefit: number;
}

export interface DocumentCheckResult {
  scheme: Scheme;
  required: string[];
  available: string[];
  missing: string[];
  isComplete: boolean;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
  schemes?: Scheme[];
}

export interface VillageStats {
  peopleChecked: number;
  eligibleFamilies: number;
  pendingApplications: number;
  totalBenefitsPotential: number;
  schemesMatched: number;
}

export type Language = 'en' | 'ta';

export interface TranslationMap {
  [key: string]: {
    en: string;
    ta: string;
  };
}
