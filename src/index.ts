import { ApolloServer } from "@apollo/server";
import { startStandaloneServer} from "@apollo/server/standalone"
import { readFileSync } from "fs";
import {gql} from "graphql-tag"

import path from "path";
import {  Resolvers } from "./types";
import { ListingAPI } from "./datasources/listing-api";

const typeDefs = gql(readFileSync(path.resolve(__dirname,"./schema.graphql"), { encoding: "utf-8"} ) )  

const books = [
    {
    title: 'The Awakening',
    author: 'Kate Chopin',
    },
    {
    title: 'City of Glass',
    author: 'Paul Auster',
    },
];

const resolvers: Resolvers = {
   Query: {
    featuredListings: (_, __, { dataSources }) => {
      return dataSources.listingAPI.getFeaturedListings();
    },
  },
}


const server = new ApolloServer({
    typeDefs,
    resolvers
})


const { url } = await startStandaloneServer(server, {
  context: async () => {
    const { cache } = server;

    return {
      dataSources: {
        listingAPI: new ListingAPI({ cache }),
      },
    };
  },
});

console.log(`🚀  Server ready at: ${url}`);
