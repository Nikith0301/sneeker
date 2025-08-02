"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { LoginForm } from "@/components/login-form"
import { DashboardStats } from "@/components/dashboard-stats"
import { DashboardTabs } from "@/components/dashboard-tabs"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if (!isLoggedIn) {
    return <LoginForm onLogin={() => setIsLoggedIn(true)} />
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <DashboardStats />
          <DashboardTabs />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
