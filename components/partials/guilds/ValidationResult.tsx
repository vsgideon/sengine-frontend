'use client';

import { useEffect, useRef, useState } from 'react';
import { ValidateServiceResponse } from '@/types/TestResult';
import { SimpleCard } from '@/components/ui/SimpleCard';
import ValidationSection from '../ValidationSection';
import Icon from '@/components/ui/Icon';
import { ProducerStatus } from '@/types/producer';

interface Props {
  validationResult: ValidateServiceResponse;
  latestResult: ProducerStatus;
}

const ValidationResult = ({ validationResult, latestResult }: Props) => {
  const [activeSection, setActiveSection] = useState<string | null>('guild');
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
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
        const offset = window.innerWidth >= 768 ? 24 : 16;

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
  console.log('latestResult: ', latestResult);

  const sections = [
    { id: 'guild', title: 'Guild', results: guildResults, icon: 'mdi:shield-check', isOpen: !latestResult.guildOk },
    { id: 'api', title: 'API', results: chainApiResult, nodeType: 'API', icon: 'mdi:api', isOpen: !latestResult.apiOk },
    { id: 'seed', title: 'Seed', results: seedResult, nodeType: 'Seed', icon: 'mdi:seed', isOpen: !latestResult.p2pOk },
    { id: 'history', title: 'History', results: historyResult, nodeType: 'History', icon: 'mdi:history', isOpen: !latestResult.historyOk },
    { id: 'hyperion', title: 'Hyperion', results: hyperionResult, nodeType: 'Hyperion', icon: 'mdi:database', isOpen: !latestResult.hyperionOk },
    { id: 'atomic', title: 'Atomic', results: atomicResult, nodeType: 'Atomic', icon: 'mdi:atom', isOpen: !latestResult.atomicassetsOk },
    { id: 'pricefeed', title: 'Pricefeed', results: pricefeedResults, icon: 'mdi:currency-usd', isOpen: !latestResult.pricefeedOk },
  ];

  const NavigationLink = ({ id, label }: { id: string; label: string }) => {
    const icon = sections.find(section => section.id === id)?.icon;
    return (
      <a
        href={`#${id}`}
        onClick={() => setIsMobileNavOpen(false)}
        className={`p-3 md:p-4 rounded-md flex items-center gap-2 transition-colors
          ${activeSection === id
            ? 'bg-gray-100 dark:bg-slate-700 text-primary-600 dark:text-primary-400'
            : 'hover:bg-gray-50 dark:hover:bg-slate-800'
          }`}
      >
        {icon && <Icon icon={icon} className="w-4 h-4 md:w-5 md:h-5" />}
        <span className="text-sm md:text-base">{label}</span>
      </a>
    );
  };

  return (
    <div className="relative">
      {/* Mobile Navigation Toggle */}
      <div className="sticky top-0 z-20 md:hidden bg-white dark:bg-slate-900 p-4 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
          className="flex items-center justify-between w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800"
        >
          <div className="flex items-center gap-2">
            <Icon icon={sections.find(s => s.id === activeSection)?.icon || 'mdi:menu'} className="w-5 h-5" />
            <span>{sections.find(s => s.id === activeSection)?.title || 'Navigation'}</span>
          </div>
          <Icon
            icon={isMobileNavOpen ? 'mdi:chevron-up' : 'mdi:chevron-down'}
            className="w-5 h-5"
          />
        </button>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="md:col-span-4">
          <div className="flex flex-col gap-4">
            {sections.map(({ id, title, results, nodeType, icon, isOpen }) => (
              <section id={id} key={id}>
                <ValidationSection
                  title={title}
                  results={results}
                  sectionId={id}
                  nodeType={nodeType}
                  icon={icon}
                  isOpen={isOpen}
                />
              </section>
            ))}
          </div>
        </div>

        {/* Navigation Sidebar */}
        <div ref={containerRef} className={`
          fixed md:relative inset-x-0 z-10 md:col-span-1
          transition-all duration-300
          md:opacity-100 md:translate-y-0 md:pointer-events-auto
        `}>
          <div
            ref={stickyRef}
            className={`
              transition-all duration-300 
              ${isSticky ? 'md:sticky md:top-24' : ''}
              bg-white dark:bg-slate-900
            `}
          >
            <SimpleCard className="flex flex-col gap-1 md:gap-2 p-2 mx-4 md:mx-0 shadow-lg md:shadow-none border border-gray-200 dark:border-gray-700">
              {sections.map(({ id, title }) => (
                <NavigationLink key={id} id={id} label={title} />
              ))}
            </SimpleCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ValidationResult;
