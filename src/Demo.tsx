import { useRef, useState, type CSSProperties } from "react";
import LlamaRacha, { Llama } from "./LlamaRacha";

const SEMANA = ["L", "M", "M", "J", "V", "S", "D"];

export default function Demo() {
  const [dias, setDias] = useState(6);
  const [hoy, setHoy] = useState(false);
  const [celebra, setCelebra] = useState(false);
  const [color, setColor] = useState("#c6f432");
  const [frase, setFrase] = useState("¡Racha de {n} días!");
  const [copiado, setCopiado] = useState(false);
  const contador = useRef<HTMLSpanElement>(null);
  const cuenta = dias + (hoy ? 1 : 0);
  const llenos = hoy ? cuenta % 7 || 7 : cuenta % 7;

  const cumplir = () => { setHoy(false); setCelebra(true); };
  const copiar = async () => {
    await navigator.clipboard.writeText(`{celebra && (
  <LlamaRacha
    texto=${JSON.stringify(frase.replace("{n}", String(dias + 1)))}
    color="${color}"
    destino={contador}
    alLlegar={() => setDias((d) => d + 1)}
    alTerminar={() => setCelebra(false)}
  />
)}`);
    setCopiado(true); setTimeout(() => setCopiado(false), 1800);
  };

  return (
    <main style={{ "--llama": color } as CSSProperties}>
      <header>
        <p className={`racha${hoy ? " prendida" : ""}`}>
          <span ref={contador}><Llama color={hoy ? color : "#6b6b73"} viva={hoy} /></span>
          <strong>{cuenta}</strong> {cuenta === 1 ? "día" : "días"}
        </p>
        <ol aria-label="Esta semana">{SEMANA.map((d, i) => <li key={i} className={i < llenos ? "lleno" : ""}>{d}</li>)}</ol>
      </header>
      <div className="centro">
        <h1>{hoy ? "Listo por hoy" : "Te falta hoy"}</h1>
        <button type="button" className="boton lleno" onClick={cumplir} disabled={celebra}>{hoy ? "Repetir" : "Ya cumplí"}</button>
      </div>
      <div className="controles">
        <label>Llevas <output>{dias}</output><input type="range" min="1" max="99" value={dias} onChange={(e) => { setDias(+e.target.value); setHoy(false); }} /></label>
        <label className="frase">Lo que dice<input type="text" value={frase} maxLength={40} onChange={(e) => setFrase(e.target.value)} /></label>
        <label className="color">Color<input type="color" value={color} onChange={(e) => setColor(e.target.value)} /></label>
        <button type="button" className="boton" onClick={copiar}>{copiado ? "Copiado" : "Copiar código"}</button>
      </div>
      <footer><span>Hecho por ZeroFuann</span><a href="https://github.com/ZeroFuann-FS/llama-de-racha">Código</a></footer>
      {celebra && <LlamaRacha texto={frase.replace("{n}", String(dias + 1))} color={color} destino={contador} alLlegar={() => setHoy(true)} alTerminar={() => setCelebra(false)} />}
    </main>
  );
}
