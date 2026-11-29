import { BriefcaseBusiness, Check } from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { numberLocale, postingTrace, profile } from '../../data/mockPortfolioData';
import { portfolioStore } from '../../stores/PortfolioStore';
import type { JournalLine } from '../../types/portfolio';

const STEP_DELAY_MS = 250;

function totalOf(side: JournalLine['side']): number {
  return postingTrace.lines
    .filter((line) => line.side === side)
    .reduce((sum, line) => sum + line.amount, 0);
}

const delay = (order: number) => ({ animationDelay: `${order * STEP_DELAY_MS}ms` });

const PostingTracePanel = observer(function PostingTracePanel() {
  const { language, text } = portfolioStore;
  const format = new Intl.NumberFormat(numberLocale[language]);
  const debitTotal = totalOf('debit');
  const creditTotal = totalOf('credit');
  const resultOrder = postingTrace.steps.length;

  return (
    <figure className="rounded-xl border border-line bg-surface p-5 sm:p-6">
      <figcaption className="font-semibold">{postingTrace.title[language]}</figcaption>

      <ol className="mt-4">
        {postingTrace.steps.map((step, index) => (
          <li key={step.id} className="post-in relative flex gap-3 pb-4 last:pb-0" style={delay(index)}>
            {index < postingTrace.steps.length - 1 && (
              <span aria-hidden className="absolute top-4 bottom-0 left-[5px] w-px bg-accent" />
            )}
            <span aria-hidden className="mt-1.5 size-[11px] shrink-0 rounded-full border-2 border-accent" />
            <div className="min-w-0 leading-snug">
              <p className="font-medium">{step.layer}</p>
              <p className="text-sm text-muted">{step.action[language]}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="post-in mt-5" style={delay(resultOrder)}>
        <table className="w-full text-sm tabular-nums">
          <caption className="pb-2 text-right text-muted">{text.hero.currency}</caption>
          <thead>
            <tr className="border-y border-line text-muted">
              <th scope="col" className="py-1.5 text-left font-medium">
                <span className="sr-only">Account</span>
              </th>
              <th scope="col" className="py-1.5 text-right font-medium text-accent">
                {text.hero.debit}
              </th>
              <th scope="col" className="py-1.5 text-right font-medium text-credit">
                {text.hero.credit}
              </th>
            </tr>
          </thead>
          <tbody>
            {postingTrace.lines.map((line) => (
              <tr key={line.account.en}>
                <th scope="row" className="py-1.5 text-left font-normal">
                  {line.account[language]}
                </th>
                <td className="py-1.5 text-right">{line.side === 'debit' && format.format(line.amount)}</td>
                <td className="py-1.5 text-right">{line.side === 'credit' && format.format(line.amount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-ink font-semibold">
              <th scope="row" className="py-1.5 text-left">
                {text.hero.total}
              </th>
              <td className="py-1.5 text-right">{format.format(debitTotal)}</td>
              <td className="py-1.5 text-right">{format.format(creditTotal)}</td>
            </tr>
          </tfoot>
        </table>
        {debitTotal === creditTotal && (
          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-accent">
            <Check aria-hidden className="size-4" />
            {text.hero.balanced}
          </p>
        )}
      </div>
    </figure>
  );
});

const Hero = observer(function Hero() {
  const { language, text } = portfolioStore;

  return (
    <section id="top" className="shell grid items-center gap-12 py-14 lg:grid-cols-[1.15fr_1fr] lg:py-24">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-accent px-3 py-1 text-sm font-medium text-accent">
          <BriefcaseBusiness aria-hidden className="size-4" />
          {text.hero.experienceBadge}
        </p>
        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl sm:leading-tight">
          {profile.headline[language]}
        </h1>
        <p className="mt-6 text-lg font-medium">
          {profile.name[language]}
          <span className="block text-base font-normal text-muted">{profile.role[language]}</span>
        </p>
        <p className="mt-4 max-w-xl text-muted">{profile.summary[language]}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">
            {text.actions.viewProjects}
          </a>
          <a href="#contact" className="btn-secondary">
            {text.actions.contactMe}
          </a>
        </div>
      </div>
      <PostingTracePanel />
    </section>
  );
});

export default Hero;
