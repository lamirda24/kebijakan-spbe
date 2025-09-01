"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, ExternalLink, Filter } from "lucide-react"
import { SocialShare } from "@/components/social-share"

// Mock data for law files
const mockFiles = [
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

const categories = [
  "All",
  "Employment Law",
  "Business Law",
  "Housing Law",
  "Family Law",
  "Consumer Law",
  "Immigration Law",
]

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const visibleFiles = mockFiles.filter((file) => file.isVisible)
  const filteredFiles =
    selectedCategory === "All" ? visibleFiles : visibleFiles.filter((file) => file.category === selectedCategory)

  const handleDownload = (file: (typeof mockFiles)[0]) => {
    // In a real app, this would trigger the actual file download
    console.log(`Downloading: ${file.name}`)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Legal Resource Collective</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Access essential legal documents and guides to understand your rights and navigate legal processes with
              confidence.
            </p>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-2 mb-6">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">Filter by category:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="text-sm"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Files Grid */}
      <main className="container mx-auto px-4 pb-12">
        <div className="grid gap-4 md:gap-6">
          {filteredFiles.map((file) => (
            <Card key={file.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <CardTitle className="text-lg">{file.name}</CardTitle>
                    <CardDescription className="text-sm">{file.description}</CardDescription>
                  </div>
                  <Badge variant="secondary" className="ml-4 shrink-0">
                    {file.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{file.downloadCount.toLocaleString()} downloads</span>
                    <span>Added {new Date(file.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <SocialShare
                      title={file.name}
                      description={file.description}
                      url={`${typeof window !== "undefined" ? window.location.origin : ""}#file-${file.id}`}
                    />
                    <Button size="sm" onClick={() => handleDownload(file)} className="gap-2">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredFiles.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No files found in this category.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Legal Resource Collective. Educational resources only.
            </p>
            <div className="flex items-center gap-4">
              <SocialShare
                title="Legal Resource Collective"
                description="Access essential legal documents and guides to understand your rights and navigate legal processes with confidence."
                className="text-sm"
              />
              <Button variant="outline" size="sm" asChild>
                <a href="/admin" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Admin Dashboard
                </a>
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
