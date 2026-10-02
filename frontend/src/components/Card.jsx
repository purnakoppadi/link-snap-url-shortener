import React from "react";

const Card = ({ title, desc, icon }) => {
  return (
    <div className="group h-full bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-card hover:border-indigo-100 transition-all duration-300 flex flex-col">
      <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
        {icon || (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        )}
      </div>
      <h3 className="text-xl font-semibold text-slate-800 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm flex-grow">{desc}</p>
    </div>
  );
};

export default Card;
