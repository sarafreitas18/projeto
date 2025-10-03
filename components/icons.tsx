
import React from 'react';

export const LeafIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 20A7 7 0 0 1 4 13V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    <path d="M15.21 15.21A7 7 0 0 1 10 17H5" />
    <path d="M13 8V2.5A1.5 1.5 0 0 1 14.5 1h0A1.5 1.5 0 0 1 16 2.5V8" />
    <path d="M18 8V4.5A1.5 1.5 0 0 1 19.5 3h0A1.5 1.5 0 0 1 21 4.5V8" />
  </svg>
);

export const StoreIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 7.5 4 4-4 4" />
    <path d="M16.5 11.5H4" />
    <path d="M20 19.5c0 .8-.7 1.5-1.5 1.5h-13C4.7 21 4 20.3 4 19.5v-15C4 3.7 4.7 3 5.5 3h13c.8 0 1.5.7 1.5 1.5v2.3" />
  </svg>
);

export const UsersIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.75.75V9.75h4.5a.75.75 0 010 1.5H9.75V15.75a.75.75 0 01-1.5 0V11.25H3.75a.75.75 0 010-1.5H8.25V5.25A.75.75 0 019 4.5z" clipRule="evenodd" />
        <path d="M13.26 3.163a.75.75 0 01.474.999l-.837 2.156a.75.75 0 01-1.44-.56l.837-2.156a.75.75 0 01.966-.439zM19.837 7.844a.75.75 0 01.228 1.03l-1.539 2.052a.75.75 0 01-1.257-.944l1.539-2.052a.75.75 0 011.029-.086zM21.75 12a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zM19.837 16.156a.75.75 0 011.029.086l1.539 2.052a.75.75 0 01-1.257.944l-1.539-2.052a.75.75 0 01.228-1.03zM13.26 20.837a.75.75 0 01.966.439l.837 2.156a.75.75 0 01-1.44.56l-.837-2.156a.75.75 0 01.474-.999z" />
    </svg>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);
