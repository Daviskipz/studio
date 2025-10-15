
"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { mockCollectionRequests, mockUser } from "@/lib/data";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CollectionRequest } from "@/lib/types";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const pickupSchema = z.object({
  material: z.enum(["plastic", "paper", "glass", "metal", "other"]),
  otherMaterial: z.string().optional(),
  quantity: z.enum(["small", "medium", "large"]).optional(),
  date: z.date({
    required_error: "A pickup date is required.",
  }),
  timeSlot: z.enum(["morning", "afternoon"]),
  address: z.string().min(5, "Address seems too short."),
  pickupLocation: z.enum(["curbside", "porch", "alley", "other"]),
  otherLocation: z.string().optional(),
  specialInstructions: z.string().optional(),
});

type PickupFormValues = z.infer<typeof pickupSchema>;

export default function PickupRequestFormPage() {
  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const requestId = params.id as string;
  const isNew = requestId === "new";

  const [request, setRequest] = useState<CollectionRequest | undefined>(undefined);

  const form = useForm<PickupFormValues>({
    resolver: zodResolver(pickupSchema),
    defaultValues: {
      material: "plastic",
      quantity: "small",
      address: mockUser.address,
      pickupLocation: "curbside",
      timeSlot: "morning",
    },
  });

  const { watch } = form;
  const watchMaterial = watch("material");
  const watchPickupLocation = watch("pickupLocation");

  useEffect(() => {
    if (!isNew) {
      const existingRequest = mockCollectionRequests.find((r) => r.id === requestId);
      if (existingRequest) {
        setRequest(existingRequest);
        form.reset({
          material: existingRequest.material,
          quantity: "medium", // This is mock data, would be on request in real app
          date: existingRequest.scheduledFor,
          timeSlot: "morning", // This is mock data
          address: existingRequest.location ? mockUser.address : "", // This is mock data
          pickupLocation: "curbside", // This is mock data
          specialInstructions: "", // This is mock data
        });
      }
    }
  }, [isNew, requestId, form.reset]);

  function onSubmit(values: PickupFormValues) {
    console.log(values);
    toast({
      title: isNew ? "Pickup Scheduled" : "Pickup Updated",
      description: `Your recycling pickup has been ${
        isNew ? "scheduled" : "updated"
      } successfully.`,
    });
    router.push("/recycling");
  }

  const pageTitle = isNew
    ? "Schedule New Pickup"
    : `Modify Pickup: ${request?.material ? request.material.charAt(0).toUpperCase() + request.material.slice(1) : ''} - ${request?.scheduledFor ? format(request.scheduledFor, 'MMM d, yyyy') : ''}`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{pageTitle}</CardTitle>
        <CardDescription>
          {isNew
            ? "Fill out the form to schedule a new recycling pickup."
            : "Update the details for your existing pickup request."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Pickup Details Section */}
            <fieldset className="space-y-4">
              <legend className="text-lg font-medium">Pickup Details</legend>
              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="material"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Material</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select material type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="plastic">Plastic</SelectItem>
                          <SelectItem value="paper">Paper/Cardboard</SelectItem>
                          <SelectItem value="glass">Glass</SelectItem>
                          <SelectItem value="metal">Metals (Cans)</SelectItem>
                          <SelectItem value="other">Mixed/Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {watchMaterial === "other" && (
                  <FormField
                    control={form.control}
                    name="otherMaterial"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Specify Material</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Electronics" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                 <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quantity/Volume (Optional)</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select quantity"/>
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="small">Small (1-2 bags/bins)</SelectItem>
                          <SelectItem value="medium">Medium (3-4 bags/bins)</SelectItem>
                          <SelectItem value="large">Large (5+ bags/bins)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Pickup Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date < new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="timeSlot"
                  render={({ field }) => (
                    <FormItem>
                        <FormLabel>Time Slot</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a time slot" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="morning">8:00 AM - 12:00 PM</SelectItem>
                                <SelectItem value="afternoon">1:00 PM - 5:00 PM</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </fieldset>

            {/* Location & Instructions Section */}
            <fieldset className="space-y-4">
              <legend className="text-lg font-medium">Location & Instructions</legend>
               <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Input placeholder="123 Main St, Anytown" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="pickupLocation"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Specific Pickup Location</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select pickup location" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="curbside">Curbside</SelectItem>
                                    <SelectItem value="porch">Front Porch</SelectItem>
                                    <SelectItem value="alley">Back Alley</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                             <FormMessage />
                        </FormItem>
                    )}
                    />
                {watchPickupLocation === "other" && (
                    <FormField
                    control={form.control}
                    name="otherLocation"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Specify Location</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Side of garage" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                    />
                )}
              </div>
               <FormField
                control={form.control}
                name="specialInstructions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Special Instructions (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Gate code is 1234"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </fieldset>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                {isNew ? "Cancel" : "Keep Current Schedule"}
              </Button>
              <Button type="submit">
                {isNew ? "Submit Schedule" : "Update Schedule"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
