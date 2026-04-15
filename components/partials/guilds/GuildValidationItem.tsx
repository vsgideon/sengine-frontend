import getHttpStatusTitle from '@/utils/getHttpStatusTitle';
import Badge from '@/components/ui/Badge';
import Code from '@/components/ui/Code';
import { ValidationResultType } from '@/types/validation';
import CopyButton from '../CopyButton';
import { twMerge } from 'tailwind-merge';
import Icon from '@/components/icons/Icon';
import { getTestTypeDisplayLabel } from '@/configs/testTypeDisplay';

const HTTP_STATUS = {
  SUCCESS: 200,
} as const;

interface RequestSectionProps {
  requestType: string;
  url: string;
  payload: string;
}

interface ResponseSectionProps extends Pick<ValidationResultType, 'status_code' | 'response_time' | 'curl_command'> {
  httpStatusTitle: string;
  errorMessage: string | null;
  nodeType: string;
  is_successful: boolean;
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

  return [`curl -X ${method} "${url}"`, '--header "Content-Type: application/json"', `--data '${payloadData}'`].join(
    ' \\\n',
  );
};

const StyledBadge: React.FC<BadgeProps> = ({ label, bgColor, className = '' }) => (
  <Badge bgColor={bgColor} className={`px-2 py-1 rounded-md text-xs font-medium shadow-sm ${className}`}>
    {label}
  </Badge>
);

const SectionWrapper: React.FC<SectionWrapperProps> = ({ title, children, className }) => (
  <div className={twMerge('rounded-xl transition-all duration-300 bg-gray-50/50 dark:bg-slate-800/50', className)}>
    <div className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-200">{title}</div>
    <div className="flex flex-col gap-3">{children}</div>
  </div>
);

const InfoRow: React.FC<InfoRowProps> = ({ badge, content }) => (
  <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
    <div className="sm:w-20">{badge}</div>
    <div>{content}</div>
  </div>
);

const RequestSection: React.FC<RequestSectionProps> = ({ requestType, url, payload }) => (
  <SectionWrapper
    title={
      <div className="flex items-center gap-2">
        <Icon icon="mdi:arrow-up-circle" className="w-4 h-4 text-gray-500" />
        <span>Request</span>
      </div>
    }
    className="p-4 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
  >
    <div className="flex flex-col gap-2 sm:gap-3">
      <InfoRow
        badge={
          <StyledBadge
            label={formatRequestType(requestType)}
            bgColor="bg-primary-100 dark:bg-primary-900/50"
            className="text-primary-700 dark:text-primary-300 min-w-[50px] sm:min-w-[60px] text-center"
          />
        }
        content={
          <div className="flex items-center gap-2 group">
            <div className="font-mono text-xs sm:text-sm break-all text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-slate-800 p-1.5 sm:p-2 rounded-md">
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
              className="text-gray-700 dark:text-gray-300 min-w-[50px] sm:min-w-[60px] text-center"
            />
          }
          content={
            <div className="relative group">
              <Code className="text-xs sm:text-sm max-h-24 sm:max-h-32 overflow-y-auto rounded-lg border border-gray-200 dark:border-gray-700">
                {payload}
              </Code>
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
  errorMessage,
  nodeType,
  curl_command,
  is_successful,
}) => {
  const statusBgColor = is_successful
    ? 'bg-success-100 dark:bg-success-900/50 text-success-700 dark:text-success-300 ring-1 ring-success-200 dark:ring-success-800'
    : 'bg-danger-100 dark:bg-danger-900/50 text-danger-700 dark:text-danger-300 ring-1 ring-danger-200 dark:ring-danger-800';
  return (
    <SectionWrapper
      title={
        <div className="flex items-center gap-2">
          <Icon icon="mdi:arrow-down-circle" className="w-4 h-4 text-gray-500" />
          <span>Response</span>
        </div>
      }
      className="p-4 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
    >
      <div className="flex flex-col gap-2 sm:gap-3">
        {nodeType === 'Seed' || nodeType === 'Pricefeed' ? (
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            <div className="sm:w-20 pl-2">
              <Icon
                icon={is_successful ? 'mdi:check-circle' : 'mdi:alert-circle'}
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${is_successful ? 'text-success-500' : 'text-danger-500'}`}
              />
            </div>
            <div className={twMerge('text-sm', is_successful ? 'text-success-500' : 'text-danger-500')}>
              {is_successful ? curl_command : errorMessage}
            </div>
          </div>
        ) : (
          <InfoRow
            badge={
              <StyledBadge
                label={String(status_code)}
                bgColor={statusBgColor}
                className="min-w-[50px] sm:min-w-[60px] text-center"
              />
            }
            content={
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Icon
                  icon={is_successful ? 'mdi:check-circle' : 'mdi:alert-circle'}
                  className={`w - 3.5 h - 3.5 sm:w-4 sm:h-4 ${is_successful ? 'text-success-500' : 'text-danger-500'}`}
                />
                <span
                  className={`text-sm sm:text-base font-medium ${is_successful ? 'text-success-600 dark:text-success-400' : 'text-danger-600 dark:text-danger-400'}`}
                >
                  {httpStatusTitle}
                </span>
              </div>
            }
          />
        )}

        {!is_successful && errorMessage && nodeType !== 'Seed' && nodeType !== 'Pricefeed' && (
          <div className="animate-fadeIn">
            <InfoRow
              badge={
                <div className="flex items-center gap-1 text-xs sm:text-sm font-medium text-danger-600 pl-2">Error</div>
              }
              content={<div className="text-xs sm:text-sm text-danger-600">{errorMessage}</div>}
            />
          </div>
        )}

        <InfoRow
          badge={
            <StyledBadge
              label="Duration"
              bgColor="bg-gray-100 dark:bg-slate-700"
              className="text-gray-600 dark:text-gray-300 min-w-[50px] sm:min-w-[60px] text-center"
            />
          }
          content={
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Icon icon="mdi:timer-outline" className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" />
              <span className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-mono">
                {response_time.toLocaleString()}ms
              </span>
            </div>
          }
        />
      </div>
    </SectionWrapper>
  );
};

const formatRequestType = (type: string) => type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();

const GuildValidationItem: React.FC<{ validation: ValidationResultType; nodeType: string }> = ({
  validation,
  nodeType,
}) => {
  const {
    is_successful,
    test_type,
    request_type,
    url_called,
    status_code,
    response_time,
    payload,
    curl_command,
    error_message,
  } = validation;
  const testTypeTitle = getTestTypeDisplayLabel(test_type);
  const testTypeTooltip = test_type !== testTypeTitle ? test_type : undefined;
  return (
    <div className="flex gap-4 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 hover:shadow-md transition-shadow">
      <div className="shrink-0">
        {is_successful ? (
          <div className="transform hover:scale-110 transition-transform">
            <Icon icon="heroicons:check-circle-16-solid" width={28} className="text-success-500" />
          </div>
        ) : (
          <div className="transform hover:scale-110 transition-transform">
            <Icon icon="mdi:cross-circle" width={28} className="text-danger-500" />
          </div>
        )}
      </div>
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 flex-1">
        <div className="flex flex-col gap-2 sm:gap-3 flex-1">
          <div className="text-base sm:text-lg font-semibold" title={testTypeTooltip}>
            {testTypeTitle}
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <RequestSection requestType={request_type} url={url_called} payload={payload} />
            <ResponseSection
              status_code={status_code}
              httpStatusTitle={getHttpStatusTitle(status_code)}
              response_time={response_time}
              errorMessage={error_message}
              nodeType={nodeType}
              curl_command={curl_command}
              is_successful={is_successful}
            />
          </div>
        </div>
        {curl_command && (
          <div className="sm:mt-2 sm:ml-auto">
            <CopyButton text={formatCurlCommand(curl_command, payload)} className="scale-90 sm:scale-100" />
          </div>
        )}
      </div>
    </div>
  );
};

export default GuildValidationItem;
