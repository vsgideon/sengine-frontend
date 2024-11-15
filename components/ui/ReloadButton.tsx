'use client';

import Button from "./Button";
import Icon from "./Icon";

const ReloadButton = () => (
    <Button onClick={() => window.location.reload()}>
        <Icon icon="heroicons:arrow-path" className="w-4 h-4 mr-2" />
        Try Again
    </Button>
);

export default ReloadButton;