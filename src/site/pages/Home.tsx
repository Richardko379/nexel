import { Seo } from '../Seo';
import { businessSchema } from '../schema';
import { Hero } from '../Hero';
import { Services } from '../Services';
import { Audience } from '../Audience';
import { Projects } from '../Projects';
import { About } from '../About';
import { Contact } from '../Contact';
import { useLang, useT } from '../i18n';

export const Home: React.FC = () => {
  const t = useT();
  const lang = useLang();
  return (
    <>
      <Seo title={t.meta.title} description={t.meta.description} jsonLd={businessSchema(lang)} />
      <main>
        <Hero />
        <Services />
        <Audience />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
};
