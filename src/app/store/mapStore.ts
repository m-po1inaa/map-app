import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PointFeature } from '../../entities/transport/model/types';

type MapStore = {
  customPoints: PointFeature[];
  addCustomPoint: (point: PointFeature) => void;
};

export const useMapStore = create<MapStore>()(
  persist(
    (set) => ({
      customPoints: [],

      addCustomPoint: (point) =>
        set((state) => ({
          customPoints: [...state.customPoints, point],
        })),
    }),
    {
      name: 'map-custom-points',
    }
  )
);