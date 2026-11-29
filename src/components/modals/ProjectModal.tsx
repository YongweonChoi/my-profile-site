import { X } from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { useEffect, useRef, type MouseEvent } from 'react';
import { portfolioStore } from '../../stores/PortfolioStore';

const ProjectModal = observer(function ProjectModal() {
  const { selectedProject: project, language, text } = portfolioStore;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = project !== null;

  // native <dialog>가 focus 가두기, Esc 닫기, 닫은 뒤 focus 복원을 처리한다.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // 내용 영역이 dialog를 가득 채우므로, target이 dialog 자체면 backdrop 클릭이다.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={portfolioStore.closeProject}
      onClick={handleClick}
      aria-labelledby="project-modal-title"
      className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl rounded-xl border border-line bg-surface p-0 text-ink backdrop:bg-black/60"
    >
      {project && (
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="project-modal-title" className="text-2xl font-semibold leading-snug">
              {project.title[language]}
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={text.actions.close}
              className="rounded-md p-1.5 text-muted hover:bg-bg hover:text-ink"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="text-muted">{text.projects.period}</dt>
            <dd className="tabular-nums">{project.period}</dd>
            <dt className="text-muted">{text.projects.role}</dt>
            <dd>{project.role[language]}</dd>
            <dt className="text-muted">{text.projects.stack}</dt>
            <dd>{project.stack.join(', ')}</dd>
          </dl>

          <section className="mt-6 border-t border-line pt-5">
            <h3 className="font-semibold text-credit">{text.projects.problem}</h3>
            <p className="mt-2">{project.problem[language]}</p>
          </section>
          <section className="mt-6 border-t border-line pt-5">
            <h3 className="font-semibold text-accent">{text.projects.solution}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {project.solution[language].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="mt-6 rounded-lg border border-accent p-4">
            <h3 className="font-semibold text-accent">{text.projects.impact}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 font-medium">
              {project.impact[language].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </dialog>
  );
});

export default ProjectModal;
