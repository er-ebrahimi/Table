export interface IResultTableService {
  getSortingPatternDescription(strategyType: string): string;
  getRowSortingDirection(rowIndex: number): "ascending" | "descending";
}

export class ResultTableService implements IResultTableService {
  private sortingPatterns: Map<string, string> = new Map([
    ["alternating", "الگوی مرتب‌سازی: نزولی بعد صعودی و بعد دوباره نزولی"],
    ["ascending", "الگوی مرتب‌سازی: همه ردیف‌ها به صورت صعودی مرتب شده‌اند"],
    ["descending", "الگوی مرتب‌سازی: همه ردیف‌ها به صورت نزولی مرتب شده‌اند"],
  ]);

  getSortingPatternDescription(strategyType: string): string {
    return this.sortingPatterns.get(strategyType) || "الگوی مرتب‌سازی: نامشخص";
  }

  getRowSortingDirection(rowIndex: number): "ascending" | "descending" {
    return rowIndex % 2 === 0 ? "descending" : "ascending";
  }

  addSortingPattern(strategyType: string, description: string): void {
    this.sortingPatterns.set(strategyType, description);
  }
}
