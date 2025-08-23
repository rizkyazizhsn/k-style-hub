"use client"

import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
const ReactQueryProvider = ({ children }: { children: React.ReactNode}) => {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        refetchOnMount: false,
        retry: false,
        staleTime: 30_000,
        gcTime: 5 * 60_000,
      }
    }
  })
  return (
    <QueryClientProvider client={client}>
      {children}
    </QueryClientProvider>
  )
}

export default ReactQueryProvider