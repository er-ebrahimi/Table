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
          <h3 className="text-lg font-semibold">
            جدول نتیجه (مرتب شده) ({n} × {m})
          </h3>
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
                {data.map((row, rowIndex) => (
                  <TableRow key={rowIndex}>
                    <TableCell className="text-center font-medium">
                      {rowIndex + 1}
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
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </ClientOnly>
  );
}
