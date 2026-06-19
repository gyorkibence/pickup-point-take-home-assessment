import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import TextField from "@mui/material/TextField";
import usePickupPointSearch from "@/hooks/usePickupPointSearch";
import type { GeocodingPlace } from "@/types";

/** Types. */
type SearchProps = {
  onFocus: ({ latitude, longitude }: GeocodingPlace) => void;
};

/** Main function. */
function Search({ onFocus }: SearchProps) {
  const {
    handleSearchOption,
    handleSearchQueryChange,
    error,
    loading,
    searchOptions,
    searchQuery,
  } = usePickupPointSearch({
    onPlaceSelected: onFocus,
  });
  const hasSearchStatus =
    searchOptions.length > 0 || loading || error;

  return (
    <div className="relative w-full md:max-w-md">
      <TextField
        fullWidth
        id="pickup-search"
        label="Search city or street address"
        placeholder="Budapest, Andrassy ut..."
        size="small"
        type="search"
        value={searchQuery}
        onChange={(event) => handleSearchQueryChange(event.target.value)}
      />

      {hasSearchStatus && (
        <div
          className="absolute left-0 right-0 top-full z-20 mt-1.5 overflow-hidden rounded-md bg-white shadow-lg"
          role="listbox"
        >
          <List disablePadding>
            {/* Show only first 4 items at search to make it simple */}
            {searchOptions.slice(0, 4).map((option) => (
              <ListItem disablePadding divider key={option.id}>
                <ListItemButton onClick={() => handleSearchOption(option)}>
                  <ListItemText
                    primary={
                      <div className="overflow-hidden text-sm text-ellipsis whitespace-nowrap">
                        {option.label}
                      </div>
                    }
                  />
                </ListItemButton>
              </ListItem>
            ))}

            {loading && (
              <ListItem divider>
                <CircularProgress size={18} sx={{ mr: 1.5 }} />
                <ListItemText
                  primary={
                    <div className="text-sm">
                      Loading search results...
                    </div>
                  }
                />
              </ListItem>
            )}

            {error && (
              <ListItem disablePadding>
                <Alert severity="error" sx={{ width: "100%" }}>
                  {error}
                </Alert>
              </ListItem>
            )}
          </List>
        </div>
      )}
    </div>
  );
}

/** Exports. */
export default Search;
