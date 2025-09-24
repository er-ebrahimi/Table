import React from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ResultTableRow } from "./result-table-row";

interface ResultTableDataProps {
  data: number[][];
  m: number;
}

// Single Responsibility Principle - only handles result table data rendering
export function ResultTableData({ data, m }: ResultTableDataProps) {
  return (
    <div className="border rounded-lg overflow-auto max-h-96 w-full">
      <div className="min-w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-gray-100 dark:scrollbar-track-gray-800">
        <Table className="min-w-full">
          <TableHeader>
            <TableRow>
              <TableHead className="w-12 text-center">ردیف</TableHead>
              {Array.from({ length: m }, (_, colIndex) => (
                <TableHead key={colIndex} className="text-center min-w-24 w-24">
                  ستون {colIndex + 1}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, rowIndex) => (
              <ResultTableRow key={rowIndex} row={row} rowIndex={rowIndex} />
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
