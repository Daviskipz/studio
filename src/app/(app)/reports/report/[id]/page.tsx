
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
import { useToast } from "@/hooks/use-toast";
import { mockIncidentReports, mockUser } from "@/lib/data";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { IncidentReport } from "@/lib/types";
import { Upload, X } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Schema for validating the report form data using Zod.
const reportSchema = z.object({
  type: z.enum(["overflowing-bin", "illegal-dumping", "abandoned-waste", "damaged-bin", "other"]),
  description: z.string().min(10, "Description must be at least 10 characters."),
  severity: z.enum(["low", "medium", "high"]).optional(),
  address: z.string().min(5, "Address seems too short."),
  landmark: z.string().optional(),
  photo: z.any().optional(),
});

type ReportFormValues = z.infer<typeof reportSchema>;

/**
 * ReportFormPage component for creating, viewing, and updating incident reports.
 * It handles different modes (new, edit, view) based on URL parameters.
 */
export default function ReportFormPage() {
  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const reportId = params.id as string;
  
  // Determine form mode: new, edit, or view.
  const isNew = reportId === "new";
  const isViewMode = searchParams.get("view") === "true";
  const defaultType = searchParams.get("type") as ReportFormValues["type"] || "overflowing-bin";

  const [report, setReport] = useState<IncidentReport | undefined>(undefined);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
        type: defaultType,
        description: "",
        address: mockUser.address,
        landmark: "",
    },
    // The entire form is disabled if in view mode.
    disabled: isViewMode,
  });

  const { reset } = form;

  // Effect to fetch and populate form with existing report data when editing or viewing.
  // This runs only when the reportId or isNew status changes.
  useEffect(() => {
    if (!isNew && reportId) {
      const existingReport = mockIncidentReports.find((r) => r.id === reportId);
      if (existingReport) {
        setReport(existingReport);
        reset({
           description: existingReport.description || "",
           type: existingReport.type,
           address: mockUser.address, 
           landmark: "" 
        });
        if (existingReport.imageUrl) {
          setPreviewImage(existingReport.imageUrl);
        }
      }
    }
  // `reset` is intentionally omitted from the dependency array to prevent an infinite re-render loop.
  // The form should only reset when the `reportId` changes.
  }, [isNew, reportId]);


  /**
   * Handles form submission.
   * Logs form values and shows a success toast.
   * @param {ReportFormValues} values - The validated form data.
   */
  function onSubmit(values: ReportFormValues) {
    console.log(values);
    toast({
      title: isNew ? "Report Submitted" : "Report Updated",
      description: `Your incident report has been ${isNew ? 'filed' : 'updated'} successfully.`,
    });
    router.push(values.type === 'damaged-bin' ? "/bins" : "/reports");
  }

  /**
   * Handles image file selection and creates a preview.
   * @param {React.ChangeEvent<HTMLInputElement>} e - The file input change event.
   */
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        form.setValue("photo", file);
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * Removes the currently selected image preview and clears the form value.
   */
  const removeImage = () => {
    setPreviewImage(null);
    form.setValue("photo", null);
  }

  // Dynamically generate page titles and descriptions based on the current mode.
  const pageTitle = isViewMode 
    ? `View Report: #${report?.id?.substring(0, 7)}` 
    : isNew 
    ? "New Incident Report" 
    : `Update Report: #${report?.id?.substring(0, 7)}`;
    
  const pageDescription = isViewMode
    ? "Read-only summary of the incident report."
    : isNew
    ? "Fill out the form to report a new incident."
    : "Update the details for your existing report.";

  return (
    <Card>
      <CardHeader>
        <CardTitle>{pageTitle}</CardTitle>
        <CardDescription>{pageDescription}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <fieldset className="space-y-4">
              <legend className="text-lg font-medium">Incident Classification</legend>
               <div className="grid md:grid-cols-2 gap-4">
                 <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Incident Type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={field.disabled}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select an incident type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="overflowing-bin">Overflowing Bin/Container</SelectItem>
                          <SelectItem value="illegal-dumping">Illegal Dumping</SelectItem>
                          <SelectItem value="abandoned-waste">Abandoned Waste (Bulk Items)</SelectItem>
                           <SelectItem value="damaged-bin">Damaged Bin</SelectItem>
                          <SelectItem value="other">Other Environmental Concern</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="severity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Severity (Optional)</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={field.disabled}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a severity level" />
                          </Trigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High Hazard</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
               </div>
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description of Incident</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., A large mattress has been left on the corner of Main and 1st."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </fieldset>

            <fieldset className="space-y-4">
                <legend className="text-lg font-medium">Location and Visual Proof</legend>
                 <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Incident Location/Address</FormLabel>
                        <FormControl>
                        <Input placeholder="123 Main St, Anytown" {...field} />
                        </FormControl>
                        <FormDescription>A map interface for dropping a pin would be ideal here for accuracy.</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="landmark"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Specific Landmark/Placement (Optional)</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g., Behind the old bank building" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="photo"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel htmlFor="photo-upload" className={cn("border-2 border-dashed border-muted rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary", { 'hidden': previewImage, 'pointer-events-none': isViewMode })}>
                            <Upload className="h-8 w-8 text-muted-foreground" />
                            <p className="mt-2 text-sm text-muted-foreground">Click or drag to upload an image</p>
                        </FormLabel>
                        <FormControl>
                            <Input id="photo-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" disabled={isViewMode}/>
                        </FormControl>
                        {previewImage && (
                          <div className="relative w-48 h-48">
                            <Image src={previewImage} alt="Preview" fill className="rounded-md object-cover" />
                            {!isViewMode && (
                              <Button type="button" variant="destructive" size="icon" className="absolute top-1 right-1 h-6 w-6" onClick={removeImage}>
                                <X className="h-4 w-4"/>
                              </Button>
                            )}
                          </div>
                        )}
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
                  {report?.status === 'resolved' ? "Re-open Report" : isNew ? 'Submit Report' : 'Save Changes'}
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
