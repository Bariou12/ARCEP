"use client";

import { useEffect } from 'react';
import { useFooterWave } from '@/components/providers/FooterProvider';

interface FooterWaveColorProps {
    color: string;
}

export default function FooterWaveColor({ color }: FooterWaveColorProps) {
    const { setWaveColor } = useFooterWave();

    useEffect(() => {
        setWaveColor(color);
        // Optional: Reset to default on unmount if needed, but usually the next page will set its own color
        // return () => setWaveColor('#ffffff'); 
    }, [color, setWaveColor]);

    return null;
}
