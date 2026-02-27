import { ListingAPI } from "./datasources/listing-api"

export type dataSourceContext = {
    dataSources: {
        listingAPI: ListingAPI
    }
}