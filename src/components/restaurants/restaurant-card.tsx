import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Restaurant } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin } from 'lucide-react';
import { StarRating } from '@/components/common/star-rating';
import { useLanguage } from '@/context/language-context';

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const image = PlaceHolderImages.find((img) => img.id === restaurant.imageId);
  const { language } = useLanguage();
  const reviewsText = language === 'id' ? 'ulasan' : 'reviews';
  
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in">
      <CardContent className="p-0">
        <div className="relative h-48 w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
        </div>
        <div className="p-4 space-y-2">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-headline font-semibold text-lg leading-tight">{restaurant.name}</h3>
            <Badge variant="secondary" className="flex-shrink-0">{restaurant.cuisine}</Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{restaurant.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
            <StarRating rating={restaurant.rating} />
            <span className="font-semibold text-foreground">{restaurant.rating.toFixed(1)}</span>
            <span className="text-xs">({restaurant.reviews.length} {reviewsText})</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
