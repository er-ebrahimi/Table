import { ITableSortingStrategy } from "../interfaces/table-interfaces";

// Open/Closed Principle - easily extensible sorting strategies
export class AlternatingSortStrategy implements ITableSortingStrategy {
  sort(matrix: number[][]): number[][] {
    return matrix.map((row, index) => {
      const sortedRow = [...row];
      if (index % 2 === 0) {
        return sortedRow.sort((a, b) => b - a); // Descending (0, 2, 4, ...)
      } else {
        return sortedRow.sort((a, b) => a - b); // Ascending (1, 3, 5, ...)
      }
    });
  }
}

export class AscendingSortStrategy implements ITableSortingStrategy {
  sort(matrix: number[][]): number[][] {
    return matrix.map((row) => [...row].sort((a, b) => a - b));
  }
}

export class DescendingSortStrategy implements ITableSortingStrategy {
  sort(matrix: number[][]): number[][] {
    return matrix.map((row) => [...row].sort((a, b) => b - a));
  }
}

// Factory Pattern for creating strategies
export class TableSortingStrategyFactory {
  private static strategies: Map<string, ITableSortingStrategy> = new Map([
    ["alternating", new AlternatingSortStrategy()],
    ["ascending", new AscendingSortStrategy()],
    ["descending", new DescendingSortStrategy()],
  ]);

  static createStrategy(strategyType: string): ITableSortingStrategy {
    const strategy = this.strategies.get(strategyType);
    if (!strategy) {
      throw new Error(`Unknown sorting strategy: ${strategyType}`);
    }
    return strategy;
  }

  static getAvailableStrategies(): string[] {
    return Array.from(this.strategies.keys());
  }
}
