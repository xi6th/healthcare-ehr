'use client'

import React, { useEffect, useState, useRef } from 'react';
import { Filter, Check, ChevronDown } from 'lucide-react';
interface FilterOption {
  id: string;
  label: string;
}
interface FilterDropdownProps {
  options: FilterOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  label?: string;
}
export function FilterDropdown({
  options,
  selected,
  onChange,
  label = 'Filter'
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const toggleOption = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter(item => item !== id));
    } else {
      onChange([...selected, id]);
    }
  };
  return <div className="relative" ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)} className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${selected.length > 0 ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`}>
        <Filter className="w-4 h-4" />
        {label}
        {selected.length > 0 && <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded-full min-w-[1.25rem]">
            {selected.length}
          </span>}
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-100 z-20 py-1 animate-in fade-in zoom-in-95 duration-100">
          {options.map(option => <button key={option.id} onClick={() => toggleOption(option.id)} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 flex items-center justify-between group">
              <span className={selected.includes(option.id) ? 'text-blue-700 font-medium' : 'text-slate-700'}>
                {option.label}
              </span>
              {selected.includes(option.id) && <Check className="w-4 h-4 text-blue-600" />}
            </button>)}
          {selected.length > 0 && <div className="border-t border-slate-100 mt-1 pt-1">
              <button onClick={() => onChange([])} className="w-full text-left px-4 py-2 text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-50">
                Clear all filters
              </button>
            </div>}
        </div>}
    </div>;
}