import { gql } from "@apollo/client";

// Same operations the mobile app uses in Perfil > Publicidad
// (sektor-app: lib/data/sources/advertisement/advertisement_api_impl.dart).

const ADVERTISEMENT_FIELDS = gql`
  fragment AdminAdvertisementFields on AdvertisementType {
    id
    title
    sponsorName
    url
    imageUrl
    active
    featured
    actionType
    actionValue
    priority
    startDate
    endDate
  }
`;

export const ADMIN_ADVERTISEMENTS_QUERY = gql`
  query adminAdvertisements {
    advertisements {
      ...AdminAdvertisementFields
    }
    advertisementStats {
      adId
      impressions
      clicks
      uniqueUsers
    }
  }
  ${ADVERTISEMENT_FIELDS}
`;

export const CREATE_ADVERTISEMENT_MUTATION = gql`
  mutation createAdvertisement($input: AdvertisementInputType!, $image: File) {
    createAdvertisement(input: $input, image: $image) {
      ...AdminAdvertisementFields
    }
  }
  ${ADVERTISEMENT_FIELDS}
`;

export const UPDATE_ADVERTISEMENT_MUTATION = gql`
  mutation updateAdvertisement($id: String!, $input: AdvertisementInputType!, $image: File) {
    updateAdvertisement(id: $id, input: $input, image: $image) {
      ...AdminAdvertisementFields
    }
  }
  ${ADVERTISEMENT_FIELDS}
`;

export const DELETE_ADVERTISEMENT_MUTATION = gql`
  mutation deleteAdvertisement($id: String!) {
    deleteAdvertisement(id: $id)
  }
`;

export type AdminAdvertisement = {
  id: string;
  title: string;
  sponsorName: string;
  url?: string | null;
  imageUrl?: string | null;
  active: boolean;
  featured: boolean;
  actionType: "Url" | "Deeplink";
  actionValue: string;
  priority: number;
  startDate?: string | null;
  endDate?: string | null;
};

export type AdminAdvertisementStats = {
  adId: string;
  impressions: number;
  clicks: number;
  uniqueUsers: number;
};

export type AdminAdvertisementsQuery = {
  advertisements: AdminAdvertisement[];
  advertisementStats: AdminAdvertisementStats[];
};
