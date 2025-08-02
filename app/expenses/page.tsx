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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Edit, Trash2, ArrowUpDown } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const expenseData = [
  {
    id: 1,
    type: "Marketing",
    amount: 5000,
    forWhom: "Digital Ads",
    comments: "Facebook and Google ads campaign",
    date: "2024-01-15",
  },
  {
    id: 2,
    type: "Operations",
    amount: 2500,
    forWhom: "Equipment Maintenance",
    comments: "Monthly equipment servicing",
    date: "2024-01-14",
  },
  {
    id: 3,
    type: "Staff",
    amount: 1200,
    forWhom: "John Doe",
    comments: "Travel allowance",
    date: "2024-01-13",
  },
]

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState(expenseData)
  const [formData, setFormData] = useState({
    type: "",
    amount: "",
    forWhom: "",
    comments: "",
    date: "",
  })
  const [rowsPerPage, setRowsPerPage] = useState("10")
  const [currentPage, setCurrentPage] = useState(1)
  const [sortOrder, setSortOrder] = useState("newest")
  const { toast } = useToast()
  const [editingExpense, setEditingExpense] = useState(null)

  const sortedExpenses = expenses.sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    } else {
      return new Date(a.date).getTime() - new Date(b.date).getTime()
    }
  })

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    setFormData({
      type: expense.type,
      amount: expense.amount.toString(),
      forWhom: expense.forWhom,
      comments: expense.comments,
      date: expense.date,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editingExpense) {
      const updatedExpenses = expenses.map((expense) =>
        expense.id === editingExpense.id
          ? {
              ...expense,
              type: formData.type,
              amount: Number.parseFloat(formData.amount),
              forWhom: formData.forWhom,
              comments: formData.comments,
              date: formData.date,
            }
          : expense,
      )
      setExpenses(updatedExpenses)
      setEditingExpense(null)
      toast({
        title: "Expense Updated",
        description: "Expense has been updated successfully!",
      })
    } else {
      const newExpense = {
        id: expenses.length + 1,
        type: formData.type,
        amount: Number.parseFloat(formData.amount),
        forWhom: formData.forWhom,
        comments: formData.comments,
        date: formData.date,
      }
      setExpenses([...expenses, newExpense])
      toast({
        title: "Expense Added",
        description: "New expense has been added successfully!",
      })
    }

    setFormData({ type: "", amount: "", forWhom: "", comments: "", date: "" })
  }

  const handleDelete = (id) => {
    const updatedExpenses = expenses.filter((expense) => expense.id !== id)
    setExpenses(updatedExpenses)
    toast({
      title: "Expense Deleted",
      description: "Expense has been deleted successfully!",
    })
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <h1 className="text-lg font-semibold text-gray-900">Expenses</h1>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
          {/* Add Expense Form */}
          <Card className="shadow-lg border-l-4 border-l-blue-500">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50">
              <CardTitle className="text-gray-900">{editingExpense ? "Edit Expense" : "Add New Expense"}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Expense Type</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select expense type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Marketing">Marketing</SelectItem>
                        <SelectItem value="Operations">Operations</SelectItem>
                        <SelectItem value="Equipment">Equipment</SelectItem>
                        <SelectItem value="Staff">Staff</SelectItem>
                        <SelectItem value="Travel">Travel</SelectItem>
                        <SelectItem value="Utilities">Utilities</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="Enter amount"
                      className="border-gray-300"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="forWhom">For Whom</Label>
                    <Input
                      id="forWhom"
                      value={formData.forWhom}
                      onChange={(e) => setFormData({ ...formData, forWhom: e.target.value })}
                      placeholder="Enter recipient/purpose"
                      className="border-gray-300"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="comments">Comments</Label>
                    <Textarea
                      id="comments"
                      value={formData.comments}
                      onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                      placeholder="Enter comments"
                      className="border-gray-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="border-gray-300"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                    {editingExpense ? "Update Expense" : "Add Expense"}
                  </Button>
                  {editingExpense && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setEditingExpense(null)
                        setFormData({ type: "", amount: "", forWhom: "", comments: "", date: "" })
                      }}
                    >
                      Cancel Edit
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Expenses Table */}
          <Card className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b">
              <div className="flex justify-between items-center">
                <CardTitle className="text-gray-900">Expenses List</CardTitle>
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
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold text-gray-700">Expense Type</TableHead>
                    <TableHead className="font-semibold text-gray-700">Amount</TableHead>
                    <TableHead className="font-semibold text-gray-700">For Whom</TableHead>
                    <TableHead className="font-semibold text-gray-700">Comments</TableHead>
                    <TableHead className="font-semibold text-gray-700">Date</TableHead>
                    <TableHead className="font-semibold text-gray-700">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedExpenses.map((expense) => (
                    <TableRow key={expense.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium">{expense.type}</TableCell>
                      <TableCell className="font-semibold text-green-600">₹{expense.amount.toLocaleString()}</TableCell>
                      <TableCell>{expense.forWhom}</TableCell>
                      <TableCell>{expense.comments}</TableCell>
                      <TableCell>{expense.date}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(expense)}
                            className="hover:bg-blue-50"
                          >
                            <Edit className="h-4 w-4 text-blue-600" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(expense.id)}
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
                  <p className="text-sm font-medium text-gray-700">Show entries per page</p>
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
