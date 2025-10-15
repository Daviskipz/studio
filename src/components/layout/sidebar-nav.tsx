
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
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
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar"
import {
  LayoutGrid,
  Truck,
  Siren,
  Trash2,
  Recycle,
  MessageSquare,
  History,
  Map,
  LogOut,
} from "lucide-react"
import { Logo } from "../icons/logo"
import { mockUser } from "@/lib/data"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"

// Defines the navigation items for the sidebar.
const navItems = [
  { href: "/dashboard", icon: LayoutGrid, label: "Dashboard" },
  { href: "/requests", icon: Truck, label: "Bin Emptying" },
  { href: "/reports", icon: Siren, label: "Incidents" },
  { href: "/bins", icon: Trash2, label: "Damaged Bins" },
  { href: "/recycling", icon: Recycle, label: "Recycling" },
  { href: "/feedback", icon: MessageSquare, label: "Feedback" },
  { href: "/history", icon: History, label: "History" },
  { href: "/tracking", icon: Map, label: "Live Tracking" },
]

/**
 * SidebarNav component builds the main navigation menu for the application.
 * It uses the current pathname to highlight the active navigation item.
 */
export function SidebarNav() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9" asChild>
                <Link href="/dashboard">
                    <Logo className="h-6 w-6 text-primary" />
                </Link>
            </Button>
            {/* The app title is hidden when the sidebar is collapsed */}
            <div className="group-data-[collapsible=icon]:hidden">
                <h2 className="text-lg font-semibold tracking-tight">EcoTrack</h2>
            </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                // The button is active if the current path starts with the item's href.
                isActive={pathname.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4">
        {/* Logout button with confirmation dialog */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" className="w-full justify-start gap-2">
              <LogOut className="h-4 w-4" />
              <span className="group-data-[collapsible=icon]:hidden">Logout</span>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to log out?</AlertDialogTitle>
              <AlertDialogDescription>
                You will be returned to the login page.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Logout</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <div className="border-t -mx-4 pt-4 mt-2">
            {/* Link to user profile with avatar and user details */}
             <Link href="/profile" className="flex items-center gap-3 px-4 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
                <Avatar className="h-9 w-9">
                    <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
                    <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="group-data-[collapsible=icon]:hidden">
                    <p className="text-sm font-medium leading-none">{mockUser.name}</p>
                    <p className="text-xs text-muted-foreground">{mockUser.email}</p>
                </div>
             </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
