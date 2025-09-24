import Array2DForm from "@/utils/array-2D-form";
import TableInputs from "@/utils/table-inputs";

export default function Home() {
  return (
    <div
      className="font-sans min-h-screen p-4 pb-8 gap-8 sm:p-6 lg:p-8"
      dir="rtl"
    >
      <main className="flex flex-col gap-8 w-full max-w-7xl mx-auto">
        <div className="text-center sm:text-right">
          <h1 className="mb-2 text-2xl font-bold">یک n و m وارد کنید.</h1>
          <p className="text-gray-600 text-sm">
            ابعاد آرایه را تعیین کنید و سپس جدول ورودی را پر کنید
          </p>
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
