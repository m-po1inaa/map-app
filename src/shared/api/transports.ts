import type { GeoLayerData } from '../model/types/geo';
import { apiFetch } from './base';


export const transportApi = {
  getMetro: () => apiFetch<GeoLayerData>('/data/metroStation.geojson'),
  getMcd: () => apiFetch<GeoLayerData>('/data/mcdStation.geojson'),
  getMck: () => apiFetch<GeoLayerData>('/data/mckStation.geojson'),
  getBusStops: () => apiFetch<GeoLayerData>('/data/busTramStation.geojson'),
};