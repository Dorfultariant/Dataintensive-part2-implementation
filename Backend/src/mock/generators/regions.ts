import type { RegionModel } from "../../database/models";

import { uuid } from "../helpers";

import { REGION_CODES } from "../regions.data";

export function createRegions(): RegionModel[] {
  return REGION_CODES.map((regionCode) => ({
    regionId: uuid(),
    regionCode,
  }));
}
