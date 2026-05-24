import { useTableController } from "../Table.controller";
import { useGetPreDesignedCaps, useDeletePreDesignedCap } from "@infrastructure/apis/api-management";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { usePaginationController } from "../Pagination.controller";

export const usePreDesignedCapTableController = () => {
    const queryClient = useQueryClient();
    const { page, pageSize, setPagination, setPage } = usePaginationController();
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        const handle = setTimeout(() => {
            setSearch(searchInput.trim());
            setPage(1);
        }, 300);
        return () => clearTimeout(handle);
    }, [searchInput, setPage]);

    const { data, isError, isLoading, queryKey } = useGetPreDesignedCaps(page, pageSize, search);
    const { mutateAsync: remove } = useDeletePreDesignedCap();

    const tryReload = useCallback(
        () => queryClient.invalidateQueries({ queryKey: [queryKey], type: "all" }),
        [queryClient, queryKey]
    );

    const tableController = useTableController(setPagination, data?.response?.pageSize);

    const onSearchChange = useCallback((value: string) => setSearchInput(value), []);

    return {
        ...tableController,
        tryReload,
        pagedData: data?.response,
        isError,
        isLoading,
        remove,
        searchInput,
        onSearchChange
    };
};
