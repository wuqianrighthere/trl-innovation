import React, { useState } from 'react';
import { DataRow } from '../types';

export function parseTRL(trl: string): { start: number; end: number } {
  if (!trl) return { start: 1, end: 1 };
  
  if (trl.includes('+')) {
    const val = parseInt(trl.replace('+', ''), 10);
    return { start: val, end: val };
  }
  
  const normalized = trl.replace(/–/g, '-').replace(/\s/g, '');
  if (normalized.includes('-')) {
    const [startStr, endStr] = normalized.split('-');
    const start = parseInt(startStr, 10);
    const end = parseInt(endStr, 10);
    return { 
      start: isNaN(start) ? 1 : start, 
      end: isNaN(end) ? 1 : end 
    };
  }
  
  const val = parseInt(normalized, 10);
  return { start: isNaN(val) ? 1 : val, end: isNaN(val) ? 1 : val };
}

export function getCategoryColor(category: string): string {
  const cat = category.toLowerCase();
  if (cat.includes('1') || cat.includes('equity')) {
    return 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200';
  }
  if (cat.includes('2') || cat.includes('external')) {
    return 'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200';
  }
  if (cat.includes('3') || cat.includes('venturing')) {
    return 'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200';
  }
  if (cat.includes('4') || cat.includes('capability')) {
    return 'bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-200';
  }
  return 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200';
}

export function GanttBoard({ data }: { data: DataRow[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const categories = Array.from(new Set(data.map(d => d.category))).filter(Boolean).sort();
  const filteredData = selectedCategory ? data.filter(d => d.category === selectedCategory) : data;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-4">
        <p className="text-sm text-gray-500 font-medium">
          The options below have been ranked from high to low based on our evaluation
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
            className={`px-2.5 py-0.5 rounded text-xs font-medium border cursor-pointer transition-all ${
              selectedCategory === cat
                ? getCategoryColor(cat) + ' ring-2 ring-offset-2 ring-gray-400'
                : selectedCategory === null
                ? getCategoryColor(cat)
                : 'bg-gray-100 text-gray-400 border-gray-200 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
        </div>
      </div>

      <div className="border border-gray-200/60 rounded-lg overflow-hidden bg-white shadow-sm">
        {/* Header */}
        <div className="grid grid-cols-9 border-b border-gray-200/60 bg-[#F7F7F5]/50">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="py-2.5 text-center text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200/60 last:border-r-0">
              TRL {i + 1}
            </div>
          ))}
        </div>

        {/* Grid Body */}
        <div className="relative py-4">
          {/* Vertical Grid Lines */}
          <div className="absolute inset-0 grid grid-cols-9 pointer-events-none">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="border-r border-gray-100 border-dashed last:border-r-0 h-full" />
            ))}
          </div>

          {/* Rows */}
          <div className="relative z-10 flex flex-col gap-1.5 px-2">
            {filteredData.map((row) => {
              const { start, end } = parseTRL(row.trl);
              const s = Math.max(1, Math.min(9, start));
              const e = Math.max(1, Math.min(9, end));
              const span = e - s + 1;
              
              return (
                <div key={row.id} className="grid grid-cols-9 gap-0 group">
                  <div 
                    className={`col-span-${span} rounded px-3 py-1.5 text-sm font-medium truncate border shadow-sm transition-all cursor-default ${getCategoryColor(row.category)}`}
                    style={{ 
                      gridColumnStart: s,
                      gridColumnEnd: `span ${span}`,
                      marginLeft: '4px',
                      marginRight: '4px'
                    }}
                    title={`${row.name} (${row.category}, TRL: ${row.trl})`}
                  >
                    {row.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
