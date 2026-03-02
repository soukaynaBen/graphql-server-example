import { validateFullAmenities } from "../helpers.ts";
import type { Resolvers } from "../types.ts";

export const resolvers : Resolvers = {
  Query: {
    featuredListings: (_,__,{dataSources}) => {
        return dataSources.listingAPI.getFeaturedListing()
    },
    listing: (_, {id}, {dataSources}) => {
      return dataSources.listingAPI.getListing(id)
    }
  },
    Listing: {
    amenities: ({ id, amenities }, _, { dataSources }) => {
      return validateFullAmenities(amenities)
    ? amenities
    : dataSources.listingAPI.getAmenities(id);
    }
  },
  Mutation: {
    createListing: async (_, {input}, {dataSources}) => {
      try {
        
        const response = await dataSources.listingAPI.createListing(input)
        return {
          code: 201,
          success: true,
          message: "Listing successfully created!",
          listing: response
        }
      } catch (error) {
        return {
          code: 500,
          success: false,
          message: `Something went wrong: ${error?.extensions?.response?.body}`,
          listing: null
        }
      }
    }
  }
};