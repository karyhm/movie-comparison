import {
    Card,
    CardContent,
    Typography,
    Stack,
} from "@mui/material";
import type { RecentComparison } from "../../api/types";

const ComparedItem = ({ comparison }: { comparison: RecentComparison }) => {
    const titles = comparison.titles?.length ? comparison.titles : ["N/A"];

    return (
        <Card variant="outlined">
            <CardContent>
                <Stack spacing={1}>
                    <Typography fontWeight={700}>
                        {titles?.join(" / ")}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {new Date(comparison.createdAt).toLocaleDateString()}
                    </Typography>
                </Stack>
            </CardContent>
        </Card>
    );
}

export default ComparedItem;
