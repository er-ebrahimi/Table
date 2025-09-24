import { Array2DForm } from "@/components/forms";
import { TableInputs } from "@/components/table";
import { ThemeToggle } from "@/components/theme-toggle";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";

export default function Home() {
  return (
    <div
      className="font-sans min-h-screen flex justify-center items-center px-4 py-4 pb-8 gap-6 sm:px-6 sm:gap-8 lg:p-8 relative"
      dir="rtl"
    >
      <BackgroundRippleEffect />
      <main className="flex flex-col gap-8 w-full max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start">
          <div className="text-center sm:text-right flex-1">
            <h1 className="mb-2 text-xl sm:text-2xl font-bold">
              یک n و m وارد کنید.
            </h1>
            <p className="text-muted-foreground text-sm">
              ابعاد آرایه را تعیین کنید و سپس جدول ورودی را پر کنید
            </p>
          </div>
          <div className="flex justify-center sm:justify-end">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex justify-center sm:justify-start">
          <Array2DForm />
        </div>

        <div className="w-full">
          <TableInputs />
        </div>
      </main>
    </div>
  );
}
