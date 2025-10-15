
"use client"
import { useState } from 'react';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { mockNotifications } from "@/lib/data"
import { Notification } from "@/lib/types"
import { Bell, CheckCheck, X } from "lucide-react"
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

/**
 * NotificationsPage component for displaying user alerts.
 * Allows users to mark all as read or clear all notifications.
 */
export default function NotificationsPage() {
    // State to manage the list of notifications.
    const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

    /**
     * Marks all notifications as read.
     */
    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    }

    /**
     * Clears all notifications from the list.
     */
    const clearAll = () => {
        setNotifications([]);
    }
  
    return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                Here are your recent updates and alerts.
                </CardDescription>
            </div>
            <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                    <CheckCheck className="mr-2 h-4 w-4" /> Mark all as read
                </Button>
                 <Button variant="destructive" size="sm" onClick={clearAll}>
                    <X className="mr-2 h-4 w-4" /> Clear all
                </Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        {notifications.length > 0 ? (
            <ul className="space-y-4">
                {notifications.map(notification => (
                    <li key={notification.id} className={cn("flex items-start gap-4 p-4 rounded-lg", !notification.read && "bg-muted/50")}>
                        <div className="mt-1">
                            <Bell className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                            <p className="font-medium">{notification.message}</p>
                            <p className="text-sm text-muted-foreground">
                                {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                            </p>
                        </div>
                         {!notification.read && <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>}
                    </li>
                ))}
            </ul>
        ) : (
            <div className="text-center py-16">
                <Bell className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">No new notifications</h3>
                <p className="mt-1 text-sm text-muted-foreground">You're all caught up!</p>
            </div>
        )}
      </CardContent>
    </Card>
  )
}
