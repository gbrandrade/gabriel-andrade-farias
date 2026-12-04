"use client";

import { useEffect, useState } from "react";

const CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const DURATION = 1200; // duração total da animação (ms)
const FRAME_MS = 45; // de quanto em quanto tempo as letras trocam

type Props = {
    text: string;
    run: number; // muda a cada troca de idioma pra disparar a animação
};

export default function ScrambleText({ text, run }: Props) {
    const [display, setDisplay] = useState(text);

    useEffect(() => {
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        // primeira carga (run === 0) ou usuário prefere sem animação
        if (run === 0 || reduceMotion) {
            setDisplay(text);
            return;
        }

        // momento (0 a 1) em que cada letra "para" no lugar certo
        const settleAt = Array.from(
            { length: text.length },
            (_, i) => (i / text.length) * 0.6 + Math.random() * 0.4
        );

        const start = performance.now();
        let last = 0;
        let frame = 0;

        const tick = (now: number) => {
            const t = (now - start) / DURATION;

            if (t >= 1) {
                setDisplay(text);
                return;
            }

            if (now - last >= FRAME_MS) {
                last = now;
                let out = "";
                for (let i = 0; i < text.length; i++) {
                    const ch = text[i];
                    if (ch === " " || t >= settleAt[i]) {
                        out += ch;
                    } else {
                        out += CHARS[Math.floor(Math.random() * CHARS.length)];
                    }
                }
                setDisplay(out);
            }

            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [text, run]);

    return <span>{display}</span>;
}