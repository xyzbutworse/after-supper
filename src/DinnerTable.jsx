import { forwardRef } from 'react';

function Asset({ src, alt = '', className = '', decorative = true }) {
  return (
    <img
      className={className}
      src={src}
      alt={decorative ? '' : alt}
      aria-hidden={decorative ? 'true' : undefined}
      draggable="false"
      loading="eager"
      decoding="async"
    />
  );
}

function MemoryButton({ id, label, className, children, enabled = true }) {
  return (
    <button
      type="button"
      className={`memory-object ${className}`}
      data-memory={id}
      aria-label={label}
      tabIndex={enabled ? 0 : -1}
    >
      {children}
      <span className="memory-marker" aria-hidden="true"><i /></span>
    </button>
  );
}

export const DinnerTable = forwardRef(function DinnerTable({ activeScene, onMemory }, ref) {
  const inspectable = activeScene === 'complete';
  const handleClick = (event) => {
    const trigger = event.target.closest('[data-memory]');
    if (!trigger) return;
    onMemory(trigger.dataset.memory);
  };

  return (
    <div className={`stage scene-${activeScene}`} ref={ref} onClick={handleClick}>
      <div className="ambient-grain" aria-hidden="true" />
      <div className="table-camera">
        <div className="table-scene">
          <div className="photo-frame" role="img" aria-label="A warm family dinner table moving backwards through the evening">
          <Asset src="/assets/table-after.webp" className="scene-photo photo-after" />
          <Asset src="/assets/table-before.webp" className="scene-photo photo-before" />
          <div className="photo-warmth" aria-hidden="true" />
          <div className="photo-edge" aria-hidden="true" />

          <div className="reconstruction-assets" aria-hidden="true">
            <Asset src="/assets/plate-second-helping.webp" className="meal-plate meal-plate-1" />
            <Asset src="/assets/plate-second-helping.webp" className="meal-plate meal-plate-2" />
            <Asset src="/assets/plate-second-helping.webp" className="meal-plate meal-plate-3" />
            <Asset src="/assets/plate-second-helping.webp" className="meal-plate meal-plate-4" />
            <Asset src="/assets/plate-second-helping.webp" className="meal-plate meal-plate-5" />
            <Asset src="/assets/plate-second-helping.webp" className="meal-plate meal-plate-6" />
            <Asset src="/assets/stew-bowl.webp" className="asset-bowl" />
            <Asset src="/assets/water-glass.webp" className="asset-glass asset-glass-1" />
            <Asset src="/assets/water-glass.webp" className="asset-glass asset-glass-2" />
            <Asset src="/assets/serving-spoon.webp" className="asset-spoon" />
            <Asset src="/assets/linen-napkin.webp" className="asset-linen" />
            <Asset src="/assets/recipe-card.webp" className="asset-recipe" />
          </div>

          <MemoryButton
            id="plate-03"
            label="Open the memory from plate three"
            className="hotspot hotspot-plate"
            enabled={inspectable || activeScene === 'seconds'}
          />
          <MemoryButton
            id="center-dish"
            label="Open the handwritten family recipe"
            className="hotspot hotspot-bowl"
            enabled={inspectable || activeScene === 'recipe'}
          />
          <MemoryButton
            id="glass"
            label="Open the memory from the water glass"
            className="hotspot hotspot-glass"
            enabled={inspectable}
          />
          <MemoryButton
            id="spoon"
            label="Open the memory from the serving spoon"
            className="hotspot hotspot-spoon"
            enabled={inspectable}
          />
          <MemoryButton
            id="cloth"
            label="Open the memory from the family linen"
            className="hotspot hotspot-linen"
            enabled={inspectable}
          />
          <MemoryButton
            id="chair-06"
            label="Open the memory from chair six"
            className="hotspot hotspot-chair"
            enabled={inspectable}
          />

          <div className="trace trace-plate" aria-hidden="true"><span>TRACE 03</span><b>SECOND HELPING</b></div>
          <div className="trace trace-recipe" aria-hidden="true"><span>RECIPE</span><b>HANDWRITTEN / 1998</b></div>
          <div className="trace trace-chair" aria-hidden="true"><span>CHAIR 06</span><b>ALWAYS LATE</b></div>
        </div>
        </div>
      </div>
    </div>
  );
});
