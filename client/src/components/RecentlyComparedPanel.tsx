import { Link } from "react-router-dom";
import { useMemo } from "react";
import {
    Button,
    Stack,
    Typography,
    Paper,
    CircularProgress,
    Box,
    Grid
} from "@mui/material";

import type { RecentComparison } from "../api/types";
import { useRecentComparisons } from "../hooks/useRecentComparisons";
import ComparedItem from "./Comparisons/ComparedItem";

const RecentlyComparedPanel = () => {
    const recentComparisons = useRecentComparisons();
    const recentComparisionsResult = useMemo(() => (recentComparisons.data || []) as RecentComparison[], [recentComparisons.data]);

    return (
        <Paper variant="outlined" sx={{ p: 3 }}>
            <Stack spacing={2}>
                <Typography variant="h6" fontWeight={700}>
                    Recent Comparisons
                </Typography>
                {recentComparisons.isLoading && <CircularProgress size={20} />}
                {recentComparisons.isError ? (
                    <Typography color="error">Error fetching data</Typography>
                ) : (!recentComparisons.isLoading && recentComparisionsResult.length === 0 && (
                    <Typography color="text.secondary">
                        There's no recent comparisons.
                    </Typography>
                ))}
                {recentComparisionsResult.length > 0 && (
                    <Grid container spacing={2}>
                        {recentComparisionsResult.map((comparison) => (
                            <Grid size={2} key={comparison.id}>
                                <ComparedItem comparison={comparison} />
                            </Grid>
                        ))}
                    </Grid>
                )}
                <Box>
                    <Button variant="outlined" component={Link} to="/compare">
                        Compare
                    </Button>
                </Box>
            </Stack>
        </Paper>

    )
};

export default RecentlyComparedPanel;
