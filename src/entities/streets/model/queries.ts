import { useQuery } from '@tanstack/react-query';
import { streetsApi } from '../../../shared/api/streets';

export function useStreetsQuery() {
  return useQuery({
    queryKey: ['streets'],
    queryFn: streetsApi.getStreets,
  });
}