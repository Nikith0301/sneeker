"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Edit, Save, X, MessageCircle, Phone, Building, Users } from "lucide-react"
import { useRouter, useParams } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

// Mock data - in real app this would come from API
const leadData = {
  LEAD001: {
    id: "LEAD001",
    name: "John Doe",
    email: "john@example.com",
    phone: "+91 9876543210",
    address: "123 Main St, City",
    source: "WhatsApp",
    totalOrders: 5,
    status: "Active",
    createdDate: "2024-01-15",
    orders: [
      {
        id: "ORD001",
        service: "Wash Room Full Deep Cleaning",
        date: "2024-01-15",
        amount: 2500,
        status: "Completed",
      },
      {
        id: "ORD002",
        service: "2 BHK Home Full Deep Cleaning",
        date: "2024-01-10",
        amount: 4500,
        status: "Completed",
      },
      {
        id: "ORD003",
        service: "Plumbing Service",
        date: "2024-01-05",
        amount: 1800,
        status: "Completed",
      },
    ],
  },
  LEAD002: {
    id: "LEAD002",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+91 9876543211",
    address: "456 Oak Ave, City",
    source: "Call Center",
    totalOrders: 3,
    status: "Active",
    createdDate: "2024-01-14",
    orders: [
      {
        id: "ORD004",
        service: "Car Wash Service",
        date: "2024-01-12",
        amount: 800,
        status: "Completed",
      },
    ],
  },
}

export default function LeadProfilePage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const leadId = params.id as string

  const [lead, setLead] = useState(leadData[leadId] || leadData.LEAD001)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    address: lead.address,
    status: lead.status,
  })

  const handleSave = () => {
    setLead({ ...lead, ...editForm })
    setIsEditing(false)
    toast({
      title: "Lead Updated",
      description: "Lead information has been updated successfully!",
    })
  }

  const handleCancel = () => {
    setEditForm({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      address: lead.address,
      status: lead.status,
    })
    setIsEditing(false)
  }

  const getSourceIcon = (source: string) => {
    switch (source) {
      case "WhatsApp":
        return <MessageCircle className="h-4 w-4 text-green-600" />
      case "Call Center":
        return <Phone className="h-4 w-4 text-blue-600" />
      case "Business":
        return <Building className="h-4 w-4 text-purple-600" />
      default:
        return <Users className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-green-100 text-green-800">{status}</Badge>
      case "Active":
        return <Badge className="bg-blue-100 text-blue-800">{status}</Badge>
      case "Callback":
        return <Badge className="bg-orange-100 text-orange-800">{status}</Badge>
      case "Enquiry":
        return <Badge className="bg-purple-100 text-purple-800">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Button variant="ghost" size="sm" onClick={() => router.back()} className="mr-2">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="text-lg font-semibold text-gray-900">Lead Profile - {lead.name}</h1>
          </div>
          <div className="ml-auto px-4">
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)} className="bg-blue-600 hover:bg-blue-700">
                <Edit className="h-4 w-4 mr-2" />
                Edit Lead
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button onClick={handleCancel} variant="outline">
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
          {/* Lead Information Card */}
          <Card className="shadow-lg border-l-4 border-l-blue-500">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50">
              <CardTitle className="text-gray-900 flex items-center gap-2">
                {getSourceIcon(lead.source)}
                Lead Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    {isEditing ? (
                      <Input
                        id="name"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      />
                    ) : (
                      <p className="text-lg font-medium text-gray-900">{lead.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      />
                    ) : (
                      <p className="text-gray-700">{lead.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    {isEditing ? (
                      <Input
                        id="phone"
                        value={editForm.phone}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      />
                    ) : (
                      <p className="text-gray-700">{lead.phone}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    {isEditing ? (
                      <Textarea
                        id="address"
                        value={editForm.address}
                        onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                      />
                    ) : (
                      <p className="text-gray-700">{lead.address}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Source</Label>
                    <div className="flex items-center gap-2">
                      {getSourceIcon(lead.source)}
                      <span className="text-gray-700">{lead.source}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Status</Label>
                    {isEditing ? (
                      <select
                        value={editForm.status}
                        onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="Active">Active</option>
                        <option value="Callback">Callback</option>
                        <option value="Enquiry">Enquiry</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    ) : (
                      getStatusBadge(lead.status)
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Created Date</Label>
                    <p className="text-gray-700">{lead.createdDate}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order History Card */}
          <Card className="shadow-lg border-l-4 border-l-green-500">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <CardTitle className="text-gray-900">Order History ({lead.totalOrders} orders)</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold text-gray-700">Order ID</TableHead>
                    <TableHead className="font-semibold text-gray-700">Service</TableHead>
                    <TableHead className="font-semibold text-gray-700">Date</TableHead>
                    <TableHead className="font-semibold text-gray-700">Amount</TableHead>
                    <TableHead className="font-semibold text-gray-700">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lead.orders.map((order) => (
                    <TableRow key={order.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium text-blue-600">{order.id}</TableCell>
                      <TableCell>{order.service}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell className="font-semibold text-green-600">₹{order.amount.toLocaleString()}</TableCell>
                      <TableCell>{getStatusBadge(order.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-l-4 border-l-purple-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{lead.totalOrders}</div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  ₹{lead.orders.reduce((sum, order) => sum + order.amount, 0).toLocaleString()}
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Average Order Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  ₹
                  {Math.round(
                    lead.orders.reduce((sum, order) => sum + order.amount, 0) / lead.totalOrders,
                  ).toLocaleString()}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
