import Sculpture from "@/components/Sculpture";
import Skyline from "@/components/Skyline";

const stats = [
  { value: "5,000+", label: "Attendees" },
  { value: "1,000+", label: "Web3 Developers" },
  { value: "250+", label: "Investors & Accelerators" },
  { value: "750+", label: "Ecosystem Partners" },
];

const tracks = [
  { name: "DeFi & Onchain Finance", note: "Money that moves at internet speed." },
  { name: "AI × Crypto", note: "Agents, models and the machines that own wallets." },
  { name: "Gaming & Virtual Worlds", note: "Play is the onboarding nobody notices." },
  { name: "Infrastructure & Scaling", note: "The plumbing behind the party." },
  { name: "Culture, Creators & NFTs", note: "Where the internet finds its taste." },
  { name: "Policy & The Real World", note: "Regulation, RWAs and everything offchain." },
];

const speakers = [
  { role: "Founders", note: "Building the protocols everyone else builds on." },
  { role: "Developers", note: "Shipping in public, breaking things honestly." },
  { role: "Investors", note: "Writing cheques and saying the quiet part out loud." },
  { role: "Creators", note: "Turning communities into cultures." },
];

const cities = [
  { city: "Mumbai", note: "Where it all started." },
  { city: "Bengaluru", note: "Builder energy, turned all the way up." },
  { city: "Delhi", note: "Policy meets possibility." },
  { city: "Dubai", note: "The next chapter. 2027." },
];

const participants = [
  "Animoca Brands",
  "Coinbase",
  "AWS",
  "MetaMask",
  "Mastercard",
  "brinc",
];

const ways = [
  { title: "Attend", note: "Come curious. Leave connected." },
  { title: "Speak", note: "Bring the idea you can't stop thinking about." },
  { title: "Build", note: "Demo nights, builder sessions, happy accidents." },
  { title: "Partner", note: "Put your brand where the future hangs out." },
];

const faqs = [
  {
    q: "Do I need to be a Web3 expert to attend?",
    a: "Not at all. Come curious. The Carnival brings first-time explorers together with experienced builders, with conversations and experiences for every starting point.",
  },
  {
    q: "Who is Web3 Carnival for?",
    a: "Founders, developers, creators, investors and the simply curious. If you're building what comes next — or want to meet the people who are — you're in the right room.",
  },
  {
    q: "What actually happens at the Carnival?",
    a: "Keynotes and panels on the big stage, builder sessions and demo nights on the side, and the conversations in between that turn into companies. A conference at heart, a carnival in spirit.",
  },
  {
    q: "When and where is the next edition?",
    a: "The Dubai edition is the next chapter — 18–19 February 2027 in Dubai, UAE. (2027 edition concept · sample date & location.)",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold tracking-[0.3em] text-[#c6ff00] uppercase">
      ✳ {children}
    </p>
  );
}

function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`overflow-hidden border-y py-3 ${
        dark
          ? "border-black bg-[#c6ff00] text-black"
          : "border-white/15 bg-black text-white"
      }`}
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max gap-10 pr-10">
        {[0, 1].map((half) => (
          <div key={half} className="flex gap-10">
            {row.map((item, i) => (
              <span key={i} className="display text-lg whitespace-nowrap">
                {item} <span className={dark ? "" : "text-[#c6ff00]"}>✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <a href="#top" className="display text-lg">
            Web3<span className="text-[#c6ff00]"> Carnival</span>
          </a>
          <nav className="hidden gap-8 text-xs font-bold tracking-[0.2em] uppercase md:flex">
            <a href="#about" className="hover:text-[#c6ff00]">About</a>
            <a href="#dubai" className="hover:text-[#c6ff00]">Dubai</a>
            <a href="#tracks" className="hover:text-[#c6ff00]">Tracks</a>
            <a href="#community" className="hover:text-[#c6ff00]">Community</a>
            <a href="#faq" className="hover:text-[#c6ff00]">FAQ</a>
          </nav>
          <a
            href="#join"
            className="rounded-full bg-[#c6ff00] px-5 py-2 text-xs font-black tracking-[0.15em] text-black uppercase transition hover:bg-white"
          >
            Join us ↗
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold tracking-[0.3em] uppercase">
            <span>✳ Global minds. Real-world connections.</span>
            <span className="text-white/60">Est. 2023 ↗ Always building</span>
          </div>

          <h1 className="display rise mt-10 text-[15vw] leading-[0.88] md:text-[9.5rem]">
            The future
            <br />
            <span className="outline-text">is a group</span>
            <br />
            project<span className="text-[#c6ff00]">.</span>
          </h1>

          <div className="mt-10 grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="max-w-md text-xl text-white/80">
                A global gathering of the minds building what comes next.
              </p>
              <p className="mt-4 max-w-md text-lg font-bold">
                Big ideas. Real connections. One unforgettable Carnival.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#dubai"
                  className="rounded-full bg-[#c6ff00] px-7 py-3 font-black tracking-wide text-black uppercase transition hover:bg-white"
                >
                  Explore Dubai 2027 ↗
                </a>
                <a
                  href="#about"
                  className="rounded-full border border-white/40 px-7 py-3 font-black tracking-wide uppercase transition hover:border-[#c6ff00] hover:text-[#c6ff00]"
                >
                  What is this?
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <Sculpture />
            </div>
          </div>

          <div className="mt-16 grid gap-6 border-t border-white/15 py-10 md:grid-cols-3">
            <p className="display text-2xl">Built to connect</p>
            <p className="display text-2xl">
              Onchain ideas.
              <br />
              <span className="text-[#c6ff00]">Offline energy.</span>
            </p>
            <p className="text-white/70">
              Connection is the catalyst. ↗ + A little curiosity goes a long
              way.
            </p>
          </div>
        </div>
      </section>

      <Marquee
        dark
        items={[
          "Born in India",
          "Connected to the world",
          "Big energy",
          "Bigger possibilities",
        ]}
      />

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/15 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#0b0b0b] p-8 md:p-10">
              <p className="display text-5xl text-[#c6ff00] md:text-6xl">
                {s.value}
              </p>
              <p className="mt-3 text-xs font-bold tracking-[0.25em] text-white/60 uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <Eyebrow>This is Web3 Carnival</Eyebrow>
        <h2 className="display mt-6 max-w-4xl text-5xl md:text-7xl">
          The internet brought us together.{" "}
          <span className="outline-lime">Let&apos;s take it offline.</span>
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <p className="display text-3xl">
              A conference at heart.
              <br />
              <span className="text-[#c6ff00]">A carnival in spirit.</span>
            </p>
            <p className="mt-4 text-sm font-bold tracking-[0.25em] text-white/50 uppercase">
              A different kind of gathering
            </p>
          </div>
          <div className="space-y-5 text-lg text-white/75">
            <p>
              We&apos;re a meeting point for the people moving Web3 forward.
              Founders with a vision. Developers with a breakthrough. Creators
              with something to say. And everyone curious enough to join in.
            </p>
            <p>
              From the big stage to the conversations in between, this is where
              new perspectives turn into real possibilities.
            </p>
          </div>
        </div>
      </section>

      {/* Dubai */}
      <section id="dubai" className="border-y border-white/15 bg-[#080a03]">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>The next chapter</Eyebrow>
              <h2 className="display mt-4 text-7xl md:text-9xl">
                Dubai<span className="text-[#c6ff00]">↗</span>
              </h2>
            </div>
            <p className="text-sm font-bold tracking-[0.25em] text-white/60 uppercase">
              25.2048° N, 55.2708° E
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-white/15">
            <Skyline />
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <Eyebrow>The world is coming together</Eyebrow>
              <h3 className="display mt-4 text-4xl md:text-6xl">
                New city.
                <br />
                Same electric energy.
              </h3>
            </div>
            <div>
              <p className="text-lg text-white/75">
                Two days of bold conversations, unexpected connections, and a
                front-row seat to what&apos;s next.
              </p>
              <p className="display mt-6 text-2xl text-[#c6ff00]">
                18–19 February, 2027
              </p>
              <p className="mt-1 text-white/70">
                Dubai, United Arab Emirates
              </p>
              <a
                href="#join"
                className="mt-8 inline-block rounded-full bg-[#c6ff00] px-7 py-3 font-black tracking-wide text-black uppercase transition hover:bg-white"
              >
                Explore the Dubai edition
              </a>
              <p className="mt-4 text-xs tracking-[0.2em] text-white/40 uppercase">
                2027 edition concept · Sample date &amp; location
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section id="tracks" className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <Eyebrow>Pick your curiosity</Eyebrow>
        <h2 className="display mt-6 text-5xl md:text-7xl">
          Different worlds.
          <br />
          <span className="outline-text">One shared future.</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg text-white/75">
          Go deep into your world. Discover something completely new.
          There&apos;s a conversation here for you.
        </p>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((t, i) => (
            <article
              key={t.name}
              className="group bg-[#0b0b0b] p-8 transition hover:bg-[#c6ff00]"
            >
              <p className="text-xs font-black tracking-[0.3em] text-[#c6ff00] group-hover:text-black">
                0{i + 1}
              </p>
              <h3 className="display mt-6 text-2xl group-hover:text-black">
                {t.name}
              </h3>
              <p className="mt-3 text-white/65 group-hover:text-black/70">
                {t.note}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm font-bold tracking-[0.25em] uppercase">
          Plus: builder sessions, demo nights &amp; happy accidents.{" "}
          <span className="text-[#c6ff00]">
            Come for the ideas. Stay for the people.
          </span>
        </p>
      </section>

      <Marquee
        items={[
          "Less scrolling",
          "More sparks",
          "You had to be there",
          "Now you can",
        ]}
      />

      {/* Sparks / speakers */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <Eyebrow>You had to be there. Now you can.</Eyebrow>
        <h2 className="display mt-6 text-5xl md:text-7xl">
          Less scrolling.
          <br />
          <span className="text-[#c6ff00]">More sparks.</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg text-white/75">
          The best things happen when the right people share a room.
        </p>

        <div className="mt-16">
          <Eyebrow>The minds behind the moment</Eyebrow>
          <h3 className="display mt-4 text-4xl md:text-6xl">
            Big thinkers.
            <br />
            <span className="outline-text">Bigger conversations.</span>
          </h3>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {speakers.map((s) => (
              <article
                key={s.role}
                className="rounded-3xl border border-white/15 bg-[#0b0b0b] p-8"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#c6ff00] text-2xl text-[#c6ff00]">
                  ✳
                </div>
                <h4 className="display mt-6 text-xl">{s.role}</h4>
                <p className="mt-2 text-white/65">{s.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section
        id="community"
        className="border-y border-white/15 bg-[#080a03]"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
          <Eyebrow>Your people are here</Eyebrow>
          <h2 className="display mt-6 text-5xl md:text-7xl">
            Find your
            <br />
            kind of <span className="text-[#c6ff00]">different.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            A global mix of perspectives, connected by one thing: the urge to
            build what&apos;s next.
          </p>

          <div className="mt-16">
            <Eyebrow>Good times. Global footprint.</Eyebrow>
            <h3 className="display mt-4 text-4xl md:text-6xl">
              Every city.
              <br />
              <span className="outline-text">A new connection.</span>
            </h3>
            <p className="mt-4 text-white/70">
              Different time zones. The same energy. Take a look at where
              we&apos;ve been.
            </p>
            <p className="mt-8 text-xs font-bold tracking-[0.3em] text-white/50 uppercase">
              The Carnival Archive ↙
            </p>
            <div className="mt-4 divide-y divide-white/15 border-y border-white/15">
              {cities.map((c) => (
                <div
                  key={c.city}
                  className="group flex flex-wrap items-baseline justify-between gap-2 py-6"
                >
                  <span className="display text-4xl transition group-hover:text-[#c6ff00] md:text-6xl">
                    {c.city}
                  </span>
                  <span className="text-white/60">{c.note}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <Eyebrow>Better, together</Eyebrow>
            <h3 className="display mt-4 text-4xl md:text-5xl">
              In good company.
            </h3>
            <p className="mt-3 font-bold text-white/75">
              Our past ecosystem participants &amp; collaborators.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
              {participants.map((p) => (
                <span
                  key={p}
                  className="display text-2xl text-white/45 transition hover:text-[#c6ff00] md:text-3xl"
                >
                  {p}
                </span>
              ))}
            </div>
            <p className="mt-8 text-white/60">
              A shared belief in what comes next.
            </p>
          </div>
        </div>
      </section>

      {/* Make it yours */}
      <section id="join" className="mx-auto max-w-7xl px-5 py-20 md:px-10">
        <Eyebrow>Make it your carnival</Eyebrow>
        <h2 className="display mt-6 max-w-4xl text-5xl md:text-7xl">
          You bring the spark.{" "}
          <span className="outline-lime">
            We&apos;ll bring the possibilities.
          </span>
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map((w) => (
            <a
              key={w.title}
              href="#faq"
              className="group rounded-3xl border border-white/15 bg-[#0b0b0b] p-8 transition hover:border-[#c6ff00]"
            >
              <h3 className="display text-3xl group-hover:text-[#c6ff00]">
                {w.title} ↗
              </h3>
              <p className="mt-3 text-white/65">{w.note}</p>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-5 pb-24 md:px-10">
        <Eyebrow>A little more to know</Eyebrow>
        <h2 className="display mt-6 text-5xl md:text-7xl">
          Curiosity
          <br />
          looks good <span className="text-[#c6ff00]">on you.</span>
        </h2>
        <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex items-center justify-between gap-6">
                <span className="text-xl font-bold md:text-2xl">{f.q}</span>
                <span className="faq-plus display text-3xl text-[#c6ff00]">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl text-lg text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing */}
      <footer className="border-t border-white/15 bg-[#c6ff00] text-black">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
          <p className="text-xs font-black tracking-[0.3em] uppercase">
            ✳ Your people. Your possibilities.
          </p>
          <h2 className="display mt-6 text-[13vw] leading-[0.88] md:text-[8rem]">
            See you in
            <br />
            the future.
          </h2>
          <p className="mt-6 text-xl font-bold">
            It starts with showing up.
          </p>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-black/25 pt-8 text-xs font-bold tracking-[0.25em] uppercase">
            <span>Web3 Carnival — Est. 2023</span>
            <span>Born in India. Connected to the world.</span>
            <a href="#top" className="underline underline-offset-4">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
