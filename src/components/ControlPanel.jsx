import React from 'react';

const ControlPanel = ({ layer, onChange }) => {
  if (!layer) return <div className="p-10 text-center text-slate-400 italic text-sm">Select a layer</div>;

  const fontOptions = [
    "Arial", "Times New Roman", "Courier New", "Georgia", 
    "Verdana", "Impact", "Comic Sans MS", "Trebuchet MS"
  ];

  return (
    <div className="p-6 space-y-6">
      <header className="border-b pb-4">
        <h2 className="text-[11px] font-black text-orange-600 uppercase text-center">
          {layer.type.replace('-', ' ')} Properties
        </h2>
      </header>

      {/* TEXT FORMATTING TOOLBAR */}
      {(layer.type === 'text' || layer.type === 'straight-text') && (
        <section className="space-y-4">
          <input 
            type="text" value={layer.text} onChange={(e) => onChange('text', e.target.value)}
            className="w-full border-b-2 border-orange-500 py-1 text-lg font-bold outline-none"
          />
          
          <div className="flex flex-wrap gap-2">
            <select 
              value={layer.fontFamily} onChange={(e) => onChange('fontFamily', e.target.value)}
              className="flex-1 text-xs border rounded p-2 outline-none"
            >
              {fontOptions.map(font => <option key={font} value={font}>{font}</option>)}
            </select>
            
            <input 
              type="number" value={layer.fontSize} onChange={(e) => onChange('fontSize', Number(e.target.value))}
              className="w-14 text-xs border rounded p-2 text-center"
            />
            
            {/* Formatting Buttons */}
            <button 
              onClick={() => onChange('bold', !layer.bold)}
              className={`w-8 h-8 border rounded font-bold ${layer.bold ? 'bg-orange-500 text-white' : 'bg-white'}`}
            >B</button>
            <button 
              onClick={() => onChange('italic', !layer.italic)}
              className={`w-8 h-8 border rounded italic ${layer.italic ? 'bg-orange-500 text-white' : 'bg-white'}`}
            >I</button>
            
            {layer.type === 'text' && (
              <button 
                onClick={() => onChange('reverse', !layer.reverse)}
                className={`w-8 h-8 border rounded flex items-center justify-center ${layer.reverse ? 'bg-orange-500 text-white' : 'bg-white'}`}
                title="Invert Text Direction"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>
              </button>
            )}
          </div>
        </section>
      )}

      {/* SLIDERS */}
      <div className="space-y-6">
        {layer.type === 'text' && (
          <>
            <Slider label="Radius text" value={layer.radius} min={1} max={100} onChange={(v) => onChange('radius', v)} />
            <Slider label="Distribution" value={layer.spacing} min={0} max={100} onChange={(v) => onChange('spacing', v)} />
            <Slider label="Start point" value={layer.startPoint} min={0} max={100} onChange={(v) => onChange('startPoint', v)} />
          </>
        )}
        {layer.type === 'straight-text' && (
          <>
            <Slider label="Horizontal" value={layer.hPos} min={0} max={100} onChange={(v) => onChange('hPos', v)} />
            <Slider label="Vertical" value={layer.vPos} min={0} max={100} onChange={(v) => onChange('vPos', v)} />
            <Slider label="Rotation" value={layer.rotation} min={0} max={100} onChange={(v) => onChange('rotation', v)} />
          </>
        )}
        {layer.type === 'circle' && (
          <>
            <Slider label="Radius" value={layer.radius} min={1} max={100} onChange={(v) => onChange('radius', v)} />
            <Slider label="Stroke" value={layer.strokeWidth} min={0} max={100} onChange={(v) => onChange('strokeWidth', v)} />
            <Slider label="Break" value={layer.lineBreak} min={0} max={100} onChange={(v) => onChange('lineBreak', v)} />
          </>
        )}
      </div>
    </div>
  );
};

const Slider = ({ label, value, min, max, onChange }) => (
  <section>
    <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase mb-2">
      <span>{label}</span>
      <span className="text-orange-600 font-mono">[{value.toFixed(1)}]</span>
    </div>
    <div className="flex items-center gap-2">
      <button onClick={() => onChange(Math.max(min, value - 1))} className="text-slate-400 hover:text-orange-600">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
      </button>
      <input 
        type="range" min={min} max={max} step="0.1" value={value}
        onInput={(e) => onChange(Number(e.target.value))}
        className="flex-1 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
      />
      <button onClick={() => onChange(Math.min(max, value + 1))} className="text-slate-400 hover:text-orange-600">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
  </section>
);

export default ControlPanel;