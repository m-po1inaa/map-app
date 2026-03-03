import DeckGL from "@deck.gl/react";
import React from "react";
import { Map } from 'react-map-gl/maplibre';

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json';

const MOSCOW_BOUNDS: [
  [west: number, south: number],
  [east: number, north: number]
] = [
    [36.8, 55.1],
    [38.4, 56.0],
  ];

export const MapCanvas = React.memo(function MapCanvas({
  viewState,
  onViewStateChange,
  layers,
}: {
  viewState: any;
  onViewStateChange: (info: any) => void;
  layers: any[];
}) {
  return (
    <DeckGL
      viewState={viewState}
      onViewStateChange={onViewStateChange}
      controller={true}
      layers={layers}
    >
      <Map
        reuseMaps
        mapStyle={MAP_STYLE}
        maxBounds={MOSCOW_BOUNDS}
      />
    </DeckGL>
  );
});