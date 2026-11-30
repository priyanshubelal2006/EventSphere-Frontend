import { useMemo } from "react";
import { useSearchParams } from "react-router";

export function useEventFilters() {
    const [searchParams, setSearchParams] = useSearchParams();

    const isPaidParam = searchParams.get("isPaid");
    const filters = useMemo(() => {
        return {
            format: searchParams.get("format") || "",
            isPaid:
                isPaidParam === "true" ? true : isPaidParam === "false" ? false : "",
            category: searchParams.get("category") || "",
            search: searchParams.get("search") || "",
            city: searchParams.get("city") || "All",
            sort: searchParams.get("sort") || "startDate",
            order: searchParams.get("order") || "asc",
            startDate: searchParams.get("startDate") || null,
            endDate: searchParams.get("endDate") || null,
        };
    }, [searchParams]);

    function updateParams(updates) {
        const params = new URLSearchParams(searchParams);
        Object.entries(updates).forEach(([key, val]) => {
            if (val !== undefined && val !== "" && val !== null) {
                params.set(key, String(val));
            } else {
                params.delete(key);
            }
        });
        setSearchParams(params);
    }

    function apiQueryString() {
        const params = new URLSearchParams(searchParams);

        return params.toString();
    }

    const hasActiveFilters = useMemo(() => {
        return Boolean(filters.search ||
            filters.category ||
            filters.city !== "All") ||
            filters.isPaid !== "" ||
            filters.order !== "asc" ||
            filters.sort !== "startDate" ||
            filters.format ||
            filters.startDate ||
            filters.endDate
    }, [filters]);

    function resetFilters() {
        setSearchParams(new URLSearchParams());
    }

    return {
        apiQueryString,
        updateParams,
        searchParams,
        filters,
        hasActiveFilters,
        resetFilters
    };
}