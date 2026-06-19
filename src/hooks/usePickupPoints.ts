import { useApolloClient } from "@apollo/client/react";
import { useEffect, useState } from "react";
import { getPickupPoints } from "@/api/graphql/queries";
import type { PickupPoint, PickupPointBounds, Maybe } from "@/types";

/** Types. */
type PickupPointsState = {
  points: PickupPoint[];
  loading: boolean;
  error: Maybe<string>;
};

/** Initial state. */
const initialState: PickupPointsState = {
  points: [],
  loading: true,
  error: null,
};

/** Hook. */
function usePickupPoints({ bounds }: { bounds: Maybe<PickupPointBounds> }) {
  const client = useApolloClient();
  const [state, setState] = useState<PickupPointsState>(initialState);

  useEffect(() => {
    if (!bounds) {
      return;
    }
    const loadPoints = async () => {
      try {
        setState((prev) => ({
          ...prev,
          loading: true,
          error: null,
        }));

        const result = await getPickupPoints(client.query, bounds);

        setState({
          points: result,
          loading: false,
          error: null,
        });
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Pickup points could not be loaded. Please try again.";
        setState((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    };

    loadPoints();
  }, [bounds, client.query]);

  return state;
}

/** Exports. */
export default usePickupPoints;
