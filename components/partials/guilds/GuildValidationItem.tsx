import Icon from '@/components/ui/Icon';
import getHttpStatusTitle from '@/utils/getHttpStatusTitle';
import Badge from '@/components/ui/Badge';
import Code from '@/components/ui/Code';

const RequestSection = ({ requestType, url, payload }: { requestType: string; url: string; payload: string }) => (
  <div>
    <div className="text-gray-500 mb-1">Request</div>
    <div className="flex flex-col gap-1">
      <div className="flex gap-4">
        <div className="w-20">
          <Badge bgColor="bg-blue-400" className="px-2 py-1 rounded-md text-xs">
            {requestType}
          </Badge>
        </div>
        <div>{url}</div>
      </div>

      {payload && (
        <div className="flex gap-4 items-center">
          <div className="w-20 ">
            <Badge bgColor="bg-gray-100" className="px-2 py-1 rounded-md text-xs text-inherit">
              Payload
            </Badge>
          </div>
          <Code>{payload}</Code>
        </div>
      )}
    </div>
  </div>
);

const ResponseSection = ({
  statusCode,
  httpStatusTitle,
  responseTime,
}: {
  statusCode: number;
  httpStatusTitle: string;
  responseTime: number;
}) => (
  <div>
    <div className="text-gray-500 mb-1">Response</div>
    <div className="flex flex-col gap-1">
      <div className="flex gap-4">
        <div className="w-20">
          <Badge
            bgColor={statusCode === 200 ? 'bg-success-500' : 'bg-danger-500'}
            className="px-2 py-1 rounded-md text-xs"
          >
            {statusCode}
          </Badge>
        </div>
        <div>{httpStatusTitle}</div>
      </div>
      <div className="flex gap-4">
        <div className="w-20 ">
          <Badge
            bgColor="bg-gray-100"
            className="px-2 py-1 rounded-md text-xs text-inherit bg-gray-100 dark:bg-slate-500"
          >
            Duration
          </Badge>
        </div>
        <div>{responseTime}ms</div>
      </div>
    </div>
  </div>
);

const GuildValidationItem = ({ validation }: { validation: ValidationResultType }) => {
  const { is_successful, test_type, request_type, url_called, status_code, response_time, payload } = validation;

  const statusIcon = is_successful ? (
    <Icon icon="heroicons:check-circle-16-solid" width={32} className="text-success-500" />
  ) : (
    <Icon icon="mdi:cross-circle" width={32} className="text-danger-500" />
  );

  const httpStatusTitle = getHttpStatusTitle(status_code);

  return (
    <div className="flex gap-10 border-b border-gray-200 last:border-b-0 dark:border-slate-600 p-4">
      <div>{statusIcon}</div>
      <div>
        <div className="text-lg font-semibold">{test_type}</div>
        <div className="flex flex-col gap-3">
          <RequestSection requestType={request_type} url={url_called} payload={payload} />
          <ResponseSection statusCode={status_code} httpStatusTitle={httpStatusTitle} responseTime={response_time} />
        </div>
      </div>
    </div>
  );
};

export default GuildValidationItem;
