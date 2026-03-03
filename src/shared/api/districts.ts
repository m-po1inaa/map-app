import { apiFetch } from './base';
import type { GeoLayerData } from '../model/types/geo';

export const districtsApi = {
  getDistricts: () => apiFetch<GeoLayerData>('/data/districtsLayer.geojson'),
};