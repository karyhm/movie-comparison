import { Card, CardContent, Typography } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { CompareMovie } from "../../api/types";
import { toNumberOrNull } from "../../utils/metrics";

type Row = {
    title: string;
    imdbRating: number;
};

export default function CompareChart({ movies }: { movies: CompareMovie[] }) {
    if (!movies || movies.length < 2) return null;

    const data: Row[] = movies.map((movie) => ({
        title: movie.title || "Untitled",
        imdbRating: toNumberOrNull(movie.imdbRating) ?? 0,
    }));

    const colors = ["#2563eb", "#3b2a2aff", "#10b981", "#f59e0b", "#8b5cf6"];

    return (
        <Card>
            <CardContent>
                <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
                    IMDb rating comparison
                </Typography>

                <div style={{ width: "100%", height: 320 }}>
                    <ResponsiveContainer>
                        <BarChart data={data}>
                            <XAxis dataKey="title" interval={0} />
                            <YAxis domain={[0, 10]} />
                            <Tooltip />
                            <Bar dataKey="imdbRating" name="IMDb Rating">
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
