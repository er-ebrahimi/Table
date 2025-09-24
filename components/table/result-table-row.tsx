import React from "react";
import { TableRow, TableCell as UITableCell } from "@/components/ui/table";

interface ResultTableRowProps {
  row: number[];
  rowIndex: number;
}

// Single Responsibility Principle - only handles individual result row rendering
export function ResultTableRow({ row, rowIndex }: ResultTableRowProps) {
  const isDescending = rowIndex % 2 === 0;

  return (
    <TableRow
      className={`${
        isDescending
          ? "bg-primary/5 dark:bg-primary/10 border-l-2 border-l-primary/30 dark:border-l-primary/50"
          : "bg-secondary/5 dark:bg-secondary/10 border-l-2 border-l-secondary/30 dark:border-l-secondary/50"
      } hover:bg-muted/50 dark:hover:bg-muted/20 transition-colors`}
    >
      <UITableCell className="text-center font-medium">
        <div className="flex flex-col items-center gap-1">
          <span>{rowIndex + 1}</span>
          <span className="text-xs text-muted-foreground">
            {isDescending ? "↓ نزولی" : "↑ صعودی"}
          </span>
        </div>
      </UITableCell>
      {row.map((cell, colIndex) => (
        <UITableCell
          key={colIndex}
          className="text-center min-w-24 w-24 p-2"
          dir="ltr"
        >
          {cell}
        </UITableCell>
      ))}
    </TableRow>
  );
}
