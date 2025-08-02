"use client"
// import { prisma } from "@/lib/prisma";
import { useState, useEffect } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { Plus, User, Wrench, Calendar } from "lucide-react"
import { useSearchParams, useRouter } from "next/navigation"

import { createLead } from "../actions/lead-func"
export default function CreateOrderPage() {


const handleLead = async () => {

  console.log("The services are ",services)
  const result = await createLead(leadData)

  if (result.success) {
    console.log("Lead created:", result)
  } else {
    console.error("Failed to create lead:", result.error)
  }
}




  const searchParams = useSearchParams()
  const router = useRouter()
  const isEditMode = searchParams.get("mode") === "edit"

  const [leadData, setLeadData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
    sourceOfLead: "",
    orders:[
      {code:"ER",
      date:"2025-09-07T08:40:13.112Z"}
  ],
    
  })

  const [services, setServices] = useState([])
  const [currentService, setCurrentService] = useState({
    service: "",
    childService: "",
    date: "",
  })

  const [paymentMethod, setPaymentMethod] = useState("")
  const [rescheduleDate, setRescheduleDate] = useState("")
  const { toast } = useToast()

const[orders,setOrders]=useState({

})



  // Load edit data if in edit mode
  useEffect(() => {
    if (isEditMode) {
      const editOrderData = localStorage.getItem("editOrder")
      if (editOrderData) {
        const orderData = JSON.parse(editOrderData)
        setLeadData({
          name: orderData.customerName || "",
          email: orderData.email || "",
          phone: orderData.phone || "",
          address: orderData.address || "",
          pincode: "",
          sourceOfLead: "whatsapp",
        })
        setServices([
          {
            id: 1,
            service: "cleaning",
            childService: orderData.service || "",
            date: orderData.date || "",
          },
        ])
        setPaymentMethod("cash")
      }
    }
  }, [isEditMode])

  const handleAddService = () => {
    console.log("Service")
    if (currentService.service && currentService.childService && currentService.date) {
      setServices([...services, { ...currentService, id: Date.now() }])
      setCurrentService({ service: "", childService: "", date: "" })
      toast({
        title: "Service Added",
        description: "Service has been added to the order.",
      })
    }
    
  }

  const handleBooking = () => {

    console.log("Booking")
    if (leadData.name && leadData.phone && services.length > 0 && paymentMethod) {
      toast({
        title: isEditMode ? "Order Updated" : "Booking Confirmed",
        description: isEditMode ? "Order has been updated successfully!" : "Order has been created successfully!",
      })

      // Clear localStorage and redirect
      localStorage.removeItem("editOrder")
      router.push(isEditMode ? "/scheduled-orders" : "/")
    } else {
      toast({
        title: "Missing Information",
        description: "Please fill all required fields.",
        variant: "destructive",
      })
    }
  }

  const handleReschedule = () => {
    if (rescheduleDate) {
      toast({
        title: "Order Rescheduled",
        description: `Order has been rescheduled to ${rescheduleDate}`,
      })
      localStorage.removeItem("editOrder")
      router.push("/scheduled-orders")
    }
  }

  const childServices = {
    cleaning: [
      "Wash Room Full Deep Cleaning",
      "2 BHK Home Full Deep Cleaning",
      "1 BHK Full Deep Cleaning",
      "Wash Room Lite Cleaning",
    ],
    plumbing: ["Plumbing Service Repair", "Tap Water Leakage Repairs", "Plumbing Visiting Charge"],
    electrical: ["Electrical Service", "Electrical Repair", "Wiring Service"],
    "car-wash": ["Car Wash Service", "Car Interior Cleaning", "Car Detailing"],
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <h1 className="text-lg font-semibold text-gray-900">{isEditMode ? "Edit Order" : "Create Order"}</h1>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
          {/* Section 1: Lead Information */}
          <Card className="shadow-lg border-l-4 border-l-blue-500">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <User className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-gray-900">Lead Information</CardTitle>
                  <CardDescription>Enter customer details and lead source</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Customer Name *</Label>
                  <Input
                    id="name"
                    value={leadData.name}
                    onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                    placeholder="Enter customer name"
                    className="border-gray-300"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={leadData.email}
                    onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                    placeholder="Enter email address"
                    className="border-gray-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={leadData.phone}
                    onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })}
                    placeholder="Enter phone number"
                    className="border-gray-300"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pincode">Pincode</Label>
                  <Input
                    id="pincode"
                    value={leadData.pincode}
                    onChange={(e) => setLeadData({ ...leadData, pincode: e.target.value })}
                    placeholder="Enter pincode"
                    className="border-gray-300"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={leadData.address}
                  onChange={(e) => setLeadData({ ...leadData, address: e.target.value })}
                  placeholder="Enter full address"
                  className="border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sourceOfLead">Source of Lead *</Label>
                <Select
                  value={leadData.sourceOfLead}
                  onValueChange={(value) => setLeadData({ ...leadData, sourceOfLead: value })}
                >
                  <SelectTrigger className="border-gray-300">
                    <SelectValue placeholder="Select lead source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="WATTSAPP">WhatsApp Leads</SelectItem>
                    <SelectItem value="CALLCENTER">Call Center Leads</SelectItem>
                    <SelectItem value="B_P">Business Leads</SelectItem>
                    <SelectItem value="OTHER">Others</SelectItem>
                  </SelectContent>
                  
                </Select>
              </div>

              

              <button className="bg-blue-300 p-2" onClick={handleLead}>Create Lead</button>
            </CardContent>
          </Card>

          {/* Section 2: Service Selection */}
          <Card className="shadow-lg border-l-4 border-l-green-500">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Wrench className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <CardTitle className="text-gray-900">Service Selection</CardTitle>
                  <CardDescription>Add services to the order</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="service">Service Type</Label>
                  <Select
                    value={currentService.service}
                    onValueChange={(value) =>
                      setCurrentService({ ...currentService, service: value, childService: "" })
                    }
                  >
                    <SelectTrigger className="border-gray-300">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cleaning">Cleaning</SelectItem>
                      <SelectItem value="plumbing">Plumbing</SelectItem>
                      <SelectItem value="electrical">Electrical</SelectItem>
                      <SelectItem value="car-wash">Car Wash</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="childService">Specific Service</Label>
                  <Select
                    value={currentService.childService}
                    onValueChange={(value) => setCurrentService({ ...currentService, childService: value })}
                    disabled={!currentService.service}
                  >
                    <SelectTrigger className="border-gray-300">
                      <SelectValue placeholder="Select specific service" />
                    </SelectTrigger>
                    <SelectContent>
                      {currentService.service &&
                        childServices[currentService.service]?.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serviceDate">Service Date</Label>
                  <Input
                    id="serviceDate"
                    type="date"
                    value={currentService.date}
                    onChange={(e) => setCurrentService({ ...currentService, date: e.target.value })}
                    className="border-gray-300"
                  />
                </div>
              </div>

              {!isEditMode && (
                <Button
                  onClick={handleAddService}
                  className="bg-green-600 hover:bg-green-700"
                  disabled={!currentService.service || !currentService.childService || !currentService.date}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Service
                </Button>
              )}

              {/* Added Services */}
              {services.length > 0 && (
                <div className="space-y-2">
                  <Label>Added Services</Label>
                  <div className="space-y-2">
                    {services.map((service, index) => (
                      <div
                        key={service.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border"
                      >
                        <div>
                          <p className="font-medium text-gray-900">{service.childService}</p>
                          <p className="text-sm text-gray-600">Date: {service.date}</p>
                        </div>
                        <Badge variant="outline">{service.service}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reschedule Option for Edit Mode */}
              {isEditMode && (
                <div className="space-y-2">
                  <Label htmlFor="rescheduleDate">Reschedule Date</Label>
                  <div className="flex gap-2">
                    <Input
                      id="rescheduleDate"
                      type="date"
                      value={rescheduleDate}
                      onChange={(e) => setRescheduleDate(e.target.value)}
                      className="border-gray-300"
                    />
                    <Button
                      onClick={handleReschedule}
                      variant="outline"
                      className="bg-orange-50 border-orange-200 hover:bg-orange-100"
                      disabled={!rescheduleDate}
                    >
                      Reschedule
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Section 3: Booking Confirmation */}
          <Card className="shadow-lg border-l-4 border-l-purple-500">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Calendar className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <CardTitle className="text-gray-900">Booking Confirmation</CardTitle>
                  <CardDescription>Review details and confirm booking</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              {/* Customer Summary */}
              {leadData.name && (
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2">Customer Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <p>
                      <span className="font-medium">Name:</span> {leadData.name}
                    </p>
                    <p>
                      <span className="font-medium">Phone:</span> {leadData.phone}
                    </p>
                    {leadData.email && (
                      <p>
                        <span className="font-medium">Email:</span> {leadData.email}
                      </p>
                    )}
                    <p>
                      <span className="font-medium">Source:</span> {leadData.sourceOfLead}
                    </p>
                  </div>
                  {leadData.address && (
                    <p className="text-sm mt-2">
                      <span className="font-medium">Address:</span> {leadData.address}
                    </p>
                  )}
                </div>
              )}

              {/* Services Summary */}
              {services.length > 0 && (
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2">Service Details</h4>
                  <div className="space-y-2">
                    {services.map((service, index) => (
                      <div key={service.id} className="flex justify-between items-center text-sm">
                        <span>{service.childService}</span>
                        <span className="text-green-700 font-medium">{service.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Payment Method */}
              <div className="space-y-2">
                <Label htmlFor="paymentMethod">Payment Method *</Label>
                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger className="border-gray-300">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="online">Online</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleBooking}
                className="w-full bg-purple-600 hover:bg-purple-700 h-12 text-lg font-semibold"
                disabled={!leadData.name || !leadData.phone || services.length === 0 || !paymentMethod}
              >
                {isEditMode ? "Update Order" : "Confirm Booking"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
