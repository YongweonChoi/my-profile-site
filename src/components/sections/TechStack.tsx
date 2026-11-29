import { Cloud, Monitor, Server, type LucideIcon } from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { techLayers } from '../../data/mockPortfolioData';
import { portfolioStore } from '../../stores/PortfolioStore';
import type { TechLayer } from '../../types/portfolio';

const LAYER_ICONS: Record<TechLayer['id'], LucideIcon> = {
  frontend: Monitor,
  backend: Server,
  enterprise: Cloud,
};

const TechStack = observer(function TechStack() {
  const { language, text } = portfolioStore;

  // 위에서 아래로 쌓인 아키텍처 계층으로 보여준다.
  return (
    <section id="stack" className="shell py-16 sm:py-20">
      <h2 className="section-title">{text.stack.title}</h2>
      <ul className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
        {techLayers.map((layer) => {
          const Icon = LAYER_ICONS[layer.id];
          return (
            <li key={layer.id} className="grid gap-4 p-5 sm:p-6 md:grid-cols-[16rem_1fr] md:items-center">
              <div className="flex items-start gap-3">
                <Icon aria-hidden className="mt-1 size-5 shrink-0 text-accent" />
                <div>
                  <h3 className="font-semibold">{layer.name[language]}</h3>
                  <p className="text-sm text-muted">{layer.description[language]}</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2">
                {layer.skills.map((skill) => (
                  <li key={skill} className="rounded-md border border-line bg-bg px-3 py-1.5 text-sm font-medium">
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
});

export default TechStack;
