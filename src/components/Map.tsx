import L from "leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import { MapContainer, TileLayer } from "react-leaflet";
import MapBoundsController from "@/components/MapBoundsController";
import MapFocusController from "@/components/MapFocusController";
import Marker from "@/components/Marker";
import {
  DEFAULT_CENTER,
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MIN_ZOOM,
  DISABLE_CLUSTERING_ZOOM,
} from "@/utils/mapConfig";
import type { MapFocus, Maybe, PickupPoint, PickupPointBounds } from "@/types";

/** Types. */
type MapProps = {
  focus: Maybe<MapFocus>;
  points: PickupPoint[];
  selectedPointId: Maybe<string>;
  onBoundsChange: (bounds: PickupPointBounds) => void;
  onMapReady: () => void;
  onPointOpen: (point: PickupPoint) => void;
};

// Cluster icons
const createClusterIcon = (cluster: { getChildCount: () => number }) => {
  const count = cluster.getChildCount();

  return L.divIcon({
    className: "bg-transparent",
    html: `
      <div class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white ring-8 ring-blue-200">
        ${count}
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

/** Main Function. */
function Map({
  focus,
  onBoundsChange,
  onMapReady,
  onPointOpen,
  points,
  selectedPointId,
}: MapProps) {
  return (
    <MapContainer
      center={DEFAULT_CENTER}
      className="relative z-0 h-full min-h-150 w-full bg-slate-300"
      maxZoom={MAX_ZOOM}
      minZoom={MIN_ZOOM}
      scrollWheelZoom
      zoom={DEFAULT_ZOOM}
      zoomControl={false}
      whenReady={onMapReady}
    >
      {/* OpenStreetMap tile layer. */}
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* Focus controller. */}
      <MapFocusController focus={focus} />
      {/* MapBounds controller. */}
      <MapBoundsController onBoundsChange={onBoundsChange} />

      {/* Clustering. */}
      <MarkerClusterGroup
        chunkedLoading
        iconCreateFunction={createClusterIcon}
        disableClusteringAtZoom={DISABLE_CLUSTERING_ZOOM}
        removeOutsideVisibleBounds
      >
        {/* Markers. */}
        {points.map((point) => (
          <Marker
            key={point.id}
            onOpen={onPointOpen}
            point={point}
            selected={point.id === selectedPointId}
          />
        ))}
      </MarkerClusterGroup>
    </MapContainer>
  );
}

export default Map;
