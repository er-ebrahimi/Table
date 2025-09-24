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

// Custom Zod transform to handle both Farsi and English numbers
const numberString = z.string().transform((val) => {
  const converted = convertFarsiToEnglish(val);
  const parsed = parseInt(converted, 10);
  if (isNaN(parsed)) {
    throw new Error("فرمت عددی معتبر نیست");
  }
  return parsed;
});

// Schema for array 2D form validation
export const array2DSchema = z.object({
  n: numberString
    .refine((val) => val >= 3, {
      message: "n باید بیشتر از ۳ یا مساوی باشد",
    })
    .refine((val) => val % 2 === 1, {
      message: "n باید عدد فرد باشد",
    }),
  m: numberString
    .refine((val) => val >= 3, {
      message: "m باید بیشتر از ۳ یا مساوی باشد",
    })
    .refine((val) => val % 2 === 1, {
      message: "m باید عدد فرد باشد",
    }),
});

export type Array2DFormData = z.infer<typeof array2DSchema>;
