import Map from "@/components/Map";
import DetailsPanel from "@/components/DetailsPanel";
import Search from "@/components/Search";
import usePickupPoints from "@/hooks/usePickupPoints";
import useAppState from "@/hooks/useAppState";
import { FOCUSED_ZOOM } from "@/utils/mapConfig";
import "leaflet/dist/leaflet.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";

/** Main function. */
function App() {
  const {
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
  } = useAppState();
  const { points, error, loading } = usePickupPoints({
    bounds: mapBounds,
  });
  return (
    <main className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <section className="relative z-20 flex flex-col gap-4 border-b border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">
            Pickup point selector
          </h1>
        </div>

        <Search
          onFocus={({ latitude, longitude }) => {
            setMapFocus({
              latitude,
              longitude,
              zoom: FOCUSED_ZOOM,
            });
          }}
        />
      </section>

      <section className="relative z-0 flex-1">
        <Map
          focus={mapFocus}
          onBoundsChange={setMapBounds}
          onMapReady={() => setIsMapReady(true)}
          onPointOpen={(point) => setActivePoint(point)}
          points={points}
          selectedPointId={selectedPointId}
        />

        {/* Global loading/error overlays for map and pickup point data. */}
        {!isMapReady || loading && (
          <div className="absolute top-4 left-4 right-4 z-30 rounded-md border p-3 text-sm font-medium shadow md:left-1/2 md:right-auto md:w-96 md:-translate-x-1/2 border-slate-300 bg-white text-slate-900">
            Loading...
          </div>
        )}
        {error && (
          <div className="absolute top-4 left-4 right-4 z-30 rounded-md border p-3 text-sm font-medium shadow md:left-1/2 md:right-auto md:w-96 md:-translate-x-1/2 border-red-200 bg-red-50 text-red-800">
            {error}
          </div>
        )}

        {/* Bottom details panel for the marker currently opened by the user. */}
        {activePoint && (
          <DetailsPanel
            onClose={() => setActivePoint(null)}
            onSelect={(point) => {
              setSelectedPointId(point.id);
              setActivePoint(point);
            }}
            point={activePoint}
            selectedPointId={selectedPointId}
          />
        )}
      </section>
    </main>
  );
}

/** Exports. */
export default App;
