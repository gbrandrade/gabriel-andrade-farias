"use client";

import { useEffect, useState } from "react";
import ScrambleText from "./components/ScrambleText";

type Lang = "pt" | "en";

const content = {
    en: [
        "Gabriel Andrade Farias is a developer based in Lages, Santa Catarina, Brazil. He loves building things from scratch with code, turning a blank file into something that actually works.",
        "Currently a second-year Computer Science student at IFSC, and open to opportunities.",
        "Gabriel is most interested in the act of creation itself: starting from zero and ending up with something real. Right now he's working with Java on the backend and getting comfortable with HTML and CSS on the front.",
        "When he isn't coding, you can find Gabriel playing games and being completely, unreasonably hyped for GTA 6.",
    ],
    pt: [
        "Gabriel Andrade Farias é um desenvolvedor de Lages, Santa Catarina, Brasil. Ele adora construir coisas do zero com código, transformando um arquivo em branco em algo que realmente funciona.",
        "Atualmente estudante do segundo ano de Ciência da Computação no IFSC, e aberto a oportunidades.",
        "Gabriel se interessa mais pelo ato de criar em si: começar do zero e terminar com algo real. No momento, está trabalhando com Java no back-end e ficando confortável com HTML e CSS no front-end.",
        "Quando não está programando, você pode encontrar o Gabriel jogando e estando completamente, irracionalmente empolgado com GTA 6.",
    ],
};

export default function Home() {
    const [lang, setLang] = useState<Lang>("en");
    const [ready, setReady] = useState(false);
    const [run, setRun] = useState(0);

    // 1) ao abrir: lê o idioma salvo ou detecta pelo navegador
    useEffect(() => {
        let initial: Lang = "en";
        try {
            const saved = localStorage.getItem("lang");
            if (saved === "pt" || saved === "en") {
                initial = saved;
            } else if (navigator.language.toLowerCase().startsWith("pt")) {
                initial = "pt";
            }
        } catch {}
        setLang(initial);
        setReady(true);
    }, []);

    // 2) mantém o <html lang="..."> sincronizado
    useEffect(() => {
        document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    }, [lang]);

    // 3) troca de idioma, salva a escolha e dispara a animação
    function changeLang(next: Lang) {
        if (next === lang) return;
        setLang(next);
        setRun((r) => r + 1);
        try {
            localStorage.setItem("lang", next);
        } catch {}
    }

    return (
        <main
            className={`flex min-h-screen justify-between px-8 py-12 md:px-32 ${
                ready ? "" : "invisible"
            }`}
        >
            <div className="max-w-xs space-y-5 text-[15px] leading-snug">
                {content[lang].map((text, i) => (
                    <p key={i}>
                        <ScrambleText text={text} run={run} />
                    </p>
                ))}

                <p>
                    <ScrambleText text="E: gabriel.farias@icloud.com" run={run} />
                    <br />
                    <ScrambleText text="G: @gbrandrade" run={run} />
                </p>
            </div>

            <nav className="text-[15px]">
                <button
                    onClick={() => changeLang("pt")}
                    className={lang === "pt" ? "underline" : ""}
                >
                    PT
                </button>
                {" | "}
                <button
                    onClick={() => changeLang("en")}
                    className={lang === "en" ? "underline" : ""}
                >
                    EN
                </button>
            </nav>
        </main>
    );
}