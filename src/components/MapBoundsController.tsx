import { useEffect } from "react";
import { useMap, useMapEvents } from "react-leaflet";
import type { PickupPointBounds } from "@/types";

/** Types. */
type MapBoundsControllerProps = {
  onBoundsChange: (bounds: PickupPointBounds) => void;
};

/** Helpers. */
const getVisibleBounds = (
  map: ReturnType<typeof useMap>,
): PickupPointBounds => {
  const bounds = map.getBounds();

  return {
    southWest: {
      latitude: bounds.getSouthWest().lat,
      longitude: bounds.getSouthWest().lng,
    },
    northEast: {
      latitude: bounds.getNorthEast().lat,
      longitude: bounds.getNorthEast().lng,
    },
  };
};

// Get the visible map bounds to the parent.
/** Main function. */
function MapBoundsController({ onBoundsChange }: MapBoundsControllerProps) {
  const map = useMap();

  // Run once the map is ready, so the first pickup point query can start.
  useEffect(() => {
    onBoundsChange(getVisibleBounds(map));
  }, [map, onBoundsChange]);

  // Call onBoundsChange whenever the user pans or zooms.
  useMapEvents({
    moveend: () => onBoundsChange(getVisibleBounds(map)),
    zoomend: () => onBoundsChange(getVisibleBounds(map)),
  });

  return null;
}

/** Exports. */
export default MapBoundsController;
