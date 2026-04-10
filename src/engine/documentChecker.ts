import { Scheme, DocumentCheckResult } from '../types';

export function checkDocuments(
  scheme: Scheme,
  availableDocuments: string[]
): DocumentCheckResult {
  const required = scheme.requiredDocuments;
  const available = availableDocuments.filter(doc => required.includes(doc));
  const missing = required.filter(doc => !availableDocuments.includes(doc));

  return {
    scheme,
    required,
    available,
    missing,
    isComplete: missing.length === 0
  };
}

export function getAllRequiredDocuments(schemes: Scheme[]): string[] {
  const allDocs = new Set<string>();
  schemes.forEach(scheme => {
    scheme.requiredDocuments.forEach(doc => allDocs.add(doc));
  });
  return Array.from(allDocs).sort();
}
