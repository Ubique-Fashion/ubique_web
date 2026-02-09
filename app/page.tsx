"use client";

import { useState } from "react";

export default function Home() {
  const [preview, setPreview] = useState<string | null>(null);

  function handleImage(e: any) {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  }

  return (
    <main className="phone">
      <div className="header">
        <div className="logo">UBIQUE</div>
        <div className="subtitle">Your AI stylist. Show me your outfit.</div>
      </div>

      <div className="main-card">
        <div className="upload-box">
          <div className="upload-circle">✦</div>

          <div style={{ fontWeight: 500 }}>Upload your outfit</div>

          <div style={{ fontSize: 13, color: "#6f6f7a", marginTop: 6 }}>
            Mirror selfie, fitting room, or screenshot — all work.
          </div>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            style={{ marginTop: 16 }}
          />

          {preview && (
            <img
              src={preview}
              style={{
                marginTop: 16,
                width: "100%",
                borderRadius: 16,
              }}
            />
          )}

          <button className="analyze-btn">Analyze my look</button>

          <div className="helper">No signup. Try Ubique instantly.</div>
        </div>

        <div className="bubble">
          “I’ll tell you honestly if it works — and exactly how to improve it.”
        </div>
      </div>
    </main>
  );
}
