import { useEffect, useState } from 'react';

type AssetKind = 'image' | 'video' | 'audio';

/**
 * Safely checks whether a local public asset exists and returns the expected MIME type.
 * Prevents Vite SPA HTML fallbacks from triggering console media-decode errors.
 */
export function useMediaAssetCheck(url: string, expectedKind: AssetKind): boolean {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    if (!url) {
      setAvailable(false);
      return;
    }

    fetch(url, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        if (!res.ok) {
          setAvailable(false);
          return;
        }
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        const isMatch =
          (expectedKind === 'image' && contentType.startsWith('image/')) ||
          (expectedKind === 'video' && contentType.startsWith('video/')) ||
          (expectedKind === 'audio' &&
            (contentType.startsWith('audio/') || contentType === 'application/ogg'));
        setAvailable(isMatch);
      })
      .catch(() => {
        if (active) setAvailable(false);
      });

    return () => {
      active = false;
    };
  }, [url, expectedKind]);

  return available;
}
