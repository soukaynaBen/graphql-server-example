import { ApolloServer } from "@apollo/server";
import { startStandaloneServer} from "@apollo/server/standalone"
import { readFileSync } from "fs";
import {gql} from "graphql-tag"

import path from "path";
import { ListingAPI } from "./datasources/listing-api.ts";
import { resolvers } from "./datasources/resolvers.ts";
// import { addMocksToSchema }  from '@graphql-tools/mock';
// import { makeExecutableSchema }  from '@graphql-tools/schema';

const typeDefs = gql(readFileSync(path.resolve(__dirname,"./schema.graphql"), { encoding: "utf-8"} ) )  
//  const mocks = {
//   Query: () => ({
//     tracksForHome: () => [...new Array(6)],
//   }),
//   Track: () => ({
//     id: () => 'track_01',
//     title: () => 'Astro Kitty, Space Explorer',
//     author: () => {
//       return {
//         name: 'Grumpy Cat',
//         photo: 'https://res.cloudinary.com/apollographql/image/upload/v1730818804/odyssey/lift-off-api/catstrophysicist_bqfh9n_j0amow.jpg',
//       };
//     },
//     thumbnail: () => 'https://res.cloudinary.com/apollographql/image/upload/v1730818804/odyssey/lift-off-api/nebula_cat_djkt9r_nzifdj.jpg',
//     length: () => 1210,
//     modulesCount: () => 6,
//   }),
//  };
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




// const server = new ApolloServer({
//     schema: addMocksToSchema({
//       schema: makeExecutableSchema({typeDefs}),
//       mocks
//     })
  
// })


const server = new ApolloServer({
    typeDefs,
    resolvers: resolvers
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
