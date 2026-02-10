import { useState, useEffect } from "react";

export default function TeddyCard() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.innerHTML = "❤️";
      heart.className = "heart";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = Math.random() * 20 + 15 + "px";
      heart.style.animationDuration = Math.random() * 3 + 4 + "s";
      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 6000);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <div className="teddy">🧸</div>

      <h1>Happy Teddy Day!</h1>

      <p>
        To my favorite teddy,  
        the one who makes my world softer,  
        warmer, and happier ❤️
      </p>

      <button onClick={() => setShow(true)}>
        Open My Heart 💌
      </button>

      {show && (
        <div className="hidden">
          You’re my comfort, my peace,  
          and my forever hug 🥺💖  
          I love you endlessly 🧸
        </div>
      )}
    </div>
  );
}
