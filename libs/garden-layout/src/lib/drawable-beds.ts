import type { LayoutBedDto } from '@hedgerow/shared-types';

export function drawableBeds(beds: LayoutBedDto[]): LayoutBedDto[] {
  return beds.filter((bed) => bed.geometry !== null);
}
