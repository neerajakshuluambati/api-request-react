import React, { useState } from "react";

function App() {
  const [imageUrl, setImageUrl] = useState("");

  const loadImage = async () => {
    try {
      const res = await fetch("https://picsum.photos/v2/list?page=2&limit=10");
      const data = await res.json();
      setImageUrl(data.url); // correct image URL
    } catch (error) {
      console.error("Error loading image:", error);
    }
  };

  return (
    <div className="container text-center mt-5">

      <button 
        className="btn btn-primary px-4 py-2"
        onClick={loadImage}
      >
        Load Image
      </button>

      {imageUrl && (
        <div className="mt-4">
          <img 
            src={imageUrl}
            alt="Loaded"
            className="img-fluid rounded shadow"
            style={{ maxWidth: "350px" }}
          />
        </div>
      )}

    </div>
  );
}

export default App;
