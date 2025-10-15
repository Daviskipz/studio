
"use server";

import { z } from "zod";
import { analyzeFeedbackSentiment } from "@/ai/flows/analyze-feedback-sentiment";

// Zod schema for validating feedback form data.
const feedbackSchema = z.object({
  message: z.string().min(10, "Message must be at least 10 characters long."),
  rating: z.coerce.number().min(1).max(5),
});

// Defines the shape of the state object for the feedback form action.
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

/**
 * Server Action to handle feedback form submissions.
 * It validates the form data, calls a Genkit flow to analyze sentiment,
 * and returns the result.
 * @param prevState - The previous state of the form.
 * @param formData - The submitted form data.
 * @returns {Promise<FormState>} The new state of the form.
 */
export async function submitFeedback(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  // Validate the form data against the Zod schema.
  const validatedFields = feedbackSchema.safeParse({
    message: formData.get("message"),
    rating: formData.get("rating"),
  });

  // If validation fails, return the errors to be displayed in the form.
  if (!validatedFields.success) {
    return {
      message: "Error: Invalid data.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    // In a real application, you would save the feedback to a database here.
    console.log("Feedback submitted:", validatedFields.data);

    // Call the Genkit AI flow to analyze the sentiment of the feedback message.
    const analysis = await analyzeFeedbackSentiment({ feedbackMessage: validatedFields.data.message });
    console.log("Sentiment analysis:", analysis);


    // Return a success message and the analysis result.
    return {
      message: "Thank you for your feedback!",
      analysis: analysis,
    };
  } catch (error) {
    console.error("Error submitting feedback:", error);
    // Return an error message if the submission fails.
    return {
      message: "Error: Could not submit feedback.",
    };
  }
}
