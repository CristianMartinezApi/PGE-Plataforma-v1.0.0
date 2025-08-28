import React, { useState, useMemo, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { Header } from './components/Header';
import { ToolCard } from './components/ToolCard';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import { ToolLayout } from './components/ToolLayout';
import { MinerTool } from './components/tools/MinerTool';
import { IAPGETool } from './components/tools/IAPGETool';
import { DocumentsTool } from './components/tools/DocumentsTool';
import { 
  Search, 
  FileText, 
  Brain, 
  BarChart3, 
  Users, 
  Calendar, 
  Database, 
  Settings, 
  Shield,
  Gavel,
  BookOpen,
  MessageSquare,
  Menu
} from 'lucide-react';
import { Button } from './components/ui/button';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  category: string;
}

const tools: Tool[] = [
  {
    id: '1',
    name: 'Miner',
    description: 'Sistema de mineração de dados e análise de documentos jurídicos',
    icon: <Search className="w-8 h-8" />,
    category: 'análise'
  },
  {
    id: '2',
    name: 'Pautas',
    description: 'Gerenciamento de pautas e agenda institucional',
    icon: <Calendar className="w-8 h-8" />,
    category: 'gestão'
  },
  {
    id: '3',
    name: 'IA PGE',
    description: 'Assistente de inteligência artificial para consultas jurídicas',
    icon: <Brain className="w-8 h-8" />,
    category: 'ia'
  },
  {
    id: '4',
    name: 'Relatórios',
    description: 'Dashboard de relatórios e indicadores de performance',
    icon: <BarChart3 className="w-8 h-8" />,
    category: 'análise'
  },
  {
    id: '5',
    name: 'Gestão de Usuários',
    description: 'Administração de usuários e permissões do sistema',
    icon: <Users className="w-8 h-8" />,
    category: 'gestão'
  },
  {
    id: '6',
    name: 'Documentos',
    description: 'Repositório central de documentos e arquivos institucionais',
    icon: <FileText className="w-8 h-8" />,
    category: 'documentos'
  },
  {
    id: '7',
    name: 'Base de Dados',
    description: 'Acesso às bases de dados jurídicas e institucionais',
    icon: <Database className="w-8 h-8" />,
    category: 'dados'
  },
  {
    id: '8',
    name: 'Configurações',
    description: 'Configurações do sistema e personalização da plataforma',
    icon: <Settings className="w-8 h-8" />,
    category: 'sistema'
  },
  {
    id: '9',
    name: 'Segurança',
    description: 'Monitoramento de segurança e auditoria do sistema',
    icon: <Shield className="w-8 h-8" />,
    category: 'sistema'
  },
  {
    id: '10',
    name: 'Jurisprudência',
    description: 'Consulta e análise de jurisprudência e precedentes',
    icon: <Gavel className="w-8 h-8" />,
    category: 'jurídico'
  },
  {
    id: '11',
    name: 'Biblioteca Digital',
    description: 'Acervo digital de livros, artigos e publicações jurídicas',
    icon: <BookOpen className="w-8 h-8" />,
    category: 'documentos'
  },
  {
    id: '12',
    name: 'Comunicação',
    description: 'Sistema de comunicação interna e notificações',
    icon: <MessageSquare className="w-8 h-8" />,
    category: 'comunicação'
  }
];

export default function App() {
  // Estados de autenticação
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  // Estados da plataforma
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState<string[]>(['1', '3', '6']); // IDs das ferramentas favoritas
  const [recentTools, setRecentTools] = useState<string[]>(['3', '1', '4', '2']); // IDs das ferramentas recentes
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'dashboard' | 'tool'>('dashboard');
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);

  // Verificar sessão existente no carregamento
  useEffect(() => {
    const checkExistingSession = () => {
      try {
        const savedUser = localStorage.getItem('pge-user');
        const savedAuth = localStorage.getItem('pge-authenticated');
        
        if (savedUser && savedAuth === 'true') {
          const userData = JSON.parse(savedUser);
          setUser(userData);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Erro ao verificar sessão:', error);
        // Limpar dados corrompidos
        localStorage.removeItem('pge-user');
        localStorage.removeItem('pge-authenticated');
      } finally {
        setIsInitializing(false);
      }
    };

    // Simular pequeno delay para carregar dados
    setTimeout(checkExistingSession, 1000);
  }, []);

  // Função de login
  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    setLoginError('');

    try {
      // Simulação de autenticação (substituir por integração real)
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simula delay da API

      // Validação simples para demonstração
      if (email.includes('@pge.sc.gov.br') && password.length >= 6) {
        const userName = email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase());
        
        const userData = {
          name: userName,
          email: email
        };
        
        setUser(userData);
        setIsAuthenticated(true);
        setLoginError('');
        
        // Salvar sessão no localStorage
        localStorage.setItem('pge-user', JSON.stringify(userData));
        localStorage.setItem('pge-authenticated', 'true');
      } else {
        setLoginError('Credenciais inválidas. Verifique seu email institucional e senha.');
      }
    } catch (error) {
      setLoginError('Erro no servidor. Tente novamente mais tarde.');
    } finally {
      setIsLoading(false);
    }
  };

  // Função de logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentView('dashboard');
    setSelectedTool(null);
    setSearchTerm('');
    setSelectedCategory('all');
    
    // Limpar sessão do localStorage
    localStorage.removeItem('pge-user');
    localStorage.removeItem('pge-authenticated');
  };

  const filteredTools = useMemo(() => {
    let filtered = tools;
    
    // Filtro por categoria
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(tool => tool.category === selectedCategory);
    }
    
    // Filtro por busca
    if (searchTerm) {
      filtered = filtered.filter(tool =>
        tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  }, [searchTerm, selectedCategory]);

  const handleToolClick = (toolId: string) => {
    const tool = tools.find(t => t.id === toolId);
    if (tool) {
      // Adicionar à lista de recentes
      setRecentTools(prev => {
        const newRecents = [toolId, ...prev.filter(id => id !== toolId)];
        return newRecents.slice(0, 10); // Manter apenas os 10 mais recentes
      });
      
      setSelectedTool(tool);
      setCurrentView('tool');
    }
  };

  const handleToggleFavorite = (toolId: string) => {
    setFavorites(prev => 
      prev.includes(toolId) 
        ? prev.filter(id => id !== toolId)
        : [...prev, toolId]
    );
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  const handleSidebarToolSelect = (toolId: string) => {
    handleToolClick(toolId);
    setSidebarOpen(false); // Fechar sidebar no mobile
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedTool(null);
  };

  const handleHomeClick = () => {
    setCurrentView('dashboard');
    setSelectedTool(null);
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const renderToolContent = () => {
    if (!selectedTool) return null;

    const toolProps = {
      onBack: handleBackToDashboard,
      onHome: handleHomeClick
    };

    switch (selectedTool.id) {
      case '1': // Miner
        return (
          <ToolLayout
            toolName={selectedTool.name}
            toolDescription={selectedTool.description}
            icon={selectedTool.icon}
            onBack={handleBackToDashboard}
            onHome={handleHomeClick}
          >
            <MinerTool {...toolProps} />
          </ToolLayout>
        );
      case '3': // IA PGE
        return (
          <ToolLayout
            toolName={selectedTool.name}
            toolDescription={selectedTool.description}
            icon={selectedTool.icon}
            onBack={handleBackToDashboard}
            onHome={handleHomeClick}
          >
            <IAPGETool {...toolProps} />
          </ToolLayout>
        );
      case '6': // Documentos
        return (
          <ToolLayout
            toolName={selectedTool.name}
            toolDescription={selectedTool.description}
            icon={selectedTool.icon}
            onBack={handleBackToDashboard}
            onHome={handleHomeClick}
          >
            <DocumentsTool {...toolProps} />
          </ToolLayout>
        );
      default:
        return (
          <ToolLayout
            toolName={selectedTool.name}
            toolDescription={selectedTool.description}
            icon={selectedTool.icon}
            onBack={handleBackToDashboard}
            onHome={handleHomeClick}
          >
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#F4F6F8' }}>
                <div style={{ color: '#0056A6' }}>
                  {selectedTool.icon}
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">Ferramenta em Desenvolvimento</h3>
              <p className="text-gray-600 mb-4">
                Esta ferramenta está sendo desenvolvida e estará disponível em breve.
              </p>
              <Button onClick={handleBackToDashboard} style={{ backgroundColor: '#0056A6' }}>
                Voltar ao Dashboard
              </Button>
            </div>
          </ToolLayout>
        );
    }
  };

  // Mostra tela de carregamento inicial
  if (isInitializing) {
    return <LoadingScreen />;
  }

  // Se não está autenticado, mostra tela de login
  if (!isAuthenticated) {
    return (
      <LoginScreen 
        onLogin={handleLogin}
        isLoading={isLoading}
        error={loginError}
      />
    );
  }

  // Se está na visualização de ferramenta, renderiza o conteúdo da ferramenta
  if (currentView === 'tool') {
    return renderToolContent();
  }

  // Renderiza a plataforma principal
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F4F6F8' }}>
      {/* Header */}
      <Header 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <div className="flex flex-1">
        {/* Sidebar - Desktop */}
        <div className="hidden lg:block">
          <Sidebar
            tools={tools}
            favorites={favorites}
            recentTools={recentTools}
            selectedCategory={selectedCategory}
            user={user}
            onToggleFavorite={handleToggleFavorite}
            onCategorySelect={handleCategorySelect}
            onToolSelect={handleSidebarToolSelect}
            onLogout={handleLogout}
          />
        </div>

        {/* Sidebar - Mobile (Overlay) */}
        {sidebarOpen && (
          <>
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="fixed left-0 top-0 h-full z-50 lg:hidden">
              <Sidebar
                tools={tools}
                favorites={favorites}
                recentTools={recentTools}
                selectedCategory={selectedCategory}
                user={user}
                onToggleFavorite={handleToggleFavorite}
                onCategorySelect={handleCategorySelect}
                onToolSelect={handleSidebarToolSelect}
                onLogout={handleLogout}
              />
            </div>
          </>
        )}

        {/* Conteúdo Principal */}
        <main className="flex-1 p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Botão Mobile Menu e Título */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex-1">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="lg:hidden"
                    onClick={() => setSidebarOpen(true)}
                  >
                    <Menu className="w-4 h-4" />
                  </Button>
                  <div>
                    <h2 className="text-2xl font-semibold mb-2" style={{ color: '#333333' }}>
                      Ferramentas Disponíveis
                    </h2>
                    <p className="text-gray-600">
                      Selecione uma ferramenta para acessar suas funcionalidades
                    </p>
                  </div>
                </div>
                {(searchTerm || selectedCategory !== 'all') && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {searchTerm && (
                      <div className="flex items-center bg-white rounded-full px-3 py-1 text-sm border">
                        <span className="text-gray-600">Busca: </span>
                        <span className="font-medium ml-1">{searchTerm}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-4 h-4 p-0 ml-2"
                          onClick={() => setSearchTerm('')}
                        >
                          ×
                        </Button>
                      </div>
                    )}
                    {selectedCategory !== 'all' && (
                      <div className="flex items-center bg-white rounded-full px-3 py-1 text-sm border">
                        <span className="text-gray-600">Categoria: </span>
                        <span className="font-medium ml-1 capitalize">{selectedCategory}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-4 h-4 p-0 ml-2"
                          onClick={() => setSelectedCategory('all')}
                        >
                          ×
                        </Button>
                      </div>
                    )}
                    <p className="text-sm text-gray-500 flex items-center">
                      {filteredTools.length} resultado(s) encontrado(s)
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Grid de Ferramentas */}
            {filteredTools.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    id={tool.id}
                    name={tool.name}
                    description={tool.description}
                    icon={tool.icon}
                    isFavorite={favorites.includes(tool.id)}
                    onClick={() => handleToolClick(tool.id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Search className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Nenhuma ferramenta encontrada
                </h3>
                <p className="text-gray-500 mb-4">
                  Tente ajustar sua busca ou limpe os filtros para ver todas as ferramentas
                </p>
                <div className="flex justify-center space-x-2">
                  {searchTerm && (
                    <Button
                      variant="outline"
                      onClick={() => setSearchTerm('')}
                    >
                      Limpar busca
                    </Button>
                  )}
                  {selectedCategory !== 'all' && (
                    <Button
                      variant="outline"
                      onClick={() => setSelectedCategory('all')}
                    >
                      Mostrar todas as categorias
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}