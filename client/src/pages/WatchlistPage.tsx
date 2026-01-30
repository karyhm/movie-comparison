import { useMemo, useState } from "react";
import {
    Paper,
    Stack,
    Typography,
    CircularProgress,
} from "@mui/material";
import { useWatchlist } from "../hooks/useWatchlist";
import { parseRuntimeMinutes } from "../utils/metrics";
import WatchlistItem from "../components/Watchlist/WatchlistItem";
import WatchlistStatistics from "../components/Watchlist/WatchlistStatistics";
import WatchlistFilter from "../components/Watchlist/WatchlistFilter";
import SearchBar from "../components/SearchBar";

const WatchlistPage = () => {
    const [filters, setFilters] = useState({
        type: "all" as "all" | "movie" | "series" | "episode",
        status: "all" as "all" | "watched" | "unwatched",
        priority: "all" as "all" | "high" | "medium" | "low",
        sort: "dateAddedDesc" as
            | "dateAddedDesc"
            | "dateAddedAsc"
            | "titleAsc"
            | "titleDesc"
            | "yearDesc"
            | "yearAsc"
            | "ratingDesc"
            | "ratingAsc",
    });
    const [searchQuery, setSearchQuery] = useState("");

    const sortMap: Record<
        typeof filters.sort,
        { sort: string; order: "asc" | "desc" }
    > = {
        dateAddedDesc: { sort: "dateAdded", order: "desc" },
        dateAddedAsc: { sort: "dateAdded", order: "asc" },
        titleAsc: { sort: "title", order: "asc" },
        titleDesc: { sort: "title", order: "desc" },
        yearDesc: { sort: "year", order: "desc" },
        yearAsc: { sort: "year", order: "asc" },
        ratingDesc: { sort: "myRating", order: "desc" },
        ratingAsc: { sort: "myRating", order: "asc" },
    };

    const watchlist = useWatchlist({
        filter: filters.type === "all" ? undefined : filters.type,
        watched: filters.status === "all" ? undefined : filters.status === "watched",
        sort: sortMap[filters.sort].sort,
        order: sortMap[filters.sort].order,
    });

    const items = watchlist.list.data || [];
    const filteredItems = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return items;
        return items.filter((item) =>
            (item.title ?? "").toLowerCase().includes(query)
        );
    }, [items, searchQuery]);
    const totals = useMemo(() => {
        const total = items.length;
        const watched = items.filter((item) => item.watched).length;
        const unwatched = total - watched;
        const ratings = items
            .map((item) => item.myRating)
            .filter((rating): rating is number => typeof rating === "number");
        const averageRating = ratings.length
            ? ratings.reduce((acc, r) => acc + r, 0) / ratings.length
            : null;
        const totalRuntimeMinutes = items.reduce((acc, item) => {
            const runtime = parseRuntimeMinutes((item as { runtime?: string }).runtime);
            return acc + (runtime ?? 0);
        }, 0);

        const totalRuntimeHours = totalRuntimeMinutes / 60;
        const moviesCount = items.filter((item) => item.type === "movie").length;
        const seriesCount = items.filter((item) => item.type === "series").length;

        return {
            total,
            watched,
            unwatched,
            averageRating,
            totalRuntimeHours,
            moviesCount,
            seriesCount,
        };
    }, [items]);


    return (
        <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3 }}>
                <Stack spacing={2} mb={2}>
                    <Typography variant="h5" fontWeight={800}>
                        My wishlist ({totals.total})
                    </Typography>
                    <Stack spacing={2}>
                        {watchlist.list.isLoading && <CircularProgress size={20} />}
                        {watchlist.list.isError && (
                            <Typography color="error">Error fetching data</Typography>
                        )}

                        {!watchlist.list.isLoading && (<WatchlistStatistics totals={totals} />)}
                    </Stack>
                </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3 }}>
                <Stack spacing={2}>
                    <Typography variant="h6" fontWeight={700}>
                        Filter section
                    </Typography>
                    <Stack spacing={2}>
                        <WatchlistFilter
                            initialValue={filters}
                            onChange={setFilters}
                        />
                    </Stack>
                </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3 }}>
                <Stack spacing={2}>
                    <Typography variant="h6" fontWeight={700}>
                        Watchlist items
                    </Typography>
                    {!watchlist.list.isLoading && items.length === 0 && (
                        <Typography color="text.secondary">No items yet.</Typography>
                    )}
                    {items.length > 0 && (
                        <Stack spacing={2}>
                            <SearchBar
                                value={searchQuery}
                                onChangeDebounced={setSearchQuery}
                            />
                            {filteredItems.length === 0 ? (
                                <Typography color="text.secondary">
                                    No items match your search.
                                </Typography>
                            ) : (
                                <Stack spacing={2}>
                                    {filteredItems.map((item) => (
                                        <WatchlistItem key={item.imdbId} item={item} />
                                    ))}
                                </Stack>
                            )}
                        </Stack>
                    )}
                </Stack>
            </Paper>
        </Stack>
    );
}

export default WatchlistPage;
