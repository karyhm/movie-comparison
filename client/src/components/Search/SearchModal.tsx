import { Link } from "react-router-dom";
import {
    Stack,
    Box,
    Button,
    CircularProgress,
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Checkbox
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

import { useMovieDetails } from "../../hooks/useMovieDetails";
import { useWatchlist } from "../../hooks/useWatchlist";

const SearchModal = (props: { onClose: () => void, movieId: string }) => {
    const { onClose, movieId } = props;
    const details = useMovieDetails(movieId);
    const watchlist = useWatchlist();

    const watchlistItem = watchlist.list.data?.find((item) => item.imdbId === movieId);
    const isInWatchlist = Boolean(watchlistItem);
    const isWatched = Boolean(watchlistItem?.watched);

    const rottenTomatoes = details.data?.Ratings?.find(
        (r) => r.Source === "Rotten Tomatoes"
    )?.Value;

    const castList = details.data?.Actors
        ? details.data.Actors.split(",").map((a) => a.trim()).slice(0, 8)
        : [];

    const toggleWatchlist = () => {
        if (!details.data) return;
        if (isInWatchlist) {
            watchlist.remove.mutate(movieId);
            return;
        }
        watchlist.add.mutate([
            {
                imdbId: movieId,
                title: details.data.Title,
                year: details.data.Year,
                type: details.data.Type,
                poster: details.data.Poster,
            },
        ]);
    };

    const toggleWatched = () => {
        if (!watchlistItem) return;
        watchlist.patch.mutate({ imdbId: movieId, patch: { watched: !isWatched } });
    }

    return (
        <Dialog
            open
            onClose={onClose}
            fullWidth
        >
            <DialogTitle>Movie details</DialogTitle>
            <DialogContent dividers>
                {details.isFetching && (
                    <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                        <CircularProgress size={18} />
                        <Typography color="text.secondary">Loading details...</Typography>
                    </Box>
                )}
                {details.isError && (
                    <Typography color="error">Failed to load movie details.</Typography>
                )}
                {(details.data || movieId) && (
                    <Stack direction="row" spacing={2}>
                        <Stack spacing={2}>
                            <Box
                                sx={{
                                    width: "100%",
                                    aspectRatio: "2 / 3",
                                    bgcolor: "action.hover",
                                    borderRadius: 1,
                                    overflow: "hidden",
                                }}
                            >
                                {details.data?.Poster ? (
                                    <Box
                                        component="img"
                                        src={details.data.Poster}
                                        alt={details.data.Title}
                                        sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    />
                                ) : (
                                    <Box
                                        sx={{
                                            height: "100%",
                                            bgcolor: "grey.300",
                                        }}
                                    />
                                )}
                            </Box>
                            <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                            <Stack direction="row" spacing={1} alignItems="center">
                                <Typography variant="caption">Watched</Typography>
                                <Checkbox
                                    size="small"
                                    checked={isWatched}
                                    onChange={() => { toggleWatched() }}
                                />
                            </Stack>
                                <IconButton
                                    size="small"
                                    onClick={toggleWatchlist}
                                    disabled={watchlist.add.isPending || watchlist.remove.isPending}
                                >
                                    {isInWatchlist ? (
                                        <FavoriteIcon fontSize="small" color="error" />
                                    ) : (
                                        <FavoriteBorderIcon fontSize="small" color="disabled" />
                                    )}
                                </IconButton>
                            </Stack>
                            <Button
                                variant="outlined"
                                component={Link}
                                to={`/compare?id=${details.data?.imdbID}`}
                                aria-label="Compare"
                            >
                                Compare
                            </Button>
                        </Stack>
                        <Stack spacing={1}>
                            <Typography variant="h5" fontWeight={700}>
                                {details.data?.Title || "N/A"}
                            </Typography>
                            <Typography color="text.secondary">
                                {details.data?.Year || "N/A"}
                            </Typography>
                            <Typography>
                                Genre(s): {details.data?.Genre || "N/A"}
                            </Typography>
                            <Typography>
                                Rating: {details.data?.Rated || "N/A"}
                            </Typography>
                            <Typography>
                                IMDb Rating: {details.data?.imdbRating || "N/A"}
                            </Typography>
                            <Typography>
                                Rotten Tomatoes: {rottenTomatoes || "N/A"}
                            </Typography>
                            <Typography>
                                Plot: {details.data?.Plot || "N/A"}
                            </Typography>
                            <Typography>
                                Director: {details.data?.Director || "N/A"}
                            </Typography>
                            <Typography>
                                Writers: {details.data?.Writer || "N/A"}
                            </Typography>
                            <Typography>
                                Main cast: {castList.length ? castList.join(", ") : "N/A"}
                            </Typography>
                            <Typography>
                                Runtime: {details.data?.Runtime || "N/A"}
                            </Typography>
                            <Typography>
                                Language: {details.data?.Language || "N/A"}
                            </Typography>
                            <Typography>
                                Country: {details.data?.Country || "N/A"}
                            </Typography>
                            <Typography>
                                Box Office: {details.data?.BoxOffice || "N/A"}
                            </Typography>
                            <Typography>
                                Awards: {details.data?.Awards || "N/A"}
                            </Typography>
                            <Typography>
                                Release Date: {details.data?.Released || "N/A"}
                            </Typography>
                        </Stack>
                    </Stack>

                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Close</Button>
            </DialogActions>
        </Dialog>
    );
}

export default SearchModal;
