import { ZodError } from "zod";

// Utility functions for validation
export function getErrorMessage(error: unknown): string {
  if (error instanceof ZodError) {
    if (error.issues && error.issues.length > 0) {
      return error.issues[0].message;
    }
  } else if (error instanceof Error) {
    return error.message;
  }
  return "فرمت عددی معتبر نیست";
}

export function hasValidationErrors(errors: Record<string, string>): boolean {
  return Object.values(errors).some((error) => error !== "");
}

export function getErrorCount(errors: Record<string, string>): number {
  return Object.values(errors).filter((error) => error !== "").length;
}
