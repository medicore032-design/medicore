"use server";
import { z } from "zod";
import { getDiseaseInfo, DiseaseInfoOutput } from "@/ai/flows/get-disease-flow";

const schema = z.object({
  diseaseName: z.string().min(2, {
    message: "Please enter a disease name (at least 2 characters).",
  }),
});

export async function searchDisease(
  prevState: any,
  formData: FormData
): Promise<{ data: DiseaseInfoOutput | null; error: string | null }> {
  const validatedFields = schema.safeParse({
    diseaseName: formData.get("diseaseName"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.diseaseName?.[0] || "Invalid input.",
      data: null,
    };
  }

  try {
    const result = await getDiseaseInfo({
      name: validatedFields.data.diseaseName,
    });
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
    return {
      error: `Failed to fetch disease data: ${errorMessage}`,
      data: null,
    };
  }
}
