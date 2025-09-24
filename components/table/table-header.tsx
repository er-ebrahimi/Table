import React from "react";
import { Button } from "@/components/ui/button";

interface TableHeaderProps {
  n: number;
  m: number;
  isSubmitting: boolean;
  showResult: boolean;
  onSubmit: () => void;
  onClear: () => void;
  onToggleResult: () => void;
}

// Single Responsibility Principle - only handles table header UI
export function TableHeader({
  n,
  m,
  isSubmitting,
  showResult,
  onSubmit,
  onClear,
  onToggleResult,
}: TableHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-semibold">
          جدول ورودی ({n} × {m})
        </h3>
        {m > 8 && (
          <p className="text-xs text-muted-foreground">
            💡 جدول بزرگ است - برای مشاهده تمام ستون‌ها به راست بکشید
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-2">
        <Button
          onClick={onSubmit}
          disabled={isSubmitting}
          size="sm"
          className="w-full sm:w-auto"
        >
          {isSubmitting ? "در حال ذخیره..." : "ذخیره و مرتب کردن"}
        </Button>
        <div className="flex gap-2">
          <Button
            onClick={onClear}
            variant="outline"
            size="sm"
            className="flex-1 sm:flex-none"
          >
            پاک کردن
          </Button>
          {showResult && (
            <Button
              onClick={onToggleResult}
              variant="secondary"
              size="sm"
              className="flex-1 sm:flex-none"
            >
              {showResult ? "مخفی کردن نتیجه" : "نمایش نتیجه"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
