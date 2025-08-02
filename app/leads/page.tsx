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
import {
  Edit,
  Trash2,
  Download,
  Eye,
  MessageCircle,
  Phone,
  Building,
  Users,
  PhoneCall,
  HelpCircle,
  ArrowUpDown,
  Search,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import { getLeads } from "../actions/lead-func"

import { useEffect } from "react"
// const leadsData = [
//   {
//     id: "LEAD001",
//     name: "John Doe",
//     email: "john@example.com",
//     phone: "+91 9876543210",
//     address: "123 Main St, City",
//     source: "WhatsApp",
//     totalOrders: 5,
//     status: "Active",
//     createdDate: "2024-01-15",
//   },
//   {
//     id: "LEAD002",
//     name: "Jane Smith",
//     email: "jane@example.com",
//     phone: "+91 9876543211",
//     address: "456 Oak Ave, City",
//     source: "Call Center",
//     totalOrders: 3,
//     status: "Active",
//     createdDate: "2024-01-14",
//   },
//   {
//     id: "LEAD003",
//     name: "Mike Johnson",
//     email: "mike@example.com",
//     phone: "+91 9876543212",
//     address: "789 Pine St, City",
//     source: "Business",
//     totalOrders: 8,
//     status: "Active",
//     createdDate: "2024-01-13",
//   },
//   {
//     id: "LEAD004",
//     name: "Sarah Wilson",
//     email: "sarah@example.com",
//     phone: "+91 9876543213",
//     address: "321 Elm St, City",
//     source: "Others",
//     totalOrders: 2,
//     status: "Callback",
//     createdDate: "2024-01-12",
//   },
//   {
//     id: "LEAD005",
//     name: "David Brown",
//     email: "david@example.com",
//     phone: "+91 9876543214",
//     address: "654 Maple Ave, City",
//     source: "WhatsApp",
//     totalOrders: 1,
//     status: "Enquiry",
//     createdDate: "2024-01-11",
//   },
// ]

export default function LeadsPage() {

const[leadsData,setLeadsData]=useState<any>([]);
useEffect(() => {
  const fetchLeads = async () => {
    try {
      const data = await getLeads();
      console.log("Leads:", data);
      setLeadsData(data)
    } catch (error) {
      console.error("Error fetching leads:", error);
    }
  };

  fetchLeads();
}, []);

  const [rowsPerPage, setRowsPerPage] = useState("10")
  const [currentPage, setCurrentPage] = useState(1)
  const [sourceFilter, setSourceFilter] = useState("all")
  const [sortOrder, setSortOrder] = useState("newest")
  const [searchTerm, setSearchTerm] = useState("")
  const { toast } = useToast()
  const router = useRouter()

  const filteredLeads = leadsData
    .filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm) ||
        lead.id.toLowerCase().includes(searchTerm.toLowerCase())

      if (sourceFilter === "all") return matchesSearch
      if (sourceFilter === "whatsapp") return matchesSearch && lead.source === "WhatsApp"
      if (sourceFilter === "call-center") return matchesSearch && lead.source === "Call Center"
      if (sourceFilter === "business") return matchesSearch && lead.source === "Business"
      if (sourceFilter === "others") return matchesSearch && lead.source === "Others"
      if (sourceFilter === "callback") return matchesSearch && lead.status === "Callback"
      if (sourceFilter === "enquiry") return matchesSearch && lead.status === "Enquiry"
      return matchesSearch
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()
      } else {
        return new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime()
      }
    })

  const whatsappCount = leadsData.filter((lead) => lead.source === "WhatsApp").length
  const callCenterCount = leadsData.filter((lead) => lead.source === "Call Center").length
  const businessCount = leadsData.filter((lead) => lead.source === "Business").length
  const othersCount = leadsData.filter((lead) => lead.source === "Others").length
  const callbackCount = leadsData.filter((lead) => lead.status === "Callback").length
  const enquiryCount = leadsData.filter((lead) => lead.status === "Enquiry").length

  const handleDelete = (id: string) => {
    toast({
      title: "Lead Deleted",
      description: `Lead ${id} has been deleted successfully!`,
    })
  }

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your Excel file is being prepared for download.",
    })
  }

  const handleViewProfile = (leadId: string) => {
    router.push(`/leads/${leadId}`)
  }

  const handleEditLead = (leadId: string) => {
    router.push(`/leads/${leadId}`)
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
        return <HelpCircle className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold text-gray-900">All Leads</h1>
          <div className="ml-auto flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search leads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-6 p-6">
          {/* Lead Source Filter Cards */}
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            <Card
              className={`cursor-pointer transition-all hover:shadow-lg border-l-4 border-l-green-500 ${sourceFilter === "whatsapp" ? "ring-2 ring-green-200" : ""}`}
              onClick={() => setSourceFilter(sourceFilter === "whatsapp" ? "all" : "whatsapp")}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-medium text-gray-600">WhatsApp Leads</CardTitle>
                <div className="p-1 bg-green-100 rounded">
                  <MessageCircle className="h-3 w-3 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold text-gray-900">{whatsappCount}</div>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all hover:shadow-lg border-l-4 border-l-blue-500 ${sourceFilter === "call-center" ? "ring-2 ring-blue-200" : ""}`}
              onClick={() => setSourceFilter(sourceFilter === "call-center" ? "all" : "call-center")}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-medium text-gray-600">Call Center</CardTitle>
                <div className="p-1 bg-blue-100 rounded">
                  <Phone className="h-3 w-3 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold text-gray-900">{callCenterCount}</div>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all hover:shadow-lg border-l-4 border-l-purple-500 ${sourceFilter === "business" ? "ring-2 ring-purple-200" : ""}`}
              onClick={() => setSourceFilter(sourceFilter === "business" ? "all" : "business")}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-medium text-gray-600">Business Leads</CardTitle>
                <div className="p-1 bg-purple-100 rounded">
                  <Building className="h-3 w-3 text-purple-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold text-gray-900">{businessCount}</div>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all hover:shadow-lg border-l-4 border-l-gray-500 ${sourceFilter === "others" ? "ring-2 ring-gray-200" : ""}`}
              onClick={() => setSourceFilter(sourceFilter === "others" ? "all" : "others")}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-medium text-gray-600">Other Leads</CardTitle>
                <div className="p-1 bg-gray-100 rounded">
                  <Users className="h-3 w-3 text-gray-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold text-gray-900">{othersCount}</div>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all hover:shadow-lg border-l-4 border-l-orange-500 ${sourceFilter === "callback" ? "ring-2 ring-orange-200" : ""}`}
              onClick={() => setSourceFilter(sourceFilter === "callback" ? "all" : "callback")}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-medium text-gray-600">Call Back</CardTitle>
                <div className="p-1 bg-orange-100 rounded">
                  <PhoneCall className="h-3 w-3 text-orange-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold text-gray-900">{callbackCount}</div>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all hover:shadow-lg border-l-4 border-l-cyan-500 ${sourceFilter === "enquiry" ? "ring-2 ring-cyan-200" : ""}`}
              onClick={() => setSourceFilter(sourceFilter === "enquiry" ? "all" : "enquiry")}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-medium text-gray-600">Enquiry</CardTitle>
                <div className="p-1 bg-cyan-100 rounded">
                  <HelpCircle className="h-3 w-3 text-cyan-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-bold text-gray-900">{enquiryCount}</div>
              </CardContent>
            </Card>
          </div>

          {/* Leads Table */}
          <Card className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b">
              <div className="flex justify-between items-center">
                <CardTitle className="text-gray-900">
                  All Leads{" "}
                  {sourceFilter !== "all" &&
                    `(${sourceFilter.charAt(0).toUpperCase() + sourceFilter.slice(1).replace("-", " ")})`}
                </CardTitle>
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
                  <Button onClick={handleExport} className="bg-green-600 hover:bg-green-700">
                    <Download className="h-4 w-4 mr-2" />
                    Export as Excel
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold text-gray-700">Lead ID</TableHead>
                    <TableHead className="font-semibold text-gray-700">Name</TableHead>
                    <TableHead className="font-semibold text-gray-700">Email</TableHead>
                    <TableHead className="font-semibold text-gray-700">Phone</TableHead>
                    <TableHead className="font-semibold text-gray-700">Address</TableHead>
                    <TableHead className="font-semibold text-gray-700">Source</TableHead>
                    <TableHead className="font-semibold text-gray-700">Total Orders</TableHead>
                    <TableHead className="font-semibold text-gray-700">Created Date</TableHead>
                    <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead) => (
                    <TableRow key={lead.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium text-blue-600">{lead.id}</TableCell>
                      <TableCell className="font-medium">{lead.name}</TableCell>
                      <TableCell>{lead.email}</TableCell>
                      <TableCell>{lead.phone}</TableCell>
                      <TableCell className="max-w-xs truncate">{lead.address}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getSourceIcon(lead.source)}
                          <span className="text-sm">{lead.source}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-semibold">
                          {lead.totalOrders}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">{lead.createdDate}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="hover:bg-blue-50 bg-transparent"
                            onClick={() => handleViewProfile(lead.id)}
                          >
                            <Eye className="h-4 w-4 text-blue-600" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="hover:bg-blue-50 bg-transparent"
                            onClick={() => handleEditLead(lead.id)}
                          >
                            <Edit className="h-4 w-4 text-blue-600" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(lead.id)}
                            className="hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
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
