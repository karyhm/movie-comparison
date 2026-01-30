import {
    Box,
    Chip,
    Divider,
    LinearProgress,
    Stack,
    Typography,
} from "@mui/material";

interface IWatchlistStatisticsProps {
    totals: {
        total: number;
        watched: number;
        unwatched: number;
        averageRating: number | null;
        totalRuntimeHours: number | null;
        moviesCount: number;
        seriesCount: number;
    };
}

const WatchlistStatistics = (props: IWatchlistStatisticsProps) => {
    const { totals } = props;

    const watchedPercent = totals.total
        ? Math.round((totals.watched / totals.total) * 100)
        : 0;
    return (
        <>
            <Stack spacing={1}>
                <Typography fontWeight={600}>Watched progress</Typography>
                <LinearProgress variant="determinate" value={watchedPercent} />
                <Typography variant="caption" color="text.secondary">
                    {totals.watched} watched / {totals.unwatched} unwatched / {totals.total} total
                </Typography>
            </Stack>

            <Divider />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Box>
                    <Typography variant="caption" color="text.secondary">
                        Total items
                    </Typography>
                    <Typography fontWeight={700}>{totals.total}</Typography>
                </Box>
                <Box>
                    <Typography variant="caption" color="text.secondary">
                        Average rating
                    </Typography>
                    <Typography fontWeight={700}>
                        {totals.averageRating ? totals.averageRating.toFixed(1) : "N/A"}
                    </Typography>
                </Box>
                <Box>
                    <Typography variant="caption" color="text.secondary">
                        Total runtime (hrs)
                    </Typography>
                    <Typography fontWeight={700}>
                        {totals.totalRuntimeHours ? totals.totalRuntimeHours.toFixed(1) : "N/A"}
                    </Typography>
                </Box>
            </Stack>

            <Divider />

            <Stack direction="row" spacing={1}>
                <Chip label={`Movies: ${totals.moviesCount}`} />
                <Chip label={`Series: ${totals.seriesCount}`} />
            </Stack>
        </>

    );
};

export default WatchlistStatistics;