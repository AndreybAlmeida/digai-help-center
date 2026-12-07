import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Central de Ajuda — DigAI",
  description:
    "Os tutoriais e as dúvidas da DigAI agora estão dentro da própria plataforma, na aba Guias.",
  robots: { index: false, follow: false },
};

const DIGAI_APP_URL = "https://www.digai.ai";

export default function EncerradoPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F6F7FA]">
      <header className="flex items-center justify-between gap-4 px-6 py-7 sm:px-14">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#5B5BD6] to-[#0B6F5A]">
            <span className="text-[15px] font-extrabold tracking-tight text-white">ai</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#13162B]">digAI</span>
          <span className="mx-0.5 h-[18px] w-px bg-[#D7DAE3]" />
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#8D93A6]">
            Central de Ajuda
          </span>
        </div>
        <span className="rounded-full bg-[#B3485C]/10 px-3 py-1.5 text-[13px] font-semibold tracking-wide text-[#B3485C]">
          Encerrado
        </span>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-10">
        <div className="flex w-full max-w-[620px] flex-col items-center gap-7 text-center">
          <div className="flex h-18 w-18 items-center justify-center rounded-[20px] bg-[#0B6F5A]/10 p-5">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 5.5C4 4.67 4.67 4 5.5 4H11V20H5.5C4.67 20 4 19.33 4 18.5V5.5Z"
                stroke="#0B6F5A"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M20 5.5C20 4.67 19.33 4 18.5 4H13V20H18.5C19.33 20 20 19.33 20 18.5V5.5Z"
                stroke="#0B6F5A"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M11 7.5H7.5M11 10.5H7.5M11 13.5H7.5" stroke="#0B6F5A" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M16.5 7.5H13M16.5 10.5H13M16.5 13.5H13" stroke="#0B6F5A" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#0B6F5A]">
              Central de Ajuda DigAI
            </span>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-[#13162B] sm:text-[40px]">
              Agora, toda a ajuda mora dentro da DigAI
            </h1>
            <p className="text-[17px] leading-relaxed text-[#5B6072]">
              Os tutoriais de cada funcionalidade e as respostas para as dúvidas mais comuns foram
              incorporados diretamente à plataforma — é só abrir a aba{" "}
              <strong className="text-[#13162B]">Guias</strong>, dentro da DigAI.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={DIGAI_APP_URL}
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#13162B] px-6 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-[#0A1F3D]"
            >
              Acessar a DigAI
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12H19M19 12L13 6M19 12L13 18"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href={DIGAI_APP_URL}
              className="inline-flex items-center gap-2 rounded-[10px] border-[1.5px] border-[#0B6F5A] px-6 py-3.5 text-[15px] font-bold text-[#0B6F5A] transition-colors hover:bg-[#0B6F5A]/[0.08]"
            >
              Ver aba Guias
            </a>
          </div>

          <p className="mt-2 text-[13px] text-[#A1A6B5]">
            Esta central de ajuda (digaihelp.com) foi desativada. Precisa de algo que não encontrou?
            Fale com a ANA pelo chat, dentro da plataforma.
          </p>
        </div>
      </main>

      <footer className="px-6 py-6 text-center sm:px-14">
        <span className="text-xs text-[#B3B8C7]">© 2026 DigAI — Talent Intelligence Platform</span>
      </footer>
    </div>
  );
}
