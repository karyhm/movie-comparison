import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addToWatchlist, deleteWatchlist, getWatchlist, patchWatchlist } from "../api/endpoints";

export function useWatchlist(params?: { filter?: string; watched?: boolean; sort?: string; order?: "asc" | "desc"; type?: string }) {
    const qc = useQueryClient();

    const list = useQuery({
        queryKey: ["watchlist", params],
        queryFn: () => getWatchlist(params),
    });

    const add = useMutation({
        mutationFn: addToWatchlist,
        onSuccess: () => qc.invalidateQueries({ queryKey: ["watchlist"] }),
    });

    const patch = useMutation({
        mutationFn: ({ imdbId, patch }: { imdbId: string; patch: { myRating?: number | null; watched?: boolean } }) =>
            patchWatchlist(imdbId, patch),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["watchlist"] }),
    });

    const remove = useMutation({
        mutationFn: (imdbId: string) => deleteWatchlist(imdbId),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["watchlist"] }),
    });

    return { list, add, patch, remove };
}
