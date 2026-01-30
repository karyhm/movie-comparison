import {
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Stack,
} from "@mui/material";
import { useEffect, useState } from "react";
import type { WatchlistFilterValue } from "../../api/types";

interface IWatchlistFilterProps {
    initialValue?: WatchlistFilterValue;
    onChange: (value: WatchlistFilterValue) => void;
}

const WatchlistFilter = (props: IWatchlistFilterProps) => {
    const { initialValue, onChange } = props;
    const [type, setType] = useState(initialValue?.type || "all");
    const [status, setStatus] = useState(initialValue?.status || "all");
    const [priority, setPriority] = useState(initialValue?.priority || "all");
    const [sort, setSort] = useState(initialValue?.sort || "dateAddedDesc");

    useEffect(() => {
        onChange({ type, status, priority, sort });
    }, [type, status, priority, sort, onChange]);

    return (
        <Stack spacing={2}>
            <Stack spacing={2}>
                <FormControl fullWidth>
                    <InputLabel id="type-filter-label">Type</InputLabel>
                    <Select
                        labelId="type-filter-label"
                        label="Type"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                    >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="movie">Movies only</MenuItem>
                        <MenuItem value="series">Series only</MenuItem>
                        <MenuItem value="episode">Episodes only</MenuItem>
                    </Select>
                </FormControl>
                <FormControl fullWidth>
                    <InputLabel id="status-filter-label">Status</InputLabel>
                    <Select
                        labelId="status-filter-label"
                        label="Status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="watched">Watched</MenuItem>
                        <MenuItem value="unwatched">Unwatched</MenuItem>
                    </Select>
                </FormControl>
            </Stack>

            <Stack spacing={2}>
                <FormControl fullWidth>
                    <InputLabel id="priority-filter-label">Priority</InputLabel>
                    <Select
                        labelId="priority-filter-label"
                        label="Priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="high">High priority</MenuItem>
                        <MenuItem value="medium">Medium priority</MenuItem>
                        <MenuItem value="low">Low priority</MenuItem>
                    </Select>
                </FormControl>
                <FormControl fullWidth>
                    <InputLabel id="sort-option-label">Sort</InputLabel>
                    <Select
                        labelId="sort-option-label"
                        label="Sort"
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <MenuItem value="dateAddedDesc">Date Added (newest first)</MenuItem>
                        <MenuItem value="dateAddedAsc">Date Added (oldest first)</MenuItem>
                        <MenuItem value="titleAsc">Title (A-Z)</MenuItem>
                        <MenuItem value="titleDesc">Title (Z-A)</MenuItem>
                        <MenuItem value="yearDesc">Year (newest first)</MenuItem>
                        <MenuItem value="yearAsc">Year (oldest first)</MenuItem>
                        <MenuItem value="ratingDesc">Rating (highest first)</MenuItem>
                        <MenuItem value="ratingAsc">Rating (lowest first)</MenuItem>
                    </Select>
                </FormControl>
            </Stack>

        </Stack>
    );
};

export default WatchlistFilter;
