import { MessageCircle, Mail } from 'lucide-react';

export function Contact() {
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
          <MessageCircle 
            className="flex-shrink-0" 
            strokeWidth={2}
            style={{ 
              color: 'var(--foreground)',
              width: 'clamp(3rem, 4vw, 4rem)',
              height: 'clamp(3rem, 4vw, 4rem)'
            }}
          />
          <h2>Let's talk.</h2>
        </div>

        {/* Contact content */}
        <div className="flex flex-col gap-10 md:gap-12">
          
          {/* CTA card */}
          <div 
            className="px-6 md:px-8 py-6 md:py-8 rounded-3xl transition-all"
            style={{
              backgroundColor: 'var(--card)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border-subtle)',
              transitionDuration: 'var(--transition-base)',
              transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
            }}
          >
            {/* Description */}
            <p className="mb-8 md:mb-10">
              Cerchi qualcuno che sappia <strong>ascoltare</strong>, <strong>progettare con metodo</strong> e portare <strong>risultati concreti</strong>? Parliamone.
            </p>
            
            {/* Email CTA button */}
            <a
              href="mailto:a.giaccari@icloud.com"
              className="inline-flex items-center gap-3 md:gap-4 px-6 md:px-8 py-3.5 md:py-4 rounded-2xl transition-all hover:scale-[1.02]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--foreground)',
                fontSize: 'var(--font-size-body)',
                fontWeight: 'var(--font-weight-semibold)',
                boxShadow: '0 2px 8px 0 rgba(10, 132, 255, 0.4)',
                transitionDuration: 'var(--transition-base)',
                transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
              }}
            >
              <Mail 
                className="w-5 h-5 md:w-6 md:h-6" 
                strokeWidth={2.5}
              />
              a.giaccari@icloud.com
            </a>
          </div>

          {/* Footer */}
          <p 
            style={{
              color: 'var(--foreground-tertiary)',
              fontSize: 'var(--font-size-small)',
              lineHeight: 1.5,
              fontWeight: 'var(--font-weight-body)'
            }}
          >
            © 2025 Andrea Giaccari — Designed with Apple Dark Elegance
          </p>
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
