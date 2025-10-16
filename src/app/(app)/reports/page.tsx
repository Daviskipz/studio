
"use client"

import * as React from "react"
import {
  MoreHorizontal,
  PlusCircle,
  Trash,
  Pencil,
  Eye,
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
import { mockIncidentReports } from "@/lib/data"
import { IncidentReport } from "@/lib/types"
import { format } from "date-fns"
import Image from "next/image"
import Link from "next/link"

/**
 * ReportsPage component for displaying and managing general incident reports.
 * This page filters out 'damaged-bin' reports, which are shown on a separate page.
 */
export default function ReportsPage() {
  // The component's state is managed by filtering the static mock data.
  // Using React.useState allows for dynamic updates like deleting a report.
  const [reports, setReports] = React.useState<IncidentReport[]>(mockIncidentReports.filter(r => r.type !== 'damaged-bin'));

  /**
   * Handles deleting a report from the local state.
   * In a real application, this would involve an API call.
   * @param reportId - The ID of the report to delete.
   */
  const handleDelete = (reportId: string) => {
    setReports(reports.filter(report => report.id !== reportId));
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Incident Reports</CardTitle>
            <CardDescription>
              Report and track overflowing bins or illegal dumping.
            </CardDescription>
          </div>
          <Button size="sm" className="gap-1" asChild>
            <Link href="/reports/report/new">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                New Report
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
              <TableHead>Type</TableHead>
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
                      alt="Report image"
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={report.imageUrl}
                      width="64"
                      data-ai-hint="waste overflow"
                    />
                  )}
                </TableCell>
                <TableCell className="font-medium capitalize">{report.type.replace('-', ' ')}</TableCell>
                <TableCell>
                  <Badge variant={report.status === 'resolved' ? 'default' : 'destructive'} className="capitalize">
                    {report.status}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-[200px] truncate">{report.description}</TableCell>
                <TableCell>
                  {format(new Date(report.reportedAt), "MMM d, yyyy")}
                </TableCell>
                <TableCell>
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
                       <DropdownMenuItem asChild>
                        <Link href={`/reports/report/${report.id}`}><Pencil className="mr-2 h-4 w-4" /> Update Report</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(report.id)}>
                        <Trash className="mr-2 h-4 w-4" />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
