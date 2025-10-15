"use server";

import { z } from "zod";

const feedbackSchema = z.object({
  message: z.string().min(10, "Message must be at least 10 characters long."),
  rating: z.coerce.number().min(1).max(5),
});

export type FormState = {
  message: string;
  errors?: {
    message?: string[];
    rating?: string[];
  };
  analysis?: {
    sentiment: "positive" | "negative" | "neutral";
    confidence: number;
  };
};

export async function submitFeedback(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = feedbackSchema.safeParse({
    message: formData.get("message"),
    rating: formData.get("rating"),
  });

  if (!validatedFields.success) {
    return {
      message: "Error: Invalid data.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    // In a real app, you would save the feedback to a database here.
    console.log("Feedback submitted:", validatedFields.data);

    return {
      message: "Thank you for your feedback!",
    };
  } catch (error) {
    console.error("Error submitting feedback:", error);
    return {
      message: "Error: Could not submit feedback.",
    };
  }
}
