import { useMutation } from "@tanstack/react-query";
import { compareMovies } from "../api/endpoints";

export function useCompare() {
    return useMutation({
        mutationFn: (imdbIds: string[]) => compareMovies(imdbIds),
    });
}
