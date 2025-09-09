"use client";

import { useActionState } from "react";
import { Biohazard } from "lucide-react";
import { searchDisease } from "./actions";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { SubmitButton } from "@/components/ui/submit-button";

const initialState = {
  data: null,
  error: null,
};

export function DiseaseSearch() {
  const [state, formAction] = useActionState(searchDisease, initialState);

  return (
    <div className="space-y-6">
      <form action={formAction} className="flex items-center gap-2">
        <div className="relative flex-grow">
          <Biohazard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            name="diseaseName"
            placeholder="Search for diseases, e.g., COVID-19"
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
              <h3 className="font-semibold">Description</h3>
              <p className="text-muted-foreground">{state.data.description}</p>
            </div>
             <div>
              <h3 className="font-semibold">Diagnostic Tests</h3>
              <p className="text-muted-foreground">{state.data.tests}</p>
            </div>
             <div>
              <h3 className="font-semibold">Precautions</h3>
              <p className="text-muted-foreground">{state.data.precautions}</p>
            </div>
            <div>
              <h3 className="font-semibold">Recommended Drugs</h3>
              <p className="text-muted-foreground">{state.data.recommended_drugs}</p>
            </div>
             <div>
              <h3 className="font-semibold">Safe Levels</h3>
              <p className="text-muted-foreground">{state.data.safe_levels}</p>
            </div>
             <div>
              <h3 className="font-semibold">Danger Levels</h3>
              <p className="text-muted-foreground">{state.data.danger_levels}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
