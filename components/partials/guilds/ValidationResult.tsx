'use client';

import { useEffect, useRef, useState } from 'react';
import { ValidateServiceResponse } from '@/types/TestResult';
import { SimpleCard } from '@/components/ui/SimpleCard';
import ValidationSection from '../ValidationSection';

interface Props {
  validationResult: ValidateServiceResponse;
}



const ValidationResult = ({ validationResult }: Props) => {
  const [activeSection, setActiveSection] = useState<string | null>('guild');
  const [isSticky, setIsSticky] = useState(false);
  const stickyRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.1 },
    );

    sections.forEach((section) => sectionObserver.observe(section));

    const handleScroll = () => {
      if (containerRef.current && stickyRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const offset = 24;

        if (containerRect.top <= offset) {
          setIsSticky(true);
        } else {
          setIsSticky(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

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
    <a href={`#${id}`} className={`p-4 rounded-md ${activeSection === id ? 'bg-gray-100 dark:bg-slate-700' : ''}`}>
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
        <div ref={stickyRef} className={`transition-all duration-300 ${isSticky ? 'sticky top-24' : ''}`}>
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
