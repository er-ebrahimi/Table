import React from "react";

interface ResultTableHeaderProps {
  n: number;
  m: number;
  sortingPattern: string;
}

// Single Responsibility Principle - only handles result table header display
export function ResultTableHeader({
  n,
  m,
  sortingPattern,
}: ResultTableHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold">
          جدول نتیجه (مرتب شده) ({n} × {m})
        </h3>
        <p className="text-xs text-muted-foreground">{sortingPattern}</p>
      </div>
    </div>
  );
}
