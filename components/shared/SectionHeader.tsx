import React from 'react';

interface Props {
  title: string;
  subtitle?: string;
}

const SectionHeader: React.FC<Props> = ({ title, subtitle }) => {
  return (
    <div className="text-center md:text-right">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{title}</h1>
      {subtitle && <p className="text-slate-500 max-w-2xl">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;