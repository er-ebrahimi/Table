"use client";
import React from "react";
import ClientOnly from "@/components/client-only";
import { ResultTableHeader } from "./result-table-header";
import { ResultTableData } from "./result-table-data";
import { useResultTable } from "@/lib/hooks/use-result-table";

interface ResultTableProps {
  data: number[][];
  n: number;
  m: number;
  sortingStrategy?: string;
}

// Single Responsibility Principle - only handles component composition and high-level logic
export default function ResultTable({
  data,
  n,
  m,
  sortingStrategy = "alternating",
}: ResultTableProps) {
  const { sortingPattern, isEmpty } = useResultTable({
    data,
    n,
    m,
    sortingStrategy,
  });

  if (isEmpty) {
    return null;
  }

  return (
    <ClientOnly
      fallback={
        <div className="w-full p-6 text-center text-muted-foreground">
          <p>در حال پردازش نتایج...</p>
        </div>
      }
    >
      <div className="w-full space-y-4">
        <ResultTableHeader n={n} m={m} sortingPattern={sortingPattern} />

        <ResultTableData data={data} m={m} />
      </div>
    </ClientOnly>
  );
}
