import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Array2DFormData } from "@/lib/validations";

interface ArrayDimensionsState {
  n: number | null;
  m: number | null;
  setDimensions: (data: Array2DFormData) => void;
  clearDimensions: () => void;
  isInitialized: boolean;
}

export const useArrayDimensionsStore = create<ArrayDimensionsState>()(
  persist(
    (set) => ({
      n: null,
      m: null,
      isInitialized: false,

      setDimensions: (data: Array2DFormData) => {
        set({
          n: data.n,
          m: data.m,
          isInitialized: true,
        });
      },

      clearDimensions: () => {
        set({
          n: null,
          m: null,
          isInitialized: false,
        });
      },
    }),
    {
      name: "array-dimensions-storage", // unique name for localStorage key
      partialize: (state) => ({
        n: state.n,
        m: state.m,
        isInitialized: state.isInitialized,
      }),
    }
  )
);
