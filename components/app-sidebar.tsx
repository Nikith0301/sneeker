"use client"

import { ClipboardList, DollarSign, Home, Plus, Users, FileText, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
    color: "text-blue-600",
  },
  {
    title: "Create Order",
    url: "/create-order",
    icon: Plus,
    color: "text-green-600",
  },
  {
    title: "Scheduled Orders",
    url: "/scheduled-orders",
    icon: Clock,
    color: "text-orange-600",
  },
  {
    title: "Completed Orders",
    url: "/completed-orders",
    icon: CheckCircle,
    color: "text-emerald-600",
  },
  {
    title: "All Orders",
    url: "/all-orders",
    icon: ClipboardList,
    color: "text-purple-600",
  },
  {
    title: "All Leads",
    url: "/leads",
    icon: Users,
    color: "text-cyan-600",
  },
  {
    title: "Expenses",
    url: "/expenses",
    icon: DollarSign,
    color: "text-red-600",
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 text-white shadow-lg">
            <FileText className="size-5" />
          </div>
          <div className="flex flex-col gap-0.5 leading-none">
            <span className="font-bold text-gray-900 text-lg">Service Manager</span>
            <span className="text-sm text-gray-600">Management Dashboard</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link href={item.url} className="flex items-center gap-3 px-3 py-2.5">
                      <item.icon className={`size-5 ${item.color}`} />
                      <span className="font-medium text-gray-700">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
