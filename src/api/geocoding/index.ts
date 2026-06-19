import type { GeocodingPlace, GeocodingResult } from "@/types";

// Fetch locations
export const searchLocation = async (q: string): Promise<GeocodingPlace[]> => {
  const params = new URLSearchParams({
    q,
    format: "jsonv2",
    addressdetails: "1",
    limit: "5",
  });

  const response = await fetch(
    `${import.meta.env.GEOCODING_ENDPOINT}?${params.toString()}`,
    {
      headers: {
        Accept: "application/json",
      },
    },
  );

  if (!response.ok) {
    throw new Error("Search is unavailable.");
  }

  const results = (await response.json()) as GeocodingResult[];

  return results.map(({ place_id, display_name, lat, lon }) => ({
    id: `${place_id}`,
    label: display_name,
    latitude: +lat,
    longitude: +lon,
  }));
};
