import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Eye, EyeOff, Shield, AlertCircle } from 'lucide-react';
import { Checkbox } from './ui/checkbox';

// Importando o brasão da PGE
import LogoPge from '../img/Apenas-brasao.png';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  isLoading?: boolean;
  error?: string;
}

export function LoginScreen({ onLogin, isLoading = false, error }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberEmail, setRememberEmail] = useState(false);
  const [formErrors, setFormErrors] = useState<{ email?: string; password?: string }>({});

  // Carregar email salvo se existir
  React.useEffect(() => {
    const savedEmail = localStorage.getItem('pge-remember-email');
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberEmail(true);
    }
  }, []);

  const validateForm = () => {
    const errors: { email?: string; password?: string } = {};
    
    if (!email) {
      errors.email = 'Email é obrigatório';
    } else if (!email.includes('@')) {
      errors.email = 'Digite um email válido';
    }
    
    if (!password) {
      errors.password = 'Senha é obrigatória';
    } else if (password.length < 6) {
      errors.password = 'A senha deve ter pelo menos 6 caracteres';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Salvar email se marcado para lembrar
      if (rememberEmail) {
        localStorage.setItem('pge-remember-email', email);
      } else {
        localStorage.removeItem('pge-remember-email');
      }
      
      onLogin(email, password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#F4F6F8' }}>
      <div className="w-full max-w-md">
        {/* Logo/Header da PGE */}
        <div className="text-center mb-8">
          <div className="w-20 h-24 mx-auto mb-4 flex items-center justify-center">
            <img 
              src={LogoPge} 
              alt="Logo PGE" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-2xl font-semibold mb-2" style={{ color: '#333333' }}>
            PGE - Plataforma
          </h1>
          <p className="text-gray-600">
            Procuradoria-Geral do Estado de Santa Catarina
          </p>
        </div>

        {/* Card de Login */}
        <Card className="shadow-lg border-0">
          <CardHeader className="text-center pb-4">
            <CardTitle className="flex items-center justify-center gap-2" style={{ color: '#333333' }}>
              <Shield className="w-5 h-5" style={{ color: '#0056A6' }} />
              Acesso Institucional
            </CardTitle>
            <CardDescription>
              Entre com suas credenciais institucionais para acessar a plataforma
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert className="mb-4 border-red-200 bg-red-50">
                <AlertCircle className="w-4 h-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Institucional</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu.email@pge.sc.gov.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={formErrors.email ? 'border-red-300 focus:border-red-500' : ''}
                  disabled={isLoading}
                />
                {formErrors.email && (
                  <p className="text-sm text-red-600">{formErrors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`pr-10 ${formErrors.password ? 'border-red-300 focus:border-red-500' : ''}`}
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </Button>
                </div>
                {formErrors.password && (
                  <p className="text-sm text-red-600">{formErrors.password}</p>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberEmail}
                  onCheckedChange={(checked) => setRememberEmail(checked as boolean)}
                />
                <Label 
                  htmlFor="remember" 
                  className="text-sm text-gray-600 cursor-pointer"
                >
                  Lembrar meu email
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full text-white hover:opacity-90"
                style={{ backgroundColor: '#0056A6' }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Entrando...
                  </div>
                ) : (
                  'Entrar na Plataforma'
                )}
              </Button>
            </form>

            {/* Informações adicionais */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="text-center space-y-2">
                <p className="text-sm text-gray-600">
                  Problemas para acessar?
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <Button
                    variant="link"
                    size="sm"
                    className="text-sm h-auto p-0"
                    style={{ color: '#0056A6' }}
                  >
                    Esqueci minha senha
                  </Button>
                  <span className="hidden sm:inline text-gray-400">•</span>
                  <Button
                    variant="link"
                    size="sm"
                    className="text-sm h-auto p-0"
                    style={{ color: '#0056A6' }}
                  >
                    Suporte técnico
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            © 2024 Procuradoria-Geral do Estado de Santa Catarina
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Sistema seguro e protegido
          </p>
        </div>
      </div>
    </div>
  );
}
