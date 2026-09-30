import type React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'element-stage': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { kind?: string; mini?: string };
    }
  }
}
export {};
