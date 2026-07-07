const fs = require('fs');
const path = require('path');

function prepend(file, text) {
  const p = path.join(__dirname, 'src', file);
  if (fs.existsSync(p)) {
    let content = fs.readFileSync(p, 'utf8');
    fs.writeFileSync(p, text + '\n' + content);
  }
}

prepend('components/comparison/VehicleSlot.tsx', "import { useMemo, useCallback } from 'react';");
prepend('components/dashboard/HeroMetrics.tsx', "import { useMemo } from 'react';");
prepend('components/dashboard/SpikeRadar.tsx', "import { useState } from 'react';");
prepend('components/features/BreakevenInsight.tsx', "import { useState, useMemo } from 'react';");
prepend('components/features/ExportButton.tsx', "import { useState } from 'react';");
prepend('components/features/OnboardingModal.tsx', "import { useState } from 'react';");
prepend('components/layout/ControlPanel.tsx', "import { useState, useEffect } from 'react';");
prepend('components/ui/Tooltip.tsx', "import React, { useState, useRef, useCallback, useId } from 'react';");

// Replace map(m => ...) with map((m: string) => ...)
function replaceInFile(file, regex, replacement) {
  const p = path.join(__dirname, 'src', file);
  if (fs.existsSync(p)) {
    let content = fs.readFileSync(p, 'utf8');
    content = content.replace(regex, replacement);
    fs.writeFileSync(p, content);
  }
}

replaceInFile('components/comparison/VehicleSlot.tsx', /makes.map\(\(make\)/g, "makes.map((make: string)");
replaceInFile('components/comparison/VehicleSlot.tsx', /models.map\(\(model\)/g, "models.map((model: string)");
replaceInFile('components/comparison/VehicleSlot.tsx', /years.map\(\(year\)/g, "years.map((year: number)");

replaceInFile('components/layout/ControlPanel.tsx', /makes.map\(\(m\)/g, "makes.map((m: string)");
replaceInFile('components/layout/ControlPanel.tsx', /availableModels.map\(\(m\)/g, "availableModels.map((m: string)");
replaceInFile('components/layout/ControlPanel.tsx', /availableYears.map\(\(y\)/g, "availableYears.map((y: number)");

replaceInFile('components/dashboard/CostChart.tsx', /content={memoizedTooltip}/, "content={memoizedTooltip as any}");
replaceInFile('components/dashboard/CostTable.tsx', /function ColumnHeader[\s\S]*?}\s*\n/g, "");

replaceInFile('App.tsx', /import React from 'react';\n/, "");
replaceInFile('App.tsx', /import Header from '\.\/components\/layout\/Header';/, "import { Header } from './components/layout/Header';");
replaceInFile('App.tsx', /import DataCanvas from '\.\/components\/dashboard\/DataCanvas';/, "import { DataCanvas } from './components/dashboard/DataCanvas';");

console.log("Done");
