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
      <button onClick={() => setIsOpen(!isOpen)} className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${selected.length > 0 ? 'bg-mint border-forest/25 text-forest-3' : 'bg-surface border-line text-fg hover:bg-surface-2'}`}>
        <Filter className="w-4 h-4" />
        {label}
        {selected.length > 0 && <span className="bg-forest text-white text-[10px] px-1.5 py-0.5 rounded-full min-w-[1.25rem]">
            {selected.length}
          </span>}
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && <div className="absolute right-0 mt-2 w-56 bg-surface rounded-lg shadow-lg border border-line z-20 py-1 animate-in fade-in zoom-in-95 duration-100">
          {options.map(option => <button key={option.id} onClick={() => toggleOption(option.id)} className="w-full text-left px-4 py-2 text-sm hover:bg-surface-2 flex items-center justify-between group">
              <span className={selected.includes(option.id) ? 'text-forest-3 font-medium' : 'text-fg'}>
                {option.label}
              </span>
              {selected.includes(option.id) && <Check className="w-4 h-4 text-forest-3" />}
            </button>)}
          {selected.length > 0 && <div className="border-t border-line mt-1 pt-1">
              <button onClick={() => onChange([])} className="w-full text-left px-4 py-2 text-xs text-fg-muted hover:text-fg hover:bg-surface-2">
                Clear all filters
              </button>
            </div>}
        </div>}
    </div>;
}