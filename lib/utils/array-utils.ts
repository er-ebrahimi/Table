// Utility functions for array operations
export function createEmptyMatrix(n: number, m: number): number[][] {
  return Array.from({ length: n }, () => Array(m).fill(0));
}

export function isValidMatrixDimensions(n: number, m: number): boolean {
  return n > 3 && m > 3 && n % 2 === 1 && m % 2 === 1;
}

export function getMatrixKey(row: number, col: number): string {
  return `${row}-${col}`;
}

export function parseMatrixKey(key: string): { row: number; col: number } {
  const [row, col] = key.split("-").map(Number);
  return { row, col };
}
