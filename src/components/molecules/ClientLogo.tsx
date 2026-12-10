import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { DETAIL_QUALITY } from '@/lib/images';

export interface ClientLogoProps {
  name: string;
  src: string;
  className?: string;
}

export function ClientLogo({ name, src, className }: ClientLogoProps) {
  return (
    <div
      className={cn(
        "relative w-40 sm:w-48 h-20 sm:h-24 flex items-center justify-center grayscale opacity-55 hover:grayscale-0 hover:opacity-100 transition-[filter,opacity] duration-500 ease-out-expo",
        className
      )}
    >
      <Image
        src={src}
        alt={`${name} logo`}
        fill
        sizes="192px"
        quality={DETAIL_QUALITY}
        className="object-contain"
      />
    </div>
  );
}
