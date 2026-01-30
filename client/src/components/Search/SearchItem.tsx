import { useMemo } from "react";
import {
    Stack,
    Paper,
    Typography,
    Chip,
    Box,
    Button,
    IconButton,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

import { useWatchlist } from "../../hooks/useWatchlist";
import type { SearchResult, SearchItemOmdb } from "../../api/types";

interface ISearchItemProps {
    movie: SearchResult;
    onSelectMovie: () => void | null;
}

const SearchItem = (props: ISearchItemProps) => {
    const { movie, onSelectMovie } = props;
    const { imdbID, Title, Year, Type } = movie;

    const watchlist = useWatchlist();
    const watchlistIds = useMemo(
        () => new Set(watchlist.list.data?.map((item) => item.imdbId) ?? []),
        [watchlist.list.data]
    );

    const typeLabel = movie.Type
        ? Type.charAt(0).toUpperCase() + Type.slice(1)
        : "Movie";

    const toggleWatchlist = (movie: SearchItemOmdb) => {
        if (watchlistIds.has(movie.imdbID)) {
            watchlist.remove.mutate(movie.imdbID);
            return;
        }
        watchlist.add.mutate([
            {
                imdbId: movie.imdbID,
                title: movie.Title,
                myRating: null,
                watched: false,
                type: movie.Type,
                poster: movie.Poster,
            },
        ]);
    };

    return (
        <Paper key={imdbID} variant="outlined" sx={{ p: 2 }}>
            <Stack spacing={1}>
                <Box
                    sx={{
                        width: "100%",
                        aspectRatio: "2 / 3",
                        bgcolor: "action.hover",
                        borderRadius: 1,
                        overflow: "hidden",
                    }}
                >
                    {movie.Poster && movie.Poster !== "N/A" ? (
                        <Box
                            component="img"
                            src={movie.Poster}
                            alt={Title}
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

                <Stack>
                    <Button
                        variant="text"
                        onClick={() => onSelectMovie()}
                        sx={{ textTransform: "none", p: 0, minWidth: "auto", justifyContent: "flex-start" }}
                    >
                        <Typography fontWeight={700} noWrap title={Title}>
                            {Title}
                        </Typography>
                    </Button>
                    <Typography variant="caption" color="text.secondary">
                        {Year}
                    </Typography>
                </Stack>
                <Stack direction="row" spacing={2} sx={{ justifyContent: "space-between" }}>
                    <Chip size="small" label={typeLabel} />
                    <IconButton
                        onClick={() => toggleWatchlist(movie)}
                        disabled={watchlist.add.isPending || watchlist.remove.isPending}
                    >
                        {watchlistIds.has(imdbID) ? (
                            <FavoriteIcon fontSize="small" color="error" />
                        ) : (
                            <FavoriteBorderIcon fontSize="small" color="disabled" />
                        )}
                    </IconButton>
                </Stack>
            </Stack>
        </Paper>
    );
};

export default SearchItem;
