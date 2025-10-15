
"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { submitFeedback, type FormState } from "@/lib/actions";
import { Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { mockFeedback } from "@/lib/data";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

// Defines the initial state for the feedback form.
const initialState: FormState = {
  message: "",
};

// A submit button that shows a "pending" state while the form is submitting.
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit Feedback"}
    </Button>
  );
}

/**
 * FeedbackPage component for submitting and viewing feedback.
 * It includes a form for new feedback and a history of past submissions.
 */
export default function FeedbackPage() {
  // `useActionState` is a React Hook that allows you to update state based on the result of a form action.
  const [state, formAction] = useActionState(submitFeedback, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  // Effect to show a toast message on form submission success or error.
  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: "Success!",
        description: state.message,
      });
      // Reset the form on successful submission.
      if (formRef.current) {
        formRef.current.reset();
      }
    } else if (state.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Feedback submission form */}
      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle>Submit Feedback</CardTitle>
          <CardDescription>
            Let us know how we're doing. Your feedback helps us improve.
          </CardDescription>
        </CardHeader>
        <form action={formAction} ref={formRef}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell us about your experience..."
                rows={5}
                required
              />
              {state.errors?.message && (
                <p className="text-sm text-destructive">{state.errors.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Rating</Label>
              <RadioGroup
                name="rating"
                defaultValue="5"
                className="flex"
                required
              >
                {[1, 2, 3, 4, 5].map((rating) => (
                  <div key={rating} className="flex items-center space-x-2">
                    <RadioGroupItem value={String(rating)} id={`r${rating}`} />
                    <Label htmlFor={`r${rating}`} className="flex items-center">
                      {rating} <Star className="ml-1 h-4 w-4 text-yellow-400 fill-yellow-400" />
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              {state.errors?.rating && (
                <p className="text-sm text-destructive">{state.errors.rating}</p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {/* Display of past feedback submissions */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Your Feedback History</CardTitle>
          <CardDescription>
            View all the feedback you've submitted in the past.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {mockFeedback.map((fb) => (
                <div key={fb.id} className="border p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-2">
                                {/* Renders the star rating */}
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-4 w-4 ${i < fb.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}/>
                                ))}
                            </div>
                            <p className="mt-2 text-sm text-foreground">{fb.message}</p>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                            <p className="text-xs text-muted-foreground">{format(new Date(fb.submittedAt), "MMM d, yyyy")}</p>
                            {fb.sentiment && <Badge variant={fb.sentiment === 'positive' ? 'default' : fb.sentiment === 'negative' ? 'destructive' : 'secondary'} className="capitalize mt-1">{fb.sentiment}</Badge>}
                        </div>
                    </div>
                </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
