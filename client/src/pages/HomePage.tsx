import { Stack } from "@mui/material";

import SearchPanel from "../components/Search";
import RecentlyComparedPanel from "../components/RecentlyComparedPanel";
import WatchlistPanel from "../components/WatchlistPanel";

const HomePage = () => {
    return (
        <Stack spacing={3}>
            <SearchPanel />
            <WatchlistPanel />
            <RecentlyComparedPanel />
        </Stack>
    );
}

export default HomePage;
