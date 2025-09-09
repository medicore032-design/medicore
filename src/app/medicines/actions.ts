"use server";
import { z } from "zod";
import { getMedicineInfo, MedicineInfoOutput } from "@/ai/flows/get-medicine-flow";

const schema = z.object({
  medicineName: z.string().min(2, {
    message: "Please enter a medicine name (at least 2 characters).",
  }),
});

export async function searchMedicine(
  prevState: any,
  formData: FormData
): Promise<{ data: MedicineInfoOutput | null; error: string | null }> {
  const validatedFields = schema.safeParse({
    medicineName: formData.get("medicineName"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.medicineName?.[0] || "Invalid input.",
      data: null,
    };
  }

  try {
    const result = await getMedicineInfo({
      name: validatedFields.data.medicineName,
    });
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
    return {
      error: `Failed to fetch medicine data: ${errorMessage}`,
      data: null,
    };
  }
}
