'use client';

import { useEffect, useRef, useState } from 'react';
import { ValidateServiceResponse } from '@/types/TestResult';
import { SimpleCard } from '@/components/ui/SimpleCard';
import ValidationSection from '../ValidationSection';
import Icon from '@/components/icons/Icon';
import { ProducerStatus } from '@/types/producer';
import { getCurrentDate } from '@/constant/dates';
import { twMerge } from 'tailwind-merge';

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
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50% 0px' },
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
    ipfs: ipfsResult,
    'light-api': lightApiResult,
  } = validationResult;

  const sections = [
    {
      id: 'guild',
      title: 'Guild',
      results: guildResults,
      icon: 'mdi:shield-check',
      isOpen: latestResult && !latestResult.guildOk,
      available: latestResult && latestResult.guild,
    },
    {
      id: 'api',
      title: 'API',
      results: chainApiResult,
      nodeType: 'API',
      icon: 'mdi:api',
      isOpen: latestResult && !latestResult.apiOk,
      available: latestResult && latestResult.api,
    },
    {
      id: 'seed',
      title: 'Seed',
      results: seedResult,
      nodeType: 'Seed',
      icon: 'material-symbols:p2p',
      isOpen: latestResult && !latestResult.p2pOk,
      available: latestResult && latestResult.p2P,
    },
    {
      id: 'history',
      title: 'History',
      results: historyResult,
      nodeType: 'History',
      icon: 'sengine:history',
      isOpen: latestResult && !latestResult.historyOk,
      available: latestResult && latestResult.history,
    },
    {
      id: 'hyperion',
      title: 'Hyperion',
      results: hyperionResult,
      nodeType: 'Hyperion',
      icon: 'sengine:hyperion',
      isOpen: latestResult && !latestResult.hyperionOk,
      available: latestResult && latestResult.hyperion,
    },
    {
      id: 'atomic',
      title: 'Atomic',
      results: atomicResult,
      nodeType: 'Atomic',
      icon: 'sengine:atomic',
      isOpen: latestResult && !latestResult.atomicassetsOk,
      available: latestResult && latestResult.atomicassets,
    },
    {
      id: 'lightApi',
      title: 'Light-Api',
      results: lightApiResult,
      nodeType: 'lightApi',
      icon: 'mynaui:api-solid',
      isOpen: latestResult && !latestResult.lightApiOk,
      available: latestResult && latestResult.lightApi,
    },
    {
      id: 'ipfs',
      title: 'Ipfs',
      results: ipfsResult,
      nodeType: 'ipfs',
      icon: 'simple-icons:ipfs',
      isOpen: latestResult && !latestResult.ipfsOk,
      available: latestResult && latestResult.ipfs,
    },
    {
      id: 'pricefeed',
      title: 'Pricefeed',
      results: pricefeedResults,
      nodeType: 'Pricefeed',
      icon: 'mdi:currency-usd',
      isOpen: latestResult && !latestResult.pricefeedOk,
      available: latestResult && latestResult.pricefeed,
    },
  ];

  const NavigationLink = ({ id, label, isOpen }: { id: string; label: string; isOpen: boolean }) => {
    const icon = sections.find((section) => section.id === id)?.icon;
    return (
      <a
        href={`#${id}`}
        onClick={() => setIsMobileNavOpen(false)}
        className={twMerge(`p-3 md:p-4 rounded-md flex items-center gap-2 transition-colors
          ${
            activeSection === id
              ? 'bg-gray-100 dark:bg-slate-700 text-primary-600 dark:text-primary-400'
              : 'hover:bg-gray-50 dark:hover:bg-slate-800'
          }`)}
      >
        {icon && (
          <Icon
            icon={icon}
            className={twMerge('w-4 h-4 md:w-5 md:h-5', isOpen && 'text-danger-500 dark:text-danger-400')}
          />
        )}
        <span className="text-sm md:text-base">{label}</span>
      </a>
    );
  };

  return (
    <div className="relative" id="latest-result">
      <header className="bg-gray-50 dark:bg-slate-800 rounded-lg shadow-md p-6 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-primary-50 dark:bg-primary-900/30 p-3 rounded-xl" title="Calendar Icon">
              <Icon icon="stash:search-results-solid" />
            </div>
            <div>
              <h1 className="text-lg lg:text-xl font-bold text-gray-900 dark:text-white">
                Latest Test Results @{' '}
                {new Intl.DateTimeFormat('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                }).format(getCurrentDate().toDate())}
              </h1>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Navigation Toggle */}
      <div className="sticky top-0 z-20 md:hidden bg-white dark:bg-slate-900 p-4 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
          className="flex items-center justify-between w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800"
        >
          <div className="flex items-center gap-2">
            <Icon icon={sections.find((s) => s.id === activeSection)?.icon || 'mdi:menu'} className="w-5 h-5" />
            <span>{sections.find((s) => s.id === activeSection)?.title || 'Navigation'}</span>
          </div>
          <Icon icon={isMobileNavOpen ? 'mdi:chevron-up' : 'mdi:chevron-down'} className="w-5 h-5" />
        </button>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="md:col-span-4">
          <div className="flex flex-col gap-4">
            {sections.map(({ id, title, results, nodeType, icon, isOpen, available }) => {
              if (!available) return null;
              return (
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
              );
            })}
          </div>
        </div>

        {/* Navigation Sidebar */}
        <div
          ref={containerRef}
          className={`
          fixed md:relative inset-x-0 z-10 md:col-span-1
          transition-all duration-300
          md:opacity-100 md:translate-y-0 md:pointer-events-auto
        `}
        >
          <div
            ref={stickyRef}
            className={`
              transition-all duration-300 
              ${isSticky ? 'md:sticky md:top-24' : ''}
              bg-white dark:bg-slate-900
            `}
          >
            <SimpleCard className="flex flex-col gap-1 md:gap-2 p-2 mx-4 md:mx-0 shadow-lg md:shadow-none border border-gray-200 dark:border-gray-700">
              {sections.map(({ id, title, available, isOpen }) => {
                if (!available) return null;
                return <NavigationLink key={id} id={id} label={title} isOpen={isOpen} />;
              })}
            </SimpleCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ValidationResult;
