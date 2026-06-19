import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import type { Maybe, PickupPoint } from "@/types";

/** Types. */
type DetailsPanelProps = {
  point: PickupPoint;
  selectedPointId: Maybe<string>;
  onClose: () => void;
  onSelect: (point: PickupPoint) => void;
};

// Panel for the marker the user clicked.
/** Main function. */
function DetailsPanel({
  onClose,
  onSelect,
  point,
  selectedPointId,
}: DetailsPanelProps) {
  const {
    type,
    name,
    operator,
    provider,
    openingHours,
    id,
    address: { postalCode, city, addressLine1, addressLine2 },
  } = point;
  const addressText = [postalCode, city, addressLine1, addressLine2]
    .filter(Boolean)
    .join(", ");
  return (
    <aside className="absolute inset-x-4 bottom-4 z-30 rounded-lg border border-slate-200 bg-white p-4 text-left shadow-lg md:left-auto md:right-4 md:w-96">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-teal-700 uppercase">
            {type ?? "Pickup point"}
          </div>
          <h2 className="mt-1 mb-0 text-xl leading-tight font-bold text-slate-950">
            {name}
          </h2>
        </div>
        <IconButton
          aria-label="Close details"
          onClick={onClose}
          size="small"
          sx={{
            height: 32,
            width: 32,
          }}
        >
          x
        </IconButton>
      </div>

      <div className="my-4 grid gap-3.5">
        <div className="grid gap-1">
          <div className="text-xs font-bold text-slate-500 uppercase">
            Address
          </div>
          <div className="text-sm leading-normal text-slate-900">
            {addressText}
          </div>
        </div>
        <div className="grid gap-1">
          <div className="text-xs font-bold text-slate-500 uppercase">
            Network
          </div>
          <div className="text-sm leading-normal text-slate-900">
            {operator?.name ?? provider?.name ?? "Not specified"}
          </div>
        </div>
        <div className="grid gap-1">
          <div className="text-xs font-bold text-slate-500 uppercase">
            Opening hours
          </div>
          <div className="text-sm leading-normal text-slate-900">
            <ul>
              {openingHours.map(({ day, start, end }) => (
                <li key={`${day}-${start.hour}-${end.hour}`}>
                  {day}: {start.hour}-{end.hour}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Button
        fullWidth
        onClick={() => onSelect(point)}
        size="large"
        sx={{ fontWeight: 700 }}
        variant="contained"
      >
        {selectedPointId === id ? "Selected" : "Select"}
      </Button>
    </aside>
  );
}

/** Exports. */
export default DetailsPanel;
