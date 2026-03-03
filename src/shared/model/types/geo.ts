import type { GeoJsonLayerProps } from '@deck.gl/layers';

export type GeoLayerData = NonNullable<GeoJsonLayerProps['data']>;

export type GeoFeature = {
  type: 'Feature';
  geometry: {
    type: string;
    coordinates: number[];
  };
  properties: Record<string, any>;
};
