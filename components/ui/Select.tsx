import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: React.ReactNode;
}

const Select: React.FC<SelectProps> = ({ label, id, children, ...props }) => {
  return (
    <div>
      {label && <label htmlFor={id} className="block text-sm font-medium text-text-secondary mb-1">{label}</label>}
      <select
        id={id}
        className="w-full px-3 py-2 border border-gray-600 bg-dark-bg rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm text-light"
        {...props}
      >
        {children}
      </select>
    </div>
  );
};

export default Select;