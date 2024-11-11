'use client';

import { useEffect, useRef, useState } from 'react';
import { ValidateServiceResponse } from '@/types/TestResult';
import { SimpleCard, SimpleCardHeadline } from '@/components/ui/SimpleCard';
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
  if (!results || results.length === 0) return null;

  return (
    <SimpleCard className="p-0" id={sectionId}>
      <SimpleCardHeadline className="mb-4 text-2xl p-6 bg-gray-50 dark:bg-slate-700 rounded-t-sm">
        {title}
      </SimpleCardHeadline>
      {Array.isArray(results) ? (
        <div className="flex flex-col gap-2">
          {results.map((validation, index) => (
            <ValidationItem key={index} validation={validation} />
          ))}
        </div>
      ) : (
        Object.keys(results).map((url) => (
          <div key={url} className="m-4 bg-gray-50 dark:bg-slate-900">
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
  const [isSticky, setIsSticky] = useState(false);
  const stickyRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Observer for sections
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    // Scroll handler for sticky detection
    const handleScroll = () => {
      if (containerRef.current && stickyRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const stickyRect = stickyRef.current.getBoundingClientRect();
        const offset = 24; // Offset for mt-24

        if (containerRect.top <= offset) {
          setIsSticky(true);
        } else {
          setIsSticky(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      sectionObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!validationResult) return null;

  const {
    guild: { null: guildResults },
    pricefeed: { null: pricefeedResults = [] } = {},
    'chain-api': chainApiResult,
    p2p: seedResult,
    'history-v1': historyResult,
    'hyperion-v2': hyperionResult,
    'atomic-assets-api': atomicResult,
  } = validationResult;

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
    <a
      href={`#${id}`}
      className={`p-4 rounded-md ${activeSection === id ? 'bg-gray-100 dark:bg-slate-700' : ''}`}
    >
      {label}
    </a>
  );

  return (
    <section className="grid grid-cols-5 gap-4">
      <div className="col-span-4">
        <div className="flex flex-col gap-4">
          {sections.map(({ id, title, results, nodeType }) => (
            <section id={id} key={id}>
              <ValidationSection title={title} results={results} sectionId={id} nodeType={nodeType} />
            </section>
          ))}
        </div>
      </div>
      <div ref={containerRef} className="col-span-1">
        <div
          ref={stickyRef}
          className={`transition-all duration-300 ${
            isSticky ? 'sticky top-24' : ''
          }`}
        >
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
