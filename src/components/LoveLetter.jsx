import { useState } from "react";

export default function LoveLetter() {
  const [open, setOpen] = useState(false);

  return (
    <section className="section">
      <h2>A Letter From My Heart 💌</h2>

      <button onClick={() => setOpen(true)}>
        Open Letter
      </button>

      {open && (
        <p className="letter" >
         Happy Teddy Day.<br/>
Today is about teddies, but somehow it still feels like it’s about you.<br/>
Because just like a teddy, you make me feel safe, calm, and at home.<br/>
You’re the comfort I look for after a long day, the warmth I didn’t know I needed, and the smile that comes without effort.<br/>

When life feels <i>loud</i>, you’re my quiet <i>peace</i>.<br/>
When things feel <i>heavy</i>, you make them <i>lighter</i> just by being there.<br/>
Your presence <i>alone</i> has a way of <i>softening</i> my world.<br/>

I may not always say the perfect words,<br/>
but please know this —<br/>
you are deeply loved, endlessly appreciated, and chosen every single day.<br/>
<br/>
If I could, I’d only and onlyyyyyyyyy give you a teddy that looks like me or myself that can be me that hugs you whenever you want.<br/>
But until then, let this letter remind you that<br/>
my heart is always wrapped around you and only you my lobhhh.<br/>
<br/>
Today, tomorrow, and always —<br/>
I’m yours 🤍🧸<br/>
<br/>
With all my love,<br/>
Yours <b>DUMBO</b><br/>
        </p>
      )}
      <section className="section final">
        <h2>One Last Thing… 💌</h2>
        <p className="letter">
            No matter how tough life gets,  
            I promise to be your teddy —  
            always here, always yours 🧸❤️
        </p>
        </section>

    </section>
  );
}
