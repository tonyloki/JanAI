import { UserProfile, Scheme, EligibilityResult, FamilyMember } from '../types';
import schemesData from '../data/schemes.json';

const schemes: Scheme[] = schemesData as Scheme[];

const INCOME_ORDER: UserProfile['incomeRange'][] = [
  'below_1l', '1l_2l', '2l_3l', '3l_5l', '5l_10l', 'above_10l'
];

function incomeIndex(range: UserProfile['incomeRange']): number {
  return INCOME_ORDER.indexOf(range);
}

function isIncomeEligible(userIncome: UserProfile['incomeRange'], maxIncome?: UserProfile['incomeRange']): boolean {
  if (!maxIncome) return true;
  return incomeIndex(userIncome) <= incomeIndex(maxIncome);
}

export function calculateEligibility(profile: UserProfile | FamilyMember): EligibilityResult[] {
  return schemes.map(scheme => {
    let score = 0;
    let maxScore = 0;
    const matchDetails: string[] = [];
    const missingCriteria: string[] = [];
    const elig = scheme.eligibility;

    // Age check (weight: 20)
    maxScore += 20;
    if (elig.minAge !== undefined || elig.maxAge !== undefined) {
      const ageOk = (elig.minAge === undefined || profile.age >= elig.minAge) &&
                    (elig.maxAge === undefined || profile.age <= elig.maxAge);
      if (ageOk) {
        score += 20;
        matchDetails.push(`Age ${profile.age} is within eligible range`);
      } else {
        missingCriteria.push(`Age must be ${elig.minAge || 0}–${elig.maxAge || '∞'}`);
      }
    } else {
      score += 20; // No age restriction
      matchDetails.push('No age restriction');
    }

    // Gender check (weight: 10)
    if (elig.genders && elig.genders.length > 0) {
      maxScore += 10;
      if (elig.genders.includes(profile.gender)) {
        score += 10;
        matchDetails.push(`Gender matches (${profile.gender})`);
      } else {
        missingCriteria.push(`Only for ${elig.genders.join(', ')}`);
      }
    }

    // Occupation check (weight: 25)
    if (elig.occupations && elig.occupations.length > 0) {
      maxScore += 25;
      if (elig.occupations.includes(profile.occupation)) {
        score += 25;
        matchDetails.push(`Occupation matches (${profile.occupation})`);
      } else {
        missingCriteria.push(`Requires occupation: ${elig.occupations.join(', ')}`);
      }
    }

    // Income check (weight: 20)
    if (elig.maxIncomeRange) {
      maxScore += 20;
      const incomeRange = 'incomeRange' in profile ? profile.incomeRange : 'below_1l';
      if (isIncomeEligible(incomeRange, elig.maxIncomeRange)) {
        score += 20;
        matchDetails.push('Income within eligible range');
      } else {
        missingCriteria.push(`Income exceeds maximum limit`);
      }
    }

    // Land ownership check (weight: 10)
    if (elig.requiresLandOwnership) {
      maxScore += 10;
      if (profile.landOwnership) {
        score += 10;
        matchDetails.push('Land ownership verified');
      } else {
        missingCriteria.push('Land ownership required');
      }
    }

    // Education check (weight: 10)
    if (elig.educationLevels && elig.educationLevels.length > 0) {
      maxScore += 10;
      if (elig.educationLevels.includes(profile.educationLevel)) {
        score += 10;
        matchDetails.push(`Education level matches (${profile.educationLevel})`);
      } else {
        missingCriteria.push(`Education must be: ${elig.educationLevels.join(', ')}`);
      }
    }

    // State check (weight: 5)
    if (elig.states && elig.states.length > 0) {
      maxScore += 5;
      const userState = 'state' in profile ? (profile as UserProfile).state : '';
      if (elig.states.includes(userState)) {
        score += 5;
        matchDetails.push(`State matches (${userState})`);
      } else {
        missingCriteria.push(`Only for states: ${elig.states.join(', ')}`);
      }
    }

    // Marital status check (weight: 10)
    if (elig.maritalStatus && elig.maritalStatus.length > 0) {
      maxScore += 10;
      const userMarital = 'maritalStatus' in profile ? (profile as UserProfile).maritalStatus : undefined;
      if (userMarital && elig.maritalStatus.includes(userMarital)) {
        score += 10;
        matchDetails.push(`Marital status matches (${userMarital})`);
      } else {
        missingCriteria.push(`Requires marital status: ${elig.maritalStatus.join(', ')}`);
      }
    }

    // Nationwide scheme bonus (weight: 5)
    if (scheme.state === 'all') {
      maxScore += 5;
      score += 5;
      matchDetails.push('Nationwide scheme');
    }

    // Calculate percentage
    const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

    let level: 'high' | 'medium' | 'low';
    if (percentage >= 75) level = 'high';
    else if (percentage >= 40) level = 'medium';
    else level = 'low';

    return {
      scheme,
      score: percentage,
      level,
      matchDetails,
      missingCriteria
    };
  }).sort((a, b) => b.score - a.score);
}

export function getEligibleSchemes(profile: UserProfile | FamilyMember, minScore = 30): EligibilityResult[] {
  return calculateEligibility(profile).filter(r => r.score >= minScore);
}

export function getTotalBenefit(results: EligibilityResult[]): number {
  return results
    .filter(r => r.level === 'high' || r.level === 'medium')
    .reduce((sum, r) => sum + r.scheme.benefitAmount, 0);
}

export function getBenefitLoss(results: EligibilityResult[]): number {
  return results
    .filter(r => r.level === 'high')
    .reduce((sum, r) => sum + r.scheme.benefitAmount, 0);
}

export function getAllSchemes(): Scheme[] {
  return schemes;
}

export function getSchemeById(id: string): Scheme | undefined {
  return schemes.find(s => s.id === id);
}
