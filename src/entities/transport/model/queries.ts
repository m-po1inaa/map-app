import { useQuery } from '@tanstack/react-query';
import { transportApi } from '../../../shared/api/transports';
import type { GeoLayerData } from '../../../shared/model/types/geo';

export type TransportLayer = 'metro' | 'mcd' | 'mck' | 'busTramStop';

export function useTransportQuery(type: TransportLayer) {
  return useQuery<GeoLayerData>({
    queryKey: ['transport', type],
    enabled: !!type,
    queryFn: () => {
      switch (type) {
        case 'metro':
          return transportApi.getMetro();
        case 'mcd':
          return transportApi.getMcd();
        case 'mck':
          return transportApi.getMck();
        case 'busTramStop':
          return transportApi.getBusStops();
        default:
          throw new Error('Unknown transport type');
      }
    },
  });

}
