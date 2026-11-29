import { observer } from 'mobx-react-lite';
import { portfolioStore } from '../../stores/PortfolioStore';
import type { ProjectFilter } from '../../types/portfolio';

const FILTERS: readonly ProjectFilter[] = ['all', 'enterprise', 'backend', 'frontend'];

const ProjectSection = observer(function ProjectSection() {
  const { language, text, projectFilter, filteredProjects } = portfolioStore;

  return (
    <section id="projects" className="border-y border-line bg-surface py-16 sm:py-20">
      <div className="shell">
        <h2 className="section-title">{text.projects.title}</h2>

        <div role="group" aria-label={text.projects.filterLabel} className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={projectFilter === filter}
              onClick={() => portfolioStore.setProjectFilter(filter)}
              className="rounded-full border border-line px-4 py-1.5 text-sm font-medium text-muted hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
            >
              {text.projects.filters[filter]}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <p className="mt-8 text-muted">{text.projects.empty}</p>
        ) : (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <li key={project.id}>
                <article className="relative flex h-full flex-col rounded-xl border border-line bg-bg p-5 transition-colors focus-within:border-accent hover:border-accent">
                  <p className="text-sm text-muted tabular-nums">{project.period}</p>
                  <h3 className="mt-1 text-lg font-semibold leading-snug">{project.title[language]}</h3>
                  <p className="mt-2 text-muted">{project.summary[language]}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li key={item} className="tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                  {/* after 의사 요소로 클릭 영역을 카드 전체로 넓힌다. */}
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => portfolioStore.openProject(project.id)}
                    className="mt-auto self-start pt-5 font-medium text-accent after:absolute after:inset-0 after:rounded-xl"
                  >
                    {text.actions.viewDetail}
                    <span className="sr-only">: {project.title[language]}</span>
                  </button>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
});

export default ProjectSection;
