import { TreatmentObservation } from '../../domain/TreatmentObservation';
import {
  TreatmentObservationQuery,
  TreatmentObservationRepository,
} from '../../application/ports/TreatmentObservationRepository';

export class InMemoryTreatmentObservationRepository
  implements TreatmentObservationRepository
{
  constructor(private readonly observations: TreatmentObservation[]) {}

  async findBy(
    query: TreatmentObservationQuery
  ): Promise<TreatmentObservation[]> {
    return this.observations.filter((observation) => {
      if (observation.patientId !== query.patientId) return false;
      if (query.treatmentId && observation.treatmentId !== query.treatmentId)
        return false;
      return true;
    });
  }
}
