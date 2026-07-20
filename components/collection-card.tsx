import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, User, Leaf } from "lucide-react"

interface CollectionCardProps {
  id: string
  herbName: string
  scientificName: string
  quantity: number
  grade: string
  location: string
  collectorName: string
  collectionDate: string
  blockchainId: string
}

export function CollectionCard({
  id,
  herbName,
  scientificName,
  quantity,
  grade,
  location,
  collectorName,
  collectionDate,
  blockchainId,
}: CollectionCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-primary" />
              {herbName}
            </CardTitle>
            <CardDescription>{scientificName}</CardDescription>
          </div>
          <Badge className="bg-primary">{grade}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{location}</span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{collectorName}</span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{collectionDate}</span>
        </div>

        <div className="pt-2 border-t border-border">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Quantity:</span>
            <span className="font-medium">{quantity} kg</span>
          </div>
          <div className="flex justify-between items-center text-sm mt-1">
            <span className="text-muted-foreground">Blockchain ID:</span>
            <Badge variant="secondary" className="font-mono text-xs">
              {blockchainId.slice(0, 8)}...{blockchainId.slice(-4)}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
