import { CalcFooter, CalcHeader } from './components/calculator/CalcChrome.jsx';
import CalculatorSection from './components/calculator/CalculatorSection.jsx';
import CalcHero3D, { OVERLAP_LVH } from './components/hero/CalcHero3D.jsx';
import SmoothScrollProvider from './components/hero/SmoothScroll.jsx';
import { CalculatorProvider } from './context/CalculatorContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';

/**
 * Halaman kalkulator dengan model 3D: hero ember (putar, buka tutup saat digulir),
 * lalu kalkulator. Tanpa keunggulan, data teknis, panduan dan FAQ.
 */
export default function App() {
  return (
    <SmoothScrollProvider>
      <ToastProvider>
        <CalculatorProvider>
          <CalcHeader floating />
          <main className="bg-mist">
            <CalcHero3D />
            <CalculatorSection variant="site" style={{ marginTop: `-${OVERLAP_LVH}lvh` }} />
          </main>
          <CalcFooter />
        </CalculatorProvider>
      </ToastProvider>
    </SmoothScrollProvider>
  );
}
