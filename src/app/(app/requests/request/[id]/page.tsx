
"use client";

import { useForm } from "react-hook-form";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { mockCollectionRequests, mockUser } from "@/lib/data";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CollectionRequest } from "@/lib/types";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

// List of available recycling materials.
const materials = ["plastic", "paper", "glass", "metal", "other"] as const;

/**
 * Defines the validation schema for the form using Zod.
 * It includes conditional validation based on the `type` of request.
 */
const requestSchema = z.object({
    type: z.enum(["waste", "recycling"]),
    urgency: z.enum(["standard", "overflowing", "bulk"]).optional(),
    binLocation: z.string().optional(),
    materials: z.array(z.string()).optional(),
    quantity: z.enum(["small", "medium", "large"]).optional(),
    date: z.date({
      required_error: "A pickup date is required.",
    }),
    timeSlot: z.enum(["morning", "afternoon"]),
    address: z.string().min(5, "Address seems too short."),
    specialInstructions: z.string().optional(),
  })
  .refine((data) => {
      // 'urgency' is required only for 'waste' pickups.
      if (data.type === "waste") {
        return !!data.urgency;
      }
      return true;
    }, { message: "Urgency is required for waste pickup", path: ["urgency"] })
  .refine((data) => {
    // At least one material must be selected for 'recycling' pickups.
    if (data.type === "recycling") {
      return data.materials && data.materials.length > 0;
    }
    return true;
  }, { message: "At least one material must be selected for recycling", path: ["materials"] });

type RequestFormValues = z.infer<typeof requestSchema>;

/**
 * A dynamic form for scheduling waste and recycling service requests.
 * It adapts its fields based on the selected service type and can be used for
 * creating, viewing, or editing requests.
 */
export default function ServiceRequestFormPage() {
  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const requestId = params.id as string;
  // Determine form mode based on URL parameters.
  const isNew = requestId === "new";
  const isViewMode = searchParams.get("view") === "true";
  const defaultType = searchParams.get("type") as "waste" | "recycling" | undefined;

  // Find the original request if in edit/view mode
  const request = isNew ? undefined : mockCollectionRequests.find((r) => r.id === requestId);

  const form = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: isNew 
      ? {
          type: defaultType || "waste",
          address: mockUser.address,
          timeSlot: "morning",
          urgency: "standard",
          materials: [],
          quantity: "small",
        }
      : request ? {
          type: request.type,
          urgency: request.urgency,
          materials: request.materials,
          quantity: request.quantity,
          date: request.scheduledFor ? new Date(request.scheduledFor) : new Date(),
          timeSlot: "morning", // This would come from the existing request in a real app
          address: mockUser.address, // This would come from the existing request
          specialInstructions: "", // This would come from the existing request
      } : undefined,
    // The entire form is disabled if in view mode.
    disabled: isViewMode,
  });

  const { watch, reset } = form;
  // Watch for changes in the 'type' field to conditionally render other fields.
  const watchType = watch("type");

  /**
   * Effect to populate form data if editing or viewing an existing request.
   * It runs when the component mounts or when the `requestId` changes.
   */
  useEffect(() => {
    if (!isNew && requestId) {
      const existingRequest = mockCollectionRequests.find((r) => r.id === requestId);
      if (existingRequest) {
        // Reset the form with data from the existing request.
        reset({
          type: existingRequest.type,
          urgency: existingRequest.urgency,
          materials: existingRequest.materials,
          quantity: existingRequest.quantity,
          date: existingRequest.scheduledFor ? new Date(existingRequest.scheduledFor) : new Date(),
          timeSlot: "morning", // This would come from the existing request in a real app
          address: mockUser.address, // This would come from the existing request
          specialInstructions: "", // This would come from the existing request
        });
      }
    }
  }, [isNew, requestId]);

  /**
   * Handles form submission, logs the data, and navigates back to the appropriate list.
   * @param {RequestFormValues} values - The validated data from the form.
   */
  function onSubmit(values: RequestFormValues) {
    console.log(values);
    toast({
      title: isNew ? "Service Request Submitted" : "Request Updated",
      description: `Your request has been ${
        isNew ? "scheduled" : "updated"
      } successfully.`,
    });
    router.push(watchType === 'recycling' ? "/recycling" : "/requests");
  }

  // Dynamically set page title and description based on the mode.
  const pageTitle = isViewMode
    ? `View Request: #${request?.id.substring(0, 7)}`
    : isNew
    ? "Schedule New Service"
    : `Modify Request: #${request?.id.substring(0, 7)}`;
    
  const pageDescription = isViewMode
    ? "Read-only summary of your service request."
    : isNew
    ? "Fill out the form to schedule a new waste or recycling pickup."
    : "Update the details for your existing service request.";

  return (
    <Card>
      <CardHeader>
        <CardTitle>{pageTitle}</CardTitle>
        <CardDescription>{pageDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Service Details Section */}
            <fieldset className="space-y-4">
              <legend className="text-lg font-medium">Service Details</legend>
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Service Type</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      disabled={field.disabled || !isNew}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="waste">General Waste Emptying</SelectItem>
                        <SelectItem value="recycling">Recycling Pickup</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Conditional fields for 'waste' pickup */}
              {watchType === 'waste' && (
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="urgency"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Urgency/Reason</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value} disabled={field.disabled}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a reason" />
                            </Trigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="standard">Standard Full</SelectItem>
                            <SelectItem value="overflowing">Overfilled/Overflowing</SelectItem>
                            <SelectItem value="bulk">Moving Out/Bulk Waste</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="binLocation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Bin Location</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value} disabled={field.disabled}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select bin location" />
                            </Trigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="curbside">Standard Curb Position</SelectItem>
                            <SelectItem value="specific">Specific Location (describe below)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
              
              {/* Conditional fields for 'recycling' pickup */}
              {watchType === 'recycling' && (
                <>
                  <FormField
                    control={form.control}
                    name="materials"
                    render={() => (
                      <FormItem>
                        <FormLabel>Material(s) Selection</FormLabel>
                        <div className="flex flex-wrap gap-4">
                          {materials.map((item) => (
                            <FormField
                              key={item}
                              control={form.control}
                              name="materials"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={item}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(item)}
                                        disabled={form.formState.disabled}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...(field.value || []), item])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== item
                                                )
                                              )
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal capitalize">
                                      {item === 'paper' ? 'Paper/Cardboard' : item}
                                    </FormLabel>
                                  </FormItem>
                                )
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Quantity (Optional)</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value} disabled={field.disabled}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select quantity"/>
                            </Trigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="small">1 Bin/Bag</SelectItem>
                            <SelectItem value="medium">2-3 Items</SelectItem>
                            <SelectItem value="large">Bulk Load</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

            </fieldset>

            {/* Scheduling and Location Section */}
            <fieldset className="space-y-4">
              <legend className="text-lg font-medium">Scheduling & Location</legend>
              <div className="grid md:grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Scheduled Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              disabled={field.disabled}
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
                              date < new Date(new Date().setHours(0,0,0,0))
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
                        <FormLabel>Time Window</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value} disabled={field.disabled}>
                            <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a time window" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="morning">Morning (8:00 AM - 12:00 PM)</SelectItem>
                                <SelectItem value="afternoon">Afternoon (1:00 PM - 5:00 PM)</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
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
               <FormField
                control={form.control}
                name="specialInstructions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Special Instructions (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Bin is behind the gate, code is 1234."
                        {...field}
                      />
                    </FormControl>
                     <FormDescription>
                        Please provide any details that will help our team.
                     </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </fieldset>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
               {!isViewMode && (
                <Button type="submit">
                    {isNew ? "Submit Request" : "Update Request"}
                </Button>
               )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
