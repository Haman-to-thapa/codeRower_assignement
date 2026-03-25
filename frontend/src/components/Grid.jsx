import React from 'react';

const Grid = ({ matrix }) => {
  if (!matrix || matrix.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-inner bg-slate-50 p-4">
      <div 
        className="grid gap-2" 
        style={{ gridTemplateColumns: `repeat(${matrix[0].length}, minmax(40px, 1fr))` }}
      >
        {matrix.flat().map((cell, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center p-3 h-12 bg-white rounded-lg border border-slate-200 text-sm font-medium text-slate-700 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            {cell}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Grid;
