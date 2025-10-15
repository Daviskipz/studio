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
import { useToast } from "@/hooks/use-toast";
import { mockIncidentReports, mockUser } from "@/lib/data";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { IncidentReport } from "@/lib/types";
import { Upload, X } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const reportSchema = z.object({
  description: z.string().min(10, "Description must be at least 10 characters."),
  binType: z.enum(["recycling", "general", "garden"]),
  condition: z.enum(["usable", "unusable", "missing"]).optional(),
  photo: z.any().optional(),
  address: z.string().min(5, "Address seems too short."),
  specificPlacement: z.string().optional(),
  contactMethod: z.enum(["email", "phone"]),
});

type ReportFormValues = z.infer<typeof reportSchema>;

export default function ReportFormPage() {
  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const reportId = params.id;
  const isNew = reportId === "new";
  const isViewMode = searchParams.get("view") === "true";

  const [report, setReport] = useState<IncidentReport | undefined>(undefined);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  useEffect(() => {
    if (!isNew && reportId) {
      const existingReport = mockIncidentReports.find((r) => r.id === reportId);
      setReport(existingReport);
      if (existingReport?.imageUrl) {
        setPreviewImage(existingReport.imageUrl);
      }
    }
  }, [isNew, reportId]);

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
    defaultValues: async () => {
      if (!isNew) {
        const existingReport = mockIncidentReports.find(
          (r) => r.id === reportId
        );
        return {
          description: existingReport?.description || "",
          // This is a simplification. In a real app you'd map the types correctly.
          binType: "general",
          condition: "usable",
          address: mockUser.address,
          specificPlacement: "",
          contactMethod: "email",
        };
      }
      return {
        description: "",
        binType: "general",
        address: mockUser.address,
        contactMethod: "email",
      };
    },
    disabled: isViewMode,
  });

  function onSubmit(values: ReportFormValues) {
    console.log(values);
    toast({
      title: isNew ? "Report Submitted" : "Report Updated",
      description: `Your report has been ${isNew ? 'filed' : 'updated'} successfully.`,
    });
    router.push("/bins");
  }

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

  const removeImage = () => {
    setPreviewImage(null);
    form.setValue("photo", null);
  }

  const pageTitle = isViewMode 
    ? `View Report: #${report?.id}` 
    : isNew 
    ? "New Damaged Bin Report" 
    : `Update Report: #${report?.id}`;
    
  const pageDescription = isViewMode
    ? "Read-only summary of the report."
    : isNew
    ? "Fill out the form to report a damaged municipal bin."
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
              <legend className="text-lg font-medium">Problem Details</legend>
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description of Damage</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., The lid is completely broken off."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="binType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bin Type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={field.disabled}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a bin type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="recycling">Recycling Bin</SelectItem>
                          <SelectItem value="general">General Waste Bin</SelectItem>
                          <SelectItem value="garden">Garden Waste Bin</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="condition"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Condition of Bin (Optional)</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={field.disabled}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a condition" />
                          </Trigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="usable">Usable but damaged</SelectItem>
                          <SelectItem value="unusable">Completely unusable</SelectItem>
                          <SelectItem value="missing">Missing</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </fieldset>

            <fieldset className="space-y-4">
                <legend className="text-lg font-medium">Photo Attachment (Optional)</legend>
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

            <fieldset className="space-y-4">
              <legend className="text-lg font-medium">Location & Contact</legend>
               <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address / Location</FormLabel>
                    <FormControl>
                      <Input placeholder="123 Main St, Anytown" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="specificPlacement"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Specific Placement (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Next to the garage" {...field} />
                    </FormControl>
                    <FormDescription>
                        Provide extra details to help us find the bin.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contactMethod"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Preferred Contact Method</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4"
                        disabled={field.disabled}
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="email" />
                          </FormControl>
                          <FormLabel className="font-normal">Email ({mockUser.email})</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="phone" />
                          </FormControl>
                          <FormLabel className="font-normal">Phone ({mockUser.phone})</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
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
