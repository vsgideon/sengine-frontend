import Icon from '@/components/ui/Icon';
import getHttpStatusTitle from '@/utils/getHttpStatusTitle';
import Badge from '@/components/ui/Badge';
import Code from '@/components/ui/Code';
import { ValidationResultType } from '@/types/validation';
import CopyButton from '../CopyButton';
import { twMerge } from 'tailwind-merge';

const HTTP_STATUS = {
  SUCCESS: 200,
} as const;

interface RequestSectionProps {
  requestType: string;
  url: string;
  payload: string;
}

interface ResponseSectionProps extends Pick<ValidationResultType, 'status_code' | 'response_time'> {
  httpStatusTitle: string;
  errorMessage: string | null;
}

interface BadgeProps {
  label: string;
  bgColor: string;
  className?: string;
}

interface SectionWrapperProps {
  title: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

interface InfoRowProps {
  badge: React.ReactNode;
  content: React.ReactNode;
}

const formatCurlCommand = (curlCmd: string, payloadData?: string): string => {
  if (!payloadData) return curlCmd;

  const urlMatch = curlCmd.match(/-X\s+(\w+)\s+"([^"]+)"/);
  if (!urlMatch) return curlCmd;

  const [_, method, url] = urlMatch;

  return [
    `curl -X ${method} "${url}"`,
    '--header "Content-Type: application/json"',
    `--data '${payloadData}'`
  ].join(' \\\n');
};

const StyledBadge: React.FC<BadgeProps> = ({ label, bgColor, className = '' }) => (
  <Badge bgColor={bgColor} className={`px-2 py-1 rounded-md text-xs ${className}`}>
    {label}
  </Badge>
);

const SectionWrapper: React.FC<SectionWrapperProps> = ({ title, children, className }) => (
  <div className={twMerge(className)}>
    <div className="mb-1">{title}</div>
    <div className="flex flex-col gap-2">{children}</div>
  </div>
);

const InfoRow: React.FC<InfoRowProps> = ({ badge, content }) => (
  <div className="flex gap-4">
    <div className="w-20">{badge}</div>
    <div>{content}</div>
  </div>
);

const RequestSection: React.FC<RequestSectionProps> = ({ requestType, url, payload }) => (
  <SectionWrapper
    title={
      <div className="flex items-center gap-2">
        <span className="text-gray-700 dark:text-gray-300">Request</span>
      </div>
    }
    className="hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg p-4 transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
  >
    <div className="flex flex-col gap-3">
      <InfoRow
        badge={
          <StyledBadge
            label={requestType}
            bgColor="bg-primary-100 dark:bg-primary-900/50"
            className="text-primary-700 dark:text-primary-300 min-w-[60px] text-center"
          />
        }
        content={
          <div className="flex items-center gap-2 group">
            <div className="font-mono text-sm break-all text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-slate-800 p-2 rounded-md flex-1">
              {url}
            </div>
          </div>
        }
      />

      {payload && (
        <InfoRow
          badge={
            <StyledBadge
              label="Payload"
              bgColor="bg-gray-100 dark:bg-slate-700"
              className="text-gray-700 dark:text-gray-300 min-w-[60px] text-center"
            />
          }
          content={
            <div className="relative group">
              <Code className="max-h-32 overflow-y-auto rounded-lg border border-gray-200 dark:border-gray-700">
                {payload}
              </Code>
              <div className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <CopyButton
                  text={payload}
                  className="bg-white dark:bg-slate-800 shadow-md hover:shadow-lg transition-shadow"
                />
              </div>
            </div>
          }
        />
      )}
    </div>
  </SectionWrapper>
);

const ResponseSection: React.FC<ResponseSectionProps> = ({
  status_code,
  httpStatusTitle,
  response_time,
  errorMessage
}) => {
  const isSuccess = status_code === HTTP_STATUS.SUCCESS;
  const statusBgColor = isSuccess
    ? 'bg-success-100 dark:bg-success-900/50 text-success-700 dark:text-success-300'
    : 'bg-danger-100 dark:bg-danger-900/50 text-danger-700 dark:text-danger-300';

  return (
    <SectionWrapper
      title={
        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <span>Response</span>
        </div>
      }
      className="hover:bg-gray-50 dark:hover:bg-slate-800 rounded-lg p-4 transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
    >
      <div className="flex flex-col gap-3 transition-all duration-300">
        <InfoRow
          badge={
            <StyledBadge
              label={String(status_code)}
              bgColor={statusBgColor}
              className="min-w-[60px] text-center"
            />
          }
          content={
            <div className="flex items-center gap-2">
              <Icon
                icon={isSuccess ? "mdi:check-circle" : "mdi:alert-circle"}
                className={`w-4 h-4 ${isSuccess ? 'text-success-500' : 'text-danger-500'}`}
              />
              <span className={`font-medium ${isSuccess ? 'text-success-600 dark:text-success-400' : 'text-danger-600 dark:text-danger-400'}`}>
                {httpStatusTitle}
              </span>
            </div>
          }
        />

        {errorMessage && (
          <div className="animate-fadeIn">
            <InfoRow
              badge={
                <div className="flex items-center gap-1 text-sm font-medium text-danger-600">
                  <Icon icon="mdi:alert" className="w-4 h-4" />
                  Error
                </div>
              }
              content={
                <div className="text-danger-600 text-sm bg-danger-50 dark:bg-danger-900/30 p-3 rounded-lg border border-danger-200 dark:border-danger-800">
                  {errorMessage}
                </div>
              }
            />
          </div>
        )}

        <InfoRow
          badge={
            <StyledBadge
              label="Duration"
              bgColor="bg-gray-100 dark:bg-slate-700"
              className="text-gray-600 dark:text-gray-300 min-w-[60px] text-center"
            />
          }
          content={
            <div className="flex items-center gap-2">
              <Icon icon="mdi:timer-outline" className="w-4 h-4 text-gray-500" />
              <span className="text-gray-700 dark:text-gray-300 font-mono">
                {response_time.toLocaleString()}ms
              </span>
            </div>
          }
        />
      </div>
    </SectionWrapper>
  );
};

const GuildValidationItem: React.FC<{ validation: ValidationResultType }> = ({ validation }) => {
  const {
    is_successful,
    test_type,
    request_type,
    url_called,
    status_code,
    response_time,
    payload,
    curl_command,
    error_message
  } = validation;

  return (
    <div className="flex gap-10 border-b border-gray-200 last:border-b-0 dark:border-slate-600 p-4">
      <div className="shrink-0">
        {is_successful ? (
          <div className="transform transition-transform duration-200 ease-in-out scale-100">
            <Icon
              icon="heroicons:check-circle-16-solid"
              width={32}
              className="text-success-500"
            />
          </div>
        ) : (
          <div className="transform transition-transform duration-200 ease-in-out scale-100">
            <Icon
              icon="mdi:cross-circle"
              width={32}
              className="text-danger-500"
            />
          </div>
        )}
      </div>
      <div className="flex gap-4 flex-1">
        <div className="flex flex-col gap-3 flex-1">
          <div className="text-lg font-semibold">{test_type}</div>
          <div className="flex flex-col gap-4">
            <RequestSection
              requestType={request_type}
              url={url_called}
              payload={payload}
            />
            <ResponseSection
              status_code={status_code}
              httpStatusTitle={getHttpStatusTitle(status_code)}
              response_time={response_time}
              errorMessage={error_message}
            />
          </div>
        </div>
        {curl_command && (
          <div className="mt-2 ml-auto">
            <CopyButton text={formatCurlCommand(curl_command, payload)} />
          </div>
        )}
      </div>
    </div>
  );
};

export default GuildValidationItem;
