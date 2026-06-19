import { gql } from "@apollo/client";
import type { TypedDocumentNode } from "@apollo/client";
import type { Maybe, PickupPoint, PickupPointBounds, PickupPointsQueryData, PickupPointsQueryVariables } from "@/types";
import type { useApolloClient } from "@apollo/client/react";

// Pickup points query string
const PICKUP_POINTS_QUERY = gql`
  query PickupPoints($sessionId: ID!, $filters: PickupPointFilterInput) {
    session(id: $sessionId) {
      id
      pickupPoint {
        pickupPoints(filters: $filters) {
          points(first: 100, page: 1) {
            data {
              id
              name
              type
              address {
                country
                city
                postalCode
                addressLine1
                addressLine2
              }
              location {
                latitude
                longitude
              }
              openingHours {
                day
                start {
                  hour
                  minute
                }
                end {
                  hour
                  minute
                }
              }
              operator {
                name
                operator
              }
              provider {
                name
                provider
              }
            }
          }
        }
      }
    }
  }
` as TypedDocumentNode<PickupPointsQueryData, PickupPointsQueryVariables>;

// Pickup points query function
export const getPickupPoints = async (
  query: ReturnType<typeof useApolloClient>["query"],
  bounds: PickupPointBounds,
): Promise<Maybe<PickupPoint[]>> => {
  const { data, error } = await query({
    query: PICKUP_POINTS_QUERY,
    variables: {
      sessionId: import.meta.env.SESSION_ID,
      filters: {
        boundingBox: bounds,
      },
    },
  });

  if (error) {
    throw error;
  }

  const pointsPage = data?.session?.pickupPoint.pickupPoints.points;

  if (!pointsPage) {
    return null;
  }

  return pointsPage.data;
};
