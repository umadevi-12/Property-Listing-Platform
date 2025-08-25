import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const ReviewSection = ({ propertyId }) => {
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const { currentUser, isAuthenticated } = useAuth();
  
  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please sign in to leave a review');
      return;
    }
    
    const review = {
      id: Date.now(),
      userId: currentUser.uid,
      userName: currentUser.name || currentUser.email,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString(),
      propertyId: propertyId
    };
    
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '' });
    
  };
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-card mt-6">
      <h3 className="text-xl font-semibold mb-4">Reviews</h3>
      
      {/* Review Form */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmitReview} className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium mb-3">Write a Review</h4>
          
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Rating</label>
            <select 
              value={newReview.rating} 
              onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
              className="rounded-lg border px-3 py-2"
            >
              <option value={5}>5 ★</option>
              <option value={4}>4 ★</option>
              <option value={3}>3 ★</option>
              <option value={2}>2 ★</option>
              <option value={1}>1 ★</option>
            </select>
          </div>
          
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">Comment</label>
            <textarea 
              value={newReview.comment} 
              onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
              rows={3}
              className="w-full rounded-lg border px-3 py-2"
              placeholder="Share your experience with this property..."
            />
          </div>
          
          <button 
            type="submit" 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            disabled={!newReview.comment.trim()}
          >
            Submit Review
          </button>
        </form>
      ) : (
        <p className="text-gray-500 mb-6">Please sign in to leave a review.</p>
      )}
      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map(review => (
            <div key={review.id} className="border-b pb-4 last:border-b-0">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-medium">
                  {review.userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium">{review.userName}</p>
                  <div className="flex items-center">
                    <span className="text-yellow-500">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                    <span className="text-sm text-gray-500 ml-2">
                      {new Date(review.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No reviews yet. Be the first to review!</p>
      )}
    </div>
  );
};

export default ReviewSection;