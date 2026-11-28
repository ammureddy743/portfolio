import React from 'react';
import { ArrowRight } from 'lucide-react';

export const ErrorPreview: React.FC = () => (
  <a href="./not-found" className="error-preview figma-card flex flex-col items-center justify-center text-center">
    <span className="error-preview-number">404</span>
    <h2 className="text-xl font-bold text-white mt-1">Oops! Page not found</h2>
    <p className="text-xs text-zinc-500 mt-2">A little detour. Let’s get you back to the portfolio.</p>
    <span className="btn-orange inline-flex items-center gap-2 mt-5 text-xs">Go home <ArrowRight size={14}/></span>
  </a>
);
