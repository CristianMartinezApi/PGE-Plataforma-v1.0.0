import React from 'react';
import { 
  Star, 
  Clock, 
  Filter, 
  Bell, 
  User, 
  Heart,
  Folder,
  Tag,
  Activity,
  LogOut
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  category: string;
}

interface SidebarProps {
  tools: Tool[];
  favorites: string[];
  recentTools: string[];
  selectedCategory: string;
  user?: {
    name: string;
    email: string;
  };
  onToggleFavorite: (toolId: string) => void;
  onCategorySelect: (category: string) => void;
  onToolSelect: (toolId: string) => void;
  onLogout?: () => void;
}

export function Sidebar({ 
  tools, 
  favorites, 
  recentTools, 
  selectedCategory, 
  user,
  onToggleFavorite, 
  onCategorySelect,
  onToolSelect,
  onLogout 
}: SidebarProps) {
  const favoriteTools = tools.filter(tool => favorites.includes(tool.id));
  const recentToolsData = tools.filter(tool => recentTools.includes(tool.id)).slice(0, 5);
  
  const categories = [
    { id: 'all', name: 'Todas', count: tools.length },
    { id: 'análise', name: 'Análise', count: tools.filter(t => t.category === 'análise').length },
    { id: 'gestão', name: 'Gestão', count: tools.filter(t => t.category === 'gestão').length },
    { id: 'documentos', name: 'Documentos', count: tools.filter(t => t.category === 'documentos').length },
    { id: 'ia', name: 'Inteligência Artificial', count: tools.filter(t => t.category === 'ia').length },
    { id: 'jurídico', name: 'Jurídico', count: tools.filter(t => t.category === 'jurídico').length },
    { id: 'sistema', name: 'Sistema', count: tools.filter(t => t.category === 'sistema').length },
    { id: 'comunicação', name: 'Comunicação', count: tools.filter(t => t.category === 'comunicação').length },
    { id: 'dados', name: 'Dados', count: tools.filter(t => t.category === 'dados').length },
  ];

  const notifications = [
    { id: 1, title: 'Nova versão disponível', description: 'IA PGE foi atualizada', time: '2h' },
    { id: 2, title: 'Manutenção programada', description: 'Sistema Miner em manutenção', time: '1d' },
    { id: 3, title: 'Backup concluído', description: 'Base de dados atualizada', time: '2d' },
  ];

  return (
    <div className="w-80 bg-white border-r border-gray-200 h-full flex flex-col">
      <ScrollArea className="flex-1 p-4">
        {/* Perfil do Usuário */}
        {user && (
          <Card className="mb-6">
            <CardContent className="p-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback style={{ backgroundColor: '#0056A6', color: 'white' }}>
                        {user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate" style={{ color: '#333333' }}>
                        {user.name}
                      </p>
                      <p className="text-sm text-gray-600 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  <div className="px-2 py-2">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer">
                    <User className="w-4 h-4 mr-2" />
                    Meu Perfil
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="cursor-pointer text-red-600 focus:text-red-600"
                    onClick={onLogout}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>
        )}

        {/* Favoritos */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-base">
              <Heart className="w-4 h-4 mr-2" style={{ color: '#0056A6' }} />
              Favoritos
              <Badge variant="secondary" className="ml-auto">
                {favorites.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {favoriteTools.length > 0 ? (
              <div className="space-y-2">
                {favoriteTools.slice(0, 4).map((tool) => (
                  <div 
                    key={tool.id}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => onToolSelect(tool.id)}
                  >
                    <div style={{ color: '#0056A6' }}>
                      {React.cloneElement(tool.icon as React.ReactElement, { 
                        className: "w-4 h-4" 
                      })}
                    </div>
                    <span className="text-sm font-medium flex-1 truncate">
                      {tool.name}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-6 h-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(tool.id);
                      }}
                    >
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    </Button>
                  </div>
                ))}
                {favoriteTools.length > 4 && (
                  <p className="text-xs text-gray-500 text-center pt-2">
                    +{favoriteTools.length - 4} mais
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                Nenhuma ferramenta favoritada
              </p>
            )}
          </CardContent>
        </Card>

        {/* Ferramentas Recentes */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-base">
              <Clock className="w-4 h-4 mr-2" style={{ color: '#0056A6' }} />
              Recentes
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {recentToolsData.length > 0 ? (
              <div className="space-y-2">
                {recentToolsData.map((tool) => (
                  <div 
                    key={tool.id}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => onToolSelect(tool.id)}
                  >
                    <div style={{ color: '#0056A6' }}>
                      {React.cloneElement(tool.icon as React.ReactElement, { 
                        className: "w-4 h-4" 
                      })}
                    </div>
                    <span className="text-sm font-medium flex-1 truncate">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                Nenhuma ferramenta acessada
              </p>
            )}
          </CardContent>
        </Card>

        {/* Filtros por Categoria */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-base">
              <Filter className="w-4 h-4 mr-2" style={{ color: '#0056A6' }} />
              Categorias
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-1">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "ghost"}
                  className="w-full justify-between text-sm h-8"
                  onClick={() => onCategorySelect(category.id)}
                  style={{
                    backgroundColor: selectedCategory === category.id ? '#0056A6' : 'transparent',
                    color: selectedCategory === category.id ? 'white' : '#333333'
                  }}
                >
                  <span className="flex items-center">
                    <Tag className="w-3 h-3 mr-2" />
                    {category.name}
                  </span>
                  <Badge 
                    variant="secondary" 
                    className="text-xs"
                  >
                    {category.count}
                  </Badge>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Notificações */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-base">
              <Bell className="w-4 h-4 mr-2" style={{ color: '#0056A6' }} />
              Notificações
              <Badge variant="destructive" className="ml-auto">
                {notifications.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div key={notification.id} className="p-3 rounded-lg bg-gray-50">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-sm font-medium">{notification.title}</p>
                    <span className="text-xs text-gray-500">{notification.time}</span>
                  </div>
                  <p className="text-xs text-gray-600">{notification.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </ScrollArea>
    </div>
  );
}