import { NavLink, useLocation } from 'react-router-dom';

const visualArtsSection = {
  id: 'artista-visual',
  title: 'Artista Visual',
  mainPath: '/artista-visual',
  links: [
    { label: 'Passararse', to: '/artista-visual/passararse' },
    { label: 'Pinturas', to: '/artista-visual/pinturas' },
    { label: 'Gravuras', to: '/artista-visual/gravuras' },
    { label: 'DESLOCC', to: '/artista-visual/deslocc' },
    { label: 'Estudos', to: '/artista-visual/estudos' },
    { label: 'Todos Trabalhos', to: '/artista-visual' },
  ],
};

const designSection = {
  id: 'designer',
  title: 'Designer & Ilustrador',
  mainPath: '/designer',
  links: [
    { label: 'Projeto Begônia', to: '/designer/begonia' },
    { label: 'Design Editorial', to: '/designer/design-editorial' },
    { label: 'Posters & Banners', to: '/designer/posters' },
    { label: 'Ilustrações Digitais', to: '/designer/ilustracoes' },
    { label: 'Todos Trabalhos', to: '/designer' },
  ],
};

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/jvsodre/' },
  { label: 'Github', href: 'https://github.com/JVSodre' },
  { label: 'Artstation', href: 'https://www.artstation.com/jvsodre' },
  { label: 'Twitch', href: '#' },
];

export function Sidebar() {
  const { pathname } = useLocation();
  const isDesign = pathname.startsWith('/designer');
  const isVisualArts = pathname.startsWith('/artista-visual');

  const sections = isDesign
    ? [designSection, visualArtsSection]
    : [visualArtsSection, designSection];

  const linkClass = ({ isActive }: { isActive: boolean }) => {
    if (isDesign) {
      return `block px-3 py-2 text-sm transition-colors ${
        isActive
          ? 'bg-white/15 text-white font-medium'
          : 'text-neutral-400 hover:text-white hover:bg-white/5'
      }`;
    }

    return `block px-3 py-2 text-sm transition-colors ${
      isActive
        ? 'bg-black/15 text-black font-medium'
        : 'text-neutral-600 hover:text-black hover:bg-black/5'
    }`;
  };

  return (
    <header
      className={`w-full font-caudex md:w-72 md:shrink-0 md:h-screen md:sticky md:top-0 p-6 flex flex-col justify-between overflow-y-auto border-b md:border-b-0 md:border-r transition-colors duration-300 ${
        isDesign
          ? 'bg-neutral-900 text-neutral-100 border-white/10'
          : 'bg-white text-black border-black/10'
      }`}
    >
      <div>
        <div className="flex flex-col items-center text-center md:text-left">
          <img
            src="/img/perfil.webp"
            alt="Foto de perfil de João Sodré"
            className="h-50 mb-5"
          />
          <NavLink
            to="/"
            className={`text-3xl font-bold tracking-wide ${
              isDesign ? 'text-white' : 'text-black'
            }`}
          >
            João Sodré
          </NavLink>
          <hr
            className={`w-[80%] my-3 ${
              isDesign ? 'border-neutral-700' : 'border-neutral-800'
            }`}
          />
          <h2 className="text-xs uppercase tracking-widest text-neutral-400">
            {isDesign
              ? 'Designer & Artista Visual'
              : 'Artista Visual & Designer'}
          </h2>
        </div>

        <nav className="mt-6 space-y-5">
          {sections.map((section) => {
            // Recolhe a seção oposta quando o visitante já entrou em uma das áreas
            const isCollapsed =
              (isDesign && section.id === 'artista-visual') ||
              (isVisualArts && section.id === 'designer');

            if (isCollapsed) {
              return (
                <div key={section.id}>
                  <NavLink
                    to={section.mainPath}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-md border text-xs font-semibold uppercase tracking-wider transition-colors ${
                      isDesign
                        ? 'border-white/20 text-neutral-300 hover:text-white hover:bg-white/10'
                        : 'border-black/20 text-black hover:bg-black/5'
                    }`}
                  >
                    <span>{section.title}</span>
                    <span aria-hidden="true"></span>
                  </NavLink>
                </div>
              );
            }

            return (
              <div key={section.id}>
                <p
                  className={`px-2 mb-1.5 text-[11px] font-semibold uppercase tracking-wider ${
                    isDesign ? 'text-neutral-300' : 'text-black'
                  }`}
                >
                  {section.title}
                </p>
                <div
                  className={`border rounded-md overflow-hidden divide-y ${
                    isDesign
                      ? 'border-white/20 divide-white/10'
                      : 'border-black/20 divide-black/10'
                  }`}
                >
                  {section.links.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end
                      className={linkClass}
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            );
          })}

          <div
            className={`pt-2 border-t ${
              isDesign ? 'border-white/15' : 'border-black/15'
            }`}
          >
            <NavLink to="/sobre" className={linkClass}>
              Sobre mim
            </NavLink>
          </div>
        </nav>
      </div>

      <div
        className={`mt-6 pt-4 border-t flex flex-wrap justify-center md:justify-start gap-4 text-xs ${
          isDesign
            ? 'border-white/15 text-neutral-400'
            : 'border-black/15 text-neutral-600'
        }`}
      >
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className={`transition-colors ${
              isDesign ? 'hover:text-white' : 'hover:text-black'
            }`}
          >
            {social.label}
          </a>
        ))}
      </div>
    </header>
  );
}