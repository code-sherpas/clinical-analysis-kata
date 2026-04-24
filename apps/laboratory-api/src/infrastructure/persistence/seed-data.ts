import { LaboratoryReport } from '../../domain/LaboratoryReport';

/**
 * Seed data for the Laboratory Results source.
 *
 * Intentionally covers the scenarios described in the kata:
 *   - PAT-001: baseline — healthy fasting evolution across several days.
 *   - PAT-002: clinical risk — low glucose combined with symptoms on observations side.
 *   - PAT-003: fasting evolution expected — ketosis with glucose between 70-100.
 *   - PAT-004: laboratory only — rich lab history, no observations elsewhere.
 *   - PAT-005: observations only — NO lab data here on purpose.
 *   - PAT-006: contains corrections — multiple reports for the same sample_taken_at.
 */
export const seedLaboratoryReports: LaboratoryReport[] = [
  // ─── PAT-001 — normal fasting evolution ─────────────────────────────────
  new LaboratoryReport(
    'PAT-001',
    'TR-2026-001',
    new Date('2026-05-10T08:30:00Z'),
    new Date('2026-05-10T10:15:00Z'),
    { glucoseMgDl: 95, ketonesMmolL: 0.2, crpMgL: 2.1, sodiumMmolL: 140 }
  ),
  new LaboratoryReport(
    'PAT-001',
    'TR-2026-001',
    new Date('2026-05-12T08:30:00Z'),
    new Date('2026-05-12T10:15:00Z'),
    { glucoseMgDl: 85, ketonesMmolL: 0.8, crpMgL: 2.4, sodiumMmolL: 139 }
  ),
  new LaboratoryReport(
    'PAT-001',
    'TR-2026-001',
    new Date('2026-05-14T08:30:00Z'),
    new Date('2026-05-14T10:20:00Z'),
    { glucoseMgDl: 78, ketonesMmolL: 1.5, crpMgL: 3.0, sodiumMmolL: 138 }
  ),
  new LaboratoryReport(
    'PAT-001',
    'TR-2026-001',
    new Date('2026-05-16T08:30:00Z'),
    new Date('2026-05-16T10:10:00Z'),
    { glucoseMgDl: 82, ketonesMmolL: 2.2, crpMgL: 3.3, sodiumMmolL: 139 }
  ),

  // ─── PAT-002 — clinical risk (low glucose, will pair with DIZZINESS) ────
  new LaboratoryReport(
    'PAT-002',
    'TR-2026-002',
    new Date('2026-05-11T08:00:00Z'),
    new Date('2026-05-11T09:45:00Z'),
    { glucoseMgDl: 88, ketonesMmolL: 0.3, crpMgL: 3.1, sodiumMmolL: 138 }
  ),
  new LaboratoryReport(
    'PAT-002',
    'TR-2026-002',
    new Date('2026-05-13T08:00:00Z'),
    new Date('2026-05-13T09:50:00Z'),
    { glucoseMgDl: 68, ketonesMmolL: 1.2, crpMgL: 4.8, sodiumMmolL: 139 }
  ),
  new LaboratoryReport(
    'PAT-002',
    'TR-2026-002',
    new Date('2026-05-15T08:00:00Z'),
    new Date('2026-05-15T10:05:00Z'),
    { glucoseMgDl: 65, ketonesMmolL: 1.6, crpMgL: 5.2, sodiumMmolL: 137 }
  ),

  // ─── PAT-003 — fasting evolution expected ───────────────────────────────
  new LaboratoryReport(
    'PAT-003',
    'TR-2026-003',
    new Date('2026-05-09T08:15:00Z'),
    new Date('2026-05-09T10:00:00Z'),
    { glucoseMgDl: 92, ketonesMmolL: 0.1, crpMgL: 1.8, sodiumMmolL: 141 }
  ),
  new LaboratoryReport(
    'PAT-003',
    'TR-2026-003',
    new Date('2026-05-11T08:15:00Z'),
    new Date('2026-05-11T10:00:00Z'),
    { glucoseMgDl: 88, ketonesMmolL: 0.9, crpMgL: 2.1, sodiumMmolL: 140 }
  ),
  new LaboratoryReport(
    'PAT-003',
    'TR-2026-003',
    new Date('2026-05-13T08:15:00Z'),
    new Date('2026-05-13T10:10:00Z'),
    { glucoseMgDl: 84, ketonesMmolL: 1.3, crpMgL: 2.6, sodiumMmolL: 140 }
  ),

  // ─── PAT-004 — laboratory only (no observations available anywhere) ─────
  new LaboratoryReport(
    'PAT-004',
    'TR-2026-004',
    new Date('2026-05-08T08:00:00Z'),
    new Date('2026-05-08T09:55:00Z'),
    { glucoseMgDl: 91, ketonesMmolL: 0.3, crpMgL: 2.2, sodiumMmolL: 140 }
  ),
  new LaboratoryReport(
    'PAT-004',
    'TR-2026-004',
    new Date('2026-05-10T08:00:00Z'),
    new Date('2026-05-10T09:50:00Z'),
    { glucoseMgDl: 80, ketonesMmolL: 0.7, crpMgL: 2.5, sodiumMmolL: 139 }
  ),
  new LaboratoryReport(
    'PAT-004',
    'TR-2026-004',
    new Date('2026-05-12T08:00:00Z'),
    new Date('2026-05-12T09:55:00Z'),
    { glucoseMgDl: 76, ketonesMmolL: 1.1, crpMgL: 2.9, sodiumMmolL: 138 }
  ),

  // ─── PAT-005 — intentionally has NO lab results (only observations) ─────

  // ─── PAT-006 — contains corrections (same sample_taken_at, new reportedAt) ──
  new LaboratoryReport(
    'PAT-006',
    'TR-2026-006',
    new Date('2026-05-10T08:30:00Z'),
    new Date('2026-05-10T10:15:00Z'),
    { glucoseMgDl: 90, ketonesMmolL: 0.2, crpMgL: 2.0, sodiumMmolL: 139 }
  ),
  // Original reading (shows LOW_GLUCOSE if taken as current)
  new LaboratoryReport(
    'PAT-006',
    'TR-2026-006',
    new Date('2026-05-12T08:30:00Z'),
    new Date('2026-05-12T10:15:00Z'),
    { glucoseMgDl: 68, ketonesMmolL: 1.2, crpMgL: 4.8, sodiumMmolL: 139 }
  ),
  // Correction for the same sample — glucose actually 74 (above LOW_GLUCOSE threshold)
  new LaboratoryReport(
    'PAT-006',
    'TR-2026-006',
    new Date('2026-05-12T08:30:00Z'),
    new Date('2026-05-12T12:45:00Z'),
    { glucoseMgDl: 74, ketonesMmolL: 1.2, crpMgL: 4.8, sodiumMmolL: 139 }
  ),
  new LaboratoryReport(
    'PAT-006',
    'TR-2026-006',
    new Date('2026-05-14T08:30:00Z'),
    new Date('2026-05-14T10:20:00Z'),
    { glucoseMgDl: 79, ketonesMmolL: 1.6, crpMgL: 4.5, sodiumMmolL: 138 }
  ),
];
