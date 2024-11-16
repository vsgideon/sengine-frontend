'use client';

import { useEffect, useRef, useState } from 'react';
import { ValidateServiceResponse } from '@/types/TestResult';
import { SimpleCard } from '@/components/ui/SimpleCard';
import ValidationSection from '../ValidationSection';
import Icon from '@/components/ui/Icon';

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
    { id: 'guild', title: 'Guild', results: guildResults, icon: 'mdi:shield-check' },
    { id: 'api', title: 'API', results: chainApiResult, nodeType: 'API', icon: 'mdi:api' },
    { id: 'seed', title: 'Seed', results: seedResult, nodeType: 'Seed', icon: 'mdi:seed' },
    { id: 'history', title: 'History', results: historyResult, nodeType: 'History', icon: 'mdi:history' },
    { id: 'hyperion', title: 'Hyperion', results: hyperionResult, nodeType: 'Hyperion', icon: 'mdi:database' },
    { id: 'atomic', title: 'Atomic', results: atomicResult, nodeType: 'Atomic', icon: 'mdi:atom' },
    { id: 'pricefeed', title: 'Pricefeed', results: pricefeedResults, icon: 'mdi:currency-usd' },
  ];

  const NavigationLink = ({ id, label }: { id: string; label: string }) => {
    const icon = sections.find(section => section.id === id)?.icon;
    return (
      <a
        href={`#${id}`}
        className={`p-4 rounded-md flex items-center gap-2 ${activeSection === id ? 'bg-gray-100 dark:bg-slate-700' : ''
          }`}
      >
        {icon && <Icon icon={icon} className="w-5 h-5" />}
        {label}
      </a>
    );
  };

  return (
    <section className="grid grid-cols-5 gap-4">
      <div className="col-span-4">
        <div className="flex flex-col gap-4">
          {sections.map(({ id, title, results, nodeType, icon }) => (
            <section id={id} key={id}>
              <ValidationSection
                title={title}
                results={results}
                sectionId={id}
                nodeType={nodeType}
                icon={icon}
              />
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
