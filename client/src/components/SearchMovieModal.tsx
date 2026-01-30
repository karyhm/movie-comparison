import { useState, useMemo } from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    CircularProgress,
    Typography,
    Stack,
    Paper,
    Chip,
} from "@mui/material";

import type { SearchItemOmdb } from "../api/types";
import SearchBar from "./SearchBar";
import { useSearchMovies } from "../hooks/useSearchMovies";

const SearchMovieModal = (props: { onClose: () => void; onAddMovies: (ids: string[]) => void }) => {
    const { onAddMovies, onClose } = props;
    const [query, setQuery] = useState("");
    const [searchValue, setSearchValue] = useState("");
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const search = useSearchMovies({ s: query });
    const searchResults = useMemo(() => (search.data?.Search || []) as SearchItemOmdb[], [search.data]);

    const handleSearch = () => {
        setQuery(searchValue.trim());
    };

    const toggleSelected = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const handleAdd = () => {
        if (selectedIds.length === 0) return;
        onAddMovies(selectedIds);
        onClose();
    };

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Add Movies</DialogTitle>
            <DialogContent dividers>
                <Stack spacing={2}>
                    <SearchBar value={searchValue} onChangeDebounced={setSearchValue} />
                    <Box>
                        <Button variant="contained" onClick={handleSearch}>
                            Search
                        </Button>
                    </Box>
                    <Divider />
                </Stack>

                {search.isFetching && <CircularProgress size={20} />}
                {search.isError ? (
                    <Typography color="error">Error fetching data</Typography>
                ) : (!search.isFetching && searchResults.length === 0 && (
                    <Typography color="text.secondary">
                        There's no results
                    </Typography>
                ))}

                {searchResults.length > 0 && (
                    <Stack spacing={2}>
                        {searchResults.map((m) => {
                            const typeLabel = m.Type
                                ? m.Type.charAt(0).toUpperCase() + m.Type.slice(1)
                                : "Movie";
                            return (
                                <Paper key={m.imdbID} variant="outlined" sx={{ p: 2 }}>
                                    <Stack spacing={1}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Typography fontWeight={700}>{m.Title}</Typography>
                                            <Chip size="small" label={typeLabel} />
                                            <Box sx={{ ml: "auto" }}>
                                                <Button
                                                    variant="text"
                                                    onClick={() => toggleSelected(m.imdbID)}
                                                    sx={{ textTransform: "none", p: 0, minWidth: "auto" }}
                                                >
                                                    {selectedIds.includes(m.imdbID) ? "Selected" : "Add"}
                                                </Button>
                                            </Box>
                                        </Stack>
                                        <Typography color="text.secondary">{m.Year}</Typography>
                                    </Stack>
                                </Paper>
                            );
                        })}
                    </Stack>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Close</Button>
                <Button variant="contained" onClick={handleAdd} disabled={selectedIds.length === 0}>
                    Add
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default SearchMovieModal;
