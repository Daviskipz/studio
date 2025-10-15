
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
import { mockCollectionRequests, mockUser } from "@/lib/data"
import { CollectionRequest } from "@/lib/types"
import { format } from "date-fns"

export default function RequestsPage() {
  const [requests, setRequests] = React.useState<CollectionRequest[]>(mockCollectionRequests)
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);


  // In a real app, these would be API calls.
  const addRequest = () => {
    const now = new Date();
    const newRequest: CollectionRequest = {
      id: `req-${now.getTime()}`,
      userId: mockUser.id,
      type: "waste",
      location: { lat: 34.0522, lng: -118.2437 },
      status: "pending",
      requestedAt: now,
      scheduledFor: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
    }
    setRequests(prev => [newRequest, ...prev])
  }

  const deleteRequest = (id: string) => {
    setRequests(prev => prev.filter(req => req.id !== id))
  }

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

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Bin Emptying Requests</CardTitle>
            <CardDescription>
              Manage your bin emptying and recycling pickup requests.
            </CardDescription>
          </div>
          <Button size="sm" className="gap-1" onClick={addRequest} disabled={!isClient}>
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              New Request
            </span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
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
                  {request.type}
                  {request.material && ` (${request.material})`}
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(request.status)} className="capitalize">
                    {request.status.replace("-", " ")}
                  </Badge>
                </TableCell>
                <TableCell>
                  {format(request.requestedAt, "MMM d, yyyy")}
                </TableCell>
                <TableCell>
                  {request.scheduledFor ? format(request.scheduledFor, "MMM d, yyyy") : "N/A"}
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
                      <DropdownMenuItem>
                        <Pencil className="mr-2 h-4 w-4" />
                        <span>Edit</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => deleteRequest(request.id)}>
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
