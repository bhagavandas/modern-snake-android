import React from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';

export default function Controls({ onDirection, disabled }) {
  const controls = [
    ['up', ChevronUp, 'up'], ['left', ChevronLeft, 'left'], ['down', ChevronDown, 'down'], ['right', ChevronRight, 'right']
  ];
  return <div className="dpad" aria-label="Direction controls">
    <div className="dpad-spacer" />
    <button className="direction-btn up" disabled={disabled} onClick={() => onDirection('up')} aria-label="Move up"><ChevronUp /></button>
    <div className="dpad-spacer" />
    <button className="direction-btn left" disabled={disabled} onClick={() => onDirection('left')} aria-label="Move left"><ChevronLeft /></button>
    <button className="direction-btn down" disabled={disabled} onClick={() => onDirection('down')} aria-label="Move down"><ChevronDown /></button>
    <button className="direction-btn right" disabled={disabled} onClick={() => onDirection('right')} aria-label="Move right"><ChevronRight /></button>
  </div>;
}
