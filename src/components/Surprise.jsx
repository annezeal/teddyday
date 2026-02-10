import { useState } from "react";

export default function BeMyTeddy() {
  const [yesClicked, setYesClicked] = useState(false);
  const [noStyle, setNoStyle] = useState({});

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    setNoStyle({
      transform: `translate(${x}px, ${y}px)`
    });
  };

  return (
    <section className="section final">
      <h2>One Last Thing… 🥺</h2>
      <p className="letter">
        Will you be my teddy 🧸  
        not just today,  
        but forever?
      </p>

      {!yesClicked ? (
        <div className="buttons">
          <button className="yes" onClick={() => setYesClicked(true)}>
            Yes 💖
          </button>

          <button
            className="no"
            style={noStyle}
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
          >
            No 🙈
          </button>
        </div>
      ) : (
        <p className="success">
          Yayyy 🥹❤️  
          I promise to be your teddy forever 🧸💞
        </p>
      )}
    </section>
  );
}
