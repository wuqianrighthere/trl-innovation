import React, { useRef } from 'react';
import Papa from 'papaparse';
import { DataRow } from '../types';
import { Upload, Plus, Trash2 } from 'lucide-react';

export function DataEditor({ data, setData }: { data: DataRow[], setData: React.Dispatch<React.SetStateAction<DataRow[]>> }) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const newData = results.data.map((row: any, index: number) => {
            const keys = Object.keys(row);
            return {
              id: Date.now().toString() + index,
              name: row['Tool/Model'] || row[keys[0]] || '',
              category: row['Categorization'] || row[keys[1]] || '',
              trl: row['TRL'] || row[keys[2]] || '',
            };
          }).filter(row => row.name || row.category || row.trl);
          
          if (newData.length > 0) {
            setData(newData);
          }
        }
      });
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const updateRow = (id: string, field: keyof DataRow, value: string) => {
    setData(data.map(row => row.id === id ? { ...row, [field]: value } : row));
  };

  const addRow = () => {
    setData([...data, { id: Date.now().toString(), name: '', category: '', trl: '' }]);
  };

  const deleteRow = (id: string) => {
    setData(data.filter(row => row.id !== id));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Data Source</h2>
        <div className="flex gap-3">
          <input 
            type="file" 
            accept=".csv" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFileUpload}
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Import CSV
          </button>
          <button 
            onClick={addRow}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#37352F] text-white rounded text-sm font-medium hover:bg-[#2F2D28] transition-colors shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Row
          </button>
        </div>
      </div>

      <div className="border border-gray-200/60 rounded-lg overflow-hidden bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F7F7F5]/50 border-b border-gray-200/60">
              <tr>
                <th className="px-4 py-2.5 font-medium text-gray-500 w-12 text-center">#</th>
                <th className="px-4 py-2.5 font-medium text-gray-500">Tool / Model</th>
                <th className="px-4 py-2.5 font-medium text-gray-500">Categorization</th>
                <th className="px-4 py-2.5 font-medium text-gray-500">TRL</th>
                <th className="px-4 py-2.5 font-medium text-gray-500 w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((row, index) => (
                <tr key={row.id} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-2 text-center text-gray-400 font-mono text-xs">
                    {index + 1}
                  </td>
                  <td className="px-4 py-2">
                    <input 
                      type="text" 
                      value={row.name}
                      onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                      className="w-full bg-transparent border-none focus:ring-0 p-1 placeholder:text-gray-300 outline-none"
                      placeholder="Name..."
                    />
                  </td>
                  <td className="px-4 py-2">
                    <input 
                      type="text" 
                      value={row.category}
                      onChange={(e) => updateRow(row.id, 'category', e.target.value)}
                      className="w-full bg-transparent border-none focus:ring-0 p-1 placeholder:text-gray-300 outline-none"
                      placeholder="Category..."
                    />
                  </td>
                  <td className="px-4 py-2">
                    <input 
                      type="text" 
                      value={row.trl}
                      onChange={(e) => updateRow(row.id, 'trl', e.target.value)}
                      className="w-full bg-transparent border-none focus:ring-0 p-1 placeholder:text-gray-300 outline-none"
                      placeholder="e.g. 5-7"
                    />
                  </td>
                  <td className="px-4 py-2 text-right">
                    <button 
                      onClick={() => deleteRow(row.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                      title="Delete row"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    No data available. Add a row or import a CSV.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
