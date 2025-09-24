import { ITableStateManager } from "../interfaces/table-interfaces";
import { TableData, TableErrors, TableDimensions } from "../types/table-types";
import { ITableValidator } from "../interfaces/table-interfaces";

// Single Responsibility Principle - only manages table state
export class TableStateManager implements ITableStateManager {
  private tableData: TableData = {};
  private tableErrors: TableErrors = {};
  private validator: ITableValidator;

  constructor(validator: ITableValidator) {
    this.validator = validator;
  }

  initializeTable(dimensions: TableDimensions): void {
    const initialData: TableData = {};
    const initialErrors: TableErrors = {};

    for (let i = 0; i < dimensions.n; i++) {
      for (let j = 0; j < dimensions.m; j++) {
        const key = `${i}-${j}`;
        initialData[key] = "";
        initialErrors[key] = "";
      }
    }

    this.tableData = initialData;
    this.tableErrors = initialErrors;
  }

  updateCell(row: number, col: number, value: string): void {
    const key = `${row}-${col}`;
    this.tableData = {
      ...this.tableData,
      [key]: value,
    };

    // Validate the cell and update errors
    if (this.validator.validateCell(value)) {
      this.tableErrors = {
        ...this.tableErrors,
        [key]: "",
      };
    } else {
      this.tableErrors = {
        ...this.tableErrors,
        [key]: "فرمت عددی معتبر نیست",
      };
    }
  }

  clearTable(): void {
    const clearedData: TableData = {};
    const clearedErrors: TableErrors = {};

    Object.keys(this.tableData).forEach((key) => {
      clearedData[key] = "";
      clearedErrors[key] = "";
    });

    this.tableData = clearedData;
    this.tableErrors = clearedErrors;
  }

  getTableData(): TableData {
    return { ...this.tableData };
  }

  getTableErrors(): TableErrors {
    return { ...this.tableErrors };
  }
}
