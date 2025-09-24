import { z } from "zod";

// Utility function to convert Farsi numbers to English numbers
const convertFarsiToEnglish = (str: string): string => {
  const farsiNumbers = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  const englishNumbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return str.replace(/[۰-۹]/g, (char) => {
    const index = farsiNumbers.indexOf(char);
    return index !== -1 ? englishNumbers[index] : char;
  });
};

// Schema for individual table cell validation
export const tableCellSchema = z
  .string()
  .min(1, "ورودی نمی‌تواند خالی باشد")
  .transform((val) => {
    const trimmed = val.trim();

    if (trimmed === "") {
      throw new Error("ورودی نمی‌تواند خالی باشد");
    }

    const converted = convertFarsiToEnglish(trimmed);
    const parsed = parseFloat(converted);

    if (isNaN(parsed)) {
      throw new Error("فرمت عددی معتبر نیست");
    }

    return parsed;
  });

// Schema for validating a single row
export const tableRowSchema = z.array(tableCellSchema);

// Schema for validating the entire table
export const tableDataSchema = z.array(tableRowSchema);

export type TableCellData = z.infer<typeof tableCellSchema>;
export type TableRowData = z.infer<typeof tableRowSchema>;
export type TableData = z.infer<typeof tableDataSchema>;
