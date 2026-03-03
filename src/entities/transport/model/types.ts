import type { Feature, Point } from 'geojson';

export type TransportType = 'Метро' | 'МЦД' | 'МЦК' | 'Наземный транспорт';
export type TransportFormType = 'metro' | 'mcd' | 'mck' | 'busTramStop';

export type PointFeature = Feature<
  Point,
  {
    name: string;
    type: TransportType;
    description?: string;
  }
>;
