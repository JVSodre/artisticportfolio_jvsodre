import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Gallery } from './pages/Gallery';

function About() {
  const { pathname } = useLocation();
  const isDesign = pathname.startsWith('/designer');

  return (
    <section className="p-6 md:p-10 max-w-2xl space-y-4 font-caudex">
      <h2 className={`text-4xl font-bold ${isDesign ? 'text-white' : 'text-black'}`}>
        Sobre mim
      </h2>
      <p className={isDesign ? 'text-neutral-300' : 'text-neutral-700'}>
        Aqui você pode escrever sua biografia, pesquisa artística, formação e formas de contato.
      </p>
    </section>
  );
}

function PortfolioLayout() {
  const { pathname } = useLocation();
  const isDesign = pathname.startsWith('/designer');

  return (
    <div
      className={`min-h-screen flex flex-col md:flex-row transition-colors duration-300 ${
        isDesign
          ? 'bg-neutral-950 text-neutral-100'
          : 'bg-[#ededed] text-black'
      }`}
    >
      <Sidebar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/:area" element={<Gallery />} />
          <Route path="/:area/:category" element={<Gallery />} />
          <Route path="/sobre" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <PortfolioLayout />
    </BrowserRouter>
  );
}

export default App;