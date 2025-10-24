import { Code, Palette, Share2, Megaphone, Sparkles, Languages, Layers } from 'lucide-react';

export function Skills() {
  const skills = [
    {
      icon: Code,
      title: "Web Development",
      items: [
        "Realizzazione e gestione di siti web vetrina e aziendali",
        "Restyling front-end e ottimizzazione back-end",
        "Nozioni base di HTML, CSS e SEO",
        "Attenzione a performance, UX e coerenza visiva"
      ]
    },
    {
      icon: Palette,
      title: "Graphic & Visual Design",
      items: [
        "Ideazione e grafiche per campagne, social e materiale promozionale",
        "Fotoritocco e post-produzione immagini",
        "Branding e coerenza visiva tra piattaforme",
        "Software: Adobe Photoshop, Illustrator, InDesign, Figma"
      ]
    },
    {
      icon: Share2,
      title: "Social Media & Content Creation",
      items: [
        "Gestione di profili aziendali (Facebook, Instagram)",
        "Pianificazione editoriale e copywriting visivo",
        "Produzione di contenuti foto e video per il digital",
        "Storytelling visivo orientato al brand"
      ]
    },
    {
      icon: Megaphone,
      title: "Digital Marketing & ADV",
      items: [
        "Creazione e ottimizzazione di campagne Google Ads (Search, Shopping)",
        "Gestione di Meta Ads (Facebook & Instagram)",
        "Analisi delle performance con Google Analytics e Meta Business Suite",
        "Email marketing con Mailchimp (A/B test e reportistica)"
      ]
    },
    {
      icon: Sparkles,
      title: "AI & Automazione Creativa",
      items: [
        "Integrazione di strumenti AI per la produzione grafica e contenutistica",
        "Prompt design e generazione di concept visual e copy",
        "Sperimentazione di flussi di lavoro automatizzati per ottimizzare i tempi creativi"
      ]
    },
    {
      icon: Languages,
      title: "Lingue",
      items: [
        "Italiano: madrelingua",
        "Inglese: buono (comprensione e scrittura operativa)"
      ]
    }
  ];

  return (
    <section 
      className="relative"
      style={{
        paddingLeft: 'var(--safe-area-mobile)',
        paddingRight: 'var(--safe-area-mobile)',
        paddingTop: '5rem',
        paddingBottom: '5rem'
      }}
    >
      {/* Content container */}
      <div className="w-full max-w-6xl mx-auto">
        
        {/* Section title - H2 using fluid typography */}
        <div className="flex items-center gap-5 md:gap-6 mb-16 md:mb-20">
          <Layers 
            className="flex-shrink-0" 
            strokeWidth={2}
            style={{ 
              color: 'var(--foreground)',
              width: 'clamp(3rem, 4vw, 4rem)',
              height: 'clamp(3rem, 4vw, 4rem)'
            }}
          />
          <h2>Competenze</h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="px-6 md:px-8 py-6 md:py-8 rounded-3xl transition-all hover:scale-[1.01]"
                style={{
                  backgroundColor: 'var(--card)',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--border-subtle)',
                  transitionDuration: 'var(--transition-base)',
                  transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
                }}
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <Icon 
                    className="flex-shrink-0" 
                    strokeWidth={2}
                    style={{ 
                      color: 'var(--foreground)',
                      width: 'clamp(2.5rem, 3vw, 2.75rem)',
                      height: 'clamp(2.5rem, 3vw, 2.75rem)'
                    }}
                  />
                  <h3 
                    style={{
                      fontSize: 'var(--font-size-h4)'
                    }}
                  >
                    {skill.title}
                  </h3>
                </div>
                
                {/* Skills list */}
                <ul className="space-y-3">
                  {skill.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <span 
                        className="mt-2 leading-none"
                        style={{ color: 'var(--foreground-secondary)', opacity: 0.5 }}
                      >
                        •
                      </span>
                      <span className="flex-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
      
      <style>{`
        @media (min-width: 768px) {
          section {
            padding-left: var(--safe-area-tablet) !important;
            padding-right: var(--safe-area-tablet) !important;
          }
        }
        @media (min-width: 1024px) {
          section {
            padding-left: var(--safe-area-desktop) !important;
            padding-right: var(--safe-area-desktop) !important;
          }
        }
        @media (min-width: 1280px) {
          section {
            padding-left: var(--safe-area-wide) !important;
            padding-right: var(--safe-area-wide) !important;
          }
        }
      `}</style>
    </section>
  );
}
