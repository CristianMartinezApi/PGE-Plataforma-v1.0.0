import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

interface ToolCardProps {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  isFavorite: boolean;
  onClick: () => void;
  onToggleFavorite: (toolId: string) => void;
}

export function ToolCard({ 
  id, 
  name, 
  description, 
  icon, 
  isFavorite, 
  onClick, 
  onToggleFavorite 
}: ToolCardProps) {
  return (
    <Card className="h-full transition-all duration-200 hover:shadow-lg hover:scale-105 cursor-pointer group bg-white border border-gray-200 relative">
      {/* Botão de Favorito */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2 w-8 h-8 p-0 opacity-70 hover:opacity-100 z-10"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(id);
        }}
      >
        <Star 
          className={`w-4 h-4 transition-colors duration-200 ${
            isFavorite 
              ? 'fill-yellow-400 text-yellow-400' 
              : 'text-gray-400 hover:text-yellow-400'
          }`} 
        />
      </Button>

      <CardContent className="p-6 flex flex-col h-full" onClick={onClick}>
        {/* Ícone */}
        <div className="flex justify-center mb-4">
          <div 
            className="w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
            style={{ backgroundColor: '#F4F6F8' }}
          >
            <div style={{ color: '#0056A6' }}>
              {icon}
            </div>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 text-center">
          <h3 className="font-semibold mb-2" style={{ color: '#333333' }}>
            {name}
          </h3>
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {description}
          </p>
        </div>

        {/* Botão de Acesso */}
        <Button
          className="w-full group/button"
          style={{ 
            backgroundColor: '#0056A6',
            borderColor: '#0056A6'
          }}
        >
          <span className="mr-2">Acessar</span>
          <ArrowRight className="w-4 h-4 group-hover/button:translate-x-1 transition-transform duration-200" />
        </Button>
      </CardContent>
    </Card>
  );
}