
import React from 'react';
import { BaseThemeProps } from './BaseThemeProps';
import ElegantGold from './ElegantGold';
import GardenRomance from './GardenRomance';

type ThemeComponent = React.FC<BaseThemeProps>;

export const themeRegistry: Record<string, ThemeComponent> = {
    '1': ElegantGold,       // "Elegant Gold" from mockData/DB
    '2': GardenRomance,     // "Garden Romance" from mockData/DB
    // Default fallback
    'default': ElegantGold
};

export const getThemeComponent = (themeId: string): ThemeComponent => {
    return themeRegistry[themeId] || themeRegistry['default'];
};
