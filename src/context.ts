import { ListingAPI } from "./datasources/listing-api.ts"

export type dataSourceContext = {
    dataSources: {
        listingAPI: ListingAPI
    }
}