import L from "leaflet";
import { Marker as LeafletMarker, Tooltip } from "react-leaflet";
import type { PickupPoint } from "@/types";

/** Types. */
type MarkerProps = {
  point: PickupPoint;
  selected: boolean;
  onOpen: (point: PickupPoint) => void;
};

/** Helpers. */
// Default point icon
const defaultPointIcon = L.divIcon({
  className: "bg-transparent",
  html: `
    <div class="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow">
      <div class="h-3.5 w-3.5 rounded-full border-2 border-white bg-teal-700"></div>
    </div>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

// Selected marker icon
const selectedPointIcon = L.divIcon({
  className: "bg-transparent",
  html: `
    <div class="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow ring-4 ring-blue-200">
      <div class="h-4 w-4 rounded-full border-2 border-white bg-blue-600"></div>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

/** Main function. */
function Marker({ onOpen, point, selected }: MarkerProps) {
  const { name, location } = point;
  return (
    <LeafletMarker
      eventHandlers={{ click: () => onOpen(point) }}
      icon={selected ? selectedPointIcon : defaultPointIcon}
      position={[location.latitude, location.longitude]}
      title={name}
    >
      <Tooltip direction="top" offset={[0, -10]} opacity={0.95}>
        {name}
      </Tooltip>
    </LeafletMarker>
  );
}

/** Exports. */
export default Marker;
