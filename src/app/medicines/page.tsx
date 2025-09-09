import { MedicineSearch } from "./medicine-search";

export default function MedicinesPage() {
  return (
     <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="font-headline text-2xl font-semibold md:text-3xl">
          Medicine Database
        </h1>
        <p className="text-muted-foreground">
          Find detailed information about any medicine.
        </p>
        <MedicineSearch />
      </div>
    </main>
  );
}
