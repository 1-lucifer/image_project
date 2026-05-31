import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

const images = [
  "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
];

function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="app">
      <h1>React Image Gallery</h1>

      {/* Gallery */}
      <div className="grid">
        {images.map((img, index) => (
          <div key={index} className="card" onClick={() => setSelected(img)}>
            <img src={img} alt={`img-${index}`} />
          </div>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <img src={selected} alt="selected" />
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);