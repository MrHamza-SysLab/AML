/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SimulationGame from './components/SimulationGame';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 font-sans select-none antialiased text-slate-800">
      <div className="min-h-screen w-full flex items-center justify-center px-3 py-4 md:px-6">
        <SimulationGame />
      </div>
    </div>
  );
}

