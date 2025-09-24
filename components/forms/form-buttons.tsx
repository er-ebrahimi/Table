import React from "react";
import { Button } from "@/components/ui/button";

interface FormButtonsProps {
  isSubmitting: boolean;
  showClearButton: boolean;
  onClear: () => void;
}

// Single Responsibility Principle - only handles form buttons rendering
export function FormButtons({
  isSubmitting,
  showClearButton,
  onClear,
}: FormButtonsProps) {
  return (
    <div className="flex gap-2 w-full">
      <Button type="submit" disabled={isSubmitting} className="flex-1">
        {isSubmitting ? "در حال پردازش..." : "تایید"}
      </Button>
      {showClearButton && (
        <Button
          type="button"
          variant="outline"
          onClick={onClear}
          className="flex-1"
        >
          پاک کردن
        </Button>
      )}
    </div>
  );
}
