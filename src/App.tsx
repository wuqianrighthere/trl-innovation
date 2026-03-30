import React, { useState } from 'react';
import { GanttBoard } from './components/GanttBoard';
import { DataEditor } from './components/DataEditor';
import { LayoutDashboard, TableProperties } from 'lucide-react';
import { DataRow } from './types';

const initialData: DataRow[] = [
  { id: '1', name: 'Venture Clienting', category: '3. Venturing', trl: '5–7' },
  { id: '2', name: 'Licensing', category: '3. Venturing', trl: '5–7' },
  { id: '3', name: 'Skunkworks', category: '4. Capability Tools', trl: '5–9' },
  { id: '4', name: 'Innovation Sandbox', category: '4. Capability Tools', trl: '5–7' },
  { id: '5', name: 'Corporate Garage', category: '4. Capability Tools', trl: '2–4' },
  { id: '6', name: 'Internal Incubator', category: '4. Capability Tools', trl: '2–4' },
  { id: '7', name: 'Dual-Track Agile', category: '4. Capability Tools', trl: '5–7' },
  { id: '8', name: 'Challenge-Driven (CDI)', category: '3. Venturing', trl: '2–4' },
  { id: '9', name: 'Technology Scouting', category: '2. External Explorers', trl: '2–4' },
  { id: '10', name: 'Equity-Free Accel.', category: '3. Venturing', trl: '2–4' },
  { id: '11', name: 'Rotational Progs.', category: '4. Capability Tools', trl: '1–2' },
  { id: '12', name: 'Prediction Markets', category: '4. Capability Tools', trl: '1–2' },
  { id: '13', name: 'Univ. Tech Transfer', category: '2. External Explorers', trl: '2–4' },
  { id: '14', name: 'Center of Excel.', category: '4. Capability Tools', trl: '5–7' },
  { id: '15', name: 'Corp. Accelerator', category: '2. External Explorers', trl: '2–4' },
  { id: '16', name: 'Internal R&D', category: '4. Capability Tools', trl: '2–5' },
  { id: '17', name: 'Venture Studio', category: '3. Venturing', trl: '5–9' },
  { id: '18', name: 'Startup Comps', category: '2. External Explorers', trl: '1–2' },
  { id: '19', name: 'Joint development', category: '1. Equity Investments', trl: '5–7' },
  { id: '20', name: 'Adobe Kickbox', category: '4. Capability Tools', trl: '2–4' },
  { id: '21', name: 'Innovation Outpost', category: '2. External Explorers', trl: '1–3' },
  { id: '22', name: 'Hackathons', category: '4. Capability Tools', trl: '1–2' },
  { id: '23', name: 'Venture Pathfinding', category: '2. External Explorers', trl: '1–2' },
  { id: '24', name: 'Intrapreneurship', category: '4. Capability Tools', trl: '2–4' },
  { id: '25', name: 'White-Labeling', category: '3. Venturing', trl: '8–9' },
  { id: '26', name: 'Innov. Tournaments', category: '3. Venturing', trl: '1–2' },
  { id: '27', name: 'M&A', category: '1. Equity Investments', trl: '9+' },
  { id: '28', name: 'Joint Venture (JV)', category: '1. Equity Investments', trl: '9+' },
  { id: '29', name: 'Ecosystem Seeding', category: '2. External Explorers', trl: '1–2' },
  { id: '30', name: 'Venture Debt', category: '1. Equity Investments', trl: '9+' },
  { id: '31', name: 'Acqui-hiring', category: '1. Equity Investments', trl: '9+' },
  { id: '32', name: 'Shadow Boards', category: '4. Capability Tools', trl: '1–2' },
  { id: '33', name: 'Strategic LP', category: '2. External Explorers', trl: '1–2' },
  { id: '34', name: 'CVC', category: '1. Equity Investments', trl: '7–9' },
  { id: '35', name: 'Off-balance Sheet', category: '1. Equity Investments', trl: '9+' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'board' | 'data'>('board');
  const [data, setData] = useState<DataRow[]>(initialData);

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#37352F] font-sans selection:bg-blue-200">
      <header className="sticky top-0 z-10 bg-[#F7F7F5]/80 backdrop-blur-md border-b border-gray-200/50 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-[#37352F] text-white flex items-center justify-center font-bold text-[10px] tracking-wider">
            TRL
          </div>
          <h1 className="text-base font-medium tracking-tight">Innovation Portfolio</h1>
        </div>
        
        <div className="flex items-center bg-gray-200/50 p-1 rounded-md">
          <button
            onClick={() => setActiveTab('board')}
            className={`flex items-center gap-2 px-3 py-1 rounded text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'board' 
                ? 'bg-white text-[#37352F] shadow-sm' 
                : 'text-gray-500 hover:text-[#37352F] hover:bg-gray-200/50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Board
          </button>
          <button
            onClick={() => setActiveTab('data')}
            className={`flex items-center gap-2 px-3 py-1 rounded text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'data' 
                ? 'bg-white text-[#37352F] shadow-sm' 
                : 'text-gray-500 hover:text-[#37352F] hover:bg-gray-200/50'
            }`}
          >
            <TableProperties className="w-4 h-4" />
            Data
          </button>
        </div>
      </header>

      <main className="p-8 max-w-[1400px] mx-auto">
        {activeTab === 'board' ? (
          <GanttBoard data={data} />
        ) : (
          <DataEditor data={data} setData={setData} />
        )}
      </main>
    </div>
  );
}
