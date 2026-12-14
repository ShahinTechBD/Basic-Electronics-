import { useState } from 'react';
import { Cpu } from 'lucide-react';
import { MEDIA_ASSETS } from '../assets/media';
import type { MediaKey } from '../types/academy';

interface SafeImageProps {
  mediaKey: MediaKey;
  className?: string;
  altOverride?: string;
}

export function SafeImage({
  mediaKey,
  className = 'w-full h-full object-cover',
  altOverride,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const asset = MEDIA_ASSETS[mediaKey];

  if (failed || !asset) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-slate-200 p-6 ${className}`}
        role="img"
        aria-label={altOverride || asset?.alt || 'Electronics illustration'}
      >
        <Cpu className="w-10 h-10 text-blue-400 mb-3" />
        <p className="text-xs text-center text-slate-300 max-w-xs">
          {asset?.captionBn || 'Shahin_Tech Basic Electronics Lab'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={altOverride || asset.alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
