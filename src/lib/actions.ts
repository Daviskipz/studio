"use server";

import { z } from "zod";
import { analyzeFeedbackSentiment } from "@/ai/flows/analyze-feedback-sentiment";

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

  const { message } = validatedFields.data;

  try {
    const analysis = await analyzeFeedbackSentiment({
      feedbackMessage: message,
    });
    
    // In a real app, you would save the feedback and analysis to a database here.
    console.log("Feedback submitted:", validatedFields.data);
    console.log("Sentiment analysis:", analysis);

    return {
      message: "Thank you for your feedback!",
      analysis,
    };
  } catch (error) {
    console.error("Error analyzing sentiment:", error);
    return {
      message: "Error: Could not submit feedback.",
    };
  }
}
