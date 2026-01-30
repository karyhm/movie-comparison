import { useQuery } from "@tanstack/react-query";
import { getRecentComparisons } from "../api/endpoints";

export function useRecentComparisons() {
    return useQuery({
        queryKey: ["recentComparisons"],
        queryFn: () => getRecentComparisons(),
    });
}
