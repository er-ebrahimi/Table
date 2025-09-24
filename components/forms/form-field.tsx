import React from "react";
import { Input } from "@/components/ui/input";

interface FormFieldProps {
  name: "n" | "m";
  value: string;
  placeholder: string;
  error?: string;
  onChange: (field: "n" | "m", value: string) => void;
}

// Single Responsibility Principle - only handles individual form field rendering
export function FormField({
  name,
  value,
  placeholder,
  error,
  onChange,
}: FormFieldProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const numericValue = inputValue.replace(/[^0-9۰-۹.-]/g, "");
    const parts = numericValue.split(".");
    const filteredValue =
      parts.length > 2
        ? parts[0] + "." + parts.slice(1).join("")
        : numericValue;
    const finalValue = filteredValue.replace(/(?!^)-/g, "");

    onChange(name, finalValue);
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
    <div className="flex flex-col gap-1">
      <Input
        type="text"
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        className={error ? "border-red-500" : ""}
        inputMode="numeric"
      />
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
}
