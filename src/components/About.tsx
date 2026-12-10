import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import gezondheidAsset from "@/assets/gezondheid-nieuw.png.asset.json";
const gezondheidImg = gezondheidAsset.url;

const About = () => {
  const ref = useScrollFadeIn();

  return (
    <section id="about" className="py-24 md:py-32 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
      <div ref={ref} className="opacity-0 grid md:grid-cols-2 gap-16 items-center">
        {/* Image placeholder */}
        <div className="aspect-[3/4] bg-muted rounded-sm overflow-hidden relative">
          <img src={gezondheidImg} alt="Mindmap gezondheid met domeinen zoals fysiek welzijn, zingeving, relaties en zelfontwikkeling" className="w-full h-full object-contain" />
        </div>

        {/* Text */}
        <div>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">Over</p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground mb-6 leading-tight">
            Holistische coaching
          </h2>
          <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
            <p>
              Fysieke, mentale, emotionele, sociale en zingevingsvragen komen aan bod en dat voor mensen die meer vitaliteit en energie in hun leven willen om te doen wat ze graag doen.
              Dat kan in gesprekstherapie en screening, maar ook op andere creatieve manieren of via sportlessen. Hoe dan ook, steeds op jouw maat en met je behoeftes voorop.
            </p>
            <p>
              Als bachelor toegepaste psychologie en sportinstructrice geef ik je de ruimte om in contact te komen met jezelf en wat je energie vreet, om dat te kunnen transformeren naar iets moois.
            </p>
            <p>
              Ik bied ook creatieve technieken aan voor zij die liever iets om handen hebben tijdens de therapieën.
              Bouw aan je zelfvertrouwen, versterk je talenten en werk aan je zelfontwikkeling. Ben je er klaar voor?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
