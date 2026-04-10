import { FamilyMember, FamilyEligibilityResult } from '../types';
import { getEligibleSchemes, getTotalBenefit } from './eligibility';

export function calculateFamilyBenefits(members: FamilyMember[]): FamilyEligibilityResult[] {
  return members.map(member => {
    const results = getEligibleSchemes(member);
    const totalBenefit = getTotalBenefit(results);

    return {
      member,
      results,
      totalBenefit
    };
  });
}

export function getTotalFamilyBenefit(familyResults: FamilyEligibilityResult[]): number {
  return familyResults.reduce((sum, fr) => sum + fr.totalBenefit, 0);
}

export function getFamilySchemeCount(familyResults: FamilyEligibilityResult[]): number {
  const uniqueSchemes = new Set<string>();
  familyResults.forEach(fr => {
    fr.results.forEach(r => uniqueSchemes.add(r.scheme.id));
  });
  return uniqueSchemes.size;
}
