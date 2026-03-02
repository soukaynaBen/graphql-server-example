import { RESTDataSource } from "@apollo/datasource-rest";
import type { Amenity, CreateListingInput, Listing } from "../types.ts";

export class ListingAPI extends RESTDataSource {


    baseURL = "https://rt-airlock-services-listing.herokuapp.com/";

    getFeaturedListing(): Promise<Listing[]>{
       return this.get<Listing[]>("featured-listings")
    }
    getListing(listingId: string): Promise<Listing>{
       return this.get<Listing>(`listings/${listingId}`)
    }
     getAmenities(listingId: string): Promise<Amenity[]> {
        return this.get<Amenity[]>(`listings/${listingId}/amenities`)
     }

     createListing(listing: CreateListingInput) : Promise<Listing>{
        return this.post("listings", {
            body: listing
        })
     }
}