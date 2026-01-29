import React, { memo } from 'react';

const StampCanvas = memo(({ layers, inkColor }) => {
  const CANVAS_MAX = 250;
  const CENTER = 300;

  return (
    <svg width="600" height="600" viewBox="0 0 600 600" className="bg-transparent">
      {layers.map((layer) => {
        const pixelRadius = (layer.radius / 100) * CANVAS_MAX;

        // --- CIRCLE RENDERER ---
        if (layer.type === 'circle') {
          const pixelStroke = layer.strokeWidth === 0 ? 1.5 : (layer.strokeWidth / 100) * pixelRadius;
          const pathRadius = Math.max(0.5, pixelRadius - (pixelStroke / 2));
          return (
            <circle 
              key={layer.id} cx={CENTER} cy={CENTER} r={pathRadius} fill="none" 
              stroke={inkColor} strokeWidth={pixelStroke}
              strokeDasharray={((l) => {
                if (!l.lineBreak || l.lineBreak === 0) return "0";
                const circ = 2 * Math.PI * pixelRadius;
                const count = (l.lineBreak / 100) * 120;
                const space = circ / Math.max(count, 1);
                return `${space * 0.75}, ${space * 0.25}`;
              })(layer)}
              strokeLinecap="butt" transform="rotate(-90 300 300)"
            />
          );
        }

        // --- CIRCULAR TEXT RENDERER (FIXED INVERT) ---
        if (layer.type === 'text') {
          const pathId = `path-${layer.id}`;
          const circumference = 2 * Math.PI * pixelRadius;
          const rotation = (layer.startPoint / 100) * 360;
          const charCount = layer.text.length || 1;
          
          // Math remains the same to keep your spacing logic intact
          const targetLength = (layer.spacing / 100) * (circumference * ((charCount - 1) / charCount));

          /* FIX: For inverted text, we flip the arc direction 
             so the text flows correctly on the bottom.
          */
          const d = layer.reverse 
            ? `M ${CENTER - pixelRadius}, ${CENTER} A ${pixelRadius} ${pixelRadius} 0 0 0 ${CENTER + pixelRadius}, ${CENTER}`
            : `M ${CENTER}, ${CENTER - pixelRadius} A ${pixelRadius} ${pixelRadius} 0 1 1 ${CENTER - 0.01}, ${CENTER - pixelRadius}`;

          return (
            <g key={layer.id} transform={`rotate(${rotation} ${CENTER} ${CENTER})`}>
              <defs><path id={pathId} d={d} /></defs>
              <text 
                fill={inkColor} 
                fontSize={layer.fontSize} 
                fontFamily={layer.fontFamily}
                fontWeight={layer.bold ? 'bold' : 'normal'}
                fontStyle={layer.italic ? 'italic' : 'normal'}
                textAnchor="middle"
                // dy moves text inside/outside the path so it doesn't overlap the line
                dy={layer.reverse ? layer.fontSize * 0.8 : 0} 
              >
                <textPath 
                   href={`#${pathId}`} 
                   startOffset={layer.reverse ? "50%" : "50%"} 
                   textLength={layer.spacing > 0 ? targetLength : undefined} 
                   lengthAdjust="spacing"
                >
                  {layer.text}
                </textPath>
              </text>
            </g>
          );
        }

        // --- STRAIGHT TEXT RENDERER ---
        if (layer.type === 'straight-text') {
          const xPos = (layer.hPos / 100) * 600;
          const yPos = (layer.vPos / 100) * 600;
          return (
            <text
              key={layer.id} x={xPos} y={yPos} fill={inkColor}
              fontSize={layer.fontSize} fontFamily={layer.fontFamily}
              fontWeight={layer.bold ? 'bold' : 'normal'}
              fontStyle={layer.italic ? 'italic' : 'normal'}
              textAnchor="middle" dominantBaseline="middle"
              transform={`rotate(${(layer.rotation / 100) * 360} ${xPos} ${yPos})`}
            >
              {layer.text}
            </text>
          );
        }
        return null;
      })}
    </svg>
  );
});

export default StampCanvas;