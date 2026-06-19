import { useEffect, useState } from "react";
import type { GeocodingPlace, Maybe, SearchOption } from "@/types";
import { searchLocation } from "@/api/geocoding";

/** Types. */
type UsePickupPointSearchOptions = {
  onPlaceSelected: (place: GeocodingPlace) => void;
};

type SearchState = {
  results: GeocodingPlace[];
  loading: boolean;
  error: Maybe<string>;
};

/** Hooks. */
function usePickupPointSearch({
  onPlaceSelected,
}: UsePickupPointSearchOptions) {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [state, setState] = useState<SearchState>({
    results: [],
    loading: false,
    error: null,
  });

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
    }, 350);

    return () => {
      clearTimeout(timeout);
    };
  }, [searchQuery]);

  useEffect(() => {
    if (debouncedQuery.length < 3) {
      setState((prev) => ({
        ...prev,
        results: [],
        loading: false,
      }));
      return;
    }

    const search = async () => {
      try {
        setState((prev) => ({
          ...prev,
          results: [],
          loading: true,
          error: null,
        }));
        const results = await searchLocation(debouncedQuery);
        setState((prev) => ({
          ...prev,
          results,
        }));
      } catch (error: unknown) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Search results could not be loaded.";
        setState((prev) => ({
          ...prev,
          results: [],
          error: errorMessage,
        }));
      } finally {
        setState((prev) => ({
          ...prev,
          loading: false,
        }));
      }
    };

    search();
  }, [debouncedQuery, searchLocation]);

  const searchOptions = state.results.map((place) => ({
    id: place.id,
    label: place.label,
    place,
  }));

  const handleSearchQueryChange = (value: string) => {
    setSearchQuery(value);
    setState((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));
  };

  const handleSearchOption = (option: SearchOption) => {
    setSearchQuery(option.label);
    setState((prev) => ({
      ...prev,
      loading: false,
      error: null,
    }));
    onPlaceSelected(option.place);
  };

  return {
    handleSearchOption,
    handleSearchQueryChange,
    loading: state.loading,
    error: state.error,
    searchOptions,
    searchQuery,
  };
}

/** Exports. */
export default usePickupPointSearch;
