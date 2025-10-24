import { GraduationCap } from 'lucide-react';

export function Education() {
  const education = [
    {
      institution: "Synthesis srl",
      title: "Corso Tecnico Grafico con AI",
      year: "2024",
      description: "Percorso avanzato sull'uso dell'intelligenza artificiale applicata al design e alla produzione grafica. Workflow ibridi che integrano AI generativa, automazione e creatività visiva, per ottimizzare tempi e qualità dei processi."
    },
    {
      institution: "Digitally",
      title: "Corso in Digital Marketing",
      year: "2020",
      description: "Strategie di marketing digitale e uso operativo delle principali piattaforme ADV (Google Ads, Meta Business Suite, Mailchimp, Analytics). Base solida per campagne integrate orientate alla performance."
    },
    {
      institution: "Scuola Italiana Design",
      title: "Diploma in Design Industriale e Comunicazione Visiva",
      year: "2017 – 2020",
      description: "Progettazione visiva, branding e comunicazione creativa. Approccio design thinking e attenzione al dettaglio visivo, oggi centrali nel mio lavoro digitale."
    },
    {
      institution: "Liceo Scientifico",
      title: "Diploma di Maturità",
      year: "2017"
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
          <GraduationCap 
            className="flex-shrink-0" 
            strokeWidth={2}
            style={{ 
              color: 'var(--foreground)',
              width: 'clamp(3rem, 4vw, 4rem)',
              height: 'clamp(3rem, 4vw, 4rem)'
            }}
          />
          <h2>Formazione</h2>
        </div>

        {/* Education cards */}
        <div className="flex flex-col gap-6 md:gap-8">
          {education.map((item, index) => (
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
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
                {/* Year badge */}
                <span 
                  className="px-5 md:px-6 py-2.5 md:py-3 rounded-xl w-fit sm:order-2 transition-all"
                  style={{
                    backgroundColor: 'var(--secondary)',
                    color: 'var(--foreground)',
                    fontSize: 'var(--font-size-small)',
                    fontWeight: 'var(--font-weight-semibold)',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--border-subtle)',
                    transitionDuration: 'var(--transition-base)',
                    transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
                  }}
                >
                  {item.year}
                </span>
                
                {/* Title and institution */}
                <div className="flex-1 sm:order-1 sm:pr-4">
                  <h3>{item.title}</h3>
                  <p 
                    style={{
                      color: 'var(--foreground-secondary)',
                      fontWeight: 'var(--font-weight-medium)',
                      fontSize: 'var(--font-size-h4)',
                      lineHeight: 'var(--line-height-h3)',
                      marginTop: '0.5rem'
                    }}
                  >
                    {item.institution}
                  </p>
                </div>
              </div>
              
              {/* Description */}
              {item.description && <p>{item.description}</p>}
            </div>
          ))}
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
