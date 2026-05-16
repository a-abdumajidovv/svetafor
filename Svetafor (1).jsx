import { useState } from "react";

const ranglar = ["qizil", "sariq", "yashil"];

const uslub = {
  qizil:  { backgroundColor: "red" },
  sariq:  { backgroundColor: "yellow" },
  yashil: { backgroundColor: "green" },
};

export default function Svetafor() {
  const [holat, setHolat] = useState("qizil");

  function keyingisi() {
    const i = ranglar.indexOf(holat);
    setHolat(ranglar[(i + 1) % ranglar.length]);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <div style={{ background: "#222", display: "inline-block", padding: "20px 30px", borderRadius: "16px" }}>
        {ranglar.map((rang) => (
          <div
            key={rang}
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              margin: "12px auto",
              opacity: holat === rang ? 1 : 0.2,
              ...uslub[rang],
            }}
          />
        ))}
      </div>
      <br />
      <button onClick={keyingisi} style={{ marginTop: 20, padding: "10px 28px", fontSize: 16 }}>
        Keyingisi ➡
      </button>
    </div>
  );
}
