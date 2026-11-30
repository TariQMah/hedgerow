import { GardenService } from '@hedgerow/gardens';
import { climateLookupFor, type ClimateLookup } from '@hedgerow/garden-place';
import {
  GardenMembershipRepository,
  GardenRepository,
  type AppDatabase,
} from '@hedgerow/plant-catalog-data';

/** The one way the API builds the property service: its pages and Today share it. */
export function openGardenService(
  db: AppDatabase,
  climate: ClimateLookup = climateLookupFor(),
): GardenService {
  return new GardenService(new GardenRepository(db), new GardenMembershipRepository(db), climate);
}
