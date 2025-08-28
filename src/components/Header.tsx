import React from 'react';
import { Search } from 'lucide-react';
import { Input } from './ui/input';

// Importando o brasão
import LogoPge from '../img/Apenas-brasao.png';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function Header({ searchTerm, onSearchChange }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo e Título */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-14 flex items-center justify-center">
              <img
                src={LogoPge}
                alt="Logo PGE"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-xl font-semibold" style={{ color: '#333333' }}>
                PGE - Plataforma
              </h1>
              <p className="text-sm text-gray-600">
                Procuradoria-Geral do Estado de Santa Catarina
              </p>
            </div>
          </div>

          {/* Campo de Busca */}
          <div className="flex-1 max-w-2xl ml-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Buscar ferramentas..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                style={{ backgroundColor: '#F4F6F8' }}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
