export interface TableData {
  [key: string]: string;
}

export interface TableErrors {
  [key: string]: string;
}

export interface TableDimensions {
  n: number;
  m: number;
}

export interface ValidationResult {
  isValid: boolean;
  errors: TableErrors;
}

export interface MatrixData {
  matrix: number[][];
  dimensions: TableDimensions;
}
