"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Edit, Trash2, ArrowLeft, Eye, EyeOff } from "lucide-react"
import { FileUpload } from "@/components/file-upload"

// Mock data for law files (same as main page)
const initialFiles = [
  {
    id: 1,
    name: "Employment Rights Guide",
    category: "Employment Law",
    description: "Comprehensive guide to employee rights and workplace protections",
    fileUrl: "/files/employment-rights.pdf",
    downloadCount: 1247,
    createdAt: "2024-01-15",
    isVisible: true,
  },
  {
    id: 2,
    name: "Small Business Legal Checklist",
    category: "Business Law",
    description: "Essential legal requirements for starting and running a small business",
    fileUrl: "/files/business-checklist.pdf",
    downloadCount: 892,
    createdAt: "2024-01-20",
    isVisible: true,
  },
  {
    id: 3,
    name: "Tenant Rights Handbook",
    category: "Housing Law",
    description: "Know your rights as a tenant and how to protect yourself",
    fileUrl: "/files/tenant-rights.pdf",
    downloadCount: 2156,
    createdAt: "2024-01-10",
    isVisible: false,
  },
  {
    id: 4,
    name: "Family Law FAQ",
    category: "Family Law",
    description: "Frequently asked questions about divorce, custody, and family matters",
    fileUrl: "/files/family-law-faq.pdf",
    downloadCount: 743,
    createdAt: "2024-01-25",
    isVisible: true,
  },
  {
    id: 5,
    name: "Consumer Protection Guide",
    category: "Consumer Law",
    description: "Protect yourself from fraud and understand your consumer rights",
    fileUrl: "/files/consumer-protection.pdf",
    downloadCount: 1089,
    createdAt: "2024-01-18",
    isVisible: true,
  },
  {
    id: 6,
    name: "Immigration Process Overview",
    category: "Immigration Law",
    description: "Step-by-step guide to common immigration procedures",
    fileUrl: "/files/immigration-overview.pdf",
    downloadCount: 1534,
    createdAt: "2024-01-12",
    isVisible: false,
  },
]

const categories = ["Employment Law", "Business Law", "Housing Law", "Family Law", "Consumer Law", "Immigration Law"]

type FileType = (typeof initialFiles)[0]

export default function AdminPage() {
  const [files, setFiles] = useState<FileType[]>(initialFiles)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingFile, setEditingFile] = useState<FileType | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    file: null as File | null,
  })

  const handleAddFile = () => {
    if (!formData.name || !formData.category || !formData.description) return

    const newFile: FileType = {
      id: Math.max(...files.map((f) => f.id)) + 1,
      name: formData.name,
      category: formData.category,
      description: formData.description,
      fileUrl: formData.file ? `/files/${formData.file.name}` : "/files/placeholder.pdf",
      downloadCount: 0,
      createdAt: new Date().toISOString().split("T")[0],
      isVisible: true, // New files are visible by default
    }

    setFiles([...files, newFile])
    setFormData({ name: "", category: "", description: "", file: null })
    setIsAddDialogOpen(false)
  }

  const handleEditFile = () => {
    if (!editingFile || !formData.name || !formData.category || !formData.description) return

    const updatedFiles = files.map((file) =>
      file.id === editingFile.id
        ? {
            ...file,
            name: formData.name,
            category: formData.category,
            description: formData.description,
            fileUrl: formData.file ? `/files/${formData.file.name}` : file.fileUrl,
          }
        : file,
    )

    setFiles(updatedFiles)
    setFormData({ name: "", category: "", description: "", file: null })
    setEditingFile(null)
    setIsEditDialogOpen(false)
  }

  const handleDeleteFile = (id: number) => {
    setFiles(files.filter((file) => file.id !== id))
  }

  const openEditDialog = (file: FileType) => {
    setEditingFile(file)
    setFormData({
      name: file.name,
      category: file.category,
      description: file.description,
      file: null,
    })
    setIsEditDialogOpen(true)
  }

  const resetForm = () => {
    setFormData({ name: "", category: "", description: "", file: null })
    setEditingFile(null)
  }

  const toggleFileVisibility = (id: number) => {
    setFiles(files.map((file) => (file.id === id ? { ...file, isVisible: !file.isVisible } : file)))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your legal resource collection</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <a href="/" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Site
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="/" target="_blank" className="gap-2" rel="noreferrer">
                  <Eye className="h-4 w-4" />
                  Preview Site
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Files</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{files.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Visible Files</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{files.filter((f) => f.isVisible).length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Downloads</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {files.reduce((sum, file) => sum + file.downloadCount, 0).toLocaleString()}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{categories.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Add File Button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">Files</h2>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2" onClick={resetForm}>
                <Plus className="h-4 w-4" />
                Add File
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add New File</DialogTitle>
                <DialogDescription>Add a new legal document to your collection.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">File Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter file name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Enter file description"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label>File Upload</Label>
                  <FileUpload
                    onFileSelect={(file) => setFormData({ ...formData, file })}
                    accept=".pdf,.doc,.docx"
                    maxSize={10 * 1024 * 1024}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddFile}>Add File</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Files Table */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead> {/* Added Status column */}
                <TableHead>Downloads</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {files.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{file.name}</div>
                      <div className="text-sm text-muted-foreground line-clamp-1">{file.description}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{file.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={file.isVisible ? "default" : "outline"}>
                      {file.isVisible ? "Visible" : "Hidden"}
                    </Badge>
                  </TableCell>
                  <TableCell>{file.downloadCount.toLocaleString()}</TableCell>
                  <TableCell>{new Date(file.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleFileVisibility(file.id)}
                        title={file.isVisible ? "Hide from public" : "Show on public page"}
                      >
                        {file.isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => openEditDialog(file)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteFile(file.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {/* Edit Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Edit File</DialogTitle>
              <DialogDescription>Update the file information.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">File Name</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter file name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter file description"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>Replace File (optional)</Label>
                <FileUpload
                  onFileSelect={(file) => setFormData({ ...formData, file })}
                  accept=".pdf,.doc,.docx"
                  maxSize={10 * 1024 * 1024}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleEditFile}>Update File</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
