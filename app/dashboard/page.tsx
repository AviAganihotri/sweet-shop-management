"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { apiClient, type Sweet } from "@/lib/api-client"
import { Navbar } from "@/components/navbar"
import { SweetCard } from "@/components/sweet-card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [sweets, setSweets] = useState<Sweet[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [purchasingId, setPurchasingId] = useState<number | null>(null)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login")
    }
  }, [user, authLoading, router])

  useEffect(() => {
    const loadSweets = async () => {
      try {
        const data = await apiClient.getSweets()
        setSweets(data)
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load sweets",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      loadSweets()
    }
  }, [user, toast])

  const handlePurchase = async (sweet: Sweet) => {
    setPurchasingId(sweet.id)
    try {
      const result = await apiClient.purchaseSweet(sweet.id)
      toast({
        title: "Purchase Successful!",
        description: result.message,
      })
      // Update local state
      setSweets((prev) => prev.map((s) => (s.id === sweet.id ? { ...s, quantity: result.remaining_quantity } : s)))
    } catch (error) {
      toast({
        title: "Purchase Failed",
        description: error instanceof Error ? error.message : "Failed to purchase",
        variant: "destructive",
      })
    } finally {
      setPurchasingId(null)
    }
  }

  const categories = ["all", ...Array.from(new Set(sweets.map((s) => s.category)))]

  const filteredSweets = sweets.filter((sweet) => {
    const matchesSearch =
      searchQuery === "" ||
      sweet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sweet.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || sweet.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  if (authLoading || !user) {
    return null
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-balance">Browse Our Sweet Collection</h1>
          <p className="text-muted-foreground text-lg">Discover delightful treats from our premium selection</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search sweets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Sweet Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading sweets...</p>
          </div>
        ) : filteredSweets.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No sweets found matching your criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSweets.map((sweet) => (
              <SweetCard
                key={sweet.id}
                sweet={sweet}
                onPurchase={handlePurchase}
                isPurchasing={purchasingId === sweet.id}
              />
            ))}
          </div>
        )}
      </div>
      <Toaster />
    </div>
  )
}
