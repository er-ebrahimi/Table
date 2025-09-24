import { ITableProcessor } from "../interfaces/table-interfaces";
import { TableData, MatrixData, TableDimensions } from "../types/table-types";
import { tableCellSchema } from "../validations";
import { TableSortingStrategyFactory } from "./sorting-strategies";

// Single Responsibility Principle - only handles data processing
export class TableProcessor implements ITableProcessor {
  private sortingStrategy =
    TableSortingStrategyFactory.createStrategy("alternating");

  processTableData(data: TableData, dimensions: TableDimensions): MatrixData {
    const matrix: number[][] = [];

    for (let i = 0; i < dimensions.n; i++) {
      const row: number[] = [];
      for (let j = 0; j < dimensions.m; j++) {
        const key = `${i}-${j}`;
        const value = data[key] || "";
        const parsed = tableCellSchema.parse(value);
        row.push(parsed);
      }
      matrix.push(row);
    }

    return {
      matrix,
      dimensions,
    };
  }

  sortMatrix(matrix: number[][]): number[][] {
    return this.sortingStrategy.sort(matrix);
  }

  // Dependency Inversion Principle - can change sorting strategy
  setSortingStrategy(strategyType: string): void {
    this.sortingStrategy =
      TableSortingStrategyFactory.createStrategy(strategyType);
  }
}
