import React from 'react';
import { Type, Circle, Trash2, GripVertical } from 'lucide-react';

const LayerList = ({ layers, selectedId, onSelect, onDelete }) => {
  return (
    <div className="py-4">
      <p className="px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Elements Stack</p>
      <div className="space-y-1 px-3">
        {layers.map((layer) => (
          <div
            key={layer.id}
            onClick={() => onSelect(layer.id)}
            className={`flex items-center justify-between p-3 rounded-md cursor-pointer group transition-all ${
              selectedId === layer.id ? 'bg-orange-50 border border-orange-100' : 'hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <GripVertical size={14} className="text-slate-300" />
              <div className={`p-1.5 rounded ${selectedId === layer.id ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {layer.type === 'text' ? <Type size={14} /> : <Circle size={14} />}
              </div>
              <span className={`text-xs font-bold ${selectedId === layer.id ? 'text-orange-900' : 'text-slate-600'}`}>
                {layer.name}
              </span>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(layer.id); }}
              className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LayerList;