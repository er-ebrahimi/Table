import { useState, useEffect, useCallback, useMemo } from "react";
import { useArrayDimensionsStore } from "../stores";
import { TableValidator } from "../services/table-validator";
import { TableProcessor } from "../services/table-processor";
import { TableStateManager } from "../services/table-state-manager";
import { TableData, TableErrors } from "../types/table-types";
import { toast } from "sonner";

// Single Responsibility Principle - only manages table state and operations
export function useTableManagement() {
  const { n, m, isInitialized } = useArrayDimensionsStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sortedData, setSortedData] = useState<number[][]>([]);
  const [showResult, setShowResult] = useState(false);

  // Dependency Inversion Principle - depends on abstractions
  const validator = useMemo(() => new TableValidator(), []);
  const processor = useMemo(() => new TableProcessor(), []);
  const stateManager = useMemo(
    () => new TableStateManager(validator),
    [validator]
  );

  const [tableData, setTableData] = useState<TableData>({});
  const [tableErrors, setTableErrors] = useState<TableErrors>({});

  // Initialize table when dimensions change
  useEffect(() => {
    if (isInitialized && n && m) {
      stateManager.initializeTable({ n, m });
      setTableData(stateManager.getTableData());
      setTableErrors(stateManager.getTableErrors());
      setSortedData([]);
      setShowResult(false);
    }
  }, [isInitialized, n, m, stateManager]);

  const handleInputChange = useCallback(
    (row: number, col: number, value: string) => {
      stateManager.updateCell(row, col, value);
      setTableData(stateManager.getTableData());
      setTableErrors(stateManager.getTableErrors());
    },
    [stateManager]
  );

  const handleSubmit = useCallback(async () => {
    if (!isInitialized || !n || !m) {
      toast.error("ابتدا ابعاد آرایه را تعیین کنید");
      return;
    }

    setIsSubmitting(true);

    try {
      const validationResult = validator.validateTable(tableData, { n, m });
      setTableErrors(validationResult.errors);

      if (!validationResult.isValid) {
        toast.error("لطفاً تمام ورودی‌ها را با اعداد معتبر پر کنید");
        return;
      }

      const matrixData = processor.processTableData(tableData, { n, m });
      const sortedMatrix = processor.sortMatrix(matrixData.matrix);

      setSortedData(sortedMatrix);
      setShowResult(true);

      toast.success("داده‌های جدول با موفقیت ثبت و مرتب شد!", {
        description: `جدول ${n} × ${m} ذخیره و مرتب شد`,
        duration: 4000,
      });
    } catch {
      toast.error("خطا در ذخیره داده‌های جدول");
    } finally {
      setIsSubmitting(false);
    }
  }, [isInitialized, n, m, tableData, validator, processor]);

  const clearTable = useCallback(() => {
    stateManager.clearTable();
    setTableData(stateManager.getTableData());
    setTableErrors(stateManager.getTableErrors());
    setSortedData([]);
    setShowResult(false);
    toast.info("جدول پاک شد");
  }, [stateManager]);

  const toggleResult = useCallback(() => {
    setShowResult((prev) => !prev);
  }, []);

  return {
    tableData,
    tableErrors,
    isSubmitting,
    sortedData,
    showResult,
    handleInputChange,
    handleSubmit,
    clearTable,
    toggleResult,
  };
}
