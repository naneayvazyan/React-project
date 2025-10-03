import React, { CSSProperties, useEffect, useRef, useState } from 'react';

interface IDiagonalBox {
  className?: string;
  lineColor?: string;
  lineWidth?: number;
  style?: CSSProperties;
}

const DiagonalBox = ({ className = '', lineColor = 'black', lineWidth = 2, style = {} }: IDiagonalBox) => {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative  overflow-hidden ${className}`}
      style={style}
    >
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        viewBox={`0 0 ${size.width} ${size.height}`}
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="0"
          x2={size.width}
          y2={size.height}
          stroke={lineColor}
          strokeWidth={lineWidth}
        />
        <line
          x1="0"
          y1={size.height}
          x2={size.width}
          y2="0"
          stroke={lineColor}
          strokeWidth={lineWidth}
        />
      </svg>
    </div>
  );
};

export default DiagonalBox;
