import { useQuery } from "@tanstack/react-query";
import { searchMovies } from "../api/endpoints";

export function useSearchMovies(params: { s: string; type?: string; y?: string; page?: number }) {
    return useQuery({
        queryKey: ["search", params],
        queryFn: () => searchMovies(params),
        enabled: params.s.trim().length > 0,
    });
}
