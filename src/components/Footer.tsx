import React from 'react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-sm" style={{ color: '#333333' }}>
              © 2025 Procuradoria-Geral do Estado de Santa Catarina
            </p>
            <p className="text-xs text-gray-500">
              Todos os direitos reservados
            </p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-xs text-gray-500">
              Desenvolvido pela Equipe de Tecnologia da PGE-SC
            </p>
            <p className="text-xs text-gray-500">
              Versão 1.0.0
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}