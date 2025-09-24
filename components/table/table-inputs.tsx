"use client";
import React from "react";
import { useArrayDimensionsStore } from "@/lib/stores";
import { useTableManagement } from "@/lib/hooks/use-table-management";
import ClientOnly from "@/components/client-only";
import { ResultTable } from "./";
import { TableHeader } from "./table-header";
import { ValidationErrors } from "./validation-errors";
import { DataTable } from "./data-table";

// Single Responsibility Principle - only handles component composition and rendering
export default function TableInputs() {
  const { n, m, isInitialized } = useArrayDimensionsStore();
  const {
    tableData,
    tableErrors,
    isSubmitting,
    sortedData,
    showResult,
    handleInputChange,
    handleSubmit,
    clearTable,
    toggleResult,
  } = useTableManagement();

  if (!isInitialized || !n || !m) {
    return (
      <div className="w-full p-6 text-center text-muted-foreground">
        <p>ابتدا ابعاد آرایه را در فرم بالا تعیین کنید</p>
      </div>
    );
  }

  return (
    <ClientOnly
      fallback={
        <div className="w-full p-6 text-center text-muted-foreground">
          <p>در حال بارگذاری جدول...</p>
        </div>
      }
    >
      <div className="w-full space-y-4">
        <TableHeader
          n={n}
          m={m}
          isSubmitting={isSubmitting}
          showResult={showResult}
          onSubmit={handleSubmit}
          onClear={clearTable}
          onToggleResult={toggleResult}
        />

        <ValidationErrors errors={tableErrors} />

        <DataTable
          data={tableData}
          errors={tableErrors}
          n={n}
          m={m}
          onCellChange={handleInputChange}
        />
      </div>

      {showResult && sortedData.length > 0 && (
        <div className="mt-8">
          <ResultTable
            data={sortedData}
            n={n}
            m={m}
            sortingStrategy="alternating"
          />
        </div>
      )}
    </ClientOnly>
  );
}
