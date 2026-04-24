import { TreatmentObservation } from '../../domain/TreatmentObservation';
import {
  TreatmentObservationQuery,
  TreatmentObservationRepository,
} from '../ports/TreatmentObservationRepository';

export class GetTreatmentObservations {
  constructor(private readonly repository: TreatmentObservationRepository) {}

  async execute(
    query: TreatmentObservationQuery
  ): Promise<TreatmentObservation[]> {
    const observations = await this.repository.findBy(query);
    return [...observations].sort(
      (a, b) => a.observedAt.getTime() - b.observedAt.getTime()
    );
  }
}
