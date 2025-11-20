import React, { useState } from "react";

function App() {
  const [imageUrl, setImageUrl] = useState("");

  const loadImage = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/photos/1");
    const data = await res.json();
    setImageUrl(data.url); // show main image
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
            style={{ maxWidth: "100px" }}
          />
        </div>
      )}

    </div>
  );
}

export default App;
