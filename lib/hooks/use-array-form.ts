import { useState, useEffect, useCallback, useMemo } from "react";
import { useArrayDimensionsStore } from "../stores";
import { FormValidationService } from "../services/form-validation-service";
import { FormSubmissionService } from "../services/form-submission-service";
import { toast } from "sonner";

// Single Responsibility Principle - only manages form state and operations
export function useArrayForm() {
  const { n, m, setDimensions, clearDimensions, isInitialized } =
    useArrayDimensionsStore();

  const [errors, setErrors] = useState<{ n?: string; m?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ n: "", m: "" });

  // Dependency Inversion Principle - depends on abstractions
  const validationService = useMemo(() => new FormValidationService(), []);
  const submissionService = useMemo(
    () => new FormSubmissionService(validationService),
    [validationService]
  );

  // Initialize form data when dimensions change
  useEffect(() => {
    if (isInitialized && n && m) {
      setFormData({ n: n.toString(), m: m.toString() });
    }
  }, [isInitialized, n, m]);

  const handleInputChange = useCallback(
    (field: "n" | "m", value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));

      // Clear field error when user starts typing
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    [errors]
  );

  const handleClearDimensions = useCallback(() => {
    clearDimensions();
    setFormData({ n: "", m: "" });
    setErrors({});
    toast.info("مقادیر ذخیره شده پاک شد", {
      description: "فرم به حالت اولیه بازگشت",
      duration: 3000,
    });
  }, [clearDimensions]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsSubmitting(true);
      setErrors({});

      try {
        const result = await submissionService.submitForm(
          formData,
          setDimensions
        );

        if (!result.success && result.errors) {
          setErrors(result.errors);
        }
      } catch {
        toast.error("خطای غیرمنتظره رخ داد");
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, submissionService, setDimensions]
  );

  return {
    formData,
    errors,
    isSubmitting,
    isInitialized,
    n,
    m,
    handleInputChange,
    handleClearDimensions,
    handleSubmit,
  };
}
