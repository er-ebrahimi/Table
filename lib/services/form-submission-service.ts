import { toast } from "sonner";
import { IFormValidationService } from "./form-validation-service";
import { Array2DFormData } from "../validations";

// Interface Segregation Principle - focused interface for form submission
export interface IFormSubmissionService {
  submitForm(
    data: { n: string; m: string },
    onSuccess: (data: Array2DFormData) => void
  ): Promise<{ success: boolean; errors?: { n?: string; m?: string } }>;
}

// Single Responsibility Principle - only handles form submission logic
export class FormSubmissionService implements IFormSubmissionService {
  constructor(private validationService: IFormValidationService) {}

  async submitForm(
    data: { n: string; m: string },
    onSuccess: (data: Array2DFormData) => void
  ): Promise<{ success: boolean; errors?: { n?: string; m?: string } }> {
    const validationResult = this.validationService.validateFormData(data);

    if (!validationResult.isValid) {
      const errorMessages = Object.values(validationResult.errors).filter(
        Boolean
      );
      if (errorMessages.length > 0) {
        toast.error("خطا در اعتبارسنجی", {
          description: errorMessages.join("، "),
          duration: 5000,
        });
      }
      return { success: false, errors: validationResult.errors };
    }

    try {
      onSuccess(validationResult.data!);
      toast.success("ابعاد آرایه با موفقیت ثبت شد!", {
        description: `n = ${validationResult.data!.n}, m = ${
          validationResult.data!.m
        }`,
        duration: 4000,
      });
      return { success: true };
    } catch {
      toast.error("خطا در ذخیره داده‌ها");
      return { success: false };
    }
  }
}
