'use client';

import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
} from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { setContext } from '@apollo/client/link/context';
import { ReactNode, useMemo } from 'react';
import { useAuthStore } from './auth-store';


export function ApolloWrapper({
  children,
}: {
  children: ReactNode;
}) {
  const client = useMemo(() => {
    const httpLink = createHttpLink({
      uri:
        process.env.NEXT_PUBLIC_GRAPHQL_URL ||
        'http://localhost:4000/graphql',
    });

    const authLink = setContext((_, { headers }) => {
      const token = useAuthStore.getState().token;

      return {
        headers: {
          ...headers,
          authorization: token ? `Bearer ${token}` : '',
        },
      };
    });

    return new ApolloClient({
      link: authLink.concat(httpLink),
      cache: new InMemoryCache(),
    });
  }, []);

  return (
    <ApolloProvider client={client}>
      {children}
    </ApolloProvider>
  );
}