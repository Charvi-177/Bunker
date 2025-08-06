import React from 'react';
import { Star, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

interface ReviewsSectionProps {
  reviews: Review[];
  overallRating: number;
  totalReviews: number;
}

const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, overallRating, totalReviews }) => {
  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="flex items-center justify-between p-6 bg-sage-light/30 rounded-2xl">
        <div className="flex items-center space-x-4">
          <div className="text-4xl font-bold text-foreground">{overallRating}</div>
          <div>
            <div className="flex items-center space-x-1 mb-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${
                    star <= overallRating ? 'fill-yellow-400 text-yellow-400' : 'text-sage'
                  }`}
                />
              ))}
            </div>
            <p className="text-muted-foreground">{totalReviews} reviews</p>
          </div>
        </div>
      </div>

      {/* Individual Reviews */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id} className="border-sage-light/50 hover:shadow-soft transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={review.userAvatar} alt={review.userName} />
                  <AvatarFallback className="bg-sage-light text-foreground">
                    <User className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-foreground">{review.userName}</h4>
                      <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-sage'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-foreground leading-relaxed">{review.comment}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ReviewsSection;