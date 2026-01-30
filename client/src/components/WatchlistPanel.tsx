import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
    Button,
    Stack,
    Typography,
    Paper,
    Box,
    CircularProgress,
} from "@mui/material";

import { useWatchlist } from "../hooks/useWatchlist";
import WatchlistItem from "./Watchlist/WatchlistItem";

const WatchlistPanel = () => {
    const watchlist = useWatchlist();

    const watchlistResults = useMemo(() => {
        const items = watchlist.list?.data || [];
        return [...items]
            .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
    }, [watchlist.list.data]);

    return (
        <Paper variant="outlined" sx={{ p: 3 }}>
            <Stack spacing={2}>
                <Typography variant="h6" fontWeight={700}>
                    My Watchlist ({watchlistResults.length})
                </Typography>

                {watchlist.list.isLoading && <CircularProgress size={20} />}
                {watchlist.list.isError ? (
                    <Typography color="error">Error fetching data</Typography>
                ) : (!watchlist.list.isLoading && watchlistResults.length === 0 && (
                    <Typography color="text.secondary">
                        Watchlist is empty.
                    </Typography>
                ))}
                {watchlistResults.length > 0 && (
                    <Stack direction="row" spacing={1} alignItems="center">
                        {watchlistResults.slice(0, 5).map((item) => (
                            <WatchlistItem key={item.imdbId} item={item} />
                        ))}
                    </Stack>
                )}
                <Box>
                    <Button variant="outlined" component={Link} to="/watchlist">
                        See my watchlist
                    </Button>
                </Box>
            </Stack>
        </Paper>
    );
}
export default WatchlistPanel;
