"use client";
import React from "react";
import { useArrayForm } from "@/lib/hooks/use-array-form";
import { FormField } from "./form-field";
import { FormButtons } from "./form-buttons";
import { SuccessMessage } from "./success-message";

export default function Array2DForm() {
  const {
    formData,
    errors,
    isSubmitting,
    isInitialized,
    n,
    m,
    handleInputChange,
    handleClearDimensions,
    handleSubmit,
  } = useArrayForm();

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 place-items-start flex-col"
    >
      <div className="flex flex-col gap-1 w-full">
        <FormField
          name="n"
          value={formData.n}
          placeholder="n (بیشتر از ۳ و فرد)"
          error={errors.n}
          onChange={handleInputChange}
        />

        <FormField
          name="m"
          value={formData.m}
          placeholder="m (بیشتر از ۳ و فرد)"
          error={errors.m}
          onChange={handleInputChange}
        />
      </div>

      <FormButtons
        isSubmitting={isSubmitting}
        showClearButton={isInitialized && !!n && !!m}
        onClear={handleClearDimensions}
      />

      <SuccessMessage n={n!} m={m!} show={isInitialized && !!n && !!m} />
    </form>
  );
}
