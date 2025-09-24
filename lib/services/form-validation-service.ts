import { array2DSchema, type Array2DFormData } from "../validations";
import { ZodError } from "zod";

// Interface Segregation Principle - focused interface for form validation
export interface IFormValidationService {
  validateFormData(data: { n: string; m: string }): {
    isValid: boolean;
    data?: Array2DFormData;
    errors: { n?: string; m?: string };
  };
  validateField(field: "n" | "m", value: string): boolean;
}

// Single Responsibility Principle - only handles form validation logic
export class FormValidationService implements IFormValidationService {
  validateFormData(data: { n: string; m: string }): {
    isValid: boolean;
    data?: Array2DFormData;
    errors: { n?: string; m?: string };
  } {
    const errors: { n?: string; m?: string } = {};

    try {
      const validatedData = array2DSchema.parse(data);
      return {
        isValid: true,
        data: validatedData,
        errors: {},
      };
    } catch (error) {
      if (error instanceof ZodError) {
        error.issues.forEach((issue) => {
          if (issue.path[0] === "n") {
            errors.n = issue.message;
          } else if (issue.path[0] === "m") {
            errors.m = issue.message;
          }
        });
      }

      return {
        isValid: false,
        errors,
      };
    }
  }

  validateField(field: "n" | "m", value: string): boolean {
    try {
      if (field === "n") {
        array2DSchema.pick({ n: true }).parse({ n: value });
      } else {
        array2DSchema.pick({ m: true }).parse({ m: value });
      }
      return true;
    } catch {
      return false;
    }
  }
}
