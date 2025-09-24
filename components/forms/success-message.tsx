import React from "react";

interface SuccessMessageProps {
  n: number;
  m: number;
  show: boolean;
}

// Single Responsibility Principle - only handles success message display
export function SuccessMessage({ n, m, show }: SuccessMessageProps) {
  if (!show) return null;

  return (
    <div className="w-full p-3 bg-green-50 border border-green-200 rounded-md">
      <p className="text-sm text-green-800">
        <strong>مقادیر ذخیره شده:</strong> n = {n}, m = {m}
      </p>
    </div>
  );
}
