export const resolvers = {
  Query: {
    featuredListings: (_,__,{datasource}) => {
        return datasource.ListingAPI.getFeaturedListing()
    },
  },
};