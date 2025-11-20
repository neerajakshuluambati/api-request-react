import React, { useState } from 'react';
import './Home.css'; // Import the CSS file named Home.css

const Home = () => {
  // State to hold the array of fetched image objects
  const [images, setImages] = useState([]);
  // State for loading status (to disable the button)
  const [isLoading, setIsLoading] = useState(false);
  // State for error handling
  const [error, setError] = useState(null);

  // Function to fetch random images from the API
  const fetchRandomImages = async () => {
    setIsLoading(true); 
    setError(null);    
    setImages([]); // Clear previous images

    // Picsum API endpoint: gets a list of 10 images from a random page
    const randomPage = Math.floor(Math.random() * 100) + 1;
    const apiUrl = `https://picsum.photos/v2/list?page=${randomPage}&limit=10`;

    try {
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Map the response data to create a list of objects with the required image URL
      const imageList = data.map(item => ({
        id: item.id,
        // Construct the image URL to request a specific size (300x200) for a consistent grid
        url: `https://picsum.photos/id/${item.id}/300/200` 
      }));
      
      setImages(imageList);
      
    } catch (err) {
      console.error("Failed to fetch images:", err);
      setError("Failed to load images. Please check the network.");
      
    } finally {
      setIsLoading(false); 
    }
  };

  return (
    <div className="home-container">
      
      <button 
        onClick={fetchRandomImages} 
        disabled={isLoading} 
        className="fetch-button"
      >
        {isLoading ? 'Loading Images...' : 'Click to Fetch Random Images'}
      </button>

      {/* Display Error Message */}
      {error && <p className="error-message">🛑 {error}</p>}

      {/* Display Images in a Grid */}
      <div className="image-grid">
        {isLoading && <p className="loading-message">⏳ Loading 10 beautiful images...</p>}

        {/* Loop through the images array and display each one */}
        {images.length > 0 && images.map((img) => (
          <div key={img.id} className="image-card">
            <img src={img.url} alt={`Random Pic ${img.id}`} className="random-image" />
          </div>
        ))}
        
        {/* Placeholder text if no action has been taken */}
        {!isLoading && !error && images.length === 0 && (
            <p className="placeholder-text">Click the button to load some random images from the API!</p>
        )}
      </div>
      
    </div>
  );
};

export default Home;