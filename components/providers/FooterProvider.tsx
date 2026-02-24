"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface FooterContextType {
    waveColor: string;
    setWaveColor: (color: string) => void;
}

const FooterContext = createContext<FooterContextType | undefined>(undefined);

export function FooterProvider({ children }: { children: ReactNode }) {
    const [waveColor, setWaveColor] = useState<string>('#ffffff'); // Default to white

    return (
        <FooterContext.Provider value={{ waveColor, setWaveColor }}>
            {children}
        </FooterContext.Provider>
    );
}

export function useFooterWave() {
    const context = useContext(FooterContext);
    if (context === undefined) {
        throw new Error('useFooterWave must be used within a FooterProvider');
    }
    return context;
}
