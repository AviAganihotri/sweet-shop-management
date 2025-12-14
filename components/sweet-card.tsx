"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Sweet } from "@/lib/api-client"
import { ShoppingCart } from "lucide-react"

interface SweetCardProps {
  sweet: Sweet
  onPurchase: (sweet: Sweet) => void
  isPurchasing?: boolean
}

export function SweetCard({ sweet, onPurchase, isPurchasing }: SweetCardProps) {
  const isOutOfStock = sweet.quantity === 0

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        <div className="aspect-square overflow-hidden rounded-t-lg bg-muted">
          <img
            src={sweet.image_url || `/placeholder.svg?height=300&width=300&query=${encodeURIComponent(sweet.name)}`}
            alt={sweet.name}
            className="object-cover w-full h-full"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-lg leading-tight">{sweet.name}</h3>
          <Badge variant="secondary" className="shrink-0">
            {sweet.category}
          </Badge>
        </div>
        {sweet.description && <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{sweet.description}</p>}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${sweet.price.toFixed(2)}</span>
          <span className={`text-sm ${isOutOfStock ? "text-destructive" : "text-muted-foreground"}`}>
            {isOutOfStock ? "Out of stock" : `${sweet.quantity} in stock`}
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full gap-2" onClick={() => onPurchase(sweet)} disabled={isOutOfStock || isPurchasing}>
          <ShoppingCart className="h-4 w-4" />
          {isOutOfStock ? "Out of Stock" : isPurchasing ? "Processing..." : "Purchase"}
        </Button>
      </CardFooter>
    </Card>
  )
}
