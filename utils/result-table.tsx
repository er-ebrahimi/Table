"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ClientOnly from "@/components/client-only";

interface ResultTableProps {
  data: number[][];
  n: number;
  m: number;
}

export default function ResultTable({ data, n, m }: ResultTableProps) {
  if (!data || data.length === 0) {
    return null;
  }

  return (
    <ClientOnly
      fallback={
        <div className="w-full p-6 text-center text-gray-500">
          <p>در حال پردازش نتایج...</p>
        </div>
      }
    >
      <div className="w-full space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg font-semibold">
              جدول نتیجه (مرتب شده) ({n} × {m})
            </h3>
            <p className="text-xs text-gray-500">
              الگوی مرتب‌سازی: ردیف ۱ (نزولی) → ردیف ۲ (صعودی) → ردیف ۳ (نزولی)
              → ...
            </p>
          </div>
        </div>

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
                {data.map((row, rowIndex) => {
                  const isDescending = rowIndex % 2 === 0;
                  return (
                    <TableRow
                      key={rowIndex}
                      className={isDescending ? "bg-blue-50" : "bg-green-50"}
                    >
                      <TableCell className="text-center font-medium">
                        <div className="flex flex-col items-center gap-1">
                          <span>{rowIndex + 1}</span>
                          <span className="text-xs text-gray-500">
                            {isDescending ? "↓ نزولی" : "↑ صعودی"}
                          </span>
                        </div>
                      </TableCell>
                      {row.map((cell, colIndex) => (
                        <TableCell
                          key={colIndex}
                          className="text-center min-w-24 w-24 p-2"
                        >
                          {cell}
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </ClientOnly>
  );
}
