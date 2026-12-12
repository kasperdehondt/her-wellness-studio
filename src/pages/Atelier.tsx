import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import spoils from "@/assets/atelier/spoils.jpeg";
import ambiance from "@/assets/atelier/ambiance.jpeg";
import pond from "@/assets/atelier/pond.jpeg";
import voluptuous from "@/assets/atelier/voluptuous.jpeg";
import strength from "@/assets/atelier/strength.jpeg";
import fantasy from "@/assets/atelier/fantasy.jpeg";
import desserts from "@/assets/atelier/desserts.jpeg";
import afterhours from "@/assets/atelier/afterhours.jpeg";
import visite from "@/assets/atelier/visite.jpeg";
import bloom from "@/assets/atelier/bloom.jpeg";

type Work = {
  title: string;
  details: string;
  year?: string;
  sold?: boolean;
  image: string;
};

const works: Work[] = [
  { title: "Spoils Of Now And Then", details: "Olie op karton, 50x70cm", year: "2025", image: spoils },
  { title: "Ambiance", details: "Acryl en olie op canvas, 50x70cm", year: "2025", image: ambiance },
  { title: "The Pond", details: "Olie op MDF, 20x30cm", year: "2025", image: pond },
  { title: "Voluptuous", details: "Acryl op stof, 40x60cm", year: "2025", image: voluptuous },
  { title: "Strength and Resistence", details: "Acryl op canvas met tule, 50x70cm", year: "2025", sold: true, image: strength },
  { title: "Fantasy Garden", details: "Olie op karton, 70x100cm", image: fantasy },
  { title: "Desserts From Elsewhere", details: "Olie op karton, 50x70cm", year: "2025", sold: true, image: desserts },
  { title: "After Hours", details: "Olie op paneel, 30x30cm", image: afterhours },
  { title: "Visite II", details: "Olie op karton, 70x100cm", image: visite },
  { title: "Bloom", details: "Acryl op canvas, 50x70cm", image: bloom },
];

const Atelier = () => {
  const [active, setActive] = useState<Work | null>(null);

  useEffect(() => {
    document.title = "Atelier Charnel — Schilderijen van Stephanie";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", "Atelier Charnel: schilderijen in olie en acryl van Stephanie Hallard. Bekijk het werk en neem contact op.");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="pt-36 pb-16 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Atelier Charnel</p>
          <h1 className="font-heading text-4xl md:text-6xl font-light text-foreground mb-6">
            Schilderijen &amp; beeldend werk
          </h1>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Naast mijn werk als holistisch gezondheidscoach schilder ik. In Atelier Charnel
            onderzoek ik lichamelijkheid, kleur en textuur in olie en acryl. Werk is te koop —
            neem gerust contact op voor prijzen of bespreking van een commissie.
          </p>
        </section>

        <section className="pb-24 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {works.map((work) => (
              <button
                key={work.title}
                onClick={() => setActive(work)}
                className="w-full text-left break-inside-avoid group block"
              >
                <div className="overflow-hidden rounded-sm bg-muted">
                  <img
                    src={work.image}
                    alt={`${work.title} — ${work.details}`}
                    loading="lazy"
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-3">
                  <h2 className="font-heading text-xl text-foreground">
                    {work.title}
                    {work.sold && (
                      <span className="ml-2 font-body text-[10px] tracking-widest uppercase text-primary align-middle">
                        Verkocht
                      </span>
                    )}
                  </h2>
                  <p className="font-body text-sm text-muted-foreground">
                    {work.details}
                    {work.year ? ` · ${work.year}` : ""}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="pb-28 px-8 text-center">
          <Link
            to="/#contact"
            className="inline-block font-body text-sm tracking-widest uppercase bg-primary text-primary-foreground px-8 py-4 rounded-sm hover:opacity-90 transition-opacity"
          >
            Interesse? Neem contact op
          </Link>
          <p className="font-body text-xs text-muted-foreground mt-6">
            Meer werk op{" "}
            <a
              href="https://atelier-charnel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary"
            >
              atelier-charnel.com
            </a>
          </p>
        </section>
      </main>

      {active && (
        <div
          className="fixed inset-0 z-[60] bg-foreground/90 flex items-center justify-center p-6"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div className="max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={active.image}
              alt={active.title}
              className="max-h-[75vh] w-auto mx-auto rounded-sm"
            />
            <p className="font-heading text-2xl text-background mt-4">{active.title}</p>
            <p className="font-body text-sm text-background/70">{active.details}</p>
            <button
              onClick={() => setActive(null)}
              className="mt-6 font-body text-xs tracking-widest uppercase text-background/80 hover:text-background"
            >
              Sluiten
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Atelier;
