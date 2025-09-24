import React from "react";
import { TableErrors } from "@/lib/types/table-types";

interface ValidationErrorsProps {
  errors: TableErrors;
}

// Single Responsibility Principle - only handles validation error display
export function ValidationErrors({ errors }: ValidationErrorsProps) {
  const errorCount = Object.values(errors).filter(
    (error) => error !== ""
  ).length;

  if (errorCount === 0) {
    return null;
  }

  return (
    <div className="p-3 bg-red-50 border border-red-200 rounded-md">
      <p className="text-sm text-red-800">
        <strong>خطاهای اعتبارسنجی:</strong> {errorCount} ورودی نامعتبر وجود دارد
        (همه ورودی‌ها باید عدد معتبر باشند)
      </p>
    </div>
  );
}
