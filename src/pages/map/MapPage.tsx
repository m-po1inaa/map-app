import { useCallback, useState } from "react";
import { useMapStore } from "../../app/store/mapStore";
import type { MapViewState, PickingInfo } from "@deck.gl/core";
import type { GeoFeature } from "../../shared/model/types/geo";
import type { PointFeature, TransportFormType, TransportType } from '../../entities/transport/model/types';
import { Header } from '../../widgets/header/ui/Header';
import ObjectInfoModal from "../../widgets/objectInfo/ui/ObjectInfoModal";
import AddPointModal from "../../widgets/addPoint/ui/AddPointModal";
import { MapCanvas } from "../../widgets/map-canvas/ui/MapCanvas";

import { useTransportQuery } from '../../entities/transport/model/queries';
import { useDistrictsQuery } from '../../entities/districts/model/queries';
import { useStreetsQuery } from '../../entities/streets/model/queries';
import { useMapLayers } from '../../entities/map/model/layers';


const INITIAL_VIEW_STATE: MapViewState = {
  longitude: 37.709034,
  latitude: 55.811372,
  zoom: 14,
  bearing: 0,
  pitch: 0,
};

export default function MapPage() {
  const [viewState, setViewState] = useState<MapViewState>(INITIAL_VIEW_STATE);
  const [selectedObject, setSelectedObject] = useState<GeoFeature | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const customPoints = useMapStore((state) => state.customPoints);
  const addCustomPoint = useMapStore((state) => state.addCustomPoint);

  const metroQuery = useTransportQuery('metro');
  const mcdQuery = useTransportQuery('mcd');
  const mckQuery = useTransportQuery('mck');
  const busStopsQuery = useTransportQuery('busTramStop');
  const districtsQuery = useDistrictsQuery();
  const streetsQuery = useStreetsQuery();

  const handleMapClick = useCallback((info: PickingInfo) => {
    if (info.object) {
      setSelectedObject(info.object);
    }
  }, []);

  const handleAddPoint = (values: {
    name: string;
    type: string;
    longitude: number;
    latitude: number;
    description?: string;
  }) => {
    const mapToTransport: Record<TransportFormType, TransportType> = {
      metro: 'М',
      mcd: 'МЦД',
      mck: 'МЦК',
      busTramStop: 'НГПТ',
    };

    const newPoint: PointFeature = {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [values.longitude, values.latitude],
      },
      properties: {
        name: values.name,
        type: mapToTransport[values.type as TransportFormType],
        description: values.description,
      },
    };

    addCustomPoint(newPoint)

    setViewState(prev => ({
      ...prev,
      longitude: values.longitude,
      latitude: values.latitude,
      zoom: Math.max(prev.zoom, 15),
    }));
  };

  const layers = useMapLayers({
    districts: districtsQuery.data,
    streets: streetsQuery.data,
    metro: metroQuery.data,
    mcd: mcdQuery.data,
    mck: mckQuery.data,
    busStops: busStopsQuery.data,
    customPoints,
    onClick: handleMapClick,
  });

  const handleViewStateChange = useCallback(
    ({ viewState }: { viewState: MapViewState }) => setViewState(viewState),
    [setViewState]
  );

  return (
    <>
      <Header onAddClick={() => setIsAddModalOpen(true)} />
      <MapCanvas
        viewState={viewState}
        onViewStateChange={handleViewStateChange}
        layers={layers}
      />

      <ObjectInfoModal
        object={selectedObject}
        onClose={() => setSelectedObject(null)}
      />

      <AddPointModal
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddPoint}
      />
    </>
  )
};