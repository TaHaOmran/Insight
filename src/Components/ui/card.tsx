// src/components/ui/card.tsx
import React from 'react';

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return <>
        <div className={`rounded-xl bg-white shadow-2xl p-4 ${className}`}>
            {children}
        </div>
    </>
}
