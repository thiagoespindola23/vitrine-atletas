'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  User, 
  Video, 
  Trophy, 
  Target, 
  Apple, 
  Brain, 
  ShoppingCart, 
  Star, 
  Play, 
  Upload, 
  Share2, 
  Medal,
  Users,
  Crown,
  CheckCircle,
  Menu,
  X,
  Home,
  UserCircle,
  Dumbbell,
  Utensils,
  CreditCard
} from 'lucide-react'

export default function VitrinePro() {
  const [currentView, setCurrentView] = useState('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userProfile, setUserProfile] = useState({
    name: '',
    age: '',
    position: '',
    bio: '',
    videos: []
  })

  // Definindo a ordem correta das páginas
  const navigationOrder = [
    { key: 'home', label: 'Início', icon: Home, requiresLogin: false },
    { key: 'profile', label: 'Perfil', icon: UserCircle, requiresLogin: true },
    { key: 'workouts', label: 'Treinos', icon: Dumbbell, requiresLogin: true },
    { key: 'nutrition', label: 'Nutrição', icon: Utensils, requiresLogin: true },
    { key: 'mentality', label: 'Mentalidade', icon: Brain, requiresLogin: true },
    { key: 'marketplace', label: 'Loja', icon: ShoppingCart, requiresLogin: true },
    { key: 'plans', label: 'Planos', icon: CreditCard, requiresLogin: false }
  ]

  const plans = [
    {
      name: 'Free',
      price: '€0',
      period: '/mês',
      features: ['Perfil básico', 'Visualização limitada', 'Sem vídeos'],
      color: 'bg-gray-100',
      textColor: 'text-gray-600',
      buttonColor: 'bg-gray-500'
    },
    {
      name: 'Starter',
      price: '€5',
      period: '/mês',
      features: ['Perfil completo', 'Até 3 vídeos', 'Link compartilhável', 'Treinos básicos'],
      color: 'bg-vitrine-light-blue/10',
      textColor: 'text-vitrine-blue',
      buttonColor: 'bg-vitrine-blue'
    },
    {
      name: 'Pro',
      price: '€19',
      period: '/mês',
      features: ['Vídeos ilimitados', 'Perfil em destaque', 'Estatísticas avançadas', 'Acesso completo'],
      color: 'bg-vitrine-gold/10',
      textColor: 'text-vitrine-gold',
      buttonColor: 'bg-vitrine-gold',
      popular: true
    },
    {
      name: 'Escolinha',
      price: '€99',
      period: '/mês',
      features: ['Até 30 atletas', 'Dashboard completo', 'Relatórios', 'Suporte prioritário'],
      color: 'bg-vitrine-dark-blue/10',
      textColor: 'text-vitrine-dark-blue',
      buttonColor: 'bg-vitrine-dark-blue'
    }
  ]

  const workouts = [
    {
      position: 'Atacante',
      title: 'Finalização e Velocidade',
      duration: '45 min',
      exercises: ['Chutes ao gol', 'Sprints', 'Dribles em velocidade'],
      difficulty: 'Intermediário'
    },
    {
      position: 'Meio-campo',
      title: 'Passe e Visão de Jogo',
      duration: '50 min',
      exercises: ['Passes curtos e longos', 'Controle de bola', 'Posicionamento'],
      difficulty: 'Avançado'
    },
    {
      position: 'Defensor',
      title: 'Marcação e Cabeceio',
      duration: '40 min',
      exercises: ['Desarmes', 'Cabeceios', 'Posicionamento defensivo'],
      difficulty: 'Básico'
    },
    {
      position: 'Goleiro',
      title: 'Reflexos e Posicionamento',
      duration: '35 min',
      exercises: ['Defesas', 'Saída de gol', 'Distribuição'],
      difficulty: 'Intermediário'
    }
  ]

  const nutritionPlans = [
    {
      title: 'Pré-Treino',
      time: '1-2h antes',
      foods: ['Banana com aveia', 'Pão integral com mel', 'Água de coco'],
      calories: '300-400 kcal'
    },
    {
      title: 'Pós-Treino',
      time: '30min após',
      foods: ['Whey protein', 'Frutas vermelhas', 'Água'],
      calories: '200-300 kcal'
    },
    {
      title: 'Almoço do Atleta',
      time: '12h-14h',
      foods: ['Arroz integral', 'Frango grelhado', 'Salada verde', 'Feijão'],
      calories: '600-800 kcal'
    }
  ]

  const mentalityVideos = [
    {
      title: 'Confiança em Campo',
      duration: '8 min',
      description: 'Como manter a confiança durante os jogos',
      thumbnail: '🧠'
    },
    {
      title: 'Foco e Concentração',
      duration: '6 min',
      description: 'Técnicas para manter o foco durante 90 minutos',
      thumbnail: '🎯'
    },
    {
      title: 'Lidando com Pressão',
      duration: '10 min',
      description: 'Como transformar pressão em motivação',
      thumbnail: '💪'
    }
  ]

  const marketplaceItems = [
    {
      name: 'Chuteira Nike Mercurial',
      price: '€89,99',
      image: '👟',
      category: 'Chuteiras',
      rating: 4.8
    },
    {
      name: 'Whey Protein 1kg',
      price: '€34,99',
      image: '🥤',
      category: 'Suplementos',
      rating: 4.9
    },
    {
      name: 'Uniforme Completo',
      price: '€45,99',
      image: '👕',
      category: 'Uniformes',
      rating: 4.7
    },
    {
      name: 'Bola Oficial FIFA',
      price: '€29,99',
      image: '⚽',
      category: 'Equipamentos',
      rating: 4.6
    }
  ]

  // Função para navegar entre páginas
  const navigateTo = (view: string) => {
    setCurrentView(view)
    setMobileMenuOpen(false)
  }

  // Função para fazer login (simulado)
  const handleLogin = () => {
    setIsLoggedIn(true)
    navigateTo('profile')
  }

  // Função para fazer logout
  const handleLogout = () => {
    setIsLoggedIn(false)
    navigateTo('home')
  }

  const renderHeader = () => (
    <header className="bg-vitrine-blue shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <img 
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/dfef43cd-2b4b-4b0d-9c08-feb2f9c6c6c0.png" 
              alt="Vitrine Pro Logo" 
              className="h-10 w-auto cursor-pointer"
              onClick={() => navigateTo('home')}
            />
            <h1 
              className="text-xl font-bold text-white cursor-pointer hover:text-vitrine-gold transition-colors"
              onClick={() => navigateTo('home')}
            >
              Vitrine Pro
            </h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navigationOrder.map((nav) => {
              const IconComponent = nav.icon
              if (nav.requiresLogin && !isLoggedIn) return null
              
              return (
                <button 
                  key={nav.key}
                  onClick={() => navigateTo(nav.key)}
                  className={`flex items-center space-x-2 text-white hover:text-vitrine-gold transition-colors px-3 py-2 rounded-md ${
                    currentView === nav.key ? 'text-vitrine-gold bg-vitrine-gold/10' : ''
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  <span>{nav.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {!isLoggedIn ? (
              <>
                <Button 
                  variant="ghost" 
                  className="text-white hover:text-vitrine-gold hover:bg-vitrine-gold/10"
                  onClick={() => navigateTo('login')}
                >
                  Entrar
                </Button>
                <Button 
                  className="bg-vitrine-gold text-vitrine-dark-blue hover:bg-vitrine-gold/90"
                  onClick={() => navigateTo('register')}
                >
                  Cadastrar
                </Button>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <span className="text-white text-sm">
                  Olá, {userProfile.name || 'Atleta'}!
                </span>
                <Button 
                  variant="ghost" 
                  className="text-white hover:text-vitrine-gold hover:bg-vitrine-gold/10"
                  onClick={handleLogout}
                >
                  Sair
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              className="text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-vitrine-dark-blue border-t border-vitrine-gold/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationOrder.map((nav) => {
                const IconComponent = nav.icon
                if (nav.requiresLogin && !isLoggedIn) return null
                
                return (
                  <button 
                    key={nav.key}
                    onClick={() => navigateTo(nav.key)}
                    className={`flex items-center space-x-3 w-full text-left px-3 py-2 text-white hover:text-vitrine-gold hover:bg-vitrine-gold/10 rounded-md transition-colors ${
                      currentView === nav.key ? 'text-vitrine-gold bg-vitrine-gold/10' : ''
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span>{nav.label}</span>
                  </button>
                )
              })}
              
              <div className="border-t border-vitrine-gold/20 pt-2 mt-2">
                {!isLoggedIn ? (
                  <>
                    <button 
                      onClick={() => navigateTo('login')}
                      className="flex items-center space-x-3 w-full text-left px-3 py-2 text-white hover:text-vitrine-gold hover:bg-vitrine-gold/10 rounded-md transition-colors"
                    >
                      <User className="h-4 w-4" />
                      <span>Entrar</span>
                    </button>
                    <button 
                      onClick={() => navigateTo('register')}
                      className="flex items-center space-x-3 w-full text-left px-3 py-2 text-white hover:text-vitrine-gold hover:bg-vitrine-gold/10 rounded-md transition-colors"
                    >
                      <UserCircle className="h-4 w-4" />
                      <span>Cadastrar</span>
                    </button>
                  </>
                ) : (
                  <>
                    <div className="px-3 py-2 text-vitrine-gold text-sm">
                      Olá, {userProfile.name || 'Atleta'}!
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="flex items-center space-x-3 w-full text-left px-3 py-2 text-white hover:text-vitrine-gold hover:bg-vitrine-gold/10 rounded-md transition-colors"
                    >
                      <X className="h-4 w-4" />
                      <span>Sair</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )

  const renderHome = () => (
    <div className="min-h-screen bg-gradient-to-br from-vitrine-blue via-vitrine-light-blue to-vitrine-blue">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Sua <span className="text-vitrine-gold">Vitrine Digital</span> no Futebol
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Conecte-se com clubes, empresários e escolinhas. Mostre seu talento para o mundo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-vitrine-gold text-vitrine-dark-blue hover:bg-vitrine-gold/90 text-lg px-8 py-3"
              onClick={() => navigateTo('register')}
            >
              Começar Agora
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-vitrine-blue text-lg px-8 py-3"
              onClick={() => navigateTo('plans')}
            >
              Ver Planos
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-vitrine-dark-blue">
            Tudo que você precisa para se destacar
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-vitrine-blue/20 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => isLoggedIn ? navigateTo('profile') : navigateTo('register')}>
              <CardHeader>
                <User className="h-12 w-12 mx-auto text-vitrine-blue mb-4" />
                <CardTitle className="text-vitrine-dark-blue">Perfil Digital</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Crie seu perfil completo com vídeos, estatísticas e informações pessoais</p>
              </CardContent>
            </Card>

            <Card className="text-center border-vitrine-blue/20 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => isLoggedIn ? navigateTo('workouts') : navigateTo('register')}>
              <CardHeader>
                <Target className="h-12 w-12 mx-auto text-vitrine-gold mb-4" />
                <CardTitle className="text-vitrine-dark-blue">Treinos Personalizados</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Acesse treinos específicos para sua posição e nível de habilidade</p>
              </CardContent>
            </Card>

            <Card className="text-center border-vitrine-blue/20 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => isLoggedIn ? navigateTo('nutrition') : navigateTo('register')}>
              <CardHeader>
                <Apple className="h-12 w-12 mx-auto text-vitrine-blue mb-4" />
                <CardTitle className="text-vitrine-dark-blue">Nutrição Esportiva</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Planos alimentares desenvolvidos para atletas de futebol</p>
              </CardContent>
            </Card>

            <Card className="text-center border-vitrine-blue/20 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => isLoggedIn ? navigateTo('marketplace') : navigateTo('register')}>
              <CardHeader>
                <ShoppingCart className="h-12 w-12 mx-auto text-vitrine-gold mb-4" />
                <CardTitle className="text-vitrine-dark-blue">Marketplace</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Encontre os melhores equipamentos e suplementos para seu desempenho</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-vitrine-blue text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-vitrine-gold mb-2">500+</div>
              <div className="text-xl">Atletas Cadastrados</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-vitrine-gold mb-2">50+</div>
              <div className="text-xl">Clubes Parceiros</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-vitrine-gold mb-2">1000+</div>
              <div className="text-xl">Conexões Realizadas</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )

  const renderLogin = () => (
    <div className="min-h-screen bg-gradient-to-br from-vitrine-blue to-vitrine-light-blue flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-vitrine-dark-blue">Entrar no Vitrine Pro</CardTitle>
          <CardDescription>Acesse sua conta de atleta</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="seu@email.com" />
          </div>
          <div>
            <Label htmlFor="password">Senha</Label>
            <Input id="password" type="password" placeholder="••••••••" />
          </div>
          <Button 
            className="w-full bg-vitrine-blue hover:bg-vitrine-dark-blue" 
            onClick={handleLogin}
          >
            Entrar
          </Button>
          <div className="text-center">
            <Button 
              variant="link" 
              className="text-vitrine-blue"
              onClick={() => navigateTo('register')}
            >
              Não tem conta? Cadastre-se
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderRegister = () => (
    <div className="min-h-screen bg-gradient-to-br from-vitrine-blue to-vitrine-light-blue flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-vitrine-dark-blue">Cadastro de Atleta</CardTitle>
          <CardDescription>Crie sua conta no Vitrine Pro</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Nome Completo</Label>
            <Input 
              id="name" 
              placeholder="Seu nome completo"
              value={userProfile.name}
              onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="seu@email.com" />
          </div>
          <div>
            <Label htmlFor="age">Idade</Label>
            <Input 
              id="age" 
              type="number" 
              placeholder="18"
              value={userProfile.age}
              onChange={(e) => setUserProfile({...userProfile, age: e.target.value})}
            />
          </div>
          <div>
            <Label htmlFor="position">Posição</Label>
            <Select onValueChange={(value) => setUserProfile({...userProfile, position: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione sua posição" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="goleiro">Goleiro</SelectItem>
                <SelectItem value="zagueiro">Zagueiro</SelectItem>
                <SelectItem value="lateral">Lateral</SelectItem>
                <SelectItem value="volante">Volante</SelectItem>
                <SelectItem value="meia">Meia</SelectItem>
                <SelectItem value="atacante">Atacante</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="password">Senha</Label>
            <Input id="password" type="password" placeholder="••••••••" />
          </div>
          <Button 
            className="w-full bg-vitrine-gold text-vitrine-dark-blue hover:bg-vitrine-gold/90" 
            onClick={() => {
              setIsLoggedIn(true)
              navigateTo('profile')
            }}
          >
            Criar Conta
          </Button>
          <div className="text-center">
            <Button 
              variant="link" 
              className="text-vitrine-blue"
              onClick={() => navigateTo('login')}
            >
              Já tem conta? Entre aqui
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderProfile = () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <Card>
          <CardHeader className="bg-vitrine-blue text-white">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src="/placeholder-avatar.jpg" />
                <AvatarFallback className="bg-vitrine-gold text-vitrine-dark-blue text-2xl">
                  {userProfile.name.split(' ').map(n => n[0]).join('').toUpperCase() || 'AT'}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-2xl">{userProfile.name || 'Atleta'}</CardTitle>
                <CardDescription className="text-blue-100">
                  {userProfile.position || 'Posição'} • {userProfile.age || '18'} anos
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs defaultValue="info" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="info">Informações</TabsTrigger>
                <TabsTrigger value="videos">Vídeos</TabsTrigger>
                <TabsTrigger value="stats">Estatísticas</TabsTrigger>
              </TabsList>
              
              <TabsContent value="info" className="space-y-4">
                <div>
                  <Label htmlFor="bio">Biografia</Label>
                  <Textarea 
                    id="bio" 
                    placeholder="Conte um pouco sobre você, sua trajetória no futebol..."
                    value={userProfile.bio}
                    onChange={(e) => setUserProfile({...userProfile, bio: e.target.value})}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>Pé preferido</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="direito">Direito</SelectItem>
                        <SelectItem value="esquerdo">Esquerdo</SelectItem>
                        <SelectItem value="ambos">Ambos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Altura (cm)</Label>
                    <Input placeholder="175" />
                  </div>
                </div>
                <Button className="bg-vitrine-blue hover:bg-vitrine-dark-blue">
                  Salvar Alterações
                </Button>
              </TabsContent>
              
              <TabsContent value="videos" className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Upload de Vídeos</h3>
                  <p className="text-gray-600 mb-4">Adicione até 3 vídeos no plano Starter</p>
                  <Button className="bg-vitrine-gold text-vitrine-dark-blue hover:bg-vitrine-gold/90">
                    <Upload className="h-4 w-4 mr-2" />
                    Escolher Vídeos
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">0/3 vídeos utilizados</span>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Compartilhar Perfil
                  </Button>
                </div>
              </TabsContent>
              
              <TabsContent value="stats" className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-vitrine-blue">12</div>
                      <div className="text-sm text-gray-600">Gols</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-vitrine-gold">8</div>
                      <div className="text-sm text-gray-600">Assistências</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-vitrine-blue">450</div>
                      <div className="text-sm text-gray-600">Minutos</div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderWorkouts = () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-vitrine-dark-blue mb-4">Biblioteca de Treinos</h1>
          <p className="text-gray-600">Treinos personalizados para cada posição</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {workouts.map((workout, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="bg-vitrine-blue text-white">{workout.position}</Badge>
                  <Badge variant="outline" className="border-vitrine-gold text-vitrine-gold">
                    {workout.difficulty}
                  </Badge>
                </div>
                <CardTitle className="text-vitrine-dark-blue">{workout.title}</CardTitle>
                <CardDescription className="flex items-center text-gray-600">
                  <Target className="h-4 w-4 mr-2" />
                  {workout.duration}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  {workout.exercises.map((exercise, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 mr-2 text-vitrine-gold" />
                      {exercise}
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-vitrine-blue hover:bg-vitrine-dark-blue">
                  <Play className="h-4 w-4 mr-2" />
                  Iniciar Treino
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )

  const renderNutrition = () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-vitrine-dark-blue mb-4">Nutrição Esportiva</h1>
          <p className="text-gray-600">Planos alimentares para atletas de futebol</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {nutritionPlans.map((plan, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-vitrine-dark-blue flex items-center">
                  <Apple className="h-5 w-5 mr-2 text-vitrine-gold" />
                  {plan.title}
                </CardTitle>
                <CardDescription>{plan.time}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  {plan.foods.map((food, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 mr-2 text-vitrine-gold" />
                      {food}
                    </div>
                  ))}
                </div>
                <div className="text-sm font-medium text-vitrine-blue">
                  {plan.calories}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-vitrine-dark-blue">Dicas Nutricionais</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-vitrine-blue mb-2">Hidratação</h3>
                <p className="text-gray-600 text-sm">Beba pelo menos 2-3 litros de água por dia. Durante treinos intensos, aumente para 3-4 litros.</p>
              </div>
              <div>
                <h3 className="font-semibold text-vitrine-blue mb-2">Recuperação</h3>
                <p className="text-gray-600 text-sm">Consuma proteínas dentro de 30 minutos após o treino para otimizar a recuperação muscular.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderMentality = () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-vitrine-dark-blue mb-4">Mentalidade de Campeão</h1>
          <p className="text-gray-600">Desenvolva a mente de um atleta vencedor</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {mentalityVideos.map((video, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-4xl text-center mb-4">{video.thumbnail}</div>
                <CardTitle className="text-vitrine-dark-blue text-center">{video.title}</CardTitle>
                <CardDescription className="text-center">{video.duration}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4 text-center">{video.description}</p>
                <Button className="w-full bg-vitrine-gold text-vitrine-dark-blue hover:bg-vitrine-gold/90">
                  <Play className="h-4 w-4 mr-2" />
                  Assistir
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-vitrine-dark-blue flex items-center">
              <Brain className="h-5 w-5 mr-2 text-vitrine-gold" />
              Exercícios Mentais Diários
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-vitrine-gold text-vitrine-dark-blue rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</div>
                <div>
                  <h4 className="font-semibold text-vitrine-blue">Visualização</h4>
                  <p className="text-gray-600 text-sm">5 minutos visualizando jogadas perfeitas</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-vitrine-gold text-vitrine-dark-blue rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</div>
                <div>
                  <h4 className="font-semibold text-vitrine-blue">Respiração</h4>
                  <p className="text-gray-600 text-sm">Técnicas de respiração para controle emocional</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-vitrine-gold text-vitrine-dark-blue rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</div>
                <div>
                  <h4 className="font-semibold text-vitrine-blue">Afirmações</h4>
                  <p className="text-gray-600 text-sm">Frases positivas para fortalecer a confiança</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderMarketplace = () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-vitrine-dark-blue mb-4">Marketplace</h1>
          <p className="text-gray-600">Os melhores produtos para atletas</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {marketplaceItems.map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="text-6xl mb-4">{item.image}</div>
                <CardTitle className="text-vitrine-dark-blue text-lg">{item.name}</CardTitle>
                <Badge variant="outline" className="border-vitrine-blue text-vitrine-blue">
                  {item.category}
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-vitrine-gold">{item.price}</span>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{item.rating}</span>
                  </div>
                </div>
                <Button className="w-full bg-vitrine-blue hover:bg-vitrine-dark-blue">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Comprar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-vitrine-dark-blue">Categorias Populares</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <Button variant="outline" className="border-vitrine-blue text-vitrine-blue hover:bg-vitrine-blue hover:text-white">
                Chuteiras
              </Button>
              <Button variant="outline" className="border-vitrine-blue text-vitrine-blue hover:bg-vitrine-blue hover:text-white">
                Suplementos
              </Button>
              <Button variant="outline" className="border-vitrine-blue text-vitrine-blue hover:bg-vitrine-blue hover:text-white">
                Uniformes
              </Button>
              <Button variant="outline" className="border-vitrine-blue text-vitrine-blue hover:bg-vitrine-blue hover:text-white">
                Equipamentos
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderPlans = () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-vitrine-dark-blue mb-4">
            Escolha seu Plano
          </h1>
          <p className="text-gray-600 text-lg">
            Encontre o plano perfeito para impulsionar sua carreira no futebol
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.color} hover:shadow-xl transition-all duration-300 ${plan.popular ? 'ring-2 ring-vitrine-gold scale-105' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-vitrine-gold text-vitrine-dark-blue px-4 py-1">
                    <Crown className="h-4 w-4 mr-1" />
                    Mais Popular
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center pb-4">
                <CardTitle className={`text-2xl ${plan.textColor}`}>{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className={`text-4xl font-bold ${plan.textColor}`}>{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 mr-3 text-vitrine-gold" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${plan.buttonColor} text-white hover:opacity-90 transition-opacity`}
                  onClick={() => {
                    if (!isLoggedIn) {
                      navigateTo('register')
                    }
                  }}
                >
                  {plan.name === 'Free' ? 'Começar Grátis' : 'Assinar Agora'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card className="mt-12">
          <CardHeader>
            <CardTitle className="text-vitrine-dark-blue text-center">Comparação de Planos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 text-vitrine-dark-blue">Recursos</th>
                    <th className="text-center py-3 text-gray-600">Free</th>
                    <th className="text-center py-3 text-vitrine-blue">Starter</th>
                    <th className="text-center py-3 text-vitrine-gold">Pro</th>
                    <th className="text-center py-3 text-vitrine-dark-blue">Escolinha</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  <tr className="border-b">
                    <td className="py-3">Perfil Digital</td>
                    <td className="text-center">✓</td>
                    <td className="text-center">✓</td>
                    <td className="text-center">✓</td>
                    <td className="text-center">✓</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">Upload de Vídeos</td>
                    <td className="text-center">-</td>
                    <td className="text-center">3</td>
                    <td className="text-center">Ilimitado</td>
                    <td className="text-center">Ilimitado</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">Biblioteca de Treinos</td>
                    <td className="text-center">Básico</td>
                    <td className="text-center">Completo</td>
                    <td className="text-center">Completo</td>
                    <td className="text-center">Completo</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3">Perfil em Destaque</td>
                    <td className="text-center">-</td>
                    <td className="text-center">-</td>
                    <td className="text-center">✓</td>
                    <td className="text-center">✓</td>
                  </tr>
                  <tr>
                    <td className="py-3">Suporte</td>
                    <td className="text-center">Email</td>
                    <td className="text-center">Email</td>
                    <td className="text-center">Chat</td>
                    <td className="text-center">Prioritário</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-white">
      {renderHeader()}
      
      {currentView === 'home' && renderHome()}
      {currentView === 'login' && renderLogin()}
      {currentView === 'register' && renderRegister()}
      {currentView === 'profile' && renderProfile()}
      {currentView === 'workouts' && renderWorkouts()}
      {currentView === 'nutrition' && renderNutrition()}
      {currentView === 'mentality' && renderMentality()}
      {currentView === 'marketplace' && renderMarketplace()}
      {currentView === 'plans' && renderPlans()}
    </div>
  )
}