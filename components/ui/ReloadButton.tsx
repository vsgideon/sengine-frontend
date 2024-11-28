'use client';

import Button from "./Button";
import Icon from "../icons/Icon";

const ReloadButton = ({ className, text }: { className?: string, text?: string }) => (
    <Button onClick={() => window.location.reload()}>
        <Icon icon="heroicons:arrow-path" className="w-4 h-4 mr-2" />
        {text || 'Try Again'}
    </Button>
);

export default ReloadButton;