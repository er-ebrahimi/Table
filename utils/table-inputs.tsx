"use client";
import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useArrayDimensionsStore } from "@/lib/stores";
import { tableCellSchema, type TableCellData } from "@/lib/validations";
import { toast } from "sonner";
import ClientOnly from "@/components/client-only";
import ResultTable from "./result-table";

interface TableData {
  [key: string]: string;
}

interface TableErrors {
  [key: string]: string;
}

export default function TableInputs() {
  const { n, m, isInitialized } = useArrayDimensionsStore();
  const [tableData, setTableData] = useState<TableData>({});
  const [tableErrors, setTableErrors] = useState<TableErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sortedData, setSortedData] = useState<number[][]>([]);
  const [showResult, setShowResult] = useState(false);

  // Helper function to extract error message from Zod error
  const getErrorMessage = (error: unknown): string => {
    if (error && typeof error === "object" && "issues" in error) {
      const zodError = error as any;
      if (zodError.issues && zodError.issues.length > 0) {
        return zodError.issues[0].message;
      }
    } else if (error instanceof Error) {
      return error.message;
    }
    return "فرمت عددی معتبر نیست";
  };

  // Function to sort rows alternately (descending, ascending, descending, ...)
  const sortRowsAlternately = (matrix: number[][]): number[][] => {
    return matrix.map((row, index) => {
      // Even indices (0, 2, 4, ...) sort descending
      // Odd indices (1, 3, 5, ...) sort ascending
      if (index % 2 === 0) {
        return [...row].sort((a, b) => b - a); // Descending
      } else {
        return [...row].sort((a, b) => a - b); // Ascending
      }
    });
  };

  // Initialize table data when dimensions are available
  useEffect(() => {
    if (isInitialized && n && m) {
      const initialData: TableData = {};
      const initialErrors: TableErrors = {};
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
          initialData[`${i}-${j}`] = "";
          initialErrors[`${i}-${j}`] = "";
        }
      }
      setTableData(initialData);
      setTableErrors(initialErrors);
    }
  }, [isInitialized, n, m]);

  const handleInputChange = (row: number, col: number, value: string) => {
    const key = `${row}-${col}`;

    // Update the input value
    setTableData((prev) => ({
      ...prev,
      [key]: value,
    }));

    // Validate the input
    try {
      tableCellSchema.parse(value);
      // Clear error if validation passes
      setTableErrors((prev) => ({
        ...prev,
        [key]: "",
      }));
    } catch (error) {
      // Set error if validation fails
      const errorMessage = getErrorMessage(error);
      setTableErrors((prev) => ({
        ...prev,
        [key]: errorMessage,
      }));
    }
  };

  const handleSubmit = async () => {
    if (!isInitialized || !n || !m) {
      toast.error("ابتدا ابعاد آرایه را تعیین کنید");
      return;
    }

    setIsSubmitting(true);

    try {
      // Validate all inputs first
      const validationErrors: TableErrors = {};
      let hasErrors = false;

      for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
          const key = `${i}-${j}`;
          const value = tableData[key] || "";

          try {
            tableCellSchema.parse(value);
            validationErrors[key] = "";
          } catch (error) {
            const errorMessage = getErrorMessage(error);
            validationErrors[key] = errorMessage;
            hasErrors = true;
          }
        }
      }

      setTableErrors(validationErrors);

      if (hasErrors) {
        toast.error("لطفاً تمام ورودی‌ها را با اعداد معتبر پر کنید");
        return;
      }

      // Convert table data to 2D array with parsed numbers
      const matrix: number[][] = [];
      for (let i = 0; i < n; i++) {
        const row: number[] = [];
        for (let j = 0; j < m; j++) {
          const key = `${i}-${j}`;
          const value = tableData[key] || "";
          const parsed = tableCellSchema.parse(value);
          row.push(parsed);
        }
        matrix.push(row);
      }

      console.log("Table data:", matrix);

      // Sort the matrix alternately
      const sortedMatrix = sortRowsAlternately(matrix);
      setSortedData(sortedMatrix);
      setShowResult(true);

      toast.success("داده‌های جدول با موفقیت ثبت و مرتب شد!", {
        description: `جدول ${n} × ${m} ذخیره و مرتب شد`,
        duration: 4000,
      });
    } catch (error) {
      toast.error("خطا در ذخیره داده‌های جدول");
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearTable = () => {
    const clearedData: TableData = {};
    const clearedErrors: TableErrors = {};
    for (let i = 0; i < n!; i++) {
      for (let j = 0; j < m!; j++) {
        clearedData[`${i}-${j}`] = "";
        clearedErrors[`${i}-${j}`] = "";
      }
    }
    setTableData(clearedData);
    setTableErrors(clearedErrors);
    setSortedData([]);
    setShowResult(false);
    toast.info("جدول پاک شد");
  };

  if (!isInitialized || !n || !m) {
    return (
      <div className="w-full p-6 text-center text-gray-500">
        <p>ابتدا ابعاد آرایه را در فرم بالا تعیین کنید</p>
      </div>
    );
  }

  return (
    <ClientOnly
      fallback={
        <div className="w-full p-6 text-center text-gray-500">
          <p>در حال بارگذاری جدول...</p>
        </div>
      }
    >
      <div className="w-full space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold">
              جدول ورودی ({n} × {m})
            </h3>
            {m > 8 && (
              <p className="text-xs text-gray-500">
                💡 جدول بزرگ است - برای مشاهده تمام ستون‌ها به راست بکشید
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSubmit} disabled={isSubmitting} size="sm">
              {isSubmitting ? "در حال ذخیره..." : "ذخیره و مرتب کردن"}
            </Button>
            <Button onClick={clearTable} variant="outline" size="sm">
              پاک کردن
            </Button>
            {showResult && (
              <Button
                onClick={() => setShowResult(!showResult)}
                variant="secondary"
                size="sm"
              >
                {showResult ? "مخفی کردن نتیجه" : "نمایش نتیجه"}
              </Button>
            )}
          </div>
        </div>

        {/* Validation Summary */}
        {(() => {
          const errorCount = Object.values(tableErrors).filter(
            (error) => error !== ""
          ).length;
          if (errorCount > 0) {
            return (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-800">
                  <strong>خطاهای اعتبارسنجی:</strong> {errorCount} ورودی نامعتبر
                  وجود دارد (همه ورودی‌ها باید عدد معتبر باشند)
                </p>
              </div>
            );
          }
          return null;
        })()}

        <div className="border rounded-lg overflow-auto max-h-96 w-full">
          <div className="min-w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            <Table className="min-w-full">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12 text-center">ردیف</TableHead>
                  {Array.from({ length: m }, (_, colIndex) => (
                    <TableHead
                      key={colIndex}
                      className="text-center min-w-24 w-24"
                    >
                      ستون {colIndex + 1}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: n }, (_, rowIndex) => (
                  <TableRow key={rowIndex}>
                    <TableCell className="text-center font-medium">
                      {rowIndex + 1}
                    </TableCell>
                    {Array.from({ length: m }, (_, colIndex) => {
                      const key = `${rowIndex}-${colIndex}`;
                      const hasError =
                        tableErrors[key] && tableErrors[key] !== "";

                      return (
                        <TableCell key={colIndex} className="p-1 min-w-24 w-24">
                          <div className="flex flex-col gap-1">
                            <Input
                              value={tableData[key] || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  rowIndex,
                                  colIndex,
                                  e.target.value
                                )
                              }
                              className={`w-full text-center ${
                                hasError
                                  ? "border-red-500 focus:border-red-500"
                                  : ""
                              }`}
                              placeholder={`[${rowIndex},${colIndex}]`}
                            />
                            {hasError && (
                              <span className="text-red-500 text-xs text-center">
                                {tableErrors[key]}
                              </span>
                            )}
                          </div>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      {/* Result Table */}
      {showResult && sortedData.length > 0 && (
        <div className="mt-8">
          <ResultTable data={sortedData} n={n!} m={m!} />
        </div>
      )}
    </ClientOnly>
  );
}
