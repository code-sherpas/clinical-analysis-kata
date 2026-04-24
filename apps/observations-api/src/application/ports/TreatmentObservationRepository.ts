import { TreatmentObservation } from '../../domain/TreatmentObservation';

export interface TreatmentObservationQuery {
  patientId: string;
  treatmentId?: string;
}

export interface TreatmentObservationRepository {
  findBy(query: TreatmentObservationQuery): Promise<TreatmentObservation[]>;
}
