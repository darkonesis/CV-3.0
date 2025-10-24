import { Briefcase } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      company: "SKGroup",
      role: "Social Media Manager & Web Developer (Stage)",
      period: "2024 — in corso",
      description: "Gestisco la comunicazione digitale del ristorante di proprietà del gruppo, occupandomi della creazione dei contenuti (video, foto, grafiche e materiali per menu) e della presenza online del brand. Sia curando il restyling completo del sito web, sia frontend che backend, con particolare attenzione a performance, user experience e coerenza visiva. È uno dei progetti di cui sono più orgoglioso per equilibrio estetico e funzionalità."
    },
    {
      company: "Sweden & Martina",
      role: "Graphic Designer & Social Content Creator",
      period: "2022",
      description: "Gestione del team grafico interno, creazione contenuti per i canali social aziendali (post, video e grafiche ADV per la promozione di eventi e prodotti). Collaborazione con il reparto marketing e i reparti di sviluppo per la comunicazione B2B e coordinamento visuale delle campagne di nuovi prodotti."
    },
    {
      company: "Berza",
      role: "Graphic Designer & Digital Marketing Specialist",
      period: "2017",
      description: "Gestione dei social media (Facebook & Instagram). Campagne ADV su Meta e Google (Search & Shopping). UX/UI design in collaborazione con il team di sviluppo. Newsletter e comunicazione diretta con i clienti. Gestione autonoma della comunicazione con approccio organico.",
      bullets: [
        "Gestione dei social media (Facebook & Instagram)",
        "Campagne ADV su Meta e Google (Search & Shopping)",
        "UX/UI design in collaborazione con il team di sviluppo",
        "Newsletter e comunicazione diretta con i clienti",
        "Gestione autonoma della comunicazione con approccio organico"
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
          <Briefcase 
            className="flex-shrink-0" 
            strokeWidth={2}
            style={{ 
              color: 'var(--foreground)',
              width: 'clamp(3rem, 4vw, 4rem)',
              height: 'clamp(3rem, 4vw, 4rem)'
            }}
          />
          <h2>Esperienze Digitali</h2>
        </div>

        {/* Experience cards */}
        <div className="flex flex-col gap-6 md:gap-8">
          {experiences.map((exp, index) => (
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
                {/* Period badge */}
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
                  {exp.period}
                </span>
                
                {/* Title and company */}
                <div className="flex-1 sm:order-1 sm:pr-4">
                  <h3>{exp.role}</h3>
                  <p 
                    style={{
                      color: 'var(--foreground-secondary)',
                      fontWeight: 'var(--font-weight-medium)',
                      fontSize: 'var(--font-size-h4)',
                      lineHeight: 'var(--line-height-h3)',
                      marginTop: '0.5rem'
                    }}
                  >
                    {exp.company}
                  </p>
                </div>
              </div>
              
              {/* Description or bullet points */}
              {exp.bullets ? (
                <ul className="space-y-3">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span 
                        className="mt-2 leading-none"
                        style={{ color: 'var(--foreground-secondary)', opacity: 0.5 }}
                      >
                        •
                      </span>
                      <span className="flex-1">{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{exp.description}</p>
              )}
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
