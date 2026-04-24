import { TreatmentObservation } from '../../domain/TreatmentObservation';

/**
 * Seed data for the Treatment Observations source.
 *
 * Aligned with the lab seed so the kata signals behave as described:
 *   - PAT-001: healthy evolution, timestamps close to the lab samples.
 *   - PAT-002: on 2026-05-13 pairs LOW_GLUCOSE with DIZZINESS and low fluid intake
 *              → CLINICAL_RISK_REVIEW_REQUIRED + POSSIBLE_DEHYDRATION.
 *              On 2026-05-15 adds LOW_BLOOD_PRESSURE on top.
 *   - PAT-003: ketosis + glucose 70-100 + no DIZZINESS → FASTING_EVOLUTION_EXPECTED.
 *   - PAT-004: intentionally has NO observations (lab only scenario).
 *   - PAT-005: observations-only (no lab exists for this patient on the lab side).
 *   - PAT-006: has observations complementing the corrected lab readings.
 */
export const seedTreatmentObservations: TreatmentObservation[] = [
  // ─── PAT-001 — baseline evolution ───────────────────────────────────────
  new TreatmentObservation(
    'PAT-001',
    'TR-2026-001',
    new Date('2026-05-10T09:00:00Z'),
    { systolicBp: 118, diastolicBp: 76, heartRateBpm: 72 },
    [],
    2100
  ),
  new TreatmentObservation(
    'PAT-001',
    'TR-2026-001',
    new Date('2026-05-12T09:00:00Z'),
    { systolicBp: 110, diastolicBp: 70, heartRateBpm: 78 },
    ['FATIGUE'],
    1900
  ),
  new TreatmentObservation(
    'PAT-001',
    'TR-2026-001',
    new Date('2026-05-14T09:00:00Z'),
    { systolicBp: 108, diastolicBp: 68, heartRateBpm: 80 },
    ['FATIGUE'],
    1800
  ),
  new TreatmentObservation(
    'PAT-001',
    'TR-2026-001',
    new Date('2026-05-16T09:00:00Z'),
    { systolicBp: 112, diastolicBp: 72, heartRateBpm: 76 },
    [],
    2000
  ),

  // ─── PAT-002 — clinical risk day, then hypotension ──────────────────────
  new TreatmentObservation(
    'PAT-002',
    'TR-2026-002',
    new Date('2026-05-11T09:00:00Z'),
    { systolicBp: 115, diastolicBp: 74, heartRateBpm: 74 },
    [],
    2000
  ),
  new TreatmentObservation(
    'PAT-002',
    'TR-2026-002',
    new Date('2026-05-13T09:00:00Z'),
    { systolicBp: 96, diastolicBp: 61, heartRateBpm: 88 },
    ['DIZZINESS', 'FATIGUE'],
    1200
  ),
  new TreatmentObservation(
    'PAT-002',
    'TR-2026-002',
    new Date('2026-05-15T09:00:00Z'),
    { systolicBp: 88, diastolicBp: 58, heartRateBpm: 92 },
    ['DIZZINESS', 'WEAKNESS'],
    1400
  ),

  // ─── PAT-003 — fasting evolution expected ───────────────────────────────
  new TreatmentObservation(
    'PAT-003',
    'TR-2026-003',
    new Date('2026-05-09T09:00:00Z'),
    { systolicBp: 122, diastolicBp: 78, heartRateBpm: 68 },
    [],
    2200
  ),
  new TreatmentObservation(
    'PAT-003',
    'TR-2026-003',
    new Date('2026-05-11T09:00:00Z'),
    { systolicBp: 118, diastolicBp: 74, heartRateBpm: 70 },
    [],
    2100
  ),
  new TreatmentObservation(
    'PAT-003',
    'TR-2026-003',
    new Date('2026-05-13T09:00:00Z'),
    { systolicBp: 115, diastolicBp: 72, heartRateBpm: 72 },
    ['FATIGUE'],
    2000
  ),

  // ─── PAT-004 — intentionally has NO observations ────────────────────────

  // ─── PAT-005 — observations-only scenario (lab has nothing for PAT-005) ─
  new TreatmentObservation(
    'PAT-005',
    'TR-2026-005',
    new Date('2026-05-10T09:00:00Z'),
    { systolicBp: 120, diastolicBp: 78, heartRateBpm: 72 },
    [],
    2000
  ),
  new TreatmentObservation(
    'PAT-005',
    'TR-2026-005',
    new Date('2026-05-12T09:00:00Z'),
    { systolicBp: 116, diastolicBp: 74, heartRateBpm: 76 },
    ['FATIGUE'],
    1800
  ),
  new TreatmentObservation(
    'PAT-005',
    'TR-2026-005',
    new Date('2026-05-14T09:00:00Z'),
    { systolicBp: 112, diastolicBp: 72, heartRateBpm: 78 },
    ['HEADACHE'],
    1700
  ),

  // ─── PAT-006 — complements the corrected lab readings ───────────────────
  new TreatmentObservation(
    'PAT-006',
    'TR-2026-006',
    new Date('2026-05-10T09:00:00Z'),
    { systolicBp: 118, diastolicBp: 76, heartRateBpm: 72 },
    [],
    2000
  ),
  new TreatmentObservation(
    'PAT-006',
    'TR-2026-006',
    new Date('2026-05-12T09:00:00Z'),
    { systolicBp: 108, diastolicBp: 68, heartRateBpm: 80 },
    ['DIZZINESS'],
    1300
  ),
  new TreatmentObservation(
    'PAT-006',
    'TR-2026-006',
    new Date('2026-05-14T09:00:00Z'),
    { systolicBp: 112, diastolicBp: 70, heartRateBpm: 76 },
    ['FATIGUE'],
    1900
  ),
];
