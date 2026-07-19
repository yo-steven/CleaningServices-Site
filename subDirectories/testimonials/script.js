// Fetch and display Google reviews
async function loadGoogleReviews() {
  const reviewsContainer = document.getElementById('googleReviews');

  try {
    const response = await fetch('/api/google-reviews');
    const data = await response.json();

    if (data.reviews && data.reviews.length > 0) {
      reviewsContainer.innerHTML = '';

      data.reviews.forEach((review, index) => {
        const reviewDate = new Date(review.time * 1000).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });

        const reviewDiv = document.createElement('div');
        reviewDiv.className = 'reviews';
        reviewDiv.innerHTML = `
          <span>
            <i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i><i class="fa fa-star"></i>
          </span>
          <i>${reviewDate} by ${review.author_name} on Google</i>
          <br>
          <p class="reviewDesc">‟${review.text}"</p>
          ${index < data.reviews.length - 1 ? '<br><hr><br>' : ''}
        `;

        reviewsContainer.appendChild(reviewDiv);
      });
    } else {
      reviewsContainer.innerHTML = '<p style="text-align: center; color: #666;">No reviews available at the moment.</p>';
    }
  } catch (error) {
    console.error('Error loading reviews:', error);
    reviewsContainer.innerHTML = '<p style="text-align: center; color: #d9534f;">Failed to load reviews. Please try again later.</p>';
  }
}

// Load reviews when page loads
document.addEventListener('DOMContentLoaded', loadGoogleReviews);