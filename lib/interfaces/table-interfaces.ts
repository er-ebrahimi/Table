import {
  TableData,
  TableErrors,
  ValidationResult,
  MatrixData,
  TableDimensions,
} from "../types/table-types";

// Interface Segregation Principle - focused interfaces
export interface ITableValidator {
  validateCell(value: string): boolean;
  validateTable(data: TableData, dimensions: TableDimensions): ValidationResult;
  getErrorMessage(error: unknown): string;
}

export interface ITableProcessor {
  processTableData(data: TableData, dimensions: TableDimensions): MatrixData;
  sortMatrix(matrix: number[][]): number[][];
}

export interface ITableStateManager {
  initializeTable(dimensions: TableDimensions): void;
  updateCell(row: number, col: number, value: string): void;
  clearTable(): void;
  getTableData(): TableData;
  getTableErrors(): TableErrors;
}

export interface ITableSortingStrategy {
  sort(matrix: number[][]): number[][];
}

// Open/Closed Principle - extensible interface
export interface ITableSortingStrategyFactory {
  createStrategy(strategyType: string): ITableSortingStrategy;
}
