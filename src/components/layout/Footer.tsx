import { GitBranch, Mail } from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { profile } from '../../data/mockPortfolioData';
import { portfolioStore } from '../../stores/PortfolioStore';

const Footer = observer(function Footer() {
  const { language, text } = portfolioStore;

  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name[language]}. {text.footer.rights}
        </p>
        <ul className="flex gap-5">
          <li>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink"
            >
              <GitBranch aria-hidden className="size-4" />
              GitHub
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-ink">
              <Mail aria-hidden className="size-4" />
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
});

export default Footer;
