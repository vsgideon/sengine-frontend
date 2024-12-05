"use client";

import { useState } from "react";
import Skeleton from "./ui/Skeleton";
import { twMerge } from "tailwind-merge";

const GuildLogo = ({ logoSVG, logo256, producerName, height = 48, width = 48, className }: { logoSVG: string | null; logo256: string; producerName: string, width?: number; height?: number; className?: string; }) => {
    const [error, setError] = useState(false);
    const [useLogoSVG, setUseLogoSVG] = useState(false);

    const handleError = () => {
        if (!useLogoSVG) {
            setUseLogoSVG(true);
        } else {
            setError(true);
        }
    };

    return (
        <div className="relative min-w-12">
            <div className="bg-primary-50 dark:bg-primary-900/30 p-2 sm:p-3 rounded-xl">
                {(useLogoSVG ? logoSVG : logo256) && !error ? (
                    <img
                        className={twMerge("w-12 h-12 rounded-lg transition-transform hover:scale-110 dark:bg-slate-700", className)}
                        src={useLogoSVG ? logoSVG : logo256}
                        alt={`${producerName} logo`}
                        width={width}
                        height={height}
                        loading="lazy"
                        onError={handleError}
                    />
                ) : (
                    <Skeleton className="h-12 w-12 rounded-full dark:bg-slate-700" />
                )}
            </div>
        </div>
    );
};

export default GuildLogo;