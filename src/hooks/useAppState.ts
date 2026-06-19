import type { MapFocus, Maybe, PickupPoint, PickupPointBounds } from "@/types";
import { useState } from "react";

/** Hooks. */
function useAppState() {
  const [mapBounds, setMapBounds] = useState<Maybe<PickupPointBounds>>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [selectedPointId, setSelectedPointId] = useState<Maybe<string>>(null);
  const [activePoint, setActivePoint] = useState<Maybe<PickupPoint>>(null);
  const [mapFocus, setMapFocus] = useState<Maybe<MapFocus>>(null);
  return {
    mapBounds,
    setMapBounds,
    isMapReady,
    setIsMapReady,
    selectedPointId,
    setSelectedPointId,
    activePoint,
    setActivePoint,
    mapFocus,
    setMapFocus,
  };
}

/** Exports. */
export default useAppState;
