// Common types
export type Maybe<T> = T | null | undefined;

// Pickup Point types
export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type PickupPointBounds = {
  southWest: Coordinates;
  northEast: Coordinates;
};

export type PickupPointAddress = {
  country: string;
  city: string;
  postalCode: string;
  addressLine1: string;
  addressLine2?: Maybe<string>;
};

export type PickupPointTime = {
  hour: number;
  minute: number;
};

export type PickupPointOpeningHour = {
  day: string;
  start: PickupPointTime;
  end: PickupPointTime;
};

export type PickupPointOperator = {
  name: string;
  operator: string;
};

export type PickupPointProvider = {
  name: string;
  provider: string;
};

export type PickupPoint = {
  id: string;
  name: string;
  type?: Maybe<string>;
  address: PickupPointAddress;
  location: Coordinates;
  openingHours: PickupPointOpeningHour[];
  operator?: Maybe<PickupPointOperator>;
  provider?: Maybe<PickupPointProvider>;
};

export type PickupPointSession = {
  id: string;
  pickupPoint: {
    pickupPoints: {
      points: {
        data: PickupPoint[];
      };
    };
  };
};

// Graphql types
export type PickupPointsQueryData = {
  session: Maybe<PickupPointSession>;
};

export type PickupPointsQueryVariables = {
  sessionId: string;
  filters?: {
    boundingBox?: PickupPointBounds;
  };
};

// Geocoding types
export type GeocodingResult = {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
};

export type GeocodingPlace = {
  id: string;
  label: string;
  latitude: number;
  longitude: number;
};

// App types
export type MapFocus = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export type SearchOption = {
  id: string;
  label: string;
  place: GeocodingPlace;
};
