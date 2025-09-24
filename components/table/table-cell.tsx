import React from "react";
import { Input } from "@/components/ui/input";
import { TableCell as UITableCell } from "@/components/ui/table";

interface TableCellProps {
  rowIndex: number;
  colIndex: number;
  value: string;
  error: string;
  onChange: (row: number, col: number, value: string) => void;
}

// Single Responsibility Principle - only handles individual cell rendering
export function TableCell({
  rowIndex,
  colIndex,
  value,
  error,
  onChange,
}: TableCellProps) {
  const hasError = error && error !== "";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const numericValue = inputValue.replace(/[^0-9۰-۹.-]/g, "");
    const parts = numericValue.split(".");
    const filteredValue =
      parts.length > 2
        ? parts[0] + "." + parts.slice(1).join("")
        : numericValue;
    const finalValue = filteredValue.replace(/(?!^)-/g, "");

    onChange(rowIndex, colIndex, finalValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ([8, 9, 27, 13, 46, 35, 36, 37, 38, 39, 40].includes(e.keyCode)) {
      return;
    }
    if ((e.ctrlKey || e.metaKey) && [65, 67, 86, 88, 90].includes(e.keyCode)) {
      return;
    }
    if (!/[0-9۰-۹.-]/.test(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <UITableCell className="p-1 min-w-24 w-24">
      <div className="flex flex-col gap-1">
        <Input
          dir="ltr"
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className={`w-full text-center ${
            hasError ? "border-red-500 focus:border-red-500" : ""
          }`}
          placeholder={`[${rowIndex},${colIndex}]`}
          type="text"
          inputMode="numeric"
        />
        {hasError && (
          <span className="text-red-500 text-xs text-center">{error}</span>
        )}
      </div>
    </UITableCell>
  );
}
