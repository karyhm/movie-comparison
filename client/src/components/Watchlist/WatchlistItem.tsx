import {
    Checkbox,
    IconButton,
    Rating,
    Stack,
    Typography,
    Paper,
    Box,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BarChartIcon from "@mui/icons-material/BarChart";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { Link } from "react-router-dom";
import { useWatchlist } from "../../hooks/useWatchlist";
import { useState } from "react";
import type { WatchlistItemEnriched } from "../../api/types";

const WatchlistItem = ({ item }: { item: WatchlistItemEnriched }) => {
    const watchlist = useWatchlist();
    const [isFlipped, setIsFlipped] = useState(false);
    const [watched, setWatched] = useState(item.watched);
    const [myRating, setMyRating] = useState<number | null>(item.myRating ?? null);

    const handleRemove = () => {
        watchlist.remove.mutate(item.imdbId);
    };

    const handleUpdate = (obj: { myRating?: number | null; watched?: boolean }) => {
        if (Object.keys(obj).length === 0) return;
        if (obj.myRating !== undefined) {
            setMyRating(obj.myRating);
        }
        if (obj.watched !== undefined) {
            setWatched(obj.watched);
        }

        watchlist.patch.mutate({
            imdbId: item.imdbId,
            patch: obj,
        });
    };

    return (

        <Paper variant="outlined" sx={{ p: 2 }}>
            <Stack spacing={1}>
                <Box sx={{ perspective: 1000 }}>
                    <Box
                        sx={{
                            position: "relative",
                            width: "100%",
                            aspectRatio: "2 / 3",
                            transformStyle: "preserve-3d",
                            transition: "transform 0.6s",
                            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                            bgcolor: "action.hover",
                            borderRadius: 1,
                        }}
                    >
                        <Box
                            sx={{
                                position: "absolute",
                                inset: 0,
                                backfaceVisibility: "hidden",
                                borderRadius: 1,
                                overflow: "hidden",
                                bgcolor: "action.hover",
                            }}
                        >
                            {item.poster ? (
                                <Box
                                    component="img"
                                    src={item.poster}
                                    alt={item.title}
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
                        <Box
                            sx={{
                                position: "absolute",
                                inset: 0,
                                backfaceVisibility: "hidden",
                                transform: "rotateY(180deg)",
                                borderRadius: 1,
                                bgcolor: "background.paper",
                                border: "1px solid",
                                borderColor: "divider",
                                p: 1.5,
                                display: "flex",
                                flexDirection: "column",
                                gap: 0.5,
                            }}
                        >
                            <Typography variant="subtitle2" fontWeight={700} noWrap title={item.title}>
                                {item.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {item.year ?? "N/A"} • {item.type ?? "N/A"}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                IMDb: {item.imdbRating ?? "N/A"}
                            </Typography>
                            <Rating
                                size="small"
                                value={myRating}
                                onChange={(_, value) => handleUpdate({ myRating: value })}
                            />
                            <Stack direction="row" spacing={1}>
                                <Typography variant="caption">Watched</Typography>
                                <Checkbox
                                    size="small"
                                    checked={watched}
                                    onChange={(e) => { handleUpdate({ watched: e.target.checked }) }}
                                />
                            </Stack>
                        </Box>
                    </Box>
                </Box>
                <Stack direction="row" spacing={1} justifyContent="center">
                    <IconButton
                        size="small"
                        aria-label="Info"
                        onClick={() => setIsFlipped((prev) => !prev)}
                    >
                        <InfoOutlinedIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" color="error" aria-label="Remove" onClick={handleRemove}>
                        <FavoriteIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                        size="small"
                        component={Link}
                        to={`/compare?id=${item.imdbId}`}
                        aria-label="Compare"
                    >
                        <BarChartIcon fontSize="small" />
                    </IconButton>
                </Stack>
            </Stack>
        </Paper>
    );
};

export default WatchlistItem;
