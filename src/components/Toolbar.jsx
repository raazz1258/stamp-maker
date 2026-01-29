import React from 'react';
import { Download, Plus, Type, Circle, Palette } from 'lucide-react';

const Toolbar = ({ onDownload, onAdd, inkColor, setInkColor }) => {
  const colors = ['#1e3a8a', '#be123c', '#111827', '#15803d']; // Blue, Red, Black, Green

  return (
    <header className="h-14 bg-slate-900 text-white flex items-center justify-between px-6 z-20">
      <div className="flex items-center gap-6">
        <h1 className="font-black italic text-lg tracking-tighter">STAMP<span className="text-orange-500">MAKER</span></h1>
        <div className="h-6 w-px bg-slate-700"></div>
        <div className="flex gap-2">
          <button onClick={() => onAdd('circle')} className="bg-slate-800 text-white px-3 py-1 rounded text-xs">+ Circle</button>
          <button onClick={() => onAdd('text')} className="bg-slate-800 text-white px-3 py-1 rounded text-xs">+ Round Text</button>
          <button onClick={() => onAdd('straight-text')} className="bg-slate-800 text-white px-3 py-1 rounded text-xs">+ Straight Text</button>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
          <Palette size={14} className="text-slate-400" />
          {colors.map(c => (
            <button
              key={c}
              onClick={() => setInkColor(c)}
              className={`w-4 h-4 rounded-full border ${inkColor === c ? 'border-white scale-125' : 'border-transparent'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <button
          onClick={onDownload}
          className="bg-orange-600 hover:bg-orange-500 px-4 py-1.5 rounded text-xs font-black uppercase flex items-center gap-2 transition-all shadow-lg"
        >
          <Download size={14} /> Export PNG
        </button>
      </div>
    </header>
  );
};

export default Toolbar;