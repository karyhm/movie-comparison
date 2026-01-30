import { useMemo, useState } from "react";
import {
    Divider,
    Stack,
    Box,
    Button,
    CircularProgress,
    Typography,
    Paper,
} from "@mui/material";

import type { SearchItemOmdb } from "../../api/types";
import { useSearchMovies } from "../../hooks/useSearchMovies";
import SearchBar from "../../components/SearchBar";
import ModalMovieDetails from "./SearchModal";
import SearchItem from "./SearchItem";

const SearchPanel = () => {
    const [searchValue, setSearchValue] = useState("");
    const [query, setQuery] = useState("");
    const [selectedMovie, setSelectedMovie] = useState<string | null>(null);
    const search = useSearchMovies({ s: query });
    const searchResults = useMemo(() => (search.data?.Search || []) as SearchItemOmdb[], [search.data]);

    const handleSearch = () => {
        setQuery(searchValue.trim());
    };

    const closeDetails = () => {
        setSelectedMovie(null);
    };

    const hasResults = searchResults.length > 0;

    return (
        <Stack>
            <Paper variant="outlined" sx={{ p: 3 }}>
                <Stack spacing={2}>
                    <Typography variant="h4" fontWeight={800}>
                        Movie Compare
                    </Typography>
                    <Typography color="text.secondary">
                        Compare movies quickly, save favorites to your watchlist, and review your recent comparisons.
                    </Typography>
                    <Stack direction="row" spacing={2}>
                        <Box sx={{ flexGrow: 2 }}>
                            <SearchBar value={searchValue} onChangeDebounced={setSearchValue} />
                        </Box>
                        <Button variant="contained" onClick={handleSearch}>
                            Search
                        </Button>
                    </Stack>
                    <Divider />
                    <Box
                        sx={{
                            minHeight: "10rem",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: hasResults ? "flex-end" : "center",
                            alignItems: hasResults ? "stretch" : "center",
                            gap: 2,
                        }}
                    >
                        {search.isFetching && <CircularProgress size={20} />}
                        {search.isError ? (
                            <Typography color="error">Error fetching data</Typography>
                        ) : (!search.isFetching && searchResults.length === 0 && (
                            <Typography color="text.secondary">
                                There's no results
                            </Typography>
                        ))}
                        {
                            searchResults.length > 0 && (
                                <Box
                                    sx={{
                                        display: "grid",
                                        gap: 1.5,
                                        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                                    }}
                                >
                                    {searchResults.slice(0, 10).reverse().map((m) => {
                                        return (
                                            <SearchItem movie={m} onSelectMovie={() => setSelectedMovie(m.imdbID)} />
                                        );
                                    })}
                                </Box>
                            )
                        }
                    </Box>
                </Stack>
            </Paper>

            {selectedMovie &&
                <ModalMovieDetails movieId={selectedMovie} onClose={closeDetails} />
            }
        </Stack>
    );
};

export default SearchPanel;
