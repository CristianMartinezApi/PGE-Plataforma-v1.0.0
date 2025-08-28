import React from 'react';
import { Building } from 'lucide-react';

export function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F4F6F8' }}>
      <div className="text-center">
        <div 
          className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center shadow-lg animate-pulse"
          style={{ backgroundColor: '#0056A6' }}
        >
          <Building className="w-10 h-10 text-white" />
        </div>
        <div className="space-y-2">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-4 rounded-full animate-spin mx-auto" style={{ borderTopColor: '#0056A6' }}></div>
          <h2 className="text-lg font-medium" style={{ color: '#333333' }}>
            Carregando Plataforma...
          </h2>
          <p className="text-gray-600">
            Aguarde enquanto preparamos tudo para você
          </p>
        </div>
      </div>
    </div>
  );
}