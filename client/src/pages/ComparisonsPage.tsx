import { useEffect, useMemo, useState } from "react";
import {
    Box,
    Button,
    Paper,
    Stack,
    Typography,
    Card,
    CardContent,
    CircularProgress,
} from "@mui/material";
import SearchMovieModal from "../components/SearchMovieModal";
import { useCompare } from "../hooks/useCompare";
import { useMovieDetails } from "../hooks/useMovieDetails";
import CompareChart from "../components/Comparisons/CompareChart";
import { useLocation } from "react-router-dom";

const MovieThumbnail = ({ imdbId, onRemove }: { imdbId: string; onRemove: () => void }) => {
    const details = useMovieDetails(imdbId);
    const poster = details.data?.Poster;
    const title = details.data?.Title ?? imdbId;
    const rating = details.data?.imdbRating ?? "N/A";

    return (
        <Card variant="outlined" sx={{ width: 180, flex: "0 0 auto" }}>
            <Box
                sx={{
                    width: "100%",
                    aspectRatio: "2 / 3",
                    bgcolor: "action.hover",
                    borderRadius: 1,
                    overflow: "hidden",
                }}
            >
                {poster && poster !== "N/A" ? (
                    <Box component="img" src={poster} alt={title} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                    <Box
                        sx={{
                            height: "100%",
                            display: "grid",
                            placeItems: "center",
                            color: "text.secondary",
                            fontSize: 12,
                        }}
                    >
                        Sin poster
                    </Box>
                )}
            </Box>
            <CardContent sx={{ p: 1.5 }}>
                <Typography variant="subtitle2" fontWeight={700} noWrap>
                    {title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    IMDb: {rating}
                </Typography>
                <Box sx={{ mt: 1 }}>
                    <Button variant="outlined" color="error" size="small" onClick={onRemove}>
                        Remove
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

const ComparisonsPage = () => {
    const location = useLocation();
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [selectedMovies, setSelectedMovies] = useState<string[]>([]);
    const compare = useCompare();

    const moviesId = useMemo(() => Array.from(new Set(selectedMovies)), [selectedMovies]);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const id = params.get("id");
        if (!id) return;
        setSelectedMovies((prev) => {
            if (prev.includes(id)) return prev;
            return [...prev, id].slice(0, 5);
        });
    }, [location.search]);

    const handleOnClose = () => {
        setIsAddOpen(false);
    };

    const handleAddingMovies = (ids: string[]) => {
        const nextIds = Array.from(new Set([...selectedMovies, ...ids])).slice(0, 5);
        setSelectedMovies(nextIds);
    };

    const handleRemoveMovie = (id: string) => {
        setSelectedMovies((prev) => prev.filter((item) => item !== id));
    };

    const handleCompare = () => {
        if (moviesId.length === 0) return;
        compare.mutate(moviesId);
    };

    return (
        <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3 }}>
                {compare.isPending && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <CircularProgress size={18} />
                        <Typography color="text.secondary">Comparing...</Typography>
                    </Box>
                )}
                {compare.isError && (
                    <Typography color="error">Failed to compare movies.</Typography>
                )}
                {compare.data && moviesId.length >= 2 ? (
                    <CompareChart movies={compare.data.movies} />
                ) : (
                    <Box
                        sx={{
                            height: 280,
                            border: "1px dashed",
                            borderColor: "divider",
                            borderRadius: 2,
                            display: "grid",
                            placeItems: "center",
                            color: "text.secondary",
                        }}
                    />
                )}
            </Paper>

            <Paper variant="outlined" sx={{ p: 3 }}>
                <Stack spacing={2}>
                    <Button variant="contained" onClick={() => setIsAddOpen(true)}>
                        Add movies
                    </Button>
                </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3 }}>
                <Stack spacing={2}>
                    <Typography variant="h6" fontWeight={700}>
                        Selected movies
                    </Typography>
                    <Button variant="contained" onClick={handleCompare} disabled={moviesId.length < 2}>
                        Compare
                    </Button>
                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            overflowX: "auto",
                            pb: 1,
                        }}
                    >
                        {moviesId.map((item) => (
                            <MovieThumbnail
                                key={item}
                                imdbId={item}
                                onRemove={() => handleRemoveMovie(item)}
                            />
                        ))}
                    </Box>
                </Stack>
            </Paper>
            {isAddOpen && (<SearchMovieModal onAddMovies={handleAddingMovies} onClose={handleOnClose} />)}
        </Stack>
    );
};

export default ComparisonsPage;
