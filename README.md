# Llama de racha

La celebración de cuando cumples un día más: sube una bola de fuego, gira, se vuelve llama y vuela a encender tu contador. La hice para Brío, mi app de comida y gym, y la saqué aparte para que la uses en la tuya.

![La llama sube, gira en un remolino de brasas, se enciende y vuela al contador, que pasa de 6 a 7 días](img/llama.gif)

<p><a href="https://llama-de-racha.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="img/botones/demo-dark.svg"><img src="img/botones/demo-light.svg" alt="Pruébala: Escoge el color y copia el código" width="50%"></picture></a><a href="src/LlamaRacha.tsx"><picture><source media="(prefers-color-scheme: dark)" srcset="img/botones/archivo-dark.svg"><img src="img/botones/archivo-light.svg" alt="LlamaRacha.tsx: El único archivo que necesitas" width="50%"></picture></a></p>

**Hecha con** React y TypeScript. No usa otras librerías.

## Cómo funciona

![Tres pasos: sube, gira, se enciende y vuela](img/pasos.png)

Dura 3.6 segundos. Al final mide dónde está tu contador y vuela justo ahí, esté donde esté.

## Ponla en tu app

Necesitas un proyecto con React.

**1.** Copia el archivo `src/LlamaRacha.tsx` a tu proyecto. Es el único que necesitas y no hay que instalar nada.

**2.** Muéstrala cuando la persona cumpla su día:

```tsx
import { useRef, useState } from "react";
import LlamaRacha, { Llama } from "./LlamaRacha";

export default function Racha() {
  const [dias, setDias] = useState(6);
  const [celebra, setCelebra] = useState(false);
  const contador = useRef<HTMLSpanElement>(null);

  return (
    <>
      <span ref={contador}><Llama style={{ width: 30, height: 34 }} /></span> {dias} días
      <button onClick={() => setCelebra(true)}>Ya cumplí</button>

      {celebra && (
        <LlamaRacha
          texto={`¡Racha de ${dias + 1} días!`}
          destino={contador}
          alLlegar={() => setDias((d) => d + 1)}
          alTerminar={() => setCelebra(false)}
        />
      )}
    </>
  );
}
```

`alLlegar` avisa cuando la llama toca el contador, para que el número cambie en ese momento. `alTerminar` avisa cuando ya la puedes quitar.

## Opciones

| Opción | Qué cambia | Si no la pones |
|---|---|---|
| `texto` | Lo que dice debajo de la llama | es obligatorio |
| `destino` | A dónde vuela | se va hacia arriba |
| `color` | El color del fuego. Los demás tonos salen de ese | `#c6f432` |
| `alLlegar` | Qué pasa cuando toca el contador | nada |
| `alTerminar` | Qué pasa cuando termina | nada |

En la demo escoges el color y el texto, y con **Copiar código** te los llevas ya puestos.

El archivo también trae `Llama`, que es solo el dibujo, para ponerlo junto al número. Con `viva` se mueve.

## Lo que ya trae resuelto

| Situación | Qué hace |
|---|---|
| Tocan la pantalla mientras sale | Los toques pasan, no estorba |
| Alguien pidió menos movimiento en su sistema | Solo aparece y se va, sin volar |
| Usan lector de pantalla | Lee el texto de la racha |

Tú decides cuándo sale. Yo en Brío la muestro una sola vez al día, para que siga siendo especial.

## Prueba la demo en tu compu

```bash
git clone https://github.com/ZeroFuann-FS/llama-de-racha
cd llama-de-racha
npm install
npm run dev
```

## Licencia

MIT: úsala, cámbiala y publícala. Si la pones en tu app, me encantaría verla.

Dirigida por mí, programada con herramientas de IA.

<p><a href="https://github.com/ZeroFuann-FS/brio"><picture><source media="(prefers-color-scheme: dark)" srcset="img/botones/brio-dark.svg"><img src="img/botones/brio-light.svg" alt="Brío: La app donde la uso yo" width="50%"></picture></a><a href="https://www.instagram.com/zerofuann.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="img/botones/instagram-dark.svg"><img src="img/botones/instagram-light.svg" alt="Instagram: @zerofuann.dev" width="50%"></picture></a></p>
