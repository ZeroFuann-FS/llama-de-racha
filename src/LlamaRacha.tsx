/* La celebración de una racha: sube una bola de fuego, gira, se vuelve llama y vuela a encender tu contador.
   Un solo archivo, sin librerías. */
import { useEffect, useId, useRef, type CSSProperties, type RefObject } from "react";

const tonos = (color: string) => ({
  claro: `color-mix(in srgb, ${color} 50%, white)`,
  medio: color,
  oscuro: `color-mix(in srgb, ${color} 72%, black)`,
  brillo: `color-mix(in srgb, ${color} 70%, transparent)`,
});
const quieta = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Solo el dibujo de la llama, por si la quieres junto al número. Con `viva` se mueve. */
export function Llama({ color = "#c6f432", viva = false, className, style }: { color?: string; viva?: boolean; className?: string; style?: CSSProperties }) {
  const id = useId();
  const svg = useRef<SVGSVGElement>(null);
  const c = tonos(color);
  useEffect(() => {
    if (!viva || quieta()) return;
    const a = svg.current!.animate(
      ["scale(1, 1) rotate(0deg)", "scale(.96, 1.08) rotate(-2.5deg)", "scale(1.03, .97) rotate(2deg)", "scale(.98, 1.05) rotate(-1.5deg)", "scale(1, 1) rotate(0deg)"].map((transform) => ({ transform })),
      { duration: 900, iterations: Infinity, easing: "ease-in-out" },
    );
    return () => a.cancel();
  }, [viva]);
  return (
    <svg ref={svg} viewBox="0 0 64 72" aria-hidden className={className} style={{ transformOrigin: "50% 100%", ...style }}>
      <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: c.claro }} /><stop offset=".55" style={{ stopColor: c.medio }} /><stop offset="1" style={{ stopColor: c.oscuro }} />
      </linearGradient>
      <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" /><stop offset="1" style={{ stopColor: `color-mix(in srgb, ${color} 28%, white)` }} />
      </linearGradient>
      <path fill={`url(#${id}a)`} d="M33 3c3 11 12 16 17 25 4 7 5 15 2 23-3 9-11 16-21 16S13 61 10 52c-3-8-1-16 4-23 2 5 5 8 9 9-2-7-1-15 3-22 2-4 5-8 7-13z" />
      <path fill={`url(#${id}b)`} d="M32 33c2 6 8 9 10 15 2 7-3 14-10 14s-12-6-10-13c1-3 3-5 5-6 0 3 1 5 3 6-1-6 0-11 2-16z" />
    </svg>
  );
}

export type Props = {
  /** Lo que dice debajo de la llama. */
  texto: string;
  /** A dónde vuela al final: tu contador. Si no lo pones, se va hacia arriba. */
  destino?: RefObject<HTMLElement | null>;
  color?: string;
  /** Cuando la llama toca el contador: aquí le sumas el día. */
  alLlegar?: () => void;
  /** Cuando ya terminó todo: aquí la quitas de la página. */
  alTerminar?: () => void;
};

/** Empieza en cuanto aparece en la página. Tapa la pantalla, pero deja pasar los toques. */
export default function LlamaRacha({ texto, destino, color = "#c6f432", alLlegar, alTerminar }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const avisos = useRef({ alLlegar, alTerminar });
  avisos.current = { alLlegar, alTerminar };
  const c = tonos(color);

  useEffect(() => {
    const parte = (n: string) => caja.current!.querySelector<HTMLElement>(`[data-p="${n}"]`)!;
    const sinMover = quieta();
    const x = innerWidth / 2, y = Math.min(innerHeight * 0.42, 340);
    const r = destino?.current?.getBoundingClientRect();
    const meta = r ? { x: r.left + r.width / 2 - x, y: r.top + r.height / 2 - y } : { x: 0, y: -y - 120 };
    const chica = r ? Math.min(1, r.height / 160) : 0.2;
    parte("centro").style.transform = `translate(${x}px, ${y}px)`;

    const hechas: Animation[] = [];
    const mover = (el: Element, cuadros: Keyframe[], desde: number, dura: number, easing = "ease", fill: FillMode = "both") =>
      hechas.push(el.animate(cuadros, { delay: desde, duration: dura, easing, fill }));

    if (sinMover) {
      mover(parte("velo"), [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], 0, 1800);
      for (const p of ["llama", "texto"]) mover(parte(p), [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], 0, 1800);
    } else {
      // Sube 0.75 s · gira 1 s · se forma 1.3 s · vuela 0.5 s
      mover(parte("velo"), [{ opacity: 0 }, { opacity: 1 }], 0, 400);
      mover(parte("velo"), [{ opacity: 1 }, { opacity: 0 }], 3050, 450, "ease", "forwards");
      mover(parte("bola"), [{ transform: `translateY(${innerHeight - y + 80}px)`, opacity: 1 }, { transform: "none", opacity: 1, offset: 0.92 }, { transform: "none", opacity: 0 }], 0, 780, "cubic-bezier(.3, 0, .4, 1)");
      mover(parte("remolino"), [{ transform: "rotate(0deg)", opacity: 1 }, { transform: "rotate(720deg)", opacity: 1 }], 750, 1000, "cubic-bezier(.4, 0, .6, 1)", "none");
      caja.current!.querySelectorAll("[data-brasa]").forEach((b, i, todas) => {
        const a = (i / todas.length) * Math.PI * 2;
        const en = (d: number, s: number) => ({ transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(${s})` });
        mover(b, [en(30, 0.4), { ...en(110, 1.2), offset: 0.45 }, en(0, 0.6)], 750, 1000, "ease-in-out");
      });
      mover(parte("nucleo"), [{ transform: "scale(.3)", opacity: 0.4 }, { transform: "scale(1.6)", opacity: 1 }], 750, 1000, "ease", "none");
      mover(parte("destello"), [{ transform: "scale(.3)", opacity: 1 }, { transform: "scale(3)", opacity: 0 }], 1750, 600, "ease-out", "none");
      mover(parte("llama"), [{ transform: "scale(.15) rotate(-40deg)", opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }], 1750, 520, "cubic-bezier(.34, 1.56, .64, 1)");
      mover(parte("llama"), [{ transform: "none" }, { transform: `translate(${meta.x}px, ${meta.y}px) scale(${chica})` }], 3050, 500, "cubic-bezier(.55, 0, .75, .3)", "forwards");
      mover(parte("texto"), [{ transform: "translateY(10px)", opacity: 0 }, { transform: "none", opacity: 1 }], 2050, 250);
      mover(parte("texto"), [{ opacity: 1 }, { opacity: 0 }], 3000, 150, "ease", "forwards");
    }
    const t1 = setTimeout(() => avisos.current.alLlegar?.(), sinMover ? 900 : 3550);
    const t2 = setTimeout(() => avisos.current.alTerminar?.(), sinMover ? 1800 : 3600);
    return () => { hechas.forEach((a) => a.cancel()); clearTimeout(t1); clearTimeout(t2); };
  }, [destino]);

  // Todo cuelga del centro y empieza invisible: cada parte aparece cuando le toca
  const enCentro = (ancho: number, alto = ancho): CSSProperties => ({ position: "absolute", width: ancho, height: alto, left: -ancho / 2, top: -alto / 2, opacity: 0 });
  return (
    <div ref={caja} style={{ position: "fixed", inset: 0, zIndex: 70, overflow: "hidden", pointerEvents: "none" }}>
      <div data-p="velo" style={{ position: "absolute", inset: 0, background: "rgb(0 0 0 / .72)", opacity: 0 }} />
      <div data-p="centro" style={{ position: "absolute", left: 0, top: 0 }}>
        <div data-p="bola" style={enCentro(56, 64)}>
          <div style={{ position: "absolute", left: "50%", top: 30, width: 40, height: "34vh", marginLeft: -20, borderRadius: "50% 50% 0 0", background: `linear-gradient(${c.brillo}, transparent)` }} />
          <Llama color={color} style={{ position: "relative", width: 56, height: 64 }} />
        </div>
        <div data-p="nucleo" style={{ ...enCentro(96), background: `radial-gradient(circle, ${c.brillo}, transparent 70%)` }} />
        <div data-p="remolino" style={{ position: "absolute", opacity: 0 }}>
          {Array.from({ length: 12 }, (_, i) => <span key={i} data-brasa="" style={{ position: "absolute", width: 14, height: 14, margin: -7, borderRadius: "50%", background: c.claro, boxShadow: `0 0 14px 5px ${c.brillo}` }} />)}
        </div>
        <div data-p="destello" style={{ ...enCentro(200), background: `radial-gradient(circle, ${c.claro} 25%, ${c.brillo} 45%, transparent 70%)` }} />
        <div data-p="llama" style={enCentro(144, 160)}>
          <Llama color={color} viva style={{ width: 144, height: 160, filter: `drop-shadow(0 0 22px ${c.brillo})` }} />
        </div>
        <p data-p="texto" role="status" style={{ position: "absolute", top: 100, left: 0, width: 300, margin: "0 0 0 -150px", textAlign: "center", font: "inherit", fontSize: 26, fontWeight: 750, color: "#fff", opacity: 0 }}>{texto}</p>
      </div>
    </div>
  );
}
