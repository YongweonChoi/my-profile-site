import { observer } from 'mobx-react-lite';
import { careerTimeline, strengths } from '../../data/mockPortfolioData';
import { portfolioStore } from '../../stores/PortfolioStore';

const AboutTimeline = observer(function AboutTimeline() {
  const { language, text } = portfolioStore;

  return (
    <section id="about" className="border-t border-line bg-surface py-16 sm:py-20">
      <div className="shell">
        <h2 className="section-title">{text.about.title}</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {strengths.map((strength) => (
            <li key={strength.id} className="border-t-2 border-accent pt-4">
              <h3 className="font-semibold">{strength.title[language]}</h3>
              <p className="mt-2 text-muted">{strength.description[language]}</p>
            </li>
          ))}
        </ul>

        <h2 className="section-title mt-16">{text.about.timelineTitle}</h2>
        <ol className="mt-8">
          {careerTimeline.map((entry) => (
            <li key={entry.id} className="grid gap-x-8 md:grid-cols-[9rem_1fr]">
              <p className="font-semibold text-accent tabular-nums md:text-right">{entry.period}</p>
              <div className="relative border-l border-line pb-10 pl-6">
                <span aria-hidden className="absolute top-2 -left-[5px] size-[9px] rounded-full bg-accent" />
                <h3 className="text-lg font-semibold">{entry.title[language]}</h3>
                <p className="text-sm text-muted">{entry.organization[language]}</p>
                <p className="mt-2 max-w-2xl">{entry.description[language]}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {entry.architecture.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
});

export default AboutTimeline;
