"use client";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { getVideoSource, type PortfolioVideo } from "../lib/video-portfolio";
import Orbit from "./Orbit";
function ServiceMark() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointer = 0;
    function update() {
      frame = 0;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const distance = Math.abs((box.top + box.height / 2) / window.innerHeight - 0.5);
      const t = reduce.matches ? 0 : Math.min(1, Math.max(0, (distance - 0.095) / 0.365));
      const tilt = t * t * (3 - 2 * t);
      el.style.transform = `rotateX(${-75 * tilt}deg) rotateY(${reduce.matches ? 0 : pointer}deg) rotateZ(${12 * tilt}deg)`;
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      pointer = (event.clientX / window.innerWidth - 0.75) * 36;
      queue();
    }
    function reset() { pointer = 0; queue(); }
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduce.addEventListener("change", queue);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reduce.removeEventListener("change", queue);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, []);
  return (
    <span ref={ref} className="serviceMark" aria-hidden="true">
      {Array.from({length: 25}, (_, i) => (
        <span key={i} style={{
          transform: `translateZ(${(i-12)*0.09}em)`,
          background: i === 24 ? "#f6f2e9" : i < 4 ? "#b23d09" : "var(--hot)"
        }} />
      ))}
      <style>{`
        .cx .serviceTitle { display:flex; align-items:center; justify-content:space-between; }
        .cx .serviceMark { position:relative; display:block; font-size:1vw; width:17em; aspect-ratio:584/679; margin:0 11vw 4vw 0; transform-style:preserve-3d; }
        .cx .serviceMark > span { position:absolute; inset:0; pointer-events:none; -webkit-mask:url(/logo.png) center/contain no-repeat; mask:url(/logo.png) center/contain no-repeat; }
        @media(max-width:760px) {
          .cx .serviceTitle { flex-direction:column; align-items:flex-start; }
          .cx .serviceMark { font-size:2vw; margin:0 auto 10vw; }
        }
      `}</style>
    </span>
  );
}

type Entry = { title: string; description: string };
type Site = { title: string; category: string; url_display: string };
type Props = {
  sites: Site[];
  videos: PortfolioVideo[];
  phone: string;
  steps: Entry[];
  audiences?: Entry[];
  benefits?: Entry[];
  save?: (name: string, phone: string) => Promise<boolean>;
};
const defaults = [
  {
    title: "Conversa",
    description:
      "O que seu cliente precisa entender ou fazer? Começamos pelo objetivo e pelo material que você já tem.",
  },
  {
    title: "Direção criativa",
    description:
      "Você aprova uma referência visual, a estrutura do site ou a sequência de cenas.",
  },
  {
    title: "Produção",
    description:
      "Desenvolvemos a página ou montamos o vídeo. Você acompanha uma prévia e indica ajustes.",
  },
  {
    title: "Entrega",
    description:
      "Conferimos os fluxos no celular e no computador ou exportamos o vídeo para o canal escolhido.",
  },
];
const services = ["Site", "Edição de vídeo", "Site e vídeo"];
const coversByKey: Record<string, string> = {
  t: "/studio/t.webp",
  a: "/studio/a.webp",
  f: "/studio/f.webp",
};
const art = (title: string) =>
  /La Trama/i.test(title)
    ? "t"
    : /FORMA Pilates/i.test(title)
      ? "f"
      : /AutoCare/i.test(title)
        ? "a"
        : "";
function link(value: string) {
  if (!value?.trim()) return;
  try {
    const url = new URL(/^https?:/i.test(value) ? value : "https://" + value);
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}
export default function Studio({
  sites,
  videos,
  phone,
  steps,
  audiences = [],
  benefits = [],
  save,
}: Props) {
  const [menu, setMenu] = useState(false),
    [filter, setFilter] = useState("Todos"),
    [selected, setSelected] = useState<PortfolioVideo | null>(null);
  const [kind, setKind] = useState(services[0]),
    [brief, setBrief] = useState(""),
    [status, setStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const source = selected && getVideoSource(selected.video_url);
  const message =
    "Olá, Gabriel! Gostaria de um orçamento para " +
    kind.toLowerCase() +
    ". " +
    brief;
  const contact =
    "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  const projects = sites.filter((s) => link(s.url_display));
  const covers = projects
    .filter((s) => art(s.title))
    .sort((a, b) => "tfa".indexOf(art(a.title)) - "tfa".indexOf(art(b.title)));
  const other = projects.filter((s) => !art(s.title));
  const videoCards = videos.map((v) => (
    <button
      key={"film" + v.id}
      className="cxCard"
      onClick={() => {
        setSelected(v);
        dialog.current?.showModal();
      }}
    >
      <span
        className="cxPhoto film"
        style={{
          backgroundImage:
            "url(" +
            JSON.stringify(
              v.cover_url ||
                getVideoSource(v.video_url)?.coverUrl ||
                (/Hamburguer.mp4/.test(v.video_url) ? "/studio/b.webp" : ""),
            ) +
            ")",
        }}
      >
        <b>▶</b>
      </span>
      <span>
        {v.title}
        <small>{v.category} / Vídeo</small>
      </span>
    </button>
  ));
  const cards = covers.map((s) => (
    <a
      key={s.title}
      className="cxCard"
      href={link(s.url_display)}
      target="_blank"
      rel="noreferrer"
    >
      <span
        className="cxPhoto"
        style={{
          backgroundImage:
            "linear-gradient(#0002,#0006),url(" +
            coversByKey[art(s.title)] +
            ")",
        }}
      >
        <i>
          {art(s.title) === "f"
            ? "FORMA"
            : art(s.title) === "t"
              ? "La Trama"
              : "AutoCare"}
        </i>
        <b>↗</b>
      </span>
      <span>
        {s.title}
        <small>{s.category}</small>
      </span>
    </a>
  ));
  if (filter !== "Sites") cards.splice(1, 0, ...videoCards);
  const flow = steps.length ? steps : defaults;
  return (
    <main className="cx" id="inicio">
      <header>
        <a href="#inicio" aria-label="Connecx início" className="symbol">
          <Image src="/logo.png" unoptimized alt="" width={31} height={36} style={{filter:"invert(1)"}} />
        </a>
        <nav className={menu ? "opened" : ""} onClick={() => setMenu(false)}>
          <a href="#servicos">Serviços</a>
          <a href="#portfolio">Projetos</a>
          <a href="/edicao-de-videos">Vídeos</a>
          <a href="#processo">Processo</a>
        </nav>
        <a className="pill" href="#contato">
          Pedir orçamento ↗
        </a>
        <button
          className="toggle"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Fechar" : "Menu"}
        </button>
      </header>
      <section className="opening">
        <div className="word">
          CONNEC<span>X</span>
        </div>
        <Orbit />
        <div className="pitch">
          <small>Estúdio digital / Brasil</small>
          <h1>
            Sites e vídeos
            <br />
            que <em>conectam.</em>
          </h1>
        </div>
        <div className="intro">
          <p>Design, desenvolvimento e edição de vídeo com Gabriel de Paula.</p>
          <a className="pill orange" href="#portfolio">
            Explorar projetos ↓
          </a>
        </div>
      </section>
      <section id="servicos" className="block">
        <small>01 / Serviços</small>
        <div className="serviceTitle">
        <h2>
          Uma marca.
          <br />
          <em>Dois formatos.</em>
        </h2>
        <ServiceMark />
        </div>
        <div className="duo">
          {services.slice(0, 2).map((s, i) => (
            <article key={s}>
              <svg viewBox="0 0 300 90" aria-hidden="true">
                {Array.from({ length: 46 }, (_, n) => (
                  <path
                    key={n}
                    d={
                      i
                        ? "M " +
                          (10 + n * 6) +
                          " 45 v " +
                          (-12 - 25 * Math.sin(n * 0.3) ** 2) +
                          " v " +
                          (24 + 50 * Math.sin(n * 0.3) ** 2)
                        : "M 0 " +
                          (16 + n) +
                          " Q 80 " +
                          (125 - 2 * n) +
                          " 150 45 T 300 " +
                          (23 + n)
                    }
                    fill="none"
                    stroke={i ? "#ff8145" : "#dedbd7"}
                    strokeWidth={i ? 2 : 0.6}
                  />
                ))}
              </svg>
              <h3>{i ? "Edição de vídeo" : "Sites sob medida"}</h3>
              <p>
                {i
                  ? "Da seleção das cenas à última legenda. Reels, anúncios e vídeos de marca, editados para cada canal."
                  : "Do cardápio digital à página de campanha. Criamos a experiência que leva à reserva, à compra ou à conversa."}
              </p>
              <a href="#contato" onClick={() => setKind(s)}>
                Orçar {i ? "vídeo" : "site"} ↗
              </a>
            </article>
          ))}
        </div>
        <div id="para-quem">
          {audiences.map((a) => (
            <details key={a.title}>
              <summary>{a.title}</summary>
              <p>{a.description}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="block light" id="portfolio">
        <small>02 / Portfólio</small>
        <div className="between">
          <h2>
            Projetos<em>.</em>
          </h2>
          <div>
            {["Todos", "Sites", "Vídeos"].map((f) => (
              <button
                key={f}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div
          className="gallery"
          onPointerMove={(e) => {
            const el = (e.target as HTMLElement).closest<HTMLElement>(
              ".cxPhoto",
            );
            if (el && e.pointerType === "mouse") {
              const r = el.getBoundingClientRect();
              el.style.setProperty("--x", e.clientX - r.left + "px");
              el.style.setProperty("--y", e.clientY - r.top + "px");
            }
          }}
        >
          {filter === "Vídeos" ? videoCards : cards}
        </div>
        {filter !== "Vídeos" &&
          other.map((s) => (
            <a
              key={s.title}
              className="siteRow"
              href={link(s.url_display)}
              target="_blank"
              rel="noreferrer"
            >
              {s.title}
              <small>{s.category} ↗</small>
            </a>
          ))}
        {filter !== "Sites" && !videos.length && (
          <a href="/edicao-de-videos">Ver disponibilidade de vídeos ↗</a>
        )}
        {!projects.length && filter !== "Vídeos" && (
          <p>Sites temporariamente indisponíveis.</p>
        )}
      </section>
      <section className="block" id="processo">
        <small>03 / Processo</small>
        <h2>
          Da ideia
          <br />
          <em>à entrega.</em>
        </h2>
        <div className="steps">
          {flow.map((s, i) => (
            <article key={s.title}>
              <small>0{i + 1}</small>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </article>
          ))}
        </div>
        <div id="diferencial">
          {benefits.map((b) => (
            <details key={b.title}>
              <summary>{b.title}</summary>
              <p>{b.description}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="block contact" id="contato">
        <div>
          <small>04 / Contato</small>
          <h2>
            Vamos
            <br /> <em>conversar?</em>
          </h2>
          <Orbit end />
        </div>
        <div>
          <label>
            Seu projeto
            <select value={kind} onChange={(e) => setKind(e.target.value)}>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            O que você tem em mente?
            <textarea
              maxLength={650}
              rows={4}
              placeholder="Objetivo, referências e prazo ideal"
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
            />
          </label>
          {phone ? (
            <a
              href={contact}
              className="pill orange"
              target="_blank"
              rel="noreferrer"
            >
              Continuar no WhatsApp ↗
            </a>
          ) : (
            <a href="https://www.instagram.com/connecx">
              Falar pelo Instagram ↗
            </a>
          )}
          {save && (
            <details>
              <summary>Prefiro receber um contato</summary>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const data = new FormData(e.currentTarget);
                  setStatus("Enviando…");
                  try {
                    if (
                      await save(
                        String(data.get("name")),
                        String(data.get("phone")),
                      )
                    ) {
                      setStatus("Recebemos seu contato.");
                      return;
                    }
                  } catch {}
                  setStatus("Falha no envio. Use o contato direto acima.");
                }}
              >
                <input
                  aria-label="Nome"
                  name="name"
                  placeholder="Nome"
                  required
                  maxLength={90}
                />
                <input
                  aria-label="Telefone"
                  name="phone"
                  placeholder="DDD e telefone"
                  type="tel"
                  required
                  maxLength={22}
                />
                <button
                  className="pill"
                  disabled={
                    status === "Enviando…" ||
                    status === "Recebemos seu contato."
                  }
                >
                  Enviar nome e telefone
                </button>
                <p role="status">{status}</p>
              </form>
            </details>
          )}
        </div>
      </section>
      <footer className="between">
        © Gabriel de Paula
        <a href="https://www.instagram.com/connecx">Instagram ↗</a>
        <a href="#inicio">Topo ↑</a>
      </footer>
      <dialog ref={dialog} onClose={() => setSelected(null)}>
        <button onClick={() => dialog.current?.close()}>Fechar ×</button>
        {source?.kind === "file" ? (
          <video controls autoPlay playsInline src={source.playerUrl} />
        ) : source ? (
          <iframe
            title={selected?.title}
            allowFullScreen
            src={source.playerUrl}
          />
        ) : null}
        <a
          href="#contato"
          onClick={() => {
            dialog.current?.close();
            setKind(services[1]);
          }}
        >
          Orçar vídeo ↗
        </a>
      </dialog>
    </main>
  );
}
