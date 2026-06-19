import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import type { ReactNode } from "react";

/** Types. */
type GraphqlProviderProps = {
  children: ReactNode;
};

/** Main Function. */
function GraphqlProvider({ children }: GraphqlProviderProps) {
  const client = new ApolloClient({
    link: new HttpLink({ uri: import.meta.env.GRAPHQL_ENDPOINT }),
    cache: new InMemoryCache(),
  });

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}

/** Exports. */
export default GraphqlProvider;
