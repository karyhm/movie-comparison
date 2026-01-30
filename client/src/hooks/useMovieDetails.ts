import { useQuery } from "@tanstack/react-query";
import { getMovieDetails } from "../api/endpoints";

export function useMovieDetails(imdbId: string) {
    return useQuery({
        queryKey: ["movieDetails", imdbId],
        queryFn: () => getMovieDetails(imdbId),
        enabled: imdbId.trim().length > 0,
    });
}
