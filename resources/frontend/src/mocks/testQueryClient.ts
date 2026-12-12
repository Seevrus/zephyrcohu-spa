import { QueryClient } from "@tanstack/angular-query";

import { QUERY_CLIENT_STALE_TIME } from "../constants/query";

export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        retryDelay: 0,
        staleTime: QUERY_CLIENT_STALE_TIME,
      },
    },
  });
}
