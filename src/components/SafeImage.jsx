import { useState } from 'react';
import { FALLBACK_FOOD_IMAGE } from '../data/menuData';

export default function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallback = FALLBACK_FOOD_IMAGE,
  ...rest
}) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        }
      }}
      {...rest}
    />
  );
}
