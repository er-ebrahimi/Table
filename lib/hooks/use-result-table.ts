import { useMemo } from "react";
import { ResultTableService } from "../services/result-table-service";

interface UseResultTableProps {
  data: number[][];
  n: number;
  m: number;
  sortingStrategy?: string;
}

// Single Responsibility Principle - only manages result table state and operations
export function useResultTable({
  data,
  sortingStrategy = "alternating",
}: UseResultTableProps) {
  const resultTableService = useMemo(() => new ResultTableService(), []);

  const sortingPattern = useMemo(
    () => resultTableService.getSortingPatternDescription(sortingStrategy),
    [resultTableService, sortingStrategy]
  );

  const isEmpty = useMemo(() => !data || data.length === 0, [data]);

  return {
    sortingPattern,
    isEmpty,
    resultTableService,
  };
}
