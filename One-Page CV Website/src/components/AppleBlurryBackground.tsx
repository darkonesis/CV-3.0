import { motion, useReducedMotion, useScroll, useTransform, useVelocity, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

export function AppleBlurryBackground() {
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  
  // Scroll tracking per parallax effect SINCRONIZZATO
  const { scrollY } = useScroll();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Desktop: 32 sfere ULTRA-DENSE con MASSIMA NITIDEZZA e COLORI VIBRANTI
  const desktopSpheres = [
    // Sfere grandi (background - depth) - 4 sfere - PARALLAX LENTO - BLUR ALTO (lontane!)
    {
      id: 'large-1',
      size: 1100, // +160px (era 940) - PIÙ GRANDI per depth
      x: '10%',
      y: '15%',
      blur: 24, // +17px (era 7) - MOLTO SFOCATE (lontane!)
      opacity: 0.75, // -21% (era 0.96) - TRASPARENTI per depth
      duration: 35, // +10s - PIÙ LENTE (lontane!)
      color: '#FF0D3E',
      parallaxSpeed: 0.02 // -0.03 - PARALLAX MINIMO (lontane!)
    },
    {
      id: 'large-2',
      size: 1050,
      x: '88%',
      y: '78%',
      blur: 22,
      opacity: 0.73,
      duration: 38,
      color: '#00F0FF',
      parallaxSpeed: 0.025
    },
    {
      id: 'large-3',
      size: 1020,
      x: '12%',
      y: '85%',
      blur: 21,
      opacity: 0.72,
      duration: 36,
      color: '#A855FF',
      parallaxSpeed: 0.03
    },
    {
      id: 'large-4',
      size: 1070,
      x: '85%',
      y: '10%',
      blur: 23,
      opacity: 0.74,
      duration: 37,
      color: '#FF006E',
      parallaxSpeed: 0.025
    },
    
    // Sfere medie (middle layer) - 10 sfere - PARALLAX MEDIO - BLUR MEDIO (distanza media)
    {
      id: 'medium-1',
      size: 600, // +50px (era 550)
      x: '75%',
      y: '18%',
      blur: 12, // +7px (era 5) - BLUR MEDIO
      opacity: 0.87, // -10% (era 0.97)
      duration: 24, // +4s
      color: '#FF5722',
      parallaxSpeed: 0.12 // -0.06 - PARALLAX MEDIO
    },
    {
      id: 'medium-2',
      size: 570,
      x: '30%',
      y: '42%',
      blur: 10,
      opacity: 0.86,
      duration: 26,
      color: '#00FFB3',
      parallaxSpeed: 0.14
    },
    {
      id: 'medium-3',
      size: 585,
      x: '85%',
      y: '45%',
      blur: 11,
      opacity: 0.86,
      duration: 27,
      color: '#4C6FFF',
      parallaxSpeed: 0.13
    },
    {
      id: 'medium-4',
      size: 555,
      x: '48%',
      y: '78%',
      blur: 10,
      opacity: 0.85,
      duration: 25,
      color: '#FFE500',
      parallaxSpeed: 0.15
    },
    {
      id: 'medium-5',
      size: 580,
      x: '15%',
      y: '52%',
      blur: 11,
      opacity: 0.86,
      duration: 26,
      color: '#FF8C00',
      parallaxSpeed: 0.13
    },
    {
      id: 'medium-6',
      size: 565,
      x: '65%',
      y: '25%',
      blur: 10,
      opacity: 0.86,
      duration: 23,
      color: '#5FFF88',
      parallaxSpeed: 0.14
    },
    {
      id: 'medium-7',
      size: 590,
      x: '40%',
      y: '90%',
      blur: 11,
      opacity: 0.86,
      duration: 28,
      color: '#00B8FF',
      parallaxSpeed: 0.15
    },
    {
      id: 'medium-8',
      size: 570,
      x: '92%',
      y: '60%',
      blur: 10,
      opacity: 0.87,
      duration: 24,
      color: '#FF6AB5',
      parallaxSpeed: 0.16
    },
    {
      id: 'medium-9',
      size: 575,
      x: '5%',
      y: '30%',
      blur: 11,
      opacity: 0.86,
      duration: 28,
      color: '#DD6BFF',
      parallaxSpeed: 0.13
    },
    {
      id: 'medium-10',
      size: 560,
      x: '55%',
      y: '8%',
      blur: 10,
      opacity: 0.85,
      duration: 27,
      color: '#00FAFF',
      parallaxSpeed: 0.14
    },
    
    // Sfere piccole (foreground) - 12 sfere - PARALLAX VELOCE - BLUR BASSO (vicine!)
    {
      id: 'small-1',
      size: 240, // -50px (era 290) - PIÙ PICCOLE per contrast
      x: '58%',
      y: '12%',
      blur: 2, // -1px (era 3) - NITIDE (vicine!)
      opacity: 0.98, // INVARIATO - Alta visibility
      duration: 14, // -2s - PIÙ VELOCI (vicine!)
      color: '#6EFF00',
      parallaxSpeed: 0.45 // +0.10 - PARALLAX ALTO (vicine!)
    },
    {
      id: 'small-2',
      size: 225,
      x: '18%',
      y: '55%',
      blur: 2,
      opacity: 0.97,
      duration: 15,
      color: '#00EAFF',
      parallaxSpeed: 0.48
    },
    {
      id: 'small-3',
      size: 233,
      x: '68%',
      y: '88%',
      blur: 2,
      opacity: 0.98,
      duration: 14,
      color: '#FF0050',
      parallaxSpeed: 0.42
    },
    {
      id: 'small-4',
      size: 218,
      x: '35%',
      y: '68%',
      blur: 2,
      opacity: 0.97,
      duration: 16,
      color: '#D000FF',
      parallaxSpeed: 0.46
    },
    {
      id: 'small-5',
      size: 237,
      x: '78%',
      y: '35%',
      blur: 2,
      opacity: 0.98,
      duration: 13,
      color: '#FFBF00',
      parallaxSpeed: 0.44
    },
    {
      id: 'small-6',
      size: 228,
      x: '25%',
      y: '22%',
      blur: 2,
      opacity: 0.97,
      duration: 17,
      color: '#00E060',
      parallaxSpeed: 0.47
    },
    {
      id: 'small-7',
      size: 222,
      x: '52%',
      y: '48%',
      blur: 2,
      opacity: 0.97,
      duration: 15,
      color: '#FF4444',
      parallaxSpeed: 0.43
    },
    {
      id: 'small-8',
      size: 231,
      x: '8%',
      y: '75%',
      blur: 2,
      opacity: 0.97,
      duration: 15,
      color: '#5AFFA0',
      parallaxSpeed: 0.49
    },
    {
      id: 'small-9',
      size: 226,
      x: '42%',
      y: '32%',
      blur: 2,
      opacity: 0.97,
      duration: 16,
      color: '#3D7FFF',
      parallaxSpeed: 0.46
    },
    {
      id: 'small-10',
      size: 235,
      x: '82%',
      y: '52%',
      blur: 2,
      opacity: 0.98,
      duration: 14,
      color: '#E6FF33',
      parallaxSpeed: 0.44
    },
    {
      id: 'small-11',
      size: 220,
      x: '12%',
      y: '38%',
      blur: 2,
      opacity: 0.96,
      duration: 17,
      color: '#FF6030',
      parallaxSpeed: 0.48
    },
    {
      id: 'small-12',
      size: 230,
      x: '62%',
      y: '72%',
      blur: 2,
      opacity: 0.97,
      duration: 15,
      color: '#A060FF',
      parallaxSpeed: 0.47
    },
    
    // Sfere minuscole (sparkle foreground) - 6 sfere - PARALLAX MASSIMO - BLUR MINIMO (vicinissime!)
    {
      id: 'tiny-1',
      size: 130, // -30px (era 160) - PICCOLISSIME
      x: '40%',
      y: '30%',
      blur: 1, // -1px (era 2) - NITIDISSIME
      opacity: 0.99, // MASSIMA visibility
      duration: 11, // -2s - VELOCISSIME
      color: '#DD00FF',
      parallaxSpeed: 0.70 // +0.15 - PARALLAX MASSIMO
    },
    {
      id: 'tiny-2',
      size: 122,
      x: '72%',
      y: '58%',
      blur: 1,
      opacity: 0.98,
      duration: 12,
      color: '#FF0070',
      parallaxSpeed: 0.67
    },
    {
      id: 'tiny-3',
      size: 127,
      x: '20%',
      y: '38%',
      blur: 1,
      opacity: 0.98,
      duration: 10,
      color: '#00F8FF',
      parallaxSpeed: 0.73
    },
    {
      id: 'tiny-4',
      size: 132,
      x: '60%',
      y: '72%',
      blur: 1,
      opacity: 0.99,
      duration: 12,
      color: '#FFE000',
      parallaxSpeed: 0.69
    },
    {
      id: 'tiny-5',
      size: 125,
      x: '32%',
      y: '62%',
      blur: 1,
      opacity: 0.98,
      duration: 11,
      color: '#00E5FF',
      parallaxSpeed: 0.71
    },
    {
      id: 'tiny-6',
      size: 128,
      x: '85%',
      y: '25%',
      blur: 1,
      opacity: 0.98,
      duration: 11,
      color: '#70FF00',
      parallaxSpeed: 0.72
    }
  ];

  // Mobile: 34 sfere ULTRA-DENSE con MASSIMA NITIDEZZA e COLORI VIBRANTI
  const mobileSpheres = [
    // Large - 4 sfere ENORMI distribuite CENTRATE - PARALLAX LENTO
    {
      id: 'large-m1',
      size: 550,
      x: '18%',
      y: '8%',
      blur: 6, // -4px (era 10) - ULTRA NITIDO -40%
      opacity: 0.97, // +3% (era 0.94)
      duration: 25,
      color: '#FF0D3E', // Rosso ultra-vibrante
      parallaxSpeed: 0.08
    },
    {
      id: 'large-m2',
      size: 520,
      x: '78%',
      y: '88%',
      blur: 5,
      opacity: 0.96,
      duration: 28,
      color: '#00F0FF', // Ciano elettrico puro
      parallaxSpeed: 0.10
    },
    {
      id: 'large-m3',
      size: 540,
      x: '30%',
      y: '18%',
      blur: 5,
      opacity: 0.96,
      duration: 26,
      color: '#A855FF', // Viola deep ultra-saturo
      parallaxSpeed: 0.09
    },
    {
      id: 'large-m4',
      size: 510,
      x: '50%',
      y: '78%',
      blur: 5,
      opacity: 0.95,
      duration: 27,
      color: '#FF006E', // Rosa magenta puro
      parallaxSpeed: 0.08
    },
    
    // Medium - 12 sfere GRANDI DISTRIBUZIONE CENTRATA - PARALLAX MEDIO
    {
      id: 'medium-m1',
      size: 380,
      x: '22%',
      y: '35%',
      blur: 4, // -3px (era 7) - ULTRA NITIDO -43%
      opacity: 0.98, // +3%
      duration: 20,
      color: '#FF5722', // Arancione deep intenso
      parallaxSpeed: 0.20
    },
    {
      id: 'medium-m2',
      size: 365,
      x: '65%',
      y: '68%',
      blur: 3,
      opacity: 0.97,
      duration: 22,
      color: '#00FFB3', // Verde smeraldo elettrico ultra
      parallaxSpeed: 0.25
    },
    {
      id: 'medium-m3',
      size: 375,
      x: '35%',
      y: '55%',
      blur: 3,
      opacity: 0.97,
      duration: 21,
      color: '#4C6FFF', // Indigo vibrante ultra-saturo
      parallaxSpeed: 0.22
    },
    {
      id: 'medium-m4',
      size: 360,
      x: '80%',
      y: '42%',
      blur: 3,
      opacity: 0.96,
      duration: 22,
      color: '#FFE500', // Giallo puro saturazione max
      parallaxSpeed: 0.23
    },
    {
      id: 'medium-m5',
      size: 378,
      x: '45%',
      y: '72%',
      blur: 4,
      opacity: 0.97,
      duration: 19,
      color: '#FF8C00', // Arancione oro ultra-vibrante
      parallaxSpeed: 0.24
    },
    {
      id: 'medium-m6',
      size: 368,
      x: '58%',
      y: '22%',
      blur: 3,
      opacity: 0.97,
      duration: 23,
      color: '#5FFF88', // Verde lime elettrico puro
      parallaxSpeed: 0.21
    },
    {
      id: 'medium-m7',
      size: 362,
      x: '25%',
      y: '65%',
      blur: 3,
      opacity: 0.97,
      duration: 21,
      color: '#00B8FF', // Azzurro cielo ultra-vibrante
      parallaxSpeed: 0.23
    },
    {
      id: 'medium-m8',
      size: 372,
      x: '72%',
      y: '30%',
      blur: 3,
      opacity: 0.98,
      duration: 21,
      color: '#FF6AB5', // Rosa chiaro vibrante intenso
      parallaxSpeed: 0.22
    },
    {
      id: 'medium-m9',
      size: 370,
      x: '32%',
      y: '48%',
      blur: 3,
      opacity: 0.97,
      duration: 24,
      color: '#DD6BFF', // Viola lavanda ultra-vibrante
      parallaxSpeed: 0.21
    },
    {
      id: 'medium-m10',
      size: 365,
      x: '62%',
      y: '12%',
      blur: 3,
      opacity: 0.96,
      duration: 22,
      color: '#00FAFF', // Turchese brillante puro
      parallaxSpeed: 0.24
    },
    {
      id: 'medium-m11',
      size: 368,
      x: '10%',
      y: '52%',
      blur: 3,
      opacity: 0.97,
      duration: 21,
      color: '#6EFF00', // Verde lime puro
      parallaxSpeed: 0.23
    },
    {
      id: 'medium-m12',
      size: 370,
      x: '85%',
      y: '58%',
      blur: 4,
      opacity: 0.97,
      duration: 22,
      color: '#FF0050', // Rosa fucsia ultra
      parallaxSpeed: 0.22
    },
    
    // Small - 12 sfere DISTRIBUZIONE CENTRATA - PARALLAX VELOCE
    {
      id: 'small-m1',
      size: 210,
      x: '15%',
      y: '45%',
      blur: 2, // -2px (era 4) - NITIDISSIMO -50%
      opacity: 0.99, // +2%
      duration: 16,
      color: '#6EFF00', // Verde lime puro max
      parallaxSpeed: 0.40
    },
    {
      id: 'small-m2',
      size: 205,
      x: '60%',
      y: '58%',
      blur: 2,
      opacity: 0.98,
      duration: 17,
      color: '#00EAFF', // Ciano elettrico ultra
      parallaxSpeed: 0.38
    },
    {
      id: 'small-m3',
      size: 208,
      x: '38%',
      y: '38%',
      blur: 2,
      opacity: 0.98,
      duration: 16,
      color: '#FF0050', // Rosa fucsia ultra-vibrante
      parallaxSpeed: 0.42
    },
    {
      id: 'small-m4',
      size: 202,
      x: '83%',
      y: '75%',
      blur: 2,
      opacity: 0.97,
      duration: 18,
      color: '#D000FF', // Viola elettrico saturazione max
      parallaxSpeed: 0.39
    },
    {
      id: 'small-m5',
      size: 210,
      x: '52%',
      y: '82%',
      blur: 2,
      opacity: 0.98,
      duration: 15,
      color: '#FFBF00', // Ambra dorato ultra-saturo
      parallaxSpeed: 0.41
    },
    {
      id: 'small-m6',
      size: 206,
      x: '70%',
      y: '70%',
      blur: 2,
      opacity: 0.98,
      duration: 19,
      color: '#00E060', // Verde smeraldo puro
      parallaxSpeed: 0.40
    },
    {
      id: 'small-m7',
      size: 208,
      x: '25%',
      y: '25%',
      blur: 2,
      opacity: 0.98,
      duration: 17,
      color: '#DD00FF', // Viola elettrico brillante
      parallaxSpeed: 0.38
    },
    {
      id: 'small-m8',
      size: 204,
      x: '47%',
      y: '52%',
      blur: 2,
      opacity: 0.98,
      duration: 16,
      color: '#FF4444', // Rosso corallo vibrante
      parallaxSpeed: 0.41
    },
    {
      id: 'small-m9',
      size: 207,
      x: '12%',
      y: '78%',
      blur: 2,
      opacity: 0.98,
      duration: 18,
      color: '#3D7FFF', // Blue vibrante ultra-saturo
      parallaxSpeed: 0.39
    },
    {
      id: 'small-m10',
      size: 209,
      x: '68%',
      y: '15%',
      blur: 2,
      opacity: 0.99,
      duration: 16,
      color: '#E6FF33', // Giallo lime puro
      parallaxSpeed: 0.40
    },
    {
      id: 'small-m11',
      size: 203,
      x: '40%',
      y: '88%',
      blur: 2,
      opacity: 0.97,
      duration: 19,
      color: '#FF6030', // Arancione vibrante puro
      parallaxSpeed: 0.38
    },
    {
      id: 'small-m12',
      size: 206,
      x: '78%',
      y: '48%',
      blur: 2,
      opacity: 0.98,
      duration: 17,
      color: '#A060FF', // Viola deep ultra
      parallaxSpeed: 0.37
    },
    
    // Tiny - 6 sparkles DISTRIBUZIONE CENTRATA - PARALLAX MOLTO VELOCE
    {
      id: 'tiny-m1',
      size: 145,
      x: '32%',
      y: '60%',
      blur: 1, // -1px (era 2) - MASSIMA NITIDEZZA -50%
      opacity: 0.99, // +1% - QUASI OPACO
      duration: 13,
      color: '#DD00FF', // Viola elettrico brillante puro
      parallaxSpeed: 0.60
    },
    {
      id: 'tiny-m2',
      size: 140,
      x: '55%',
      y: '35%',
      blur: 1,
      opacity: 0.98,
      duration: 13,
      color: '#FF0070', // Rosa magenta ultra
      parallaxSpeed: 0.58
    },
    {
      id: 'tiny-m3',
      size: 143,
      x: '68%',
      y: '50%',
      blur: 1,
      opacity: 0.99,
      duration: 12,
      color: '#00F8FF', // Turchese brillante puro
      parallaxSpeed: 0.62
    },
    {
      id: 'tiny-m4',
      size: 148,
      x: '78%',
      y: '78%',
      blur: 1,
      opacity: 0.99,
      duration: 14,
      color: '#FFE000', // Giallo puro saturazione max
      parallaxSpeed: 0.59
    },
    {
      id: 'tiny-m5',
      size: 142,
      x: '20%',
      y: '32%',
      blur: 1,
      opacity: 0.98,
      duration: 13,
      color: '#00E5FF', // Ciano elettrico puro
      parallaxSpeed: 0.61
    },
    {
      id: 'tiny-m6',
      size: 146,
      x: '85%',
      y: '22%',
      blur: 1,
      opacity: 0.99,
      duration: 13,
      color: '#70FF00', // Verde lime ultra-puro
      parallaxSpeed: 0.60
    }
  ];

  const spheres = isMobile ? mobileSpheres : desktopSpheres;
  
  // Componente sfera con parallax SINCRONIZZATO allo scroll
  const ParallaxSphere = ({ sphere }: { sphere: typeof spheres[0] }) => {
    // Parallax Y direttamente proporzionale a scrollY (ILLIMITATO)
    // Quando scrolli 100px, la sfera si muove di (100 * parallaxSpeed)px
    const parallaxY = useTransform(
      scrollY,
      (latest) => -latest * sphere.parallaxSpeed // Negativo = verso l'alto
    );
    
    // Combina il centering (-50%) con il parallax usando calc()
    const yWithCentering = useTransform(
      parallaxY,
      (y) => `calc(-50% + ${y}px)`
    );
    
    // DEPTH OF FIELD ENHANCEMENT - Calcola desaturazione e haze in base al blur
    const getDepthEnhancedColor = (color: string, blur: number) => {
      // Estrai RGB dal colore hex
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      
      // Calcola desaturazione in base al blur (più blur = più lontano = più desaturato)
      // blur 1-2px (vicino): 0% desaturazione
      // blur 10-12px (medio): 25% desaturazione  
      // blur 21-24px (lontano): 45% desaturazione
      const desaturationFactor = Math.min(blur / 24 * 0.45, 0.45);
      
      // Converti RGB a HSL per desaturare
      const rNorm = r / 255;
      const gNorm = g / 255;
      const bNorm = b / 255;
      
      const max = Math.max(rNorm, gNorm, bNorm);
      const min = Math.min(rNorm, gNorm, bNorm);
      const lightness = (max + min) / 2;
      
      // Desatura verso grigio mantenendo luminosità
      const gray = lightness * 255;
      const desatR = Math.round(r * (1 - desaturationFactor) + gray * desaturationFactor);
      const desatG = Math.round(g * (1 - desaturationFactor) + gray * desaturationFactor);
      const desatB = Math.round(b * (1 - desaturationFactor) + gray * desaturationFactor);
      
      // Aggiungi atmospheric haze (leggero shift verso blu-grigio) per sfere lontane
      const hazeFactor = Math.min(blur / 24 * 0.15, 0.15); // Max 15% haze
      const hazeR = Math.round(desatR * (1 - hazeFactor) + 140 * hazeFactor); // Shift verso grigio-blu #8C
      const hazeG = Math.round(desatG * (1 - hazeFactor) + 150 * hazeFactor); // #96
      const hazeB = Math.round(desatB * (1 - hazeFactor) + 160 * hazeFactor); // #A0
      
      return `rgb(${hazeR}, ${hazeG}, ${hazeB})`;
    };
    
    // Calcola gradient stop in base alla distanza (blur)
    // Vicino: gradient denso fino a 78%
    // Lontano: gradient diffuso fino a 92% (più soft, simula diffusione luce)
    const getGradientStop = (blur: number) => {
      // blur 1-2px → 78%
      // blur 10-12px → 85%
      // blur 21-24px → 92%
      return Math.min(78 + (blur / 24) * 14, 92);
    };
    
    // ORGANIC MOTION PATTERNS - Pattern diversificati per ogni sfera basati su ID
    // Usa l'ID per generare pattern deterministici ma variati
    const getMotionPattern = (id: string, size: number, blur: number) => {
      // Hash dell'ID per generare numeri pseudo-casuali ma consistenti
      const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const patternType = hash % 4; // 4 pattern diversi
      
      // Ampiezza movimento in base al blur (sfere lontane = movimento più ampio)
      // blur 1-2px (vicino): ±50-65px
      // blur 10-12px (medio): ±75-90px
      // blur 21-24px (lontano): ±95-115px
      const baseAmplitude = 50 + (blur / 24) * 65; // Range 50-115px
      const xAmp = baseAmplitude * (0.9 + (hash % 20) / 100); // Variazione ±10%
      const yAmp = baseAmplitude * (0.85 + (hash % 25) / 100); // Leggermente diverso per ellisse
      
      // Pattern di movimento organico con 5 keyframes per smoothness
      switch(patternType) {
        case 0: // Ellipse orizzontale (movimento tipo onda)
          return {
            x: [0, xAmp * 0.85, xAmp * 0.3, -xAmp * 0.7, 0],
            y: [0, -yAmp * 0.5, yAmp * 0.65, yAmp * 0.4, 0]
          };
        case 1: // Ellipse verticale (movimento tipo galleggiamento)
          return {
            x: [0, xAmp * 0.5, -xAmp * 0.4, xAmp * 0.6, 0],
            y: [0, -yAmp * 0.8, -yAmp * 0.2, yAmp * 0.75, 0]
          };
        case 2: // Pattern circolare (movimento tipo orbita)
          return {
            x: [0, xAmp * 0.7, 0, -xAmp * 0.7, 0],
            y: [0, -yAmp * 0.7, 0, yAmp * 0.7, 0]
          };
        case 3: // Pattern figura-8 (movimento tipo infinity)
          return {
            x: [0, xAmp * 0.65, -xAmp * 0.65, xAmp * 0.65, 0],
            y: [0, yAmp * 0.5, 0, -yAmp * 0.5, 0]
          };
        default:
          return {
            x: [0, xAmp * 0.7, -xAmp * 0.5, 0],
            y: [0, -yAmp * 0.6, yAmp * 0.7, 0]
          };
      }
    };
    
    const motionPattern = getMotionPattern(sphere.id, sphere.size, sphere.blur);
    
    const enhancedColor = getDepthEnhancedColor(sphere.color, sphere.blur);
    const gradientStop = getGradientStop(sphere.blur);
    
    return (
      <motion.div
        className="absolute rounded-full"
        style={{
          width: sphere.size,
          height: sphere.size,
          left: sphere.x,
          top: sphere.y,
          // DEPTH-ENHANCED GRADIENT - Più soft per sfere lontane!
          background: `radial-gradient(circle at center, ${enhancedColor} 0%, transparent ${gradientStop}%)`,
          filter: `blur(${sphere.blur}px)`,
          opacity: sphere.opacity,
          // Motion transform system - Centering STATICO, animazione SEPARATA
          x: '-50%', // Centra orizzontalmente - NON animare questo!
          y: shouldReduceMotion ? '-50%' : yWithCentering, // Centra verticalmente + parallax
          willChange: shouldReduceMotion ? 'auto' : 'transform, opacity',
          backfaceVisibility: 'hidden'
        }}
        // Animazione organica MULTIDIREZIONALE - Pattern ellittici/circolari naturali!
        animate={shouldReduceMotion ? {} : {
          // Movimento orizzontale ORGANICO - Pattern variato per sfera
          translateX: motionPattern.x,
          // Movimento verticale ORGANICO - Pattern variato per sfera
          translateY: motionPattern.y,
          // Pulsazione scale SOTTILE - Ridotta per naturalezza
          scale: [
            1,      // 0%
            1.08,   // 25% - max scale (ridotto da 1.12)
            1,      // 50% - return
            0.95,   // 75% - min scale (ridotto da 0.92)
            1       // 100% - return
          ],
          // Rotazione SOTTILE - Ridotta per naturalezza
          rotate: [
            0,      // 0%
            2.5,    // 25% - max rotation (ridotto da 3.5)
            0,      // 50% - return
            -1.8,   // 75% - max rotation left (ridotto da -2.5)
            0       // 100% - return
          ],
        }}
        transition={{
          duration: sphere.duration,
          repeat: Infinity,
          ease: [0.37, 0, 0.63, 1], // easeInOut SMOOTH - interpola perfettamente!
          repeatType: 'loop'
        }}
      />
    );
  };

  return (
    <div 
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{
        zIndex: 0,
        isolation: 'isolate',
        backfaceVisibility: 'hidden',
        perspective: 1000,
        minHeight: '100vh' // Copre almeno tutto il viewport
      }}
      aria-hidden="true"
    >
      {/* Background layer - Subtle depth */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.008) 0%, transparent 50%)',
        }}
      />
      
      {spheres.map((sphere) => (
        <ParallaxSphere key={sphere.id} sphere={sphere} />
      ))}
      
      {/* Vignette overlay MINIMISSIMO - quasi rimosso */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at center, transparent 60%, rgba(10, 10, 10, 0.08) 100%)
          `,
          pointerEvents: 'none'
        }}
      />
    </div>
  );
}