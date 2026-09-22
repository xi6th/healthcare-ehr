'use client'

import React, { useEffect, useState, useRef } from 'react';
import { ArrowUpDown, Check, ChevronDown } from 'lucide-react';
interface SortOption {
  id: string;
  label: string;
}
interface SortDropdownProps {
  options: SortOption[];
  selected: string;
  onChange: (selected: string) => void;
  label?: string;
}
export function SortDropdown({
  options,
  selected,
  onChange,
  label = 'Sort'
}: SortDropdownProps) {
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
  const handleSelect = (id: string) => {
    onChange(id);
    setIsOpen(false);
  };
  const selectedLabel = options.find(o => o.id === selected)?.label;
  return <div className="relative" ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors">
        <ArrowUpDown className="w-4 h-4" />
        {label}: <span className="text-slate-900">{selectedLabel}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-100 z-20 py-1 animate-in fade-in zoom-in-95 duration-100">
          {options.map(option => <button key={option.id} onClick={() => handleSelect(option.id)} className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 flex items-center justify-between">
              <span className={selected === option.id ? 'text-blue-700 font-medium' : 'text-slate-700'}>
                {option.label}
              </span>
              {selected === option.id && <Check className="w-4 h-4 text-blue-600" />}
            </button>)}
        </div>}
    </div>;
}