import { useState } from "react";

export default function ToggleVisibility() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div
      style={{
        fontFamily: "'Cisco Sans', Arial, Helvetica, sans-serif",
        padding: "20px",
      }}
    >
      <button
        onClick={() => setIsVisible(!isVisible)}
        style={{
          backgroundColor: "#0078D4",   // Cisco blue tone
          color: "white",
          border: "none",
          padding: "12px 24px",
          fontSize: "18px",             // bigger font
          cursor: "pointer",
          borderRadius: "8px",
        }}
      >
        Toggle Text
      </button>

      {isVisible && (
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          This paragraph appears and disappears when the button is clicked.
        </p>
      )}
    </div>
  );
}
