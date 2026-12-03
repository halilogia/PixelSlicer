// Memoized Frame Thumbnail Component
// Prevents unnecessary re-renders when parent updates

import React, { memo, useCallback } from 'react';
import type { Frame } from '../domain/FrameLogic';
import type { AtlasSourceImage } from '../infrastructure/atlas/AtlasRenderer';
import { useI18n } from '@/i18n/useI18n';

interface FrameThumbnailProps {
  frame: Frame;
  index: number;
  thumbnailUrl: string | undefined;
  image: AtlasSourceImage | null;
  isSelected: boolean;
  onToggle: (index: number) => void;
  onPreview: (index: number) => void;
  onDownload: (index: number) => void;
}

// Frame hash calculation (faster than string comparison)
const getFrameHash = (frame: Frame): number => {
  return frame.x + frame.y + frame.w + frame.h + (frame.isActive ? 1 : 0);
};

// Memo comparison function - uses frame hash for faster comparison
const areEqual = (prevProps: FrameThumbnailProps, nextProps: FrameThumbnailProps): boolean => {
  // Use frame hash for faster comparison (avoids multiple property checks)
  const prevHash = getFrameHash(prevProps.frame);
  const nextHash = getFrameHash(nextProps.frame);
  
  return (
    prevHash === nextHash &&
    prevProps.index === nextProps.index &&
    prevProps.thumbnailUrl === nextProps.thumbnailUrl &&
    prevProps.isSelected === nextProps.isSelected &&
    prevProps.image === nextProps.image
  );
};

const FrameThumbnail: React.FC<FrameThumbnailProps> = ({
  frame,
  index,
  thumbnailUrl,
  isSelected,
  onToggle,
  onPreview,
  onDownload,
}) => {
  const { t } = useI18n();

  const handleToggle = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onToggle(index);
  }, [index, onToggle]);

  const handlePreview = useCallback(() => {
    onPreview(index);
  }, [index, onPreview]);

  const handleDownload = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onDownload(index);
  }, [index, onDownload]);

  // Fallback to a shimmer while the thumbnail is being generated
  const renderImage = () => {
    if (thumbnailUrl) {
      return (
        <img
          src={thumbnailUrl}
          alt={`Frame ${index + 1}`}
          className="frame-item__img"
          loading="lazy"
          decoding="async"
        />
      );
    }

    // Shimmer placeholder: the gallery is never blank while the idle batches run
    return (
      <div className="frame-item__placeholder" aria-label={`Frame ${index + 1} loading`}>
        <span className="frame-item__placeholder-index">{index + 1}</span>
        <span className="frame-item__placeholder-shimmer" />
      </div>
    );
  };

  return (
    <div
      className={`frame-item ${!frame.isActive ? 'frame-item--disabled' : ''} ${isSelected ? 'frame-item--active' : ''}`}
    >
      {/* Frame Image - Click to preview */}
      <div className="frame-item__img-wrapper" onClick={handlePreview}>
        {renderImage()}
      </div>

      {/* Frame Index Badge */}
      <div className="frame-item__badge">{index + 1}</div>

      {/* Toggle Button */}
      <button
        className={`frame-item__toggle ${!frame.isActive ? 'frame-item__toggle--off' : ''}`}
        onClick={handleToggle}
        title={t('toggleFrame')}
        aria-label={t('toggleFrame')}
        aria-pressed={frame.isActive}
      >
        <i className={`fa-solid ${frame.isActive ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true" />
      </button>

      {/* Download Button */}
      <button
        className="frame-item__download"
        onClick={handleDownload}
        title={t('downloadFrame')}
        aria-label={t('downloadFrame')}
      >
        <i className="fa-solid fa-download" aria-hidden="true" />
      </button>

      {/* Size Info */}
      <div className="frame-item__info">
        {frame.w}×{frame.h}
      </div>
    </div>
  );
};

// Apply memo
export default memo(FrameThumbnail, areEqual);

// Virtual list helper for future optimization
export interface VirtualListConfig {
  itemHeight: number;
  itemWidth: number;
  gap: number;
  containerWidth: number;
}

export function calculateVisibleRange(
  scrollTop: number,
  containerHeight: number,
  totalItems: number,
  config: VirtualListConfig
): { startIndex: number; endIndex: number; totalHeight: number } {
  const itemsPerRow = Math.floor((config.containerWidth + config.gap) / (config.itemWidth + config.gap));
  const rowHeight = config.itemHeight + config.gap;
  const startRow = Math.floor(scrollTop / rowHeight);
  const visibleRows = Math.ceil(containerHeight / rowHeight) + 1; // +1 for buffer
  
  const startIndex = Math.max(0, startRow * itemsPerRow);
  const endIndex = Math.min(totalItems - 1, (startRow + visibleRows) * itemsPerRow);
  const totalRows = Math.ceil(totalItems / itemsPerRow);
  const totalHeight = totalRows * rowHeight - config.gap;

  return { startIndex, endIndex, totalHeight };
}
