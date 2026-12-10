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
        "group/logo w-44 sm:w-52 h-24 sm:h-28 px-6 py-4 flex items-center justify-center rounded-xl border border-gray-200 bg-white transition-colors duration-500 hover:border-primary/40",
        className
      )}
    >
      <div className="relative w-full h-full grayscale opacity-55 group-hover/logo:grayscale-0 group-hover/logo:opacity-100 transition-[filter,opacity] duration-500 ease-out-expo">
        <Image
          src={src}
          alt={`${name} logo`}
          fill
          sizes="160px"
          quality={DETAIL_QUALITY}
          className="object-contain"
        />
      </div>
    </div>
  );
}
