
"use client"

import * as React from "react"
import {
  MoreHorizontal,
  PlusCircle,
  Trash,
  Pencil,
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
import { mockCollectionRequests } from "@/lib/data"
import { CollectionRequest } from "@/lib/types"
import { format } from "date-fns"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

/**
 * RecyclingPage component for displaying and managing recycling pickup requests.
 */
export default function RecyclingPage() {
  // State to hold the list of recycling pickup requests, filtered from mock data.
  const [requests, setRequests] = React.useState<CollectionRequest[]>(mockCollectionRequests.filter(r => r.type === 'recycling'))
  const { toast } = useToast();

  /**
   * Determines the badge variant based on the request status.
   * @param {CollectionRequest["status"]} status - The status of the request.
   * @returns {string} The variant for the Badge component.
   */
  const getStatusVariant = (status: CollectionRequest["status"]) => {
    switch (status) {
      case "completed":
        return "default"
      case "in-progress":
        return "secondary"
      case "pending":
        return "outline"
      case "cancelled":
        return "destructive"
      default:
        return "default"
    }
  }

  /**
   * Handles the deletion of a request and shows a confirmation toast.
   * In a real-world app, this would trigger an API call.
   * @param {string} id - The ID of the request to delete.
   */
  const handleDelete = (id: string) => {
    setRequests(requests.filter(r => r.id !== id));
    toast({
        title: "Pickup Cancelled",
        description: "Your recycling pickup has been cancelled.",
    })
  }
  
  /**
   * Formats the list of materials for display.
   * @param {string[] | undefined} materials - The list of materials.
   * @returns {string} The formatted string of materials.
   */
  const formatMaterials = (materials?: string[]) => {
    if (!materials || materials.length === 0) return "N/A"
    return materials.map(m => m.charAt(0).toUpperCase() + m.slice(1)).join(', ');
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Recycling Pickups</CardTitle>
            <CardDescription>
              Schedule and manage your recycling pickups.
            </CardDescription>
          </div>
          <Button size="sm" className="gap-1" asChild>
            {/* The type=recycling query param pre-selects the 'Recycling' option in the form */}
            <Link href="/requests/request/new?type=recycling">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                New Pickup
              </span>
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Materials</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Requested On</TableHead>
              <TableHead>Scheduled For</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map(request => (
              <TableRow key={request.id}>
                <TableCell className="font-medium capitalize">
                  {formatMaterials(request.materials)}
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(request.status)} className="capitalize">
                    {request.status.replace("-", " ")}
                  </Badge>
                </TableCell>
                <TableCell>
                  {format(new Date(request.requestedAt), "MMM d, yyyy")}
                </TableCell>
                <TableCell>
                  {request.scheduledFor ? format(new Date(request.scheduledFor), "MMM d, yyyy") : "N/A"}
                </TableCell>
                <TableCell>
                  {/* Actions for each request are within a dropdown menu */}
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
                        <Link href={`/requests/request/${request.id}`}>
                            <Pencil className="mr-2 h-4 w-4" />
                            <span>Change Schedule</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(request.id)}>
                        <Trash className="mr-2 h-4 w-4" />
                        <span>Cancel</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
             {requests.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No recycling pickups scheduled.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
