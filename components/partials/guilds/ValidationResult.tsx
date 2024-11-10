'use client';

import { useEffect, useState } from 'react';
import { ValidateServiceResponse } from '@/types/TestResult';
import SimpleCard from '@/components/ui/SimpleCard';
import ValidationItem from '@/components/partials/guilds/GuildValidationItem';

interface Props {
  validationResult: ValidateServiceResponse;
}

const ValidationSection = ({
  title,
  results,
  nodeType,
  sectionId,
}: {
  title: string;
  results: any;
  nodeType?: string;
  sectionId: string;
}) => {
  // eslint-disable-next-line no-console
  console.log('results :', results);

  if (!results || results.length === 0) return null;

  return (
    <SimpleCard className="p-0" id={sectionId}>
      <h3 className="mb-4 text-2xl p-6">{title}</h3>
      {Array.isArray(results) ? (
        <div className="flex flex-col gap-2">
          {results.map((validation, index) => (
            <ValidationItem key={index} validation={validation} />
          ))}
        </div>
      ) : (
        Object.keys(results).map((url) => (
          <div key={url} className="m-4 bg-gray-50 dark:bg-slate-700">
            <div className="flex gap-6 items-center p-6 mb-4">
              <h3 className="text-2xl">{nodeType} Node</h3>
              <div className="text-gray-400">{url}</div>
            </div>
            {results[url].map((validation, index) => (
              <ValidationItem key={index} validation={validation} />
            ))}
          </div>
        ))
      )}
    </SimpleCard>
  );
};

const ValidationResult = ({ validationResult }: Props) => {
  const [activeSection, setActiveSection] = useState<string | null>('guild');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.1 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  if (!validationResult) return null;
  // eslint-disable-next-line no-console
  console.log('validationResult.pricefeed :', validationResult.pricefeed);

  const {
    guild: { null: guildResults },
    pricefeed: { null: pricefeedResults = [] } = {},
    'chain-api': chainApiResult,
    p2p: seedResult,
    'history-v1': historyResult,
    'hyperion-v2': hyperionResult,
    'atomic-assets-api': atomicResult,
  } = validationResult;
  // eslint-disable-next-line no-console

  const sections = [
    { id: 'guild', title: 'Guild', results: guildResults },
    { id: 'api', title: 'API', results: chainApiResult, nodeType: 'API' },
    { id: 'seed', title: 'Seed', results: seedResult, nodeType: 'Seed' },
    { id: 'history', title: 'History', results: historyResult, nodeType: 'History' },
    { id: 'hyperion', title: 'Hyperion', results: hyperionResult, nodeType: 'Hyperion' },
    { id: 'atomic', title: 'Atomic', results: atomicResult, nodeType: 'Atomic' },
    { id: 'pricefeed', title: 'Pricefeed', results: pricefeedResults },
  ];

  const NavigationLink = ({ id, label }: { id: string; label: string }) => (
    <a href={`#${id}`} className={`p-4 rounded-sm ${activeSection === id ? 'bg-gray-100 dark:bg-slate-700' : ''}`}>
      {label}
    </a>
  );

  return (
    <section className="grid grid-cols-5 gap-6">
      <div className="col-span-4">
        <div className="flex flex-col gap-8">
          {sections.map(({ id, title, results, nodeType }) => (
            <section id={id} key={id}>
              <ValidationSection title={title} results={results} sectionId={id} nodeType={nodeType} />
            </section>
          ))}
        </div>
      </div>
      <div className="col-span-1">
        <div className="sticky top-0">
          <SimpleCard className="flex flex-col gap-2 p-2">
            {sections.map(({ id, title }) => (
              <NavigationLink key={id} id={id} label={title} />
            ))}
          </SimpleCard>
        </div>
      </div>
    </section>
  );
};

export default ValidationResult;
