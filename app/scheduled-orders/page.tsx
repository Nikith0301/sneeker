"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Edit, Calendar, Clock, CalendarDays, Search, ArrowUpDown } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

const scheduledOrders = [
  {
    id: "ORD001",
    customerName: "John Doe",
    service: "Wash Room Full Deep Cleaning",
    date: "2024-01-16",
    time: "10:00 AM",
    status: "Scheduled",
    phone: "+91 9876543210",
    email: "john@example.com",
    address: "123 Main St, City",
  },
  {
    id: "ORD002",
    customerName: "Jane Smith",
    service: "2 BHK Home Full Deep Cleaning",
    date: "2024-01-16",
    time: "2:00 PM",
    status: "Scheduled",
    phone: "+91 9876543211",
    email: "jane@example.com",
    address: "456 Oak Ave, City",
  },
  {
    id: "ORD003",
    customerName: "Mike Johnson",
    service: "Car Wash Service",
    date: "2024-01-17",
    time: "9:00 AM",
    status: "Scheduled",
    phone: "+91 9876543212",
    email: "mike@example.com",
    address: "789 Pine St, City",
  },
]

export default function ScheduledOrdersPage() {
  const [selectedDate, setSelectedDate] = useState("")
  const [rowsPerPage, setRowsPerPage] = useState("10")
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortOrder, setSortOrder] = useState("newest")
  const [orders, setOrders] = useState(scheduledOrders)
  const [editingStatus, setEditingStatus] = useState<string | null>(null)
  const router = useRouter()
  const { toast } = useToast()

  const todayCount = orders.filter((order) => order.date === "2024-01-16").length
  const tomorrowCount = orders.filter((order) => order.date === "2024-01-17").length

  const filteredOrders = orders
    .filter(
      (order) =>
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.service.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else {
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      }
    })

  const handleEditOrder = (order: any) => {
    localStorage.setItem("editOrder", JSON.stringify(order))
    router.push("/create-order?mode=edit")
  }

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order)))
    setEditingStatus(null)
    toast({
      title: "Status Updated",
      description: `Order ${orderId} status changed to ${newStatus}`,
    })
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold text-gray-900">Scheduled Orders</h1>
          <div className="ml-auto flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-48"
            />
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-6 p-6">
          {/* Quick Filter Cards */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card
              className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-blue-500"
              onClick={() => setSelectedDate("2024-01-16")}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Scheduled for Today</CardTitle>
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Calendar className="h-4 w-4 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{todayCount}</div>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-orange-500"
              onClick={() => setSelectedDate("2024-01-17")}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Scheduled for Tomorrow</CardTitle>
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Clock className="h-4 w-4 text-orange-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{tomorrowCount}</div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-all border-l-4 border-l-green-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">This Week</CardTitle>
                <div className="p-2 bg-green-100 rounded-lg">
                  <CalendarDays className="h-4 w-4 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">12</div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Custom Date</CardTitle>
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Calendar className="h-4 w-4 text-purple-600" />
                </div>
              </CardHeader>
              <CardContent>
                <Input type="date" onChange={(e) => setSelectedDate(e.target.value)} className="text-sm" />
              </CardContent>
            </Card>
          </div>

          {/* Orders Table */}
          <Card className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b">
              <div className="flex justify-between items-center">
                <CardTitle className="text-gray-900">Scheduled Orders</CardTitle>
                <div className="flex items-center gap-2">
                  <Select value={sortOrder} onValueChange={setSortOrder}>
                    <SelectTrigger className="w-48">
                      <ArrowUpDown className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="oldest">Oldest First</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold text-gray-700">Order ID</TableHead>
                    <TableHead className="font-semibold text-gray-700">Customer Name</TableHead>
                    <TableHead className="font-semibold text-gray-700">Service</TableHead>
                    <TableHead className="font-semibold text-gray-700">Date</TableHead>
                    <TableHead className="font-semibold text-gray-700">Time</TableHead>
                    <TableHead className="font-semibold text-gray-700">Phone</TableHead>
                    <TableHead className="font-semibold text-gray-700">Status</TableHead>
                    <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium text-blue-600">{order.id}</TableCell>
                      <TableCell className="font-medium">{order.customerName}</TableCell>
                      <TableCell>{order.service}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>{order.time}</TableCell>
                      <TableCell>{order.phone}</TableCell>
                      <TableCell>
                        <div className="relative">
                          <Badge
                            className="bg-orange-100 text-orange-800 hover:bg-orange-200 cursor-pointer"
                            onClick={() => setEditingStatus(editingStatus === order.id ? null : order.id)}
                          >
                            {order.status}
                          </Badge>
                          {editingStatus === order.id && (
                            <div className="absolute top-full left-0 mt-1 z-10 bg-white border border-gray-200 rounded-md shadow-lg min-w-[150px]">
                              <div className="p-1">
                                {["Scheduled", "In Progress", "Completed", "Cancelled"].map((status) => (
                                  <button
                                    key={status}
                                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded"
                                    onClick={() => handleStatusChange(order.id, status)}
                                  >
                                    {status}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditOrder(order)}
                          className="hover:bg-blue-50"
                        >
                          <Edit className="h-4 w-4 text-blue-600" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Pagination Controls */}
              <div className="flex items-center justify-between space-x-2 p-4 border-t bg-gray-50">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium text-gray-700">Rows per page</p>
                  <Select value={rowsPerPage} onValueChange={setRowsPerPage}>
                    <SelectTrigger className="h-8 w-[70px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent side="top">
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                      <SelectItem value="100">100</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <div className="flex items-center justify-center text-sm font-medium">Page {currentPage} of 1</div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === 1}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
