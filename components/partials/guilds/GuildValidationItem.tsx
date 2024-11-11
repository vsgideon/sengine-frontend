import Icon from '@/components/ui/Icon';
import getHttpStatusTitle from '@/utils/getHttpStatusTitle';
import Badge from '@/components/ui/Badge';
import Code from '@/components/ui/Code';
import { ValidationResultType } from '@/types/validation';
import CopyButton from '../CopyButton';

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
  curlCommand: string | null;
  payload?: string;
}

interface BadgeProps {
  label: string;
  bgColor: string;
  className?: string;
}

interface SectionWrapperProps {
  title: string;
  children: React.ReactNode;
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

const SectionWrapper: React.FC<SectionWrapperProps> = ({ title, children }) => (
  <div>
    <div className="text-gray-500 mb-1">{title}</div>
    <div className="flex flex-col gap-1">{children}</div>
  </div>
);

const InfoRow: React.FC<InfoRowProps> = ({ badge, content }) => (
  <div className="flex gap-4">
    <div className="w-20">{badge}</div>
    <div>{content}</div>
  </div>
);

const RequestSection: React.FC<RequestSectionProps> = ({ requestType, url, payload }) => (
  <SectionWrapper title="Request">
    <InfoRow
      badge={<StyledBadge label={requestType} bgColor="bg-blue-400" />}
      content={url}
    />
    {payload && (
      <InfoRow
        badge={<StyledBadge label="Payload" bgColor="bg-gray-100" className="text-inherit " />}
        content={<Code>{payload}</Code>}
      />
    )}
  </SectionWrapper>
);

const ResponseSection: React.FC<ResponseSectionProps> = ({
  status_code,
  httpStatusTitle,
  response_time,
  curlCommand,
  payload
}) => {
  const isSuccess = status_code === HTTP_STATUS.SUCCESS;
  const statusBgColor = isSuccess ? 'bg-success-500' : 'bg-danger-500';

  return (
    <SectionWrapper title="Response">
      <InfoRow
        badge={<StyledBadge label={String(status_code)} bgColor={statusBgColor} />}
        content={httpStatusTitle}
      />
      <InfoRow
        badge={
          <StyledBadge
            label="Duration"
            bgColor="bg-gray-100"
            className="text-inherit bg-gray-100 dark:bg-slate-500"
          />
        }
        content={`${response_time}ms`}
      />
      {curlCommand && (
        <div className="mt-2">
          <CopyButton text={formatCurlCommand(curlCommand, payload)} />
        </div>
      )}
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
    curl_command
  } = validation;

  const StatusIcon = is_successful
    ? () => <Icon icon="heroicons:check-circle-16-solid" width={32} className="text-success-500" />
    : () => <Icon icon="mdi:cross-circle" width={32} className="text-danger-500" />;

  return (
    <div className="flex gap-10 border-b border-gray-200 last:border-b-0 dark:border-slate-600 p-4">
      <div><StatusIcon /></div>
      <div>
        <div className="text-lg font-semibold">{test_type}</div>
        <div className="flex flex-col gap-3">
          <RequestSection
            requestType={request_type}
            url={url_called}
            payload={payload}
          />
          <ResponseSection
            status_code={status_code}
            httpStatusTitle={getHttpStatusTitle(status_code)}
            response_time={response_time}
            curlCommand={curl_command}
            payload={payload}
          />
        </div>
      </div>
    </div>
  );
};

export default GuildValidationItem;
