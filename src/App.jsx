import React, { useState, useCallback, useRef } from 'react';
import * as htmlToImage from 'html-to-image';
import Toolbar from './components/Toolbar';
import LayerList from './components/LayerList';
import StampCanvas from './components/StampCanvas';
import ControlPanel from './components/ControlPanel';

const App = () => {
  const stampRef = useRef(null);
  const [layers, setLayers] = useState([
    { id: 1, type: 'circle', name: 'Frame', radius: 90, strokeWidth: 0, lineBreak: 0 },
    { id: 2, type: 'text', name: 'Top Text', text: '1234', radius: 80, spacing: 100, startPoint: 0, fontSize: 24, fontFamily: 'Arial', bold: false, italic: false, reverse: false },
    { id: 3, type: 'straight-text', name: 'Center Text', text: 'STAMP', hPos: 50, vPos: 50, rotation: 0, fontSize: 32, fontFamily: 'Arial', bold: false, italic: false }
  ]);
  const [selectedId, setSelectedId] = useState(1);
  const [inkColor, setInkColor] = useState('#2563eb');

  const updateLayer = useCallback((key, value) => {
    setLayers((prev) => prev.map((l) => (l.id === selectedId ? { ...l, [key]: value } : l)));
  }, [selectedId]);

  const addLayer = (type) => {
    const id = Date.now();
    let newLayer = { id, type, name: `New ${type}`, fontSize: 24, fontFamily: 'Arial', bold: false, italic: false };
    
    if (type === 'text') {
      newLayer = { ...newLayer, text: 'TEXT', radius: 80, spacing: 100, startPoint: 0, reverse: false };
    } else if (type === 'straight-text') {
      newLayer = { ...newLayer, text: 'STAMP', hPos: 50, vPos: 50, rotation: 0 };
    } else {
      newLayer = { ...newLayer, radius: 100, strokeWidth: 0, lineBreak: 0 };
    }
    setLayers([...layers, newLayer]);
    setSelectedId(id);
  };

  const deleteLayer = (id) => {
    setLayers(prev => prev.filter(l => l.id !== id));
    if (selectedId === id) setSelectedId(layers[0]?.id || null);
  };

  // FIXED: Transparent Download logic
  const download = () => {
    if (stampRef.current) {
      // Select the SVG specifically to avoid capturing the white div background
      const svgElement = stampRef.current.querySelector('svg');
      htmlToImage.toPng(svgElement, { backgroundColor: null })
        .then(dataUrl => {
          const link = document.createElement('a');
          link.download = 'stamp-transparent.png';
          link.href = dataUrl;
          link.click();
        });
    }
  };

  const activeLayer = layers.find(l => l.id === selectedId);

  return (
    <div className="h-screen w-full flex flex-col bg-slate-50 font-sans overflow-hidden select-none">
      <Toolbar onDownload={download} onAdd={addLayer} inkColor={inkColor} setInkColor={setInkColor} />
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-64 shrink-0 bg-white border-r border-slate-200">
          <LayerList layers={layers} selectedId={selectedId} onSelect={setSelectedId} onDelete={deleteLayer} />
        </aside>
        <main className="flex-1 flex items-center justify-center bg-slate-200 p-10 overflow-auto">
          <div ref={stampRef} className="bg-white p-16 shadow-2xl relative">
            {/* The grid is purely for preview, won't be in the download now */}
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '15px 15px' }}></div>
            <StampCanvas layers={layers} inkColor={inkColor} />
          </div>
        </main>
        <aside className="w-80 shrink-0 bg-white border-l border-slate-200 overflow-y-auto">
          {activeLayer && <ControlPanel layer={activeLayer} onChange={updateLayer} />}
        </aside>
      </div>
    </div>
  );
};

export default App;