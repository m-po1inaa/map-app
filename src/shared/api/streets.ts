import { apiFetch } from './base';
import type { GeoLayerData } from '../model/types/geo';


export const streetsApi = {
  getStreets: () => apiFetch<GeoLayerData>('/data/streetsPedestrian.geojson'),
};