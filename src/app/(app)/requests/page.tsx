
"use client"

import * as React from "react"
import {
  MoreHorizontal,
  PlusCircle,
  Trash,
  Pencil,
  Eye,
  MessageSquare,
  Copy,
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

export default function RequestsPage() {
  const [requests, setRequests] = React.useState<CollectionRequest[]>(mockCollectionRequests)
  const [isClient, setIsClient] = React.useState(false)
  const { toast } = useToast()

  React.useEffect(() => {
    setIsClient(true)
  }, [])

  const deleteRequest = (id: string) => {
    setRequests(prev => prev.filter(req => req.id !== id))
    toast({
      title: "Request Cancelled",
      description: "Your service request has been successfully cancelled.",
    })
  }

  const replicateRequest = (request: CollectionRequest) => {
    // In a real app, this would likely navigate to the form with query params
    console.log("Replicating request:", request)
    toast({
      title: "Request Replicated",
      description: `Scheduling a new pickup based on request #${request.id.substring(0, 7)}. Please set a new date.`,
    })
    // Ideally, you'd use: router.push(`/requests/request/new?template=${request.id}`);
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

  const formatMaterials = (materials?: string[]) => {
    if (!materials || materials.length === 0) return ""
    if (materials.length > 2) {
      return `${materials.slice(0, 2).join(", ")}...`
    }
    return materials.join(", ")
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Bin Emptying Requests</CardTitle>
            <CardDescription>
              Manage your general waste and recycling pickup requests.
            </CardDescription>
          </div>
          {isClient && (
             <Button size="sm" className="gap-1" asChild>
                <Link href="/requests/request/new">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    New Request
                    </span>
                </Link>
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead className="hidden md:table-cell">Details</TableHead>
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
                  {request.type.replace('-', ' ')}
                </TableCell>
                <TableCell className="hidden md:table-cell capitalize text-sm text-muted-foreground">
                  {request.type === 'recycling' ? formatMaterials(request.materials) : request.urgency}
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
                            <DropdownMenuSeparator />

                            {request.status === 'completed' ? (
                                <>
                                    <DropdownMenuItem asChild>
                                        <Link href={`/requests/request/${request.id}?view=true`}><Eye className="mr-2 h-4 w-4" /> View Details</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`/feedback?requestId=${request.id}`}><MessageSquare className="mr-2 h-4 w-4" /> Report Issue</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => replicateRequest(request)}>
                                        <Copy className="mr-2 h-4 w-4" /> Schedule Again
                                    </DropdownMenuItem>
                                </>
                            ) : (
                                <>
                                    <DropdownMenuItem asChild>
                                        <Link href={`/requests/request/${request.id}?view=true`}><Eye className="mr-2 h-4 w-4" /> View Details</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href={`/requests/request/${request.id}`}><Pencil className="mr-2 h-4 w-4" /> Change Schedule</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <AlertDialogTrigger asChild>
                                        <DropdownMenuItem className="text-destructive">
                                            <Trash className="mr-2 h-4 w-4" /> Cancel Request
                                        </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                </>
                            )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                         <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                This will permanently cancel your service request. This action cannot be undone.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Back</AlertDialogCancel>
                                <AlertDialogAction
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                onClick={() => deleteRequest(request.id)}
                                >
                                Confirm Cancellation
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
