import { GeoJsonLayer, type GeoJsonLayerProps } from '@deck.gl/layers';
import type { PickingInfo } from '@deck.gl/core';
import type { PointFeature } from '../../transport/model/types';
import { useMemo } from 'react';

type GeoLayerData = NonNullable<GeoJsonLayerProps['data']>;

type CreateMapLayersProps = {
  districts?: GeoLayerData;
  streets?: GeoLayerData;
  metro?: GeoLayerData;
  mcd?: GeoLayerData;
  mck?: GeoLayerData;
  busStops?: GeoLayerData;
  customPoints?: PointFeature[];
  onClick: (info: PickingInfo) => void;
};

export function useMapLayers({
  districts,
  streets,
  metro,
  mcd,
  mck,
  busStops,
  customPoints,
  onClick,
}: CreateMapLayersProps) {
  const districtsLayer = useMemo(() => {
    if (!districts) return null;
    return new GeoJsonLayer({
      id: 'districts',
      data: districts,
      filled: true,
      getFillColor: [0, 160, 255, 40],
      getLineColor: [0, 120, 200, 200],
      lineWidthMinPixels: 1,
      pickable: true,
      onClick,
    });
  }, [districts, onClick]);

  const streetsLayer = useMemo(() => {
    if (!streets) return null;
    return new GeoJsonLayer({
      id: 'streets',
      data: streets,
      filled: false,
      getLineColor: [100, 100, 100, 200],
      getLineWidth: 3,
      lineWidthMinPixels: 1,
      pickable: true,
      onClick,
    });
  }, [streets, onClick]);

  const metroLayer = useMemo(() => {
    if (!metro) return null;
    return new GeoJsonLayer({
      id: 'metro',
      data: metro,
      pointType: 'circle',
      getPointRadius: 8,
      getFillColor: [0, 0, 0, 200],
      pickable: true,
      onClick,
    });
  }, [metro, onClick]);

  const mcdLayer = useMemo(() => {
    if (!mcd) return null;
    return new GeoJsonLayer({
      id: 'mcd',
      data: mcd,
      pointType: 'circle',
      getPointRadius: 6,
      getFillColor: [0, 255, 0, 200],
      pickable: true,
      onClick,
    });
  }, [mcd, onClick]);

  const mckLayer = useMemo(() => {
    if (!mck) return null;
    return new GeoJsonLayer({
      id: 'mck',
      data: mck,
      pointType: 'circle',
      getPointRadius: 6,
      getFillColor: [0, 0, 255, 200],
      pickable: true,
      onClick,
    });
  }, [mck, onClick]);

  const busStopsLayer = useMemo(() => {
    if (!busStops) return null;
    return new GeoJsonLayer({
      id: 'bus-stops',
      data: busStops,
      pointType: 'circle',
      getPointRadius: 6,
      getFillColor: [255, 0, 0, 200],
      pickable: true,
      onClick,
    });
  }, [busStops, onClick]);

  const customPointsLayer = useMemo(() => {
    if (!customPoints?.length) return null;
    return new GeoJsonLayer({
      id: 'custom-points',
      data: customPoints,
      pointType: 'circle',
      getPointRadius: 14,
      getFillColor: [255, 165, 0, 220],
      pickable: true,
      onClick,
    });
  }, [customPoints, onClick]);


  return useMemo(
    () =>
      [
        districtsLayer,
        streetsLayer,
        metroLayer,
        mcdLayer,
        mckLayer,
        busStopsLayer,
        customPointsLayer,
      ].filter(Boolean),
    [
      districtsLayer,
      streetsLayer,
      metroLayer,
      mcdLayer,
      mckLayer,
      busStopsLayer,
      customPointsLayer,
    ]
  );
}
