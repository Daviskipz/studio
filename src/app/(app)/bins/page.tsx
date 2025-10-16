
"use client"

import * as React from "react"
import {
  MoreHorizontal,
  PlusCircle,
  Trash,
  Pencil,
  Eye,
  MessageSquare,
  XCircle,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import { mockIncidentReports } from "@/lib/data"
import { IncidentReport } from "@/lib/types"
import { format } from "date-fns"
import Image from "next/image"
import Link from "next/link"

/**
 * DamagedBinsPage component for displaying and managing damaged bin reports.
 * It provides a table of reports with status badges and actions.
 */
export default function DamagedBinsPage() {
  // The component's state is managed by filtering the static mock data.
  // For a real application, this would likely come from a data fetching hook (e.g., useSWR, React Query).
  const [reports, setReports] = React.useState<IncidentReport[]>(mockIncidentReports.filter(r => r.type === 'damaged-bin'));

  /**
   * Deletes a report from the list. 
   * In a real app, this would be an API call.
   * @param {string} reportId - The ID of the report to delete.
   */
  const handleDelete = (reportId: string) => {
    setReports(reports.filter(report => report.id !== reportId));
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Damaged Bin Reports</CardTitle>
            <CardDescription>
              Report and manage issues with damaged bins.
            </CardDescription>
          </div>
          <Button size="sm" className="gap-1" asChild>
            <Link href="/reports/report/new?type=damaged-bin">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Report Damaged Bin
              </span>
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Image</span>
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Reported On</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reports.map(report => (
              <TableRow key={report.id}>
                <TableCell className="hidden sm:table-cell">
                  {report.imageUrl && (
                     <Image
                      alt="Damaged bin image"
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={report.imageUrl}
                      width="64"
                      data-ai-hint="damaged bin"
                    />
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant={report.status === 'resolved' ? 'default' : 'destructive'} className="capitalize">
                    {report.status}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-sm truncate">{report.description}</TableCell>
                <TableCell>
                  {format(new Date(report.reportedAt), "MMM d, yyyy")}
                </TableCell>
                <TableCell>
                  <AlertDialog>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                          <Link href={`/reports/report/${report.id}?view=true`}><Eye className="mr-2 h-4 w-4" /> View Details</Link>
                        </DropdownMenuItem>
                        {report.status !== 'resolved' && (
                          <DropdownMenuItem asChild>
                            <Link href={`/reports/report/${report.id}`}><Pencil className="mr-2 h-4 w-4" /> Update Report</Link>
                          </DropdownMenuItem>
                        )}
                        {report.status === 'resolved' && (
                           <DropdownMenuItem>
                            <MessageSquare className="mr-2 h-4 w-4" /> Provide Feedback
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <AlertDialogTrigger asChild>
                            <DropdownMenuItem className="text-destructive" disabled={report.status === 'resolved'}>
                                <XCircle className="mr-2 h-4 w-4" /> Cancel Report
                            </DropdownMenuItem>
                        </AlertDialogTrigger>
                         <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(report.id)}>
                            <Trash className="mr-2 h-4 w-4" />
                            <span>Delete Report</span>
                         </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                     <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This will cancel your report request. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Back</AlertDialogCancel>
                        <AlertDialogAction
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          onClick={() => handleDelete(report.id)}
                        >
                          Cancel Report
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
