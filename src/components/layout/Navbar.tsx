import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { useState } from 'react';
import { profile } from '../../data/mockPortfolioData';
import { portfolioStore } from '../../stores/PortfolioStore';

const SECTIONS = ['about', 'stack', 'projects', 'contact'] as const;

const iconButton =
  'inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-md px-2 text-sm font-medium text-muted hover:bg-bg hover:text-ink';

const Navbar = observer(function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, theme, text } = portfolioStore;
  const themeLabel = theme === 'dark' ? text.actions.toLightTheme : text.actions.toDarkTheme;
  const menuLabel = menuOpen ? text.actions.closeMenu : text.actions.openMenu;

  const links = SECTIONS.map((id) => (
    <li key={id}>
      <a
        href={`#${id}`}
        onClick={() => setMenuOpen(false)}
        className="block py-2 text-muted hover:text-ink md:py-0"
      >
        {text.nav[id]}
      </a>
    </li>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-surface">
      <nav className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="truncate font-semibold">
          {profile.name[language]}
        </a>

        <div className="flex items-center gap-1">
          <ul className="mr-4 hidden items-center gap-6 text-sm md:flex">{links}</ul>
          <button
            type="button"
            className={iconButton}
            onClick={portfolioStore.toggleLanguage}
            aria-label={text.actions.switchLanguage}
            title={text.actions.switchLanguage}
          >
            <Languages aria-hidden className="size-4" />
            {language === 'ko' ? 'EN' : 'KO'}
          </button>
          <button
            type="button"
            className={iconButton}
            onClick={portfolioStore.toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === 'dark' ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
          </button>
          <button
            type="button"
            className={`${iconButton} md:hidden`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuLabel}
          >
            {menuOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul id="mobile-menu" className="shell border-t border-line py-2 md:hidden">
          {links}
        </ul>
      )}
    </header>
  );
});

export default Navbar;
