"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { array2DSchema, type Array2DFormData } from "@/lib/validations";
import { useArrayDimensionsStore } from "@/lib/stores";
import { toast } from "sonner";
import React, { useState, useEffect } from "react";

export default function Array2DForm() {
  const [errors, setErrors] = useState<{ n?: string; m?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ n: "", m: "" });

  const { n, m, setDimensions, clearDimensions, isInitialized } =
    useArrayDimensionsStore();

  // Initialize form with stored values
  useEffect(() => {
    if (isInitialized && n && m) {
      setFormData({ n: n.toString(), m: m.toString() });
    }
  }, [isInitialized, n, m]);

  const handleInputChange = (field: "n" | "m", value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleClearDimensions = () => {
    clearDimensions();
    setFormData({ n: "", m: "" });
    toast.info("مقادیر ذخیره شده پاک شد", {
      description: "فرم به حالت اولیه بازگشت",
      duration: 3000,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const rawData = {
      n: formData.n,
      m: formData.m,
    };

    try {
      const validatedData = array2DSchema.parse(rawData);

      // Save to Zustand store
      setDimensions(validatedData);

      // Show success toast
      toast.success("ابعاد آرایه با موفقیت ثبت شد!", {
        description: `n = ${validatedData.n}, m = ${validatedData.m}`,
        duration: 4000,
      });
    } catch (error) {
      if (error instanceof Error && "issues" in error) {
        const zodError = error as any;
        const fieldErrors: { n?: string; m?: string } = {};

        zodError.issues.forEach((issue: any) => {
          if (issue.path[0] === "n") {
            fieldErrors.n = issue.message;
          } else if (issue.path[0] === "m") {
            fieldErrors.m = issue.message;
          }
        });

        setErrors(fieldErrors);
        const errorMessages = Object.values(fieldErrors).filter(Boolean);
        if (errorMessages.length > 0) {
          toast.error("خطا در اعتبارسنجی", {
            description: errorMessages.join("، "),
            duration: 5000,
          });
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 place-items-start flex-col"
    >
      <div className="flex flex-col gap-1 w-full">
        <div className="flex flex-col gap-1">
          <Input
            type="text"
            placeholder="n (بیشتر از ۳ و فرد)"
            name="n"
            value={formData.n}
            onChange={(e) => handleInputChange("n", e.target.value)}
            className={errors.n ? "border-red-500" : ""}
          />
          {errors.n && <span className="text-red-500 text-sm">{errors.n}</span>}
        </div>

        <div className="flex flex-col gap-1">
          <Input
            type="text"
            placeholder="m (بیشتر از ۳ و فرد)"
            name="m"
            value={formData.m}
            onChange={(e) => handleInputChange("m", e.target.value)}
            className={errors.m ? "border-red-500" : ""}
          />
          {errors.m && <span className="text-red-500 text-sm">{errors.m}</span>}
        </div>
      </div>

      <div className="flex gap-2 w-full">
        <Button type="submit" disabled={isSubmitting} className="flex-1">
          {isSubmitting ? "در حال پردازش..." : "تایید"}
        </Button>
        {isInitialized && n && m && (
          <Button
            type="button"
            variant="outline"
            onClick={handleClearDimensions}
            className="flex-1"
          >
            پاک کردن
          </Button>
        )}
      </div>

      {isInitialized && n && m && (
        <div className="w-full p-3 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-800">
            <strong>مقادیر ذخیره شده:</strong> n = {n}, m = {m}
          </p>
        </div>
      )}
    </form>
  );
}
