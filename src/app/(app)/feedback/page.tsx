"use client";

import { useFormState, useFormStatus } from "react-dom";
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
import { Star, Frown, Smile, Meh } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { mockFeedback } from "@/lib/data";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

const initialState: FormState = {
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit Feedback"}
    </Button>
  );
}

function SentimentResult({ analysis }: { analysis: FormState["analysis"] }) {
    if (!analysis) return null;

    const sentimentIcon = () => {
        switch (analysis.sentiment) {
            case "positive": return <Smile className="h-5 w-5 text-green-500" />;
            case "negative": return <Frown className="h-5 w-5 text-red-500" />;
            default: return <Meh className="h-5 w-5 text-yellow-500" />;
        }
    }

    return (
        <Alert>
            <AlertTitle className="flex items-center gap-2">
                {sentimentIcon()}
                Sentiment Analysis Result
            </AlertTitle>
            <AlertDescription>
                <p>Our AI has determined the sentiment of your feedback is <span className="font-semibold capitalize">{analysis.sentiment}</span> with a confidence of {Math.round(analysis.confidence * 100)}%.</p>
                <p className="text-xs text-muted-foreground mt-2">This helps us quickly categorize and address feedback. Thank you!</p>
            </AlertDescription>
        </Alert>
    )
}

export default function FeedbackPage() {
  const [state, formAction] = useFormState(submitFeedback, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: "Success!",
        description: state.message,
      });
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
            {state.analysis && <SentimentResult analysis={state.analysis} />}
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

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
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-4 w-4 ${i < fb.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}/>
                                ))}
                            </div>
                            <p className="mt-2 text-sm text-foreground">{fb.message}</p>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                            <p className="text-xs text-muted-foreground">{format(fb.submittedAt, "MMM d, yyyy")}</p>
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
