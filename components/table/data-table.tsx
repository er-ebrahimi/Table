import React from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell as UITableCell,
} from "@/components/ui/table";
import { TableData, TableErrors } from "@/lib/types/table-types";
import { TableCell } from "./table-cell";

interface DataTableProps {
  data: TableData;
  errors: TableErrors;
  n: number;
  m: number;
  onCellChange: (row: number, col: number, value: string) => void;
}

// Single Responsibility Principle - only handles table rendering
export function DataTable({
  data,
  errors,
  n,
  m,
  onCellChange,
}: DataTableProps) {
  return (
    <div className="border rounded-lg overflow-auto max-h-96 w-full">
      <div className="min-w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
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
            {Array.from({ length: n }, (_, rowIndex) => (
              <TableRow key={rowIndex}>
                <UITableCell className="text-center font-medium">
                  {rowIndex + 1}
                </UITableCell>
                {Array.from({ length: m }, (_, colIndex) => {
                  const key = `${rowIndex}-${colIndex}`;
                  return (
                    <TableCell
                      key={colIndex}
                      rowIndex={rowIndex}
                      colIndex={colIndex}
                      value={data[key] || ""}
                      error={errors[key] || ""}
                      onChange={onCellChange}
                    />
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
