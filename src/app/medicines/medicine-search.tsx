"use client";

import { useActionState } from "react";
import { Pill } from "lucide-react";
import { searchMedicine } from "./actions";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { SubmitButton } from "@/components/ui/submit-button";

const initialState = {
  data: null,
  error: null,
};

export function MedicineSearch() {
  const [state, formAction] = useActionState(searchMedicine, initialState);

  return (
    <div className="space-y-6">
      <form action={formAction} className="flex items-center gap-2">
        <div className="relative flex-grow">
          <Pill className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            name="medicineName"
            placeholder="Search for medicines, e.g., Paracetamol"
            className="pl-10"
            required
          />
        </div>
        <SubmitButton />
      </form>

      {state?.error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state?.data && (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">{state.data.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Composition</h3>
              <p className="text-muted-foreground">{state.data.composition}</p>
            </div>
             <div>
              <h3 className="font-semibold">Popular Indian Brands</h3>
              <ul className="list-disc list-inside text-muted-foreground">
                {state.data.popular_brands_india.map(brand => (
                    <li key={brand.name}>{brand.name} - {brand.price_inr}</li>
                ))}
              </ul>
            </div>
             <div>
              <h3 className="font-semibold">Usage Timings</h3>
               <ul className="list-disc list-inside text-muted-foreground">
                {state.data.usage_timings.map((timing, i) => <li key={i}>{timing}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Warnings</h3>
               <ul className="list-disc list-inside text-muted-foreground">
                {state.data.warnings.map((warning, i) => <li key={i}>{warning}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Interactions</h3>
              <ul className="list-disc list-inside text-muted-foreground">
                {state.data.interactions.map((interaction, i) => <li key={i}>{interaction}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Expiry</h3>
               <p className="text-muted-foreground">{state.data.expiry || 'Not specified'}</p>
            </div>
             <div>
              <h3 className="font-semibold">Additional Info</h3>
               <ul className="list-disc list-inside text-muted-foreground">
                {state.data.additional_info.map((info, i) => <li key={i}>{info}</li>)}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
