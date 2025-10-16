
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockCollectionRequests, mockIncidentReports, mockNotifications, mockUser } from "@/lib/data";
import { format } from "date-fns";
import { ArrowUpRight, PlusCircle, AlertTriangle, Truck, Bell } from "lucide-react";
import Link from 'next/link';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

// Mock data for the activity chart. In a real application, this would be fetched from an API.
const chartData = [
  { month: "January", requests: 186 },
  { month: "February", requests: 305 },
  { month: "March", requests: 237 },
  { month: "April", requests: 73 },
  { month: "May", requests: 209 },
  { month: "June", requests: 214 },
];

// Configuration for the chart's visual elements.
const chartConfig = {
  requests: {
    label: "Requests",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

/**
 * DashboardPage component provides an overview of the user's waste management activities.
 * It displays summary cards, quick action buttons, and a chart of recent activity.
 */
export default function DashboardPage() {
    // Calculate summary statistics from mock data. In a real app, this would come from a state management solution or API calls.
    const pendingRequests = mockCollectionRequests.filter(r => r.status === 'pending' || r.status === 'in-progress').length;
    const lastCollection = mockCollectionRequests.find(r => r.status === 'completed');
    const unresolvedIncidents = mockIncidentReports.filter(r => r.status === 'unresolved').length;
    const unreadNotifications = mockNotifications.filter(n => !n.read).length;


  return (
    <div className="flex flex-col gap-6">
      {/* Header section with welcome message and primary action buttons */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {mockUser.name.split(' ')[0]}!</h1>
          <p className="text-muted-foreground">Here's a summary of your waste management activity.</p>
        </div>
        <div className="flex gap-2">
           <Button asChild>
            <Link href="/requests">
              <Truck className="mr-2 h-4 w-4" /> Request Bin Emptying
            </Link>
          </Button>
           <Button variant="outline" asChild>
            <Link href="/reports">
              <AlertTriangle className="mr-2 h-4 w-4" /> Report Issue
            </Link>
          </Button>
        </div>
      </div>
      {/* Grid of summary cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Link href="/requests">
          <Card className="hover:bg-card/95 hover:shadow-md transition-all">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
              <Truck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingRequests}</div>
              <p className="text-xs text-muted-foreground">+2 since last week</p>
            </CardContent>
          </Card>
        </Link>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Collection</CardTitle>
             <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lastCollection ? format(lastCollection.lastCollectionDate!, 'MMM d, yyyy') : 'N/A'}</div>
            <p className="text-xs text-muted-foreground">Next pickup scheduled soon</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unresolved Incidents</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unresolvedIncidents}</div>
            <p className="text-xs text-muted-foreground">Reported in your area</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadNotifications}</div>
            <p className="text-xs text-muted-foreground">Check your alerts</p>
          </CardContent>
        </Card>
      </div>

        {/* Recent activity chart */}
       <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Showing requests from the last 6 months.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tickFormatter={(value) => value.slice(0, 3)}
                        />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="requests" fill="var(--color-requests)" radius={4} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
        </CardContent>
      </Card>

    </div>
  );
}
