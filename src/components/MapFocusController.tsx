import type { MapFocus, Maybe } from "@/types";
import { useEffect } from "react";
import { useMap } from "react-leaflet";

/** Types. */
type MapFocusControllerProps = {
  focus: Maybe<MapFocus>;
};

/** Main function. */
// Moves the map when the user selects a search result.
function MapFocusController({ focus }: MapFocusControllerProps) {
  const map = useMap();

  useEffect(() => {
    if (focus) {
      map.flyTo([focus.latitude, focus.longitude], focus.zoom);
    }
  }, [focus, map]);

  return null;
}

/** Exports. */
export default MapFocusController;