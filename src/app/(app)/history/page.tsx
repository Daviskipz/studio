
"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockCollectionHistory } from "@/lib/data"
import { CollectionHistory } from "@/lib/types"
import { format } from "date-fns"
import { Download, Printer, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState, useMemo } from "react"

/**
 * HistoryPage component for displaying a searchable log of past collections.
 */
export default function HistoryPage() {
    // State to hold the current search term.
    const [searchTerm, setSearchTerm] = useState('');

    // Memoized filtering of the collection history based on the search term.
    // This avoids re-calculating on every render unless the searchTerm changes.
    const filteredHistory = useMemo(() => {
        if (!searchTerm) {
            return mockCollectionHistory;
        }
        return mockCollectionHistory.filter(item => 
            item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
            format(new Date(item.date), "MMMM d, yyyy").toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle>Collection History</CardTitle>
            <CardDescription>
              A detailed log of all your past collections.
            </CardDescription>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            {/* Search input for filtering history */}
            <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search history..."
                className="pl-8 sm:w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {/* Action buttons for printing and exporting data */}
            <Button variant="outline" size="icon">
              <Printer className="h-4 w-4" />
              <span className="sr-only">Print</span>
            </Button>
            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
              <span className="sr-only">Export</span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Render filtered history or a 'no results' message */}
            {filteredHistory.length > 0 ? (
                filteredHistory.map((item: CollectionHistory) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                      {format(new Date(item.date), "MMMM d, yyyy")}
                    </TableCell>
                    <TableCell className="capitalize">{item.type}</TableCell>
                    <TableCell>
                      <Badge variant={item.status === 'completed' ? 'default' : 'destructive'} className="capitalize">
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{item.notes || "-"}</TableCell>
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
