import { ITableValidator } from "../interfaces/table-interfaces";
import {
  TableData,
  TableErrors,
  ValidationResult,
  TableDimensions,
} from "../types/table-types";
import { tableCellSchema } from "../validations";
import { ZodError } from "zod";

// Single Responsibility Principle - only handles validation
export class TableValidator implements ITableValidator {
  validateCell(value: string): boolean {
    try {
      tableCellSchema.parse(value);
      return true;
    } catch {
      return false;
    }
  }

  validateTable(
    data: TableData,
    dimensions: TableDimensions
  ): ValidationResult {
    const errors: TableErrors = {};
    let hasErrors = false;

    for (let i = 0; i < dimensions.n; i++) {
      for (let j = 0; j < dimensions.m; j++) {
        const key = `${i}-${j}`;
        const value = data[key] || "";

        try {
          tableCellSchema.parse(value);
          errors[key] = "";
        } catch (error) {
          errors[key] = this.getErrorMessage(error);
          hasErrors = true;
        }
      }
    }

    return {
      isValid: !hasErrors,
      errors,
    };
  }

  getErrorMessage(error: unknown): string {
    if (error instanceof ZodError) {
      if (error.issues && error.issues.length > 0) {
        return error.issues[0].message;
      }
    } else if (error instanceof Error) {
      return error.message;
    }
    return "فرمت عددی معتبر نیست";
  }
}
