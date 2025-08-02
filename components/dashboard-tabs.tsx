"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function DashboardTabs() {
  return (
    <Tabs defaultValue="orders" className="space-y-4">
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="orders">Orders</TabsTrigger>
        <TabsTrigger value="leads">Leads</TabsTrigger>
        <TabsTrigger value="revenue">Revenue</TabsTrigger>
        <TabsTrigger value="expenses">Expenses</TabsTrigger>
        <TabsTrigger value="enquiry">Enquiry Leads</TabsTrigger>
      </TabsList>

      <TabsContent value="orders" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Order Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Status</TableHead>
                  <TableHead>Count</TableHead>
                  <TableHead>Percentage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Completed Orders</TableCell>
                  <TableCell>573</TableCell>
                  <TableCell>65%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Pending Orders</TableCell>
                  <TableCell>234</TableCell>
                  <TableCell>27%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Cancelled Orders</TableCell>
                  <TableCell>67</TableCell>
                  <TableCell>8%</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Most Ordered Services</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service Type</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead>Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Wash Room Full Deep Cleaning</TableCell>
                  <TableCell>145</TableCell>
                  <TableCell>₹14,500</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>2 BHK Home Full Deep Cleaning</TableCell>
                  <TableCell>98</TableCell>
                  <TableCell>₹19,600</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Plumbing Service Repair</TableCell>
                  <TableCell>87</TableCell>
                  <TableCell>₹8,700</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Car Wash Service</TableCell>
                  <TableCell>76</TableCell>
                  <TableCell>₹3,800</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Electrical Service</TableCell>
                  <TableCell>65</TableCell>
                  <TableCell>₹6,500</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="leads" className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Leads Summary</h3>
          <Select defaultValue="7-days">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7-days">Past 7 days</SelectItem>
              <SelectItem value="15-days">Past 15 days</SelectItem>
              <SelectItem value="30-days">Past 30 days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lead Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lead Type</TableHead>
                  <TableHead>Count</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Total Leads</TableCell>
                  <TableCell>2,350</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>WhatsApp Leads</TableCell>
                  <TableCell>856</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Call Center Leads</TableCell>
                  <TableCell>634</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Business Leads</TableCell>
                  <TableCell>523</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Others</TableCell>
                  <TableCell>337</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Detailed Lead Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Call Center</TableHead>
                  <TableHead>Business</TableHead>
                  <TableHead>Others</TableHead>
                  <TableHead>WhatsApp</TableHead>
                  <TableHead>Call Back</TableHead>
                  <TableHead>Enquiry</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>2024-01-15</TableCell>
                  <TableCell>45</TableCell>
                  <TableCell>32</TableCell>
                  <TableCell>18</TableCell>
                  <TableCell>67</TableCell>
                  <TableCell>23</TableCell>
                  <TableCell>12</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>2024-01-14</TableCell>
                  <TableCell>38</TableCell>
                  <TableCell>28</TableCell>
                  <TableCell>15</TableCell>
                  <TableCell>52</TableCell>
                  <TableCell>19</TableCell>
                  <TableCell>8</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="revenue" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold">₹45,231</div>
                  <div className="text-sm text-muted-foreground">Total Completed Order Revenue</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold">₹28,456</div>
                  <div className="text-sm text-muted-foreground">Vendor Revenue</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold">₹16,775</div>
                  <div className="text-sm text-muted-foreground">Snickr Revenue</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="expenses" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Expense Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Expense Type</TableHead>
                  <TableHead>Overall Expenses</TableHead>
                  <TableHead>Today's Expense</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Marketing</TableCell>
                  <TableCell>₹5,234</TableCell>
                  <TableCell>₹234</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Operations</TableCell>
                  <TableCell>₹3,456</TableCell>
                  <TableCell>₹156</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Equipment</TableCell>
                  <TableCell>₹2,345</TableCell>
                  <TableCell>₹0</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Staff</TableCell>
                  <TableCell>₹1,199</TableCell>
                  <TableCell>₹89</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="enquiry" className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Enquiry Leads Summary</h3>
          <Select defaultValue="7-days">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7-days">Past 7 days</SelectItem>
              <SelectItem value="15-days">Past 15 days</SelectItem>
              <SelectItem value="30-days">Past 30 days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Enquiry Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Source of Leads</TableHead>
                  <TableHead>Call Back Leads</TableHead>
                  <TableHead>Pending</TableHead>
                  <TableHead>Overall Enquiry</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>2024-01-15</TableCell>
                  <TableCell>WhatsApp</TableCell>
                  <TableCell>23</TableCell>
                  <TableCell>12</TableCell>
                  <TableCell>35</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>2024-01-14</TableCell>
                  <TableCell>Call Center</TableCell>
                  <TableCell>19</TableCell>
                  <TableCell>8</TableCell>
                  <TableCell>27</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>2024-01-13</TableCell>
                  <TableCell>Business</TableCell>
                  <TableCell>15</TableCell>
                  <TableCell>5</TableCell>
                  <TableCell>20</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
