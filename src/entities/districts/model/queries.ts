import { useQuery } from '@tanstack/react-query';

import { districtsApi } from '../../../shared/api/districts';

export function useDistrictsQuery() {
  return useQuery({
    queryKey: ['districts'],
    queryFn: districtsApi.getDistricts,
  });
}
