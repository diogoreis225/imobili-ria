import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './' }))

// In-memory data store (simulating database)
const users: any[] = [
  { id: 1, name: 'João Silva', email: 'joao@email.com', password: 'password123', role: 'seller', plan: 'pro' },
  { id: 2, name: 'Maria Santos', email: 'maria@email.com', password: 'password123', role: 'buyer', plan: 'free' },
]

const properties: any[] = [
  {
    id: 1,
    userId: 1,
    title: 'Apartamento T3 em Lisboa, Alfama',
    price: 350000,
    location: 'Lisboa, Alfama',
    type: 'T3',
    bedrooms: 3,
    bathrooms: 2,
    area: 110,
    description: 'Lindo apartamento T3 totalmente remodelado no coração de Alfama. Com vista para o Tejo, acabamentos de qualidade, cozinha equipada e lugar de garagem. Perto de transportes e serviços.',
    features: ['Garagem', 'Varanda', 'Cozinha Equipada', 'Ar Condicionado', 'Aquecimento Central'],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
    ],
    status: 'active',
    createdAt: '2024-01-15',
    ownerName: 'João Silva',
    ownerPhone: '+351 912 345 678',
    ownerEmail: 'joao@email.com',
  },
  {
    id: 2,
    userId: 1,
    title: 'Moradia V4 com Piscina no Porto',
    price: 520000,
    location: 'Porto, Foz do Douro',
    type: 'V4',
    bedrooms: 4,
    bathrooms: 3,
    area: 220,
    description: 'Fantástica moradia V4 com piscina na Foz do Douro. Jardim cuidado, sala de estar ampla, escritório, lavandaria e garagem para 2 carros. A 5 minutos da praia.',
    features: ['Piscina', 'Jardim', 'Garagem Dupla', 'Lareira', 'Escritório', 'Barbecue'],
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ],
    status: 'active',
    createdAt: '2024-01-20',
    ownerName: 'João Silva',
    ownerPhone: '+351 912 345 678',
    ownerEmail: 'joao@email.com',
  },
  {
    id: 3,
    userId: 2,
    title: 'Apartamento T2 em Cascais',
    price: 280000,
    location: 'Cascais, Centro',
    type: 'T2',
    bedrooms: 2,
    bathrooms: 1,
    area: 75,
    description: 'Apartamento T2 no centro de Cascais, totalmente remodelado em 2023. Cozinha aberta, quarto de banho moderno, parqueamento incluído. A 10 minutos da praia.',
    features: ['Parqueamento', 'Elevador', 'Cozinha Equipada', 'Vidros Duplos'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    ],
    status: 'active',
    createdAt: '2024-02-01',
    ownerName: 'Maria Santos',
    ownerPhone: '+351 913 456 789',
    ownerEmail: 'maria@email.com',
  },
  {
    id: 4,
    userId: 1,
    title: 'Studio Moderno em Braga',
    price: 145000,
    location: 'Braga, Centro',
    type: 'T0',
    bedrooms: 0,
    bathrooms: 1,
    area: 42,
    description: 'Studio moderno e funcional no centro de Braga. Totalmente equipado, ideal para jovens profissionais ou investimento. Excelente localização perto da Universidade.',
    features: ['Cozinha Equipada', 'Ar Condicionado', 'Fibra Ótica', 'Segurança 24h'],
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80',
      'https://images.unsplash.com/photo-1502005097973-6a7082348e28?w=800&q=80',
    ],
    status: 'active',
    createdAt: '2024-02-10',
    ownerName: 'João Silva',
    ownerPhone: '+351 912 345 678',
    ownerEmail: 'joao@email.com',
  },
  {
    id: 5,
    userId: 2,
    title: 'Quinta com Terreno em Sintra',
    price: 890000,
    location: 'Sintra, São João das Lampas',
    type: 'V5',
    bedrooms: 5,
    bathrooms: 4,
    area: 380,
    description: 'Magnífica quinta com 2 hectares de terreno na Serra de Sintra. Casa principal com 5 quartos, piscina, adega, dependência para caseiros. Vista panorâmica sobre o Atlântico.',
    features: ['Piscina', 'Adega', 'Terreno 2ha', 'Vista Mar', 'Pomar', 'Dependência'],
    images: [
      'https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800&q=80',
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80',
    ],
    status: 'active',
    createdAt: '2024-02-15',
    ownerName: 'Maria Santos',
    ownerPhone: '+351 913 456 789',
    ownerEmail: 'maria@email.com',
  },
  {
    id: 6,
    userId: 1,
    title: 'Apartamento T1 em Setúbal',
    price: 165000,
    location: 'Setúbal, Centro',
    type: 'T1',
    bedrooms: 1,
    bathrooms: 1,
    area: 58,
    description: 'Apartamento T1 renovado no centro de Setúbal. Vista parcial para o estuário, perto de todos os serviços. Ideal para casal ou investimento.',
    features: ['Varanda', 'Arrecadação', 'Aquecimento'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80',
    ],
    status: 'active',
    createdAt: '2024-02-20',
    ownerName: 'João Silva',
    ownerPhone: '+351 912 345 678',
    ownerEmail: 'joao@email.com',
  },
]

let nextUserId = 3
let nextPropertyId = 7

// ==================== API ROUTES ====================

// Auth - Login
app.post('/api/auth/login', async (c) => {
  const { email, password } = await c.req.json()
  const user = users.find(u => u.email === email && u.password === password)
  if (!user) {
    return c.json({ error: 'Credenciais inválidas' }, 401)
  }
  const { password: _, ...userWithoutPassword } = user
  return c.json({ user: userWithoutPassword, token: `token_${user.id}_${Date.now()}` })
})

// Auth - Register
app.post('/api/auth/register', async (c) => {
  const { name, email, password, role } = await c.req.json()
  if (users.find(u => u.email === email)) {
    return c.json({ error: 'Email já registado' }, 400)
  }
  const newUser = { id: nextUserId++, name, email, password, role: role || 'buyer', plan: 'free' }
  users.push(newUser)
  const { password: _, ...userWithoutPassword } = newUser
  return c.json({ user: userWithoutPassword, token: `token_${newUser.id}_${Date.now()}` })
})

// Properties - Get all
app.get('/api/properties', (c) => {
  const { location, type, minPrice, maxPrice, bedrooms } = c.req.query()
  let filtered = properties.filter(p => p.status === 'active')

  if (location) filtered = filtered.filter(p => p.location.toLowerCase().includes(location.toLowerCase()))
  if (type) filtered = filtered.filter(p => p.type === type)
  if (minPrice) filtered = filtered.filter(p => p.price >= parseInt(minPrice))
  if (maxPrice) filtered = filtered.filter(p => p.price <= parseInt(maxPrice))
  if (bedrooms) filtered = filtered.filter(p => p.bedrooms >= parseInt(bedrooms))

  return c.json(filtered)
})

// Properties - Get one
app.get('/api/properties/:id', (c) => {
  const id = parseInt(c.req.param('id'))
  const property = properties.find(p => p.id === id)
  if (!property) return c.json({ error: 'Imóvel não encontrado' }, 404)
  return c.json(property)
})

// Properties - Create
app.post('/api/properties', async (c) => {
  const data = await c.req.json()
  const newProperty = {
    id: nextPropertyId++,
    ...data,
    status: 'active',
    createdAt: new Date().toISOString().split('T')[0],
    images: data.images || ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'],
  }
  properties.push(newProperty)
  return c.json(newProperty, 201)
})

// Properties - Update
app.put('/api/properties/:id', async (c) => {
  const id = parseInt(c.req.param('id'))
  const idx = properties.findIndex(p => p.id === id)
  if (idx === -1) return c.json({ error: 'Imóvel não encontrado' }, 404)
  const data = await c.req.json()
  properties[idx] = { ...properties[idx], ...data }
  return c.json(properties[idx])
})

// Properties - Delete
app.delete('/api/properties/:id', (c) => {
  const id = parseInt(c.req.param('id'))
  const idx = properties.findIndex(p => p.id === id)
  if (idx === -1) return c.json({ error: 'Imóvel não encontrado' }, 404)
  properties[idx].status = 'inactive'
  return c.json({ success: true })
})

// Properties by user
app.get('/api/users/:id/properties', (c) => {
  const userId = parseInt(c.req.param('id'))
  const userProps = properties.filter(p => p.userId === userId)
  return c.json(userProps)
})

// Contact owner
app.post('/api/contact', async (c) => {
  const data = await c.req.json()
  console.log('Contact request:', data)
  return c.json({ success: true, message: 'Mensagem enviada com sucesso!' })
})

// Stats
app.get('/api/stats', (c) => {
  return c.json({
    totalProperties: properties.filter(p => p.status === 'active').length,
    totalUsers: users.length,
    totalSold: 47,
    avgSavings: 14500,
  })
})

// ==================== FRONTEND ROUTES ====================

const htmlPage = (title: string, bodyContent: string) => `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | Propriedade Direta</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    * { font-family: 'Inter', sans-serif; }
    .gradient-hero { background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #1d4ed8 100%); }
    .card-hover { transition: all 0.3s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.12); }
    .btn-primary { background: #10b981; transition: all 0.2s ease; }
    .btn-primary:hover { background: #059669; transform: translateY(-1px); }
    .btn-secondary { background: #1e3a8a; transition: all 0.2s ease; }
    .btn-secondary:hover { background: #1e40af; transform: translateY(-1px); }
    .nav-link { transition: color 0.2s ease; }
    .nav-link:hover { color: #10b981; }
    .badge-plan { font-size: 0.65rem; padding: 2px 8px; border-radius: 999px; }
    .range-slider::-webkit-slider-thumb { background: #1e3a8a; }
    .image-gallery img { transition: all 0.3s ease; cursor: pointer; }
    .image-gallery img:hover { opacity: 0.85; }
    .modal-overlay { backdrop-filter: blur(4px); }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .fade-in { animation: fadeIn 0.5s ease forwards; }
    .skeleton { background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%); background-size: 200% 100%; animation: skeleton 1.5s infinite; }
    @keyframes skeleton { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
    .tag-chip { background: #eff6ff; color: #1e40af; border: 1px solid #bfdbfe; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #f1f5f9; }
    ::-webkit-scrollbar-thumb { background: #94a3b8; border-radius: 3px; }
  </style>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            navy: { 50:'#eff6ff', 100:'#dbeafe', 500:'#3b82f6', 600:'#2563eb', 700:'#1d4ed8', 800:'#1e40af', 900:'#1e3a8a' },
            emerald: { 400:'#34d399', 500:'#10b981', 600:'#059669' }
          }
        }
      }
    }
  </script>
</head>
<body class="bg-gray-50 text-gray-900">
${bodyContent}
</body>
</html>`

// ==================== NAVBAR COMPONENT ====================
const navbar = (activePage = '') => `
<nav class="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <a href="/" class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center">
          <i class="fas fa-home text-white text-sm"></i>
        </div>
        <span class="font-bold text-navy-900 text-lg">Propriedade<span class="text-emerald-500">Direta</span></span>
      </a>
      <div class="hidden md:flex items-center gap-6">
        <a href="/marketplace" class="nav-link text-sm font-medium text-gray-600 ${activePage === 'marketplace' ? 'text-emerald-500' : ''}">
          <i class="fas fa-search mr-1"></i> Encontrar Casas
        </a>
        <a href="/pricing" class="nav-link text-sm font-medium text-gray-600 ${activePage === 'pricing' ? 'text-emerald-500' : ''}">
          <i class="fas fa-tag mr-1"></i> Planos
        </a>
        <a href="/dashboard" class="nav-link text-sm font-medium text-gray-600 ${activePage === 'dashboard' ? 'text-emerald-500' : ''}">
          <i class="fas fa-tachometer-alt mr-1"></i> Dashboard
        </a>
      </div>
      <div class="flex items-center gap-3">
        <div id="nav-auth-guest" class="flex items-center gap-2">
          <a href="/login" class="text-sm font-medium text-gray-600 hover:text-navy-900 px-3 py-2 rounded-lg hover:bg-gray-50">Entrar</a>
          <a href="/register" class="btn-primary text-white text-sm font-semibold px-4 py-2 rounded-lg">Vender Grátis</a>
        </div>
        <div id="nav-auth-user" class="hidden items-center gap-3">
          <span id="nav-username" class="text-sm font-medium text-gray-700"></span>
          <a href="/dashboard" class="btn-secondary text-white text-sm font-semibold px-4 py-2 rounded-lg">Dashboard</a>
          <button onclick="logout()" class="text-sm text-gray-500 hover:text-red-500 px-2 py-2 rounded-lg">
            <i class="fas fa-sign-out-alt"></i>
          </button>
        </div>
        <button id="mobile-menu-btn" class="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-50">
          <i class="fas fa-bars"></i>
        </button>
      </div>
    </div>
    <div id="mobile-menu" class="hidden md:hidden pb-4 border-t border-gray-100 pt-4">
      <div class="flex flex-col gap-3">
        <a href="/marketplace" class="text-sm font-medium text-gray-600 py-2"><i class="fas fa-search mr-2"></i>Encontrar Casas</a>
        <a href="/pricing" class="text-sm font-medium text-gray-600 py-2"><i class="fas fa-tag mr-2"></i>Planos</a>
        <a href="/dashboard" class="text-sm font-medium text-gray-600 py-2"><i class="fas fa-tachometer-alt mr-2"></i>Dashboard</a>
      </div>
    </div>
  </div>
</nav>
<script>
function logout() {
  localStorage.removeItem('pd_user');
  localStorage.removeItem('pd_token');
  window.location.href = '/';
}
function updateNavAuth() {
  const user = JSON.parse(localStorage.getItem('pd_user') || 'null');
  const guest = document.getElementById('nav-auth-guest');
  const userDiv = document.getElementById('nav-auth-user');
  const nameEl = document.getElementById('nav-username');
  if (user) {
    if(guest) guest.classList.add('hidden');
    if(userDiv) { userDiv.classList.remove('hidden'); userDiv.classList.add('flex'); }
    if(nameEl) nameEl.textContent = 'Olá, ' + user.name.split(' ')[0];
  }
}
document.addEventListener('DOMContentLoaded', updateNavAuth);
document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
  document.getElementById('mobile-menu')?.classList.toggle('hidden');
});
</script>`

// ==================== FOOTER ====================
const footer = () => `
<footer class="bg-navy-900 text-white mt-16">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div class="col-span-1 md:col-span-2">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
            <i class="fas fa-home text-white text-sm"></i>
          </div>
          <span class="font-bold text-white text-lg">Propriedade<span class="text-emerald-400">Direta</span></span>
        </div>
        <p class="text-gray-400 text-sm leading-relaxed max-w-sm">A plataforma que permite vender o seu imóvel sem comissões, pagando apenas uma taxa fixa. Poupe até 25.000€ na venda da sua casa.</p>
        <div class="flex gap-4 mt-4">
          <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors"><i class="fab fa-facebook-f"></i></a>
          <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors"><i class="fab fa-instagram"></i></a>
          <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors"><i class="fab fa-linkedin-in"></i></a>
          <a href="#" class="text-gray-400 hover:text-emerald-400 transition-colors"><i class="fab fa-youtube"></i></a>
        </div>
      </div>
      <div>
        <h4 class="font-semibold text-white mb-3">Plataforma</h4>
        <ul class="space-y-2 text-sm text-gray-400">
          <li><a href="/marketplace" class="hover:text-emerald-400 transition-colors">Encontrar Casas</a></li>
          <li><a href="/pricing" class="hover:text-emerald-400 transition-colors">Planos & Preços</a></li>
          <li><a href="/dashboard" class="hover:text-emerald-400 transition-colors">Vender Casa</a></li>
          <li><a href="/register" class="hover:text-emerald-400 transition-colors">Criar Conta</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold text-white mb-3">Suporte</h4>
        <ul class="space-y-2 text-sm text-gray-400">
          <li><a href="#" class="hover:text-emerald-400 transition-colors">Centro de Ajuda</a></li>
          <li><a href="#" class="hover:text-emerald-400 transition-colors">Contacto</a></li>
          <li><a href="#" class="hover:text-emerald-400 transition-colors">Política de Privacidade</a></li>
          <li><a href="#" class="hover:text-emerald-400 transition-colors">Termos de Serviço</a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <p class="text-gray-500 text-sm">© 2024 Propriedade Direta. Todos os direitos reservados.</p>
      <div class="flex items-center gap-2 text-gray-500 text-sm">
        <i class="fas fa-shield-alt text-emerald-400"></i>
        <span>Plataforma 100% segura e certificada</span>
      </div>
    </div>
  </div>
</footer>`

// ==================== HOME PAGE ====================
app.get('/', (c) => {
  const body = `
${navbar('home')}

<!-- HERO SECTION -->
<section class="gradient-hero text-white overflow-hidden relative">
  <div class="absolute inset-0 opacity-10">
    <div class="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
    <div class="absolute bottom-10 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
  </div>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div class="fade-in">
        <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm font-medium mb-6">
          <i class="fas fa-star text-yellow-400"></i>
          <span>+2.400 vendas concluídas em Portugal</span>
        </div>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
          Venda a sua casa por um <span class="text-emerald-400">preço fixo</span> e poupe milhares em comissões
        </h1>
        <p class="text-blue-100 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
          Evite pagar 5% de comissão à imobiliária. Com a Propriedade Direta, vende diretamente ao comprador por apenas <strong class="text-white">990€</strong> — independentemente do valor da sua casa.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 mb-8">
          <a href="/register" class="btn-primary inline-flex items-center justify-center gap-2 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg shadow-emerald-900/30">
            <i class="fas fa-rocket"></i> Publicar Anúncio Grátis
          </a>
          <a href="/marketplace" class="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-white/20 transition-all">
            <i class="fas fa-search"></i> Ver Imóveis
          </a>
        </div>
        <div class="flex flex-wrap gap-6 text-sm">
          <div class="flex items-center gap-2"><i class="fas fa-check-circle text-emerald-400"></i><span>Sem comissão de venda</span></div>
          <div class="flex items-center gap-2"><i class="fas fa-check-circle text-emerald-400"></i><span>Anúncio nos principais portais</span></div>
          <div class="flex items-center gap-2"><i class="fas fa-check-circle text-emerald-400"></i><span>Suporte jurídico incluído</span></div>
        </div>
      </div>

      <!-- SAVINGS CALCULATOR -->
      <div class="bg-white rounded-2xl p-6 md:p-8 shadow-2xl text-gray-900 fade-in">
        <div class="flex items-center gap-3 mb-6">
          <div class="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
            <i class="fas fa-calculator text-emerald-500 text-lg"></i>
          </div>
          <div>
            <h3 class="font-bold text-gray-900 text-lg">Calculadora de Poupança</h3>
            <p class="text-gray-500 text-sm">Veja quanto vai poupar</p>
          </div>
        </div>
        
        <div class="mb-6">
          <label class="block text-sm font-semibold text-gray-700 mb-2">Valor da sua casa</label>
          <div class="relative">
            <input type="range" id="house-value" min="50000" max="2000000" step="10000" value="300000"
              class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-slider"
              oninput="updateCalc(this.value)">
          </div>
          <div class="flex justify-between text-xs text-gray-400 mt-1">
            <span>50.000€</span>
            <span>2.000.000€</span>
          </div>
        </div>

        <div class="bg-gray-50 rounded-xl p-4 mb-4 text-center">
          <span class="text-sm text-gray-500 block">Valor selecionado</span>
          <span id="calc-value" class="text-3xl font-black text-navy-900">300.000€</span>
        </div>

        <div class="space-y-3 mb-6">
          <div class="flex justify-between items-center p-3 bg-red-50 rounded-xl border border-red-100">
            <div>
              <span class="text-sm font-semibold text-red-700">Comissão Imobiliária (5%)</span>
              <p class="text-xs text-red-400 mt-0.5">O que paga a uma agência tradicional</p>
            </div>
            <span id="calc-commission" class="text-xl font-black text-red-600">15.000€</span>
          </div>
          <div class="flex justify-between items-center p-3 bg-emerald-50 rounded-xl border border-emerald-100">
            <div>
              <span class="text-sm font-semibold text-emerald-700">Propriedade Direta (Plano Pro)</span>
              <p class="text-xs text-emerald-400 mt-0.5">Taxa fixa — independente do valor</p>
            </div>
            <span class="text-xl font-black text-emerald-600">990€</span>
          </div>
        </div>

        <div class="bg-navy-900 rounded-xl p-4 text-center text-white mb-4">
          <p class="text-sm text-blue-200 mb-1">A sua poupança estimada</p>
          <span id="calc-savings" class="text-4xl font-black text-emerald-400">14.010€</span>
          <p class="text-xs text-blue-300 mt-1">Que ficam no seu bolso!</p>
        </div>
        
        <a href="/register" class="btn-primary w-full text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2">
          <i class="fas fa-arrow-right"></i> Começar a Poupar Agora
        </a>
      </div>
    </div>
  </div>
</section>

<!-- STATS SECTION -->
<section class="bg-white py-12 border-b border-gray-100">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      <div>
        <div class="text-3xl md:text-4xl font-black text-navy-900 mb-1">2.400+</div>
        <div class="text-gray-500 text-sm">Imóveis Vendidos</div>
      </div>
      <div>
        <div class="text-3xl md:text-4xl font-black text-emerald-500 mb-1">€34M+</div>
        <div class="text-gray-500 text-sm">Poupados em Comissões</div>
      </div>
      <div>
        <div class="text-3xl md:text-4xl font-black text-navy-900 mb-1">98%</div>
        <div class="text-gray-500 text-sm">Clientes Satisfeitos</div>
      </div>
      <div>
        <div class="text-3xl md:text-4xl font-black text-emerald-500 mb-1">45 dias</div>
        <div class="text-gray-500 text-sm">Tempo Médio de Venda</div>
      </div>
    </div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section class="py-16 md:py-24 bg-gray-50" id="como-funciona">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-12">
      <span class="text-emerald-500 font-semibold text-sm uppercase tracking-widest">Simples e Transparente</span>
      <h2 class="text-3xl md:text-4xl font-black text-navy-900 mt-2 mb-4">Como Funciona</h2>
      <p class="text-gray-500 max-w-xl mx-auto">Venda a sua casa em 3 passos simples, sem intermediários, sem surpresas</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover text-center relative">
        <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-navy-900 text-white rounded-full flex items-center justify-center font-black text-sm">1</div>
        <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <i class="fas fa-list-alt text-navy-800 text-2xl"></i>
        </div>
        <h3 class="font-bold text-navy-900 text-xl mb-3">Publicar</h3>
        <p class="text-gray-500 leading-relaxed">Crie o seu anúncio em menos de 10 minutos. Adicione fotos, descrição, preço e todas as características do imóvel.</p>
      </div>
      <div class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover text-center relative">
        <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center font-black text-sm">2</div>
        <div class="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <i class="fas fa-bullhorn text-emerald-600 text-2xl"></i>
        </div>
        <h3 class="font-bold text-navy-900 text-xl mb-3">Divulgar</h3>
        <p class="text-gray-500 leading-relaxed">O seu imóvel é automaticamente promovido nos principais portais imobiliários de Portugal e nas nossas redes sociais.</p>
      </div>
      <div class="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover text-center relative">
        <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-navy-900 text-white rounded-full flex items-center justify-center font-black text-sm">3</div>
        <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <i class="fas fa-handshake text-navy-800 text-2xl"></i>
        </div>
        <h3 class="font-bold text-navy-900 text-xl mb-3">Vender</h3>
        <p class="text-gray-500 leading-relaxed">Receba propostas diretamente dos compradores, sem intermediários. Apoio jurídico completo na escritura.</p>
      </div>
    </div>
  </div>
</section>

<!-- FEATURED PROPERTIES -->
<section class="py-16 md:py-24 bg-white">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
      <div>
        <span class="text-emerald-500 font-semibold text-sm uppercase tracking-widest">Recentes</span>
        <h2 class="text-3xl md:text-4xl font-black text-navy-900 mt-1">Imóveis em Destaque</h2>
      </div>
      <a href="/marketplace" class="btn-secondary text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 text-sm">
        Ver Todos <i class="fas fa-arrow-right"></i>
      </a>
    </div>
    <div id="featured-properties" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div class="skeleton h-72 rounded-2xl"></div>
      <div class="skeleton h-72 rounded-2xl"></div>
      <div class="skeleton h-72 rounded-2xl"></div>
    </div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="py-16 md:py-24 bg-gray-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-black text-navy-900 mb-4">O que dizem os nossos clientes</h2>
      <p class="text-gray-500">Reais histórias de poupança real</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div class="flex items-center gap-1 mb-4">
          ${Array(5).fill('<i class="fas fa-star text-yellow-400 text-sm"></i>').join('')}
        </div>
        <p class="text-gray-600 leading-relaxed mb-4">"Vendi o meu apartamento em Lisboa por 380.000€. Com uma imobiliária pagaria 19.000€ de comissão. Aqui paguei 990€ e o processo foi igualmente profissional."</p>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center text-white font-bold text-sm">AC</div>
          <div>
            <div class="font-semibold text-sm text-gray-900">Ana Costa</div>
            <div class="text-xs text-gray-400">Vendedora em Lisboa</div>
          </div>
        </div>
      </div>
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div class="flex items-center gap-1 mb-4">
          ${Array(5).fill('<i class="fas fa-star text-yellow-400 text-sm"></i>').join('')}
        </div>
        <p class="text-gray-600 leading-relaxed mb-4">"Pensei que seria complicado mas foi surpreendentemente simples. Em 3 semanas vendi a minha moradia no Porto. Poupei 26.000€ que investi na nova casa."</p>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm">MR</div>
          <div>
            <div class="font-semibold text-sm text-gray-900">Manuel Rodrigues</div>
            <div class="text-xs text-gray-400">Vendedor no Porto</div>
          </div>
        </div>
      </div>
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div class="flex items-center gap-1 mb-4">
          ${Array(5).fill('<i class="fas fa-star text-yellow-400 text-sm"></i>').join('')}
        </div>
        <p class="text-gray-600 leading-relaxed mb-4">"Como compradora, gostei de poder falar diretamente com o proprietário. O processo foi transparente e rápido. Recomendo a todos!"</p>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">SP</div>
          <div>
            <div class="font-semibold text-sm text-gray-900">Sofia Pereira</div>
            <div class="text-xs text-gray-400">Compradora em Cascais</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- CTA SECTION -->
<section class="gradient-hero py-16 md:py-20">
  <div class="max-w-4xl mx-auto px-4 text-center text-white">
    <h2 class="text-3xl md:text-4xl font-black mb-4">Pronto para poupar na venda da sua casa?</h2>
    <p class="text-blue-200 text-lg mb-8">Junte-se a mais de 2.400 proprietários que já pouparam em comissões</p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <a href="/register" class="btn-primary inline-flex items-center justify-center gap-2 text-white font-bold px-8 py-4 rounded-xl text-lg">
        <i class="fas fa-rocket"></i> Criar Conta Grátis
      </a>
      <a href="/pricing" class="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-white/20 transition-all">
        Ver Planos
      </a>
    </div>
  </div>
</section>

${footer()}

<script>
function formatEuro(value) {
  return new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(value);
}

function updateCalc(value) {
  const v = parseInt(value);
  const commission = v * 0.05;
  const fixedFee = 990;
  const savings = commission - fixedFee;
  document.getElementById('calc-value').textContent = formatEuro(v);
  document.getElementById('calc-commission').textContent = formatEuro(commission);
  document.getElementById('calc-savings').textContent = formatEuro(savings > 0 ? savings : 0);
}

async function loadFeaturedProperties() {
  try {
    const res = await fetch('/api/properties');
    const props = await res.json();
    const container = document.getElementById('featured-properties');
    const featured = props.slice(0, 3);
    container.innerHTML = featured.map(p => createPropertyCard(p)).join('');
  } catch(e) {
    console.error(e);
  }
}

function createPropertyCard(p) {
  const img = p.images && p.images[0] ? p.images[0] : 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80';
  const priceFormatted = new Intl.NumberFormat('pt-PT').format(p.price);
  return \`
    <article class="bg-white rounded-2xl shadow-sm border border-gray-100 card-hover overflow-hidden">
      <div class="relative overflow-hidden" style="height:200px">
        <img src="\${img}" alt="\${p.title}" class="w-full h-full object-cover transition-transform duration-300 hover:scale-105">
        <div class="absolute top-3 left-3">
          <span class="bg-navy-900 text-white text-xs font-bold px-3 py-1 rounded-full">\${p.type}</span>
        </div>
        <div class="absolute top-3 right-3">
          <span class="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">Sem Comissão</span>
        </div>
      </div>
      <div class="p-5">
        <h3 class="font-bold text-gray-900 mb-2 line-clamp-1">\${p.title}</h3>
        <p class="text-gray-500 text-sm mb-3 flex items-center gap-1">
          <i class="fas fa-map-marker-alt text-emerald-500 text-xs"></i> \${p.location}
        </p>
        <div class="flex gap-4 text-sm text-gray-500 mb-4">
          <span><i class="fas fa-bed text-navy-800 mr-1"></i>\${p.bedrooms} Quartos</span>
          <span><i class="fas fa-bath text-navy-800 mr-1"></i>\${p.bathrooms} WC</span>
          <span><i class="fas fa-ruler-combined text-navy-800 mr-1"></i>\${p.area}m²</span>
        </div>
        <div class="flex justify-between items-center">
          <div>
            <div class="text-2xl font-black text-navy-900">\${priceFormatted}€</div>
            <div class="text-xs text-gray-400">Venda Direta</div>
          </div>
          <a href="/property/\${p.id}" class="btn-primary text-white text-sm font-semibold px-4 py-2 rounded-xl">Ver Detalhes</a>
        </div>
      </div>
    </article>
  \`;
}

document.addEventListener('DOMContentLoaded', () => {
  loadFeaturedProperties();
});
</script>
`
  return c.html(htmlPage('Venda Sem Comissões', body))
})

// ==================== MARKETPLACE ====================
app.get('/marketplace', (c) => {
  const body = `
${navbar('marketplace')}

<div class="bg-navy-900 py-10">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-black text-white mb-2">Encontrar Imóveis</h1>
    <p class="text-blue-200">Casas à venda diretamente pelos proprietários — sem comissões</p>
    
    <div class="mt-6 bg-white rounded-2xl p-4 shadow-xl">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
        <div class="md:col-span-2 relative">
          <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
          <input type="text" id="search-location" placeholder="Cidade, Zona, Código Postal..." 
            class="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
        </div>
        <select id="search-type" class="py-3 px-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900 text-gray-600">
          <option value="">Tipologia</option>
          <option value="T0">T0 (Studio)</option>
          <option value="T1">T1</option>
          <option value="T2">T2</option>
          <option value="T3">T3</option>
          <option value="T4">T4</option>
          <option value="V4">V4+</option>
          <option value="V5">V5+</option>
        </select>
        <select id="search-maxprice" class="py-3 px-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900 text-gray-600">
          <option value="">Preço Máximo</option>
          <option value="150000">Até 150.000€</option>
          <option value="250000">Até 250.000€</option>
          <option value="400000">Até 400.000€</option>
          <option value="600000">Até 600.000€</option>
          <option value="1000000">Até 1.000.000€</option>
        </select>
        <button onclick="searchProperties()" class="btn-primary text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2">
          <i class="fas fa-search"></i> Pesquisar
        </button>
      </div>
    </div>
  </div>
</div>

<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
  <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
    <div id="results-count" class="text-gray-600 font-medium"><i class="fas fa-spinner fa-spin mr-2"></i>A carregar...</div>
    <select id="sort-order" onchange="sortProperties(this.value)" class="py-2 px-4 border border-gray-200 rounded-xl text-sm focus:outline-none text-gray-600">
      <option value="recent">Mais Recentes</option>
      <option value="price-asc">Preço: Mais Baixo</option>
      <option value="price-desc">Preço: Mais Alto</option>
    </select>
  </div>
  
  <div id="properties-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <div class="skeleton h-72 rounded-2xl"></div>
    <div class="skeleton h-72 rounded-2xl"></div>
    <div class="skeleton h-72 rounded-2xl"></div>
  </div>

  <div id="no-results" class="hidden text-center py-20">
    <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <i class="fas fa-search text-gray-400 text-2xl"></i>
    </div>
    <h3 class="text-xl font-bold text-gray-700 mb-2">Nenhum resultado encontrado</h3>
    <p class="text-gray-400">Tente ajustar os filtros de pesquisa</p>
    <button onclick="clearFilters()" class="mt-4 text-navy-800 font-semibold underline text-sm">Limpar Filtros</button>
  </div>
</main>

${footer()}

<script>
let allProperties = [];

function formatEuro(value) {
  return new Intl.NumberFormat('pt-PT').format(value) + '€';
}

async function loadProperties(params = '') {
  try {
    const res = await fetch('/api/properties' + (params ? '?' + params : ''));
    allProperties = await res.json();
    renderProperties(allProperties);
  } catch(e) {
    console.error(e);
  }
}

function renderProperties(props) {
  const grid = document.getElementById('properties-grid');
  const noResults = document.getElementById('no-results');
  const count = document.getElementById('results-count');
  
  count.innerHTML = \`<span class="text-navy-900 font-bold">\${props.length}</span> imóveis encontrados\`;
  
  if (props.length === 0) {
    grid.innerHTML = '';
    noResults.classList.remove('hidden');
    return;
  }
  
  noResults.classList.add('hidden');
  grid.innerHTML = props.map(p => \`
    <article class="bg-white rounded-2xl shadow-sm border border-gray-100 card-hover overflow-hidden fade-in">
      <div class="relative overflow-hidden" style="height:210px">
        <img src="\${p.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'}" 
          alt="\${p.title}" class="w-full h-full object-cover transition-transform duration-300 hover:scale-105" loading="lazy">
        <div class="absolute top-3 left-3 flex gap-2">
          <span class="bg-navy-900 text-white text-xs font-bold px-3 py-1 rounded-full">\${p.type}</span>
        </div>
        <div class="absolute top-3 right-3">
          <span class="bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            <i class="fas fa-tag mr-1"></i>Sem Comissão
          </span>
        </div>
        <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
          <p class="text-white text-xs flex items-center gap-1">
            <i class="fas fa-map-marker-alt text-emerald-400"></i> \${p.location}
          </p>
        </div>
      </div>
      <div class="p-5">
        <h3 class="font-bold text-gray-900 mb-3 leading-snug line-clamp-2">\${p.title}</h3>
        <div class="flex gap-4 text-sm text-gray-500 mb-4 bg-gray-50 rounded-xl p-3">
          <span class="flex items-center gap-1"><i class="fas fa-bed text-navy-800"></i> \${p.bedrooms}</span>
          <span class="flex items-center gap-1"><i class="fas fa-bath text-navy-800"></i> \${p.bathrooms}</span>
          <span class="flex items-center gap-1"><i class="fas fa-ruler-combined text-navy-800"></i> \${p.area}m²</span>
        </div>
        <div class="flex justify-between items-center">
          <div>
            <div class="text-2xl font-black text-navy-900">\${formatEuro(p.price)}</div>
            <div class="text-xs text-emerald-600 font-medium">
              <i class="fas fa-arrow-down mr-1"></i>Poupa até \${formatEuro(p.price * 0.05 - 990)}
            </div>
          </div>
          <a href="/property/\${p.id}" class="btn-primary text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm">
            Ver <i class="fas fa-arrow-right ml-1"></i>
          </a>
        </div>
      </div>
    </article>
  \`).join('');
}

function searchProperties() {
  const location = document.getElementById('search-location').value;
  const type = document.getElementById('search-type').value;
  const maxPrice = document.getElementById('search-maxprice').value;
  
  const params = new URLSearchParams();
  if (location) params.set('location', location);
  if (type) params.set('type', type);
  if (maxPrice) params.set('maxPrice', maxPrice);
  
  loadProperties(params.toString());
}

function sortProperties(order) {
  let sorted = [...allProperties];
  if (order === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  if (order === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  renderProperties(sorted);
}

function clearFilters() {
  document.getElementById('search-location').value = '';
  document.getElementById('search-type').value = '';
  document.getElementById('search-maxprice').value = '';
  loadProperties();
}

document.addEventListener('DOMContentLoaded', loadProperties);

document.getElementById('search-location').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchProperties();
});
</script>
`
  return c.html(htmlPage('Marketplace', body))
})

// ==================== PROPERTY DETAIL ====================
app.get('/property/:id', (c) => {
  const id = c.req.param('id')
  const body = `
${navbar('marketplace')}

<div id="property-loading" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <div class="skeleton h-96 rounded-2xl mb-6"></div>
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
    <div class="lg:col-span-2"><div class="skeleton h-48 rounded-2xl"></div></div>
    <div><div class="skeleton h-48 rounded-2xl"></div></div>
  </div>
</div>

<div id="property-content" class="hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <!-- Breadcrumb -->
  <nav class="flex items-center gap-2 text-sm text-gray-500 mb-6">
    <a href="/" class="hover:text-navy-900">Início</a>
    <i class="fas fa-chevron-right text-xs"></i>
    <a href="/marketplace" class="hover:text-navy-900">Marketplace</a>
    <i class="fas fa-chevron-right text-xs"></i>
    <span id="prop-breadcrumb" class="text-gray-700 font-medium"></span>
  </nav>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
    <!-- LEFT: Property Details -->
    <div class="lg:col-span-2">
      <!-- Gallery -->
      <div class="mb-6 image-gallery">
        <div class="rounded-2xl overflow-hidden mb-2" style="height:400px">
          <img id="main-image" src="" alt="" class="w-full h-full object-cover cursor-pointer" onclick="openLightbox(0)">
        </div>
        <div id="thumbnail-strip" class="flex gap-2 overflow-x-auto pb-1"></div>
      </div>

      <!-- Title & Info -->
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <div class="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
          <div>
            <h1 id="prop-title" class="text-2xl md:text-3xl font-black text-navy-900 mb-2"></h1>
            <p id="prop-location" class="text-gray-500 flex items-center gap-2">
              <i class="fas fa-map-marker-alt text-emerald-500"></i>
            </p>
          </div>
          <div class="text-right">
            <div id="prop-price" class="text-3xl font-black text-navy-900"></div>
            <div class="text-emerald-600 text-sm font-medium mt-1">
              <i class="fas fa-tag mr-1"></i>Venda Sem Comissão
            </div>
          </div>
        </div>
        
        <div class="grid grid-cols-3 gap-4 bg-gray-50 rounded-xl p-4 mb-4">
          <div class="text-center">
            <i class="fas fa-bed text-navy-800 text-lg"></i>
            <div id="prop-bedrooms" class="font-bold text-gray-900 mt-1"></div>
            <div class="text-xs text-gray-500">Quartos</div>
          </div>
          <div class="text-center">
            <i class="fas fa-bath text-navy-800 text-lg"></i>
            <div id="prop-bathrooms" class="font-bold text-gray-900 mt-1"></div>
            <div class="text-xs text-gray-500">Casas de Banho</div>
          </div>
          <div class="text-center">
            <i class="fas fa-ruler-combined text-navy-800 text-lg"></i>
            <div id="prop-area" class="font-bold text-gray-900 mt-1"></div>
            <div class="text-xs text-gray-500">Área (m²)</div>
          </div>
        </div>
        
        <div>
          <h3 class="font-bold text-navy-900 mb-2">Descrição</h3>
          <p id="prop-description" class="text-gray-600 leading-relaxed"></p>
        </div>
      </div>

      <!-- Features -->
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h3 class="font-bold text-navy-900 mb-4">Comodidades e Características</h3>
        <div id="prop-features" class="flex flex-wrap gap-2"></div>
      </div>

      <!-- Mortgage Calculator -->
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <div class="flex items-center gap-3 mb-5">
          <div class="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <i class="fas fa-university text-navy-800"></i>
          </div>
          <div>
            <h3 class="font-bold text-navy-900">Simulação de Crédito Habitação</h3>
            <p class="text-sm text-gray-500">Estimativa mensal aproximada</p>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Entrada (%)</label>
            <input type="number" id="mort-entry" value="20" min="10" max="50" 
              class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900"
              oninput="calcMortgage()">
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Taxa de Juro (%)</label>
            <input type="number" id="mort-rate" value="3.5" min="0.5" max="15" step="0.1"
              class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900"
              oninput="calcMortgage()">
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1">Prazo (anos)</label>
            <select id="mort-years" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900" onchange="calcMortgage()">
              <option value="20">20 anos</option>
              <option value="25" selected>25 anos</option>
              <option value="30">30 anos</option>
              <option value="35">35 anos</option>
            </select>
          </div>
        </div>
        <div class="bg-navy-900 text-white rounded-xl p-4 flex flex-col md:flex-row justify-between items-center gap-3">
          <div>
            <div class="text-blue-200 text-sm">Prestação Mensal Estimada</div>
            <div id="mort-monthly" class="text-3xl font-black text-emerald-400"></div>
          </div>
          <div class="text-center">
            <div class="text-blue-200 text-xs">Montante Empréstimo</div>
            <div id="mort-loan" class="text-lg font-bold text-white"></div>
          </div>
          <div class="text-center">
            <div class="text-blue-200 text-xs">Total Pago</div>
            <div id="mort-total" class="text-lg font-bold text-white"></div>
          </div>
        </div>
        <p class="text-xs text-gray-400 mt-3">* Simulação meramente indicativa. Sujeito a aprovação bancária.</p>
      </div>
    </div>

    <!-- RIGHT: Contact -->
    <div class="lg:col-span-1">
      <div class="sticky top-20">
        <!-- Savings badge -->
        <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-4">
          <div class="flex items-center gap-2 mb-2">
            <i class="fas fa-piggy-bank text-emerald-500 text-lg"></i>
            <span class="font-bold text-emerald-700">Venda Sem Comissão</span>
          </div>
          <p class="text-sm text-emerald-600">O proprietário poupa <strong id="savings-amount" class="text-emerald-700"></strong> vs. imobiliária tradicional</p>
        </div>

        <!-- Contact Form -->
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-4">
          <h3 class="font-bold text-navy-900 mb-1">Contactar o Proprietário</h3>
          <p class="text-sm text-gray-500 mb-4">Fale diretamente, sem intermediários</p>
          
          <div id="owner-info" class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-4">
            <div class="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center text-white font-bold text-sm" id="owner-avatar"></div>
            <div>
              <div id="owner-name" class="font-semibold text-sm text-gray-900"></div>
              <div class="text-xs text-emerald-600"><i class="fas fa-user-check mr-1"></i>Proprietário Verificado</div>
            </div>
          </div>

          <form id="contact-form" class="space-y-3">
            <input type="text" id="contact-name" placeholder="O seu nome"
              class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
            <input type="email" id="contact-email" placeholder="O seu email"
              class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
            <input type="tel" id="contact-phone" placeholder="Telemóvel (opcional)"
              class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
            <textarea id="contact-message" placeholder="Estou interessado neste imóvel. Gostaria de agendar uma visita..." rows="3"
              class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900 resize-none"></textarea>
            <button type="button" onclick="sendContact()" 
              class="btn-primary w-full text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2">
              <i class="fas fa-paper-plane"></i> Enviar Mensagem
            </button>
          </form>
          
          <div id="contact-success" class="hidden bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center mt-3">
            <i class="fas fa-check-circle text-emerald-500 text-2xl mb-2"></i>
            <p class="text-emerald-700 font-semibold text-sm">Mensagem enviada com sucesso!</p>
            <p class="text-emerald-600 text-xs mt-1">O proprietário entrará em contacto em breve</p>
          </div>
          
          <div class="mt-4 pt-4 border-t border-gray-100">
            <p class="text-xs text-gray-400 text-center">
              <i class="fas fa-lock mr-1 text-emerald-400"></i>Os seus dados estão seguros e protegidos
            </p>
          </div>
        </div>

        <!-- Share -->
        <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <h4 class="font-semibold text-gray-700 text-sm mb-3">Partilhar este imóvel</h4>
          <div class="flex gap-2">
            <button onclick="shareProperty('facebook')" class="flex-1 py-2 px-3 bg-blue-600 text-white rounded-xl text-xs font-semibold hover:bg-blue-700 transition-colors">
              <i class="fab fa-facebook-f mr-1"></i>Facebook
            </button>
            <button onclick="shareProperty('whatsapp')" class="flex-1 py-2 px-3 bg-green-500 text-white rounded-xl text-xs font-semibold hover:bg-green-600 transition-colors">
              <i class="fab fa-whatsapp mr-1"></i>WhatsApp
            </button>
            <button onclick="copyLink()" class="flex-1 py-2 px-3 bg-gray-100 text-gray-700 rounded-xl text-xs font-semibold hover:bg-gray-200 transition-colors">
              <i class="fas fa-link mr-1"></i>Copiar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- LIGHTBOX -->
<div id="lightbox" class="fixed inset-0 bg-black/90 z-50 hidden items-center justify-center modal-overlay" onclick="closeLightbox()">
  <button class="absolute top-4 right-4 text-white text-2xl w-10 h-10 flex items-center justify-center hover:text-gray-300">
    <i class="fas fa-times"></i>
  </button>
  <button class="absolute left-4 top-1/2 -translate-y-1/2 text-white text-3xl w-12 h-12 flex items-center justify-center bg-black/30 rounded-full hover:bg-black/50" onclick="event.stopPropagation(); changeLightboxImage(-1)">
    <i class="fas fa-chevron-left"></i>
  </button>
  <img id="lightbox-img" src="" alt="" class="max-w-5xl max-h-screen object-contain rounded-xl mx-16" onclick="event.stopPropagation()">
  <button class="absolute right-4 top-1/2 -translate-y-1/2 text-white text-3xl w-12 h-12 flex items-center justify-center bg-black/30 rounded-full hover:bg-black/50" onclick="event.stopPropagation(); changeLightboxImage(1)">
    <i class="fas fa-chevron-right"></i>
  </button>
</div>

${footer()}

<script>
let currentProperty = null;
let currentImageIndex = 0;

async function loadProperty() {
  try {
    const id = ${id};
    const res = await fetch('/api/properties/' + id);
    const prop = await res.json();
    currentProperty = prop;
    
    document.getElementById('property-loading').classList.add('hidden');
    document.getElementById('property-content').classList.remove('hidden');
    
    // Set breadcrumb
    document.getElementById('prop-breadcrumb').textContent = prop.type + ' - ' + prop.location;
    document.title = prop.title + ' | Propriedade Direta';
    
    // Gallery
    if (prop.images && prop.images.length > 0) {
      document.getElementById('main-image').src = prop.images[0];
      document.getElementById('main-image').alt = prop.title;
      
      const strip = document.getElementById('thumbnail-strip');
      strip.innerHTML = prop.images.map((img, i) => \`
        <img src="\${img}" alt="Foto \${i+1}" 
          class="h-20 w-28 object-cover rounded-xl border-2 \${i === 0 ? 'border-navy-900' : 'border-transparent'} cursor-pointer flex-shrink-0"
          onclick="changeMainImage('\${img}', \${i})">
      \`).join('');
    }
    
    // Details
    document.getElementById('prop-title').textContent = prop.title;
    document.getElementById('prop-location').innerHTML = '<i class="fas fa-map-marker-alt text-emerald-500"></i> ' + prop.location;
    document.getElementById('prop-price').textContent = new Intl.NumberFormat('pt-PT').format(prop.price) + '€';
    document.getElementById('prop-bedrooms').textContent = prop.bedrooms;
    document.getElementById('prop-bathrooms').textContent = prop.bathrooms;
    document.getElementById('prop-area').textContent = prop.area + 'm²';
    document.getElementById('prop-description').textContent = prop.description;
    
    // Features
    const features = document.getElementById('prop-features');
    features.innerHTML = (prop.features || []).map(f => 
      \`<span class="tag-chip text-xs font-medium px-3 py-1.5 rounded-full"><i class="fas fa-check mr-1.5 text-emerald-500"></i>\${f}</span>\`
    ).join('');
    
    // Owner
    document.getElementById('owner-name').textContent = prop.ownerName;
    document.getElementById('owner-avatar').textContent = prop.ownerName?.split(' ').map(n => n[0]).join('').slice(0, 2);
    
    // Savings
    const savings = Math.round(prop.price * 0.05 - 990);
    document.getElementById('savings-amount').textContent = new Intl.NumberFormat('pt-PT').format(savings) + '€';
    
    // Mortgage
    calcMortgage();
    
  } catch(e) {
    console.error(e);
  }
}

function changeMainImage(src, index) {
  document.getElementById('main-image').src = src;
  currentImageIndex = index;
  document.querySelectorAll('#thumbnail-strip img').forEach((img, i) => {
    img.classList.toggle('border-navy-900', i === index);
    img.classList.toggle('border-transparent', i !== index);
  });
}

function openLightbox(index) {
  if (!currentProperty?.images?.length) return;
  currentImageIndex = index;
  document.getElementById('lightbox-img').src = currentProperty.images[index];
  document.getElementById('lightbox').classList.remove('hidden');
  document.getElementById('lightbox').classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.getElementById('lightbox').classList.remove('flex');
  document.body.style.overflow = '';
}

function changeLightboxImage(dir) {
  if (!currentProperty?.images?.length) return;
  currentImageIndex = (currentImageIndex + dir + currentProperty.images.length) % currentProperty.images.length;
  document.getElementById('lightbox-img').src = currentProperty.images[currentImageIndex];
}

function calcMortgage() {
  if (!currentProperty) return;
  const entry = parseFloat(document.getElementById('mort-entry').value) / 100;
  const rate = parseFloat(document.getElementById('mort-rate').value) / 100 / 12;
  const years = parseInt(document.getElementById('mort-years').value);
  const months = years * 12;
  const loan = currentProperty.price * (1 - entry);
  
  const monthly = rate > 0 
    ? (loan * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1)
    : loan / months;
  
  const fmt = n => new Intl.NumberFormat('pt-PT').format(Math.round(n));
  document.getElementById('mort-monthly').textContent = fmt(monthly) + '€/mês';
  document.getElementById('mort-loan').textContent = fmt(loan) + '€';
  document.getElementById('mort-total').textContent = fmt(monthly * months) + '€';
}

async function sendContact() {
  const name = document.getElementById('contact-name').value;
  const email = document.getElementById('contact-email').value;
  const message = document.getElementById('contact-message').value;
  
  if (!name || !email || !message) {
    alert('Por favor preencha todos os campos obrigatórios');
    return;
  }
  
  try {
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message, propertyId: ${id} })
    });
    document.getElementById('contact-form').classList.add('hidden');
    document.getElementById('contact-success').classList.remove('hidden');
  } catch(e) {
    alert('Erro ao enviar mensagem. Tente novamente.');
  }
}

function shareProperty(platform) {
  const url = window.location.href;
  const title = document.getElementById('prop-title').textContent;
  if (platform === 'facebook') window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url));
  if (platform === 'whatsapp') window.open('https://wa.me/?text=' + encodeURIComponent(title + ' - ' + url));
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const btn = event.target.closest('button');
    btn.innerHTML = '<i class="fas fa-check mr-1"></i>Copiado!';
    setTimeout(() => { btn.innerHTML = '<i class="fas fa-link mr-1"></i>Copiar'; }, 2000);
  });
}

document.addEventListener('DOMContentLoaded', loadProperty);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') changeLightboxImage(-1);
  if (e.key === 'ArrowRight') changeLightboxImage(1);
});
</script>
`
  return c.html(htmlPage('Imóvel', body))
})

// ==================== PRICING PAGE ====================
app.get('/pricing', (c) => {
  const body = `
${navbar('pricing')}

<div class="gradient-hero py-14 text-center text-white">
  <div class="max-w-3xl mx-auto px-4">
    <span class="text-emerald-400 font-semibold text-sm uppercase tracking-widest">Preços Transparentes</span>
    <h1 class="text-4xl md:text-5xl font-black mt-2 mb-4">Escolha o Plano Certo</h1>
    <p class="text-blue-200 text-lg">Sem comissões escondidas. Pague uma vez, venda com toda a confiança.</p>
  </div>
</div>

<main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-6">
  <!-- Savings bar -->
  <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-10 text-center">
    <p class="text-emerald-700 font-medium">
      <i class="fas fa-info-circle mr-2"></i>
      Numa casa de 300.000€, poupa <strong>14.010€</strong> ao usar o Plano Pro em vez de uma imobiliária tradicional
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 lg:gap-6">
    <!-- ESSENCIAL -->
    <div class="bg-white rounded-2xl border-2 border-gray-100 p-8 card-hover relative">
      <div class="mb-6">
        <div class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
          <i class="fas fa-leaf text-gray-500 text-xl"></i>
        </div>
        <h2 class="text-2xl font-black text-navy-900">Essencial</h2>
        <p class="text-gray-500 text-sm mt-1">Para começar a vender</p>
      </div>
      <div class="mb-6">
        <div class="flex items-end gap-2">
          <span class="text-4xl font-black text-navy-900">Grátis</span>
        </div>
        <p class="text-gray-400 text-sm mt-1">Por 30 dias</p>
      </div>
      <ul class="space-y-3 mb-8">
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600">1 anúncio ativo</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600">Até 5 fotos</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600">Contacto direto com compradores</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600">Perfil de vendedor</span>
        </li>
        <li class="flex items-start gap-3 text-sm text-gray-300">
          <i class="fas fa-times mt-0.5 text-xs"></i>
          <span>Destaque nos portais</span>
        </li>
        <li class="flex items-start gap-3 text-sm text-gray-300">
          <i class="fas fa-times mt-0.5 text-xs"></i>
          <span>Fotos profissionais</span>
        </li>
        <li class="flex items-start gap-3 text-sm text-gray-300">
          <i class="fas fa-times mt-0.5 text-xs"></i>
          <span>Apoio jurídico</span>
        </li>
      </ul>
      <button onclick="selectPlan('essencial')" class="w-full border-2 border-navy-900 text-navy-900 font-bold py-3 px-6 rounded-xl hover:bg-navy-900 hover:text-white transition-all">
        Começar Grátis
      </button>
    </div>

    <!-- PRO (FEATURED) -->
    <div class="bg-navy-900 rounded-2xl border-2 border-navy-900 p-8 card-hover relative transform md:scale-105 shadow-2xl">
      <div class="absolute -top-4 left-1/2 -translate-x-1/2">
        <span class="bg-emerald-500 text-white text-xs font-black px-6 py-1.5 rounded-full uppercase tracking-widest">
          <i class="fas fa-fire mr-1"></i>Mais Popular
        </span>
      </div>
      <div class="mb-6">
        <div class="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-4">
          <i class="fas fa-star text-white text-xl"></i>
        </div>
        <h2 class="text-2xl font-black text-white">Pro</h2>
        <p class="text-blue-300 text-sm mt-1">A escolha dos vendedores</p>
      </div>
      <div class="mb-6">
        <div class="flex items-end gap-2">
          <span class="text-4xl font-black text-white">990€</span>
          <span class="text-blue-300 text-sm mb-2">taxa única</span>
        </div>
        <p class="text-emerald-400 text-sm mt-1 font-semibold">
          <i class="fas fa-arrow-down mr-1"></i>Poupa até 29.010€ em comissões
        </p>
      </div>
      <ul class="space-y-3 mb-8">
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-400 mt-0.5 text-xs"></i>
          <span class="text-blue-100">Anúncios ilimitados</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-400 mt-0.5 text-xs"></i>
          <span class="text-blue-100">Até 20 fotos por anúncio</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-400 mt-0.5 text-xs"></i>
          <span class="text-blue-100">Destaque no Idealista & Imovirtual</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-400 mt-0.5 text-xs"></i>
          <span class="text-blue-100">Promoção nas redes sociais</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-400 mt-0.5 text-xs"></i>
          <span class="text-blue-100">Relatório de visitas e interesse</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-400 mt-0.5 text-xs"></i>
          <span class="text-blue-100">Suporte prioritário 7 dias/semana</span>
        </li>
        <li class="flex items-start gap-3 text-sm text-blue-400">
          <i class="fas fa-times mt-0.5 text-xs"></i>
          <span>Fotos profissionais</span>
        </li>
      </ul>
      <button onclick="selectPlan('pro')" class="btn-primary w-full text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-emerald-900/30 text-lg">
        Escolher Pro
      </button>
    </div>

    <!-- PREMIUM -->
    <div class="bg-white rounded-2xl border-2 border-gray-100 p-8 card-hover relative">
      <div class="mb-6">
        <div class="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-4">
          <i class="fas fa-crown text-amber-500 text-xl"></i>
        </div>
        <h2 class="text-2xl font-black text-navy-900">Premium</h2>
        <p class="text-gray-500 text-sm mt-1">Serviço completo e exclusivo</p>
      </div>
      <div class="mb-6">
        <div class="flex items-end gap-2">
          <span class="text-4xl font-black text-navy-900">1.990€</span>
          <span class="text-gray-400 text-sm mb-2">taxa única</span>
        </div>
        <p class="text-amber-600 text-sm mt-1 font-semibold">
          <i class="fas fa-gem mr-1"></i>Serviço completo premium
        </p>
      </div>
      <ul class="space-y-3 mb-8">
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600">Tudo do plano Pro</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600"><strong>Sessão fotográfica profissional</strong></span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600">Tour virtual 360°</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600"><strong>Apoio jurídico completo</strong></span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600">Revisão de contratos</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600">Gestor pessoal dedicado</span>
        </li>
        <li class="flex items-start gap-3 text-sm">
          <i class="fas fa-check text-emerald-500 mt-0.5 text-xs"></i>
          <span class="text-gray-600">Avaliação de mercado gratuita</span>
        </li>
      </ul>
      <button onclick="selectPlan('premium')" class="w-full border-2 border-amber-400 text-amber-600 font-bold py-3 px-6 rounded-xl hover:bg-amber-400 hover:text-white transition-all">
        Escolher Premium
      </button>
    </div>
  </div>

  <!-- FAQ -->
  <div class="mt-16">
    <h2 class="text-2xl font-black text-navy-900 text-center mb-8">Perguntas Frequentes</h2>
    <div class="max-w-2xl mx-auto space-y-3">
      <details class="bg-white rounded-xl border border-gray-100 p-5 group">
        <summary class="font-semibold text-gray-900 cursor-pointer flex justify-between items-center">
          Pago mesmo sem vender? <i class="fas fa-plus group-open:hidden text-gray-400"></i><i class="fas fa-minus hidden group-open:block text-emerald-500"></i>
        </summary>
        <p class="text-gray-500 text-sm mt-3 leading-relaxed">Não! A taxa paga cobre a publicação e promoção do anúncio. Ao contrário das imobiliárias, não cobramos percentagem sobre o valor da venda.</p>
      </details>
      <details class="bg-white rounded-xl border border-gray-100 p-5 group">
        <summary class="font-semibold text-gray-900 cursor-pointer flex justify-between items-center">
          Quanto tempo demora a vender? <i class="fas fa-plus group-open:hidden text-gray-400"></i><i class="fas fa-minus hidden group-open:block text-emerald-500"></i>
        </summary>
        <p class="text-gray-500 text-sm mt-3 leading-relaxed">O tempo médio de venda na nossa plataforma é de 45 dias. Com o plano Pro, o imóvel é destacado nos principais portais, acelerando o processo.</p>
      </details>
      <details class="bg-white rounded-xl border border-gray-100 p-5 group">
        <summary class="font-semibold text-gray-900 cursor-pointer flex justify-between items-center">
          O pagamento é seguro? <i class="fas fa-plus group-open:hidden text-gray-400"></i><i class="fas fa-minus hidden group-open:block text-emerald-500"></i>
        </summary>
        <p class="text-gray-500 text-sm mt-3 leading-relaxed">Sim, todos os pagamentos são processados via Stripe, com encriptação SSL de última geração. Os seus dados financeiros estão completamente seguros.</p>
      </details>
      <details class="bg-white rounded-xl border border-gray-100 p-5 group">
        <summary class="font-semibold text-gray-900 cursor-pointer flex justify-between items-center">
          Posso mudar de plano? <i class="fas fa-plus group-open:hidden text-gray-400"></i><i class="fas fa-minus hidden group-open:block text-emerald-500"></i>
        </summary>
        <p class="text-gray-500 text-sm mt-3 leading-relaxed">Sim! Pode fazer upgrade do seu plano a qualquer momento. O valor pago anteriormente é descontado no novo plano.</p>
      </details>
    </div>
  </div>

  <!-- Guarantee -->
  <div class="mt-12 bg-navy-900 rounded-2xl p-8 text-center text-white">
    <div class="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
      <i class="fas fa-shield-alt text-white text-2xl"></i>
    </div>
    <h3 class="text-2xl font-black mb-2">Garantia de 30 Dias</h3>
    <p class="text-blue-200 max-w-xl mx-auto">Se não estiver satisfeito nos primeiros 30 dias, reembolsamos 100% do valor pago. Sem perguntas, sem burocracia.</p>
  </div>
</main>

<!-- PAYMENT MODAL -->
<div id="payment-modal" class="fixed inset-0 bg-black/60 z-50 hidden items-center justify-center modal-overlay">
  <div class="bg-white rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl">
    <div class="flex justify-between items-center mb-6">
      <h3 class="text-xl font-black text-navy-900">Finalizar Compra</h3>
      <button onclick="closePaymentModal()" class="text-gray-400 hover:text-gray-600 text-xl"><i class="fas fa-times"></i></button>
    </div>
    <div id="plan-summary" class="bg-gray-50 rounded-xl p-4 mb-6"></div>
    <div class="space-y-3 mb-6">
      <input type="text" id="card-number" placeholder="Número do Cartão" maxlength="19"
        class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900"
        oninput="formatCardNumber(this)">
      <div class="grid grid-cols-2 gap-3">
        <input type="text" placeholder="MM/AA" maxlength="5"
          class="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
        <input type="text" placeholder="CVV" maxlength="3"
          class="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
      </div>
      <input type="text" placeholder="Nome no Cartão"
        class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
    </div>
    <button onclick="processPayment()" class="btn-primary w-full text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2">
      <i class="fas fa-lock"></i> <span id="pay-btn-text">Pagar Agora</span>
    </button>
    <p class="text-xs text-gray-400 text-center mt-3">
      <i class="fas fa-lock mr-1 text-emerald-400"></i>Pagamento seguro via Stripe (simulação)
    </p>
  </div>
</div>

${footer()}

<script>
const plans = {
  essencial: { name: 'Plano Essencial', price: 0, priceText: 'Grátis' },
  pro: { name: 'Plano Pro', price: 990, priceText: '990€' },
  premium: { name: 'Plano Premium', price: 1990, priceText: '1.990€' }
};

let selectedPlan = null;

function selectPlan(plan) {
  const user = JSON.parse(localStorage.getItem('pd_user') || 'null');
  if (!user) {
    window.location.href = '/register?plan=' + plan;
    return;
  }
  selectedPlan = plan;
  if (plans[plan].price === 0) {
    window.location.href = '/dashboard';
    return;
  }
  document.getElementById('plan-summary').innerHTML = \`
    <div class="flex justify-between items-center">
      <div>
        <div class="font-bold text-navy-900">\${plans[plan].name}</div>
        <div class="text-sm text-gray-500">Taxa única de registo</div>
      </div>
      <div class="text-2xl font-black text-navy-900">\${plans[plan].priceText}</div>
    </div>
  \`;
  const modal = document.getElementById('payment-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closePaymentModal() {
  const modal = document.getElementById('payment-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function formatCardNumber(input) {
  let v = input.value.replace(/\\D/g, '').substring(0, 16);
  input.value = v.replace(/(\\d{4})(?=\\d)/g, '$1 ');
}

async function processPayment() {
  const btn = document.getElementById('pay-btn-text');
  btn.textContent = 'A processar...';
  await new Promise(r => setTimeout(r, 2000));
  closePaymentModal();
  alert('Pagamento processado com sucesso! Bem-vindo ao ' + plans[selectedPlan].name + '!');
  window.location.href = '/dashboard';
}
</script>
`
  return c.html(htmlPage('Planos e Preços', body))
})

// ==================== LOGIN ====================
app.get('/login', (c) => {
  const body = `
${navbar()}

<main class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
  <div class="w-full max-w-md">
    <div class="text-center mb-8">
      <a href="/" class="inline-flex items-center gap-2 mb-6">
        <div class="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
          <i class="fas fa-home text-white"></i>
        </div>
        <span class="font-bold text-navy-900 text-xl">Propriedade<span class="text-emerald-500">Direta</span></span>
      </a>
      <h1 class="text-2xl font-black text-navy-900">Bem-vindo de volta!</h1>
      <p class="text-gray-500 mt-1">Entre na sua conta para continuar</p>
    </div>
    
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div id="error-msg" class="hidden bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm mb-4"></div>
      
      <form id="login-form" class="space-y-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
          <div class="relative">
            <i class="fas fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <input type="email" id="login-email" placeholder="seu@email.com" required
              class="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
          </div>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Palavra-passe</label>
          <div class="relative">
            <i class="fas fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <input type="password" id="login-password" placeholder="••••••••" required
              class="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
          </div>
        </div>
        <button type="submit" id="login-btn" class="btn-primary w-full text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 mt-2">
          <i class="fas fa-sign-in-alt"></i> Entrar
        </button>
      </form>
      
      <div class="mt-4 text-center text-sm text-gray-500">
        <p>Não tem conta? <a href="/register" class="text-navy-800 font-semibold hover:text-emerald-500">Criar conta grátis</a></p>
      </div>
      
      <div class="mt-4 pt-4 border-t border-gray-100">
        <p class="text-xs text-gray-400 text-center mb-3">Conta de demonstração:</p>
        <div class="grid grid-cols-2 gap-2">
          <button onclick="fillDemo('seller')" class="text-xs py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 text-gray-600">
            <i class="fas fa-home mr-1"></i>Demo Vendedor
          </button>
          <button onclick="fillDemo('buyer')" class="text-xs py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 text-gray-600">
            <i class="fas fa-user mr-1"></i>Demo Comprador
          </button>
        </div>
      </div>
    </div>
  </div>
</main>

<script>
function fillDemo(type) {
  if (type === 'seller') {
    document.getElementById('login-email').value = 'joao@email.com';
    document.getElementById('login-password').value = 'password123';
  } else {
    document.getElementById('login-email').value = 'maria@email.com';
    document.getElementById('login-password').value = 'password123';
  }
}

document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = document.getElementById('login-btn');
  const errMsg = document.getElementById('error-msg');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> A entrar...';
  btn.disabled = true;
  errMsg.classList.add('hidden');
  
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: document.getElementById('login-email').value,
        password: document.getElementById('login-password').value
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao entrar');
    
    localStorage.setItem('pd_user', JSON.stringify(data.user));
    localStorage.setItem('pd_token', data.token);
    window.location.href = '/dashboard';
  } catch(err) {
    errMsg.textContent = err.message;
    errMsg.classList.remove('hidden');
    btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Entrar';
    btn.disabled = false;
  }
});
</script>
`
  return c.html(htmlPage('Entrar', body))
})

// ==================== REGISTER ====================
app.get('/register', (c) => {
  const body = `
${navbar()}

<main class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
  <div class="w-full max-w-lg">
    <div class="text-center mb-8">
      <a href="/" class="inline-flex items-center gap-2 mb-6">
        <div class="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
          <i class="fas fa-home text-white"></i>
        </div>
        <span class="font-bold text-navy-900 text-xl">Propriedade<span class="text-emerald-500">Direta</span></span>
      </a>
      <h1 class="text-2xl font-black text-navy-900">Criar Conta Grátis</h1>
      <p class="text-gray-500 mt-1">Comece a poupar nas comissões hoje mesmo</p>
    </div>
    
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div id="error-msg" class="hidden bg-red-50 border border-red-200 text-red-600 rounded-xl p-3 text-sm mb-4"></div>
      
      <!-- Role Selection -->
      <div class="mb-6">
        <p class="text-sm font-semibold text-gray-700 mb-3">Sou...</p>
        <div class="grid grid-cols-2 gap-3">
          <label class="cursor-pointer">
            <input type="radio" name="role" value="seller" class="sr-only" checked>
            <div class="role-card flex flex-col items-center p-4 rounded-xl border-2 border-navy-900 bg-navy-50 transition-all" id="role-seller">
              <i class="fas fa-home text-navy-900 text-2xl mb-2"></i>
              <span class="font-bold text-navy-900 text-sm">Vendedor</span>
              <span class="text-xs text-gray-500 mt-0.5">Quero vender</span>
            </div>
          </label>
          <label class="cursor-pointer">
            <input type="radio" name="role" value="buyer" class="sr-only">
            <div class="role-card flex flex-col items-center p-4 rounded-xl border-2 border-gray-200 transition-all" id="role-buyer">
              <i class="fas fa-search text-gray-500 text-2xl mb-2"></i>
              <span class="font-bold text-gray-700 text-sm">Comprador</span>
              <span class="text-xs text-gray-500 mt-0.5">Quero comprar</span>
            </div>
          </label>
        </div>
      </div>

      <form id="register-form" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nome Completo</label>
            <input type="text" id="reg-name" placeholder="João Silva" required
              class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Telemóvel</label>
            <input type="tel" id="reg-phone" placeholder="+351 912 345 678"
              class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
          </div>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
          <input type="email" id="reg-email" placeholder="seu@email.com" required
            class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Palavra-passe</label>
          <input type="password" id="reg-password" placeholder="Mínimo 8 caracteres" required minlength="6"
            class="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
        </div>
        <div class="flex items-start gap-3">
          <input type="checkbox" id="reg-terms" required class="mt-0.5 accent-navy-900">
          <label for="reg-terms" class="text-xs text-gray-500">
            Aceito os <a href="#" class="text-navy-800 underline">Termos de Serviço</a> e a <a href="#" class="text-navy-800 underline">Política de Privacidade</a>
          </label>
        </div>
        <button type="submit" id="reg-btn" class="btn-primary w-full text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 mt-2">
          <i class="fas fa-user-plus"></i> Criar Conta Grátis
        </button>
      </form>
      
      <div class="mt-4 text-center text-sm text-gray-500">
        <p>Já tem conta? <a href="/login" class="text-navy-800 font-semibold hover:text-emerald-500">Entrar</a></p>
      </div>
    </div>
    
    <!-- Trust badges -->
    <div class="flex justify-center gap-6 mt-6">
      <div class="flex items-center gap-1.5 text-xs text-gray-400">
        <i class="fas fa-lock text-emerald-400"></i>Dados Seguros
      </div>
      <div class="flex items-center gap-1.5 text-xs text-gray-400">
        <i class="fas fa-shield-alt text-emerald-400"></i>RGPD Compliant
      </div>
      <div class="flex items-center gap-1.5 text-xs text-gray-400">
        <i class="fas fa-check-circle text-emerald-400"></i>Sem spam
      </div>
    </div>
  </div>
</main>

<script>
// Role selection UI
document.querySelectorAll('input[name="role"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    document.getElementById('role-seller').classList.toggle('border-navy-900', e.target.value === 'seller');
    document.getElementById('role-seller').classList.toggle('bg-navy-50', e.target.value === 'seller');
    document.getElementById('role-seller').classList.toggle('border-gray-200', e.target.value !== 'seller');
    document.getElementById('role-buyer').classList.toggle('border-navy-900', e.target.value === 'buyer');
    document.getElementById('role-buyer').classList.toggle('bg-navy-50', e.target.value === 'buyer');
    document.getElementById('role-buyer').classList.toggle('border-gray-200', e.target.value !== 'buyer');
  });
});

document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = document.getElementById('reg-btn');
  const errMsg = document.getElementById('error-msg');
  const role = document.querySelector('input[name="role"]:checked').value;
  
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> A criar conta...';
  btn.disabled = true;
  errMsg.classList.add('hidden');
  
  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: document.getElementById('reg-name').value,
        email: document.getElementById('reg-email').value,
        password: document.getElementById('reg-password').value,
        role
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao criar conta');
    
    localStorage.setItem('pd_user', JSON.stringify(data.user));
    localStorage.setItem('pd_token', data.token);
    
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan');
    window.location.href = plan ? '/pricing' : '/dashboard';
  } catch(err) {
    errMsg.textContent = err.message;
    errMsg.classList.remove('hidden');
    btn.innerHTML = '<i class="fas fa-user-plus"></i> Criar Conta Grátis';
    btn.disabled = false;
  }
});
</script>
`
  return c.html(htmlPage('Criar Conta', body))
})

// ==================== DASHBOARD ====================
app.get('/dashboard', (c) => {
  const body = `
${navbar('dashboard')}

<div class="gradient-hero py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 id="dashboard-title" class="text-2xl md:text-3xl font-black text-white">Portal do Vendedor</h1>
        <p id="dashboard-subtitle" class="text-blue-200 mt-1">Gira os seus anúncios e acompanhe o interesse</p>
      </div>
      <div class="flex items-center gap-3">
        <div id="plan-badge" class="bg-white/10 border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-xl">
          <i class="fas fa-star text-emerald-400 mr-2"></i><span id="plan-label">Plano Grátis</span>
        </div>
        <button onclick="openNewPropertyModal()" class="btn-primary text-white font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm shadow-lg">
          <i class="fas fa-plus"></i> Novo Anúncio
        </button>
      </div>
    </div>
  </div>
</div>

<!-- Auth guard -->
<div id="auth-guard" class="hidden max-w-md mx-auto text-center py-20 px-4">
  <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
    <i class="fas fa-lock text-gray-400 text-2xl"></i>
  </div>
  <h2 class="text-2xl font-bold text-gray-700 mb-2">Acesso Restrito</h2>
  <p class="text-gray-400 mb-6">Tem de iniciar sessão para aceder ao dashboard</p>
  <div class="flex gap-3 justify-center">
    <a href="/login" class="btn-secondary text-white font-semibold px-6 py-3 rounded-xl">Entrar</a>
    <a href="/register" class="btn-primary text-white font-semibold px-6 py-3 rounded-xl">Criar Conta</a>
  </div>
</div>

<main id="dashboard-content" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <!-- Stats Row -->
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
    <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div class="flex items-center gap-3 mb-2">
        <div class="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
          <i class="fas fa-home text-navy-800 text-sm"></i>
        </div>
        <span class="text-xs text-gray-500 font-medium">Anúncios Ativos</span>
      </div>
      <div id="stat-active" class="text-3xl font-black text-navy-900">0</div>
    </div>
    <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div class="flex items-center gap-3 mb-2">
        <div class="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center">
          <i class="fas fa-eye text-emerald-600 text-sm"></i>
        </div>
        <span class="text-xs text-gray-500 font-medium">Visualizações</span>
      </div>
      <div id="stat-views" class="text-3xl font-black text-navy-900">0</div>
    </div>
    <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div class="flex items-center gap-3 mb-2">
        <div class="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center">
          <i class="fas fa-envelope text-amber-600 text-sm"></i>
        </div>
        <span class="text-xs text-gray-500 font-medium">Contactos</span>
      </div>
      <div id="stat-contacts" class="text-3xl font-black text-navy-900">0</div>
    </div>
    <div class="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div class="flex items-center gap-3 mb-2">
        <div class="w-9 h-9 bg-purple-50 rounded-xl flex items-center justify-center">
          <i class="fas fa-piggy-bank text-purple-600 text-sm"></i>
        </div>
        <span class="text-xs text-gray-500 font-medium">Poupança Total</span>
      </div>
      <div id="stat-savings" class="text-2xl font-black text-emerald-600">0€</div>
    </div>
  </div>

  <!-- Tabs -->
  <div class="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
    <button onclick="switchTab('properties')" id="tab-properties" class="px-5 py-2 rounded-xl text-sm font-semibold bg-white text-navy-900 shadow-sm">
      <i class="fas fa-home mr-1.5"></i>Meus Anúncios
    </button>
    <button onclick="switchTab('profile')" id="tab-profile" class="px-5 py-2 rounded-xl text-sm font-semibold text-gray-500">
      <i class="fas fa-user mr-1.5"></i>Perfil
    </button>
    <button onclick="switchTab('upgrade')" id="tab-upgrade" class="px-5 py-2 rounded-xl text-sm font-semibold text-gray-500">
      <i class="fas fa-arrow-up mr-1.5"></i>Upgrade
    </button>
  </div>

  <!-- Tab: Properties -->
  <div id="tab-content-properties">
    <div id="no-properties" class="hidden text-center py-16 bg-white rounded-2xl border border-gray-100 border-dashed">
      <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fas fa-home text-gray-300 text-3xl"></i>
      </div>
      <h3 class="text-lg font-bold text-gray-700 mb-2">Nenhum anúncio criado</h3>
      <p class="text-gray-400 mb-6 text-sm">Comece por criar o seu primeiro anúncio</p>
      <button onclick="openNewPropertyModal()" class="btn-primary text-white font-semibold px-6 py-3 rounded-xl">
        <i class="fas fa-plus mr-2"></i>Criar Primeiro Anúncio
      </button>
    </div>
    <div id="properties-list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"></div>
  </div>

  <!-- Tab: Profile -->
  <div id="tab-content-profile" class="hidden">
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-2xl">
      <h3 class="font-bold text-navy-900 text-lg mb-6">Dados do Perfil</h3>
      <div class="flex items-center gap-5 mb-8">
        <div id="profile-avatar" class="w-20 h-20 bg-navy-900 rounded-2xl flex items-center justify-center text-white font-black text-2xl"></div>
        <div>
          <div id="profile-name" class="text-xl font-black text-gray-900"></div>
          <div id="profile-email" class="text-gray-500 text-sm mt-0.5"></div>
          <div id="profile-role" class="mt-1"></div>
        </div>
      </div>
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nome</label>
          <input type="text" id="profile-name-input" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
          <input type="email" id="profile-email-input" class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900 bg-gray-50" disabled>
        </div>
        <button class="btn-primary text-white font-semibold px-6 py-3 rounded-xl text-sm" onclick="alert('Perfil atualizado!')">
          <i class="fas fa-save mr-2"></i>Guardar Alterações
        </button>
      </div>
    </div>
  </div>

  <!-- Tab: Upgrade -->
  <div id="tab-content-upgrade" class="hidden">
    <div class="bg-gradient-to-br from-navy-900 to-blue-800 rounded-2xl p-8 text-white max-w-2xl">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
          <i class="fas fa-rocket text-white text-xl"></i>
        </div>
        <div>
          <h3 class="font-black text-xl">Faça Upgrade para Pro</h3>
          <p class="text-blue-200 text-sm">Venda mais rápido com destaque nos portais</p>
        </div>
      </div>
      <div class="bg-white/10 rounded-xl p-4 mb-6">
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div class="flex items-center gap-2"><i class="fas fa-check text-emerald-400"></i>Destaque no Idealista</div>
          <div class="flex items-center gap-2"><i class="fas fa-check text-emerald-400"></i>Promoção nas redes</div>
          <div class="flex items-center gap-2"><i class="fas fa-check text-emerald-400"></i>Relatório de visitas</div>
          <div class="flex items-center gap-2"><i class="fas fa-check text-emerald-400"></i>Suporte prioritário</div>
        </div>
      </div>
      <a href="/pricing" class="btn-primary inline-flex items-center gap-2 text-white font-bold px-8 py-3 rounded-xl">
        <i class="fas fa-arrow-up"></i> Ver Todos os Planos
      </a>
    </div>
  </div>
</main>

<!-- NEW PROPERTY MODAL -->
<div id="new-property-modal" class="fixed inset-0 bg-black/60 z-50 hidden items-start justify-center overflow-y-auto modal-overlay py-6">
  <div class="bg-white rounded-2xl w-full max-w-2xl mx-4 shadow-2xl my-auto">
    <div class="flex justify-between items-center p-6 border-b border-gray-100">
      <h3 class="text-xl font-black text-navy-900">Criar Novo Anúncio</h3>
      <button onclick="closeNewPropertyModal()" class="text-gray-400 hover:text-gray-600 text-xl w-8 h-8 flex items-center justify-center">
        <i class="fas fa-times"></i>
      </button>
    </div>
    <form id="new-property-form" class="p-6 space-y-5">
      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-1.5">Título do Anúncio *</label>
        <input type="text" id="new-title" placeholder="Ex: Apartamento T3 Renovado em Lisboa, Príncipe Real" required
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
      </div>
      
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Preço (€) *</label>
          <input type="number" id="new-price" placeholder="300000" required min="10000"
            class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Tipologia *</label>
          <select id="new-type" required class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
            <option value="">Selecionar</option>
            <option value="T0">T0 (Studio)</option>
            <option value="T1">T1</option>
            <option value="T2">T2</option>
            <option value="T3">T3</option>
            <option value="T4">T4</option>
            <option value="V3">V3</option>
            <option value="V4">V4</option>
            <option value="V5">V5+</option>
          </select>
        </div>
      </div>
      
      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-1.5">Localização *</label>
        <input type="text" id="new-location" placeholder="Ex: Lisboa, Chiado" required
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
      </div>
      
      <div class="grid grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Quartos</label>
          <input type="number" id="new-bedrooms" value="2" min="0" max="10"
            class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Casa de Banho</label>
          <input type="number" id="new-bathrooms" value="1" min="1" max="10"
            class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1.5">Área (m²)</label>
          <input type="number" id="new-area" placeholder="80" min="10"
            class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900">
        </div>
      </div>
      
      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-1.5">Descrição *</label>
        <textarea id="new-description" rows="4" placeholder="Descreva detalhadamente o seu imóvel: estado de conservação, remodelações recentes, pontos de interesse próximos..." required
          class="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900 resize-none"></textarea>
      </div>
      
      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-2">Comodidades</label>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
          ${['Garagem', 'Varanda', 'Piscina', 'Jardim', 'Elevador', 'Cozinha Equipada', 'Ar Condicionado', 'Lareira', 'Porteiro'].map(f => `
            <label class="flex items-center gap-2 p-2.5 rounded-xl border border-gray-200 cursor-pointer hover:bg-gray-50">
              <input type="checkbox" name="features" value="${f}" class="accent-navy-900">
              <span class="text-xs text-gray-600">${f}</span>
            </label>
          `).join('')}
        </div>
      </div>
      
      <div class="flex gap-3 pt-2">
        <button type="button" onclick="closeNewPropertyModal()" class="flex-1 border-2 border-gray-200 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-50">
          Cancelar
        </button>
        <button type="submit" id="submit-property-btn" class="flex-1 btn-primary text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2">
          <i class="fas fa-plus"></i> Criar Anúncio
        </button>
      </div>
    </form>
  </div>
</div>

${footer()}

<script>
let currentUser = null;
let userProperties = [];

async function initDashboard() {
  currentUser = JSON.parse(localStorage.getItem('pd_user') || 'null');
  
  if (!currentUser) {
    document.getElementById('auth-guard').classList.remove('hidden');
    document.getElementById('dashboard-content').classList.add('hidden');
    return;
  }
  
  document.getElementById('dashboard-title').textContent = 'Olá, ' + currentUser.name.split(' ')[0] + '!';
  document.getElementById('plan-label').textContent = 'Plano ' + (currentUser.plan === 'pro' ? 'Pro' : currentUser.plan === 'premium' ? 'Premium' : 'Grátis');
  
  // Profile
  document.getElementById('profile-avatar').textContent = currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('profile-name').textContent = currentUser.name;
  document.getElementById('profile-email').textContent = currentUser.email;
  document.getElementById('profile-role').innerHTML = '<span class="badge-plan bg-navy-900 text-white">' + (currentUser.role === 'seller' ? 'Vendedor' : 'Comprador') + '</span>';
  document.getElementById('profile-name-input').value = currentUser.name;
  document.getElementById('profile-email-input').value = currentUser.email;
  
  await loadUserProperties();
  updateStats();
}

async function loadUserProperties() {
  try {
    const res = await fetch('/api/users/' + currentUser.id + '/properties');
    userProperties = await res.json();
    renderUserProperties();
  } catch(e) {
    console.error(e);
  }
}

function renderUserProperties() {
  const list = document.getElementById('properties-list');
  const noProps = document.getElementById('no-properties');
  const active = userProperties.filter(p => p.status === 'active');
  
  if (active.length === 0) {
    noProps.classList.remove('hidden');
    list.innerHTML = '';
    return;
  }
  
  noProps.classList.add('hidden');
  list.innerHTML = active.map(p => \`
    <article class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden fade-in">
      <div class="relative" style="height:160px">
        <img src="\${p.images?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'}" 
          alt="\${p.title}" class="w-full h-full object-cover">
        <div class="absolute top-2 right-2">
          <span class="bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">Ativo</span>
        </div>
      </div>
      <div class="p-4">
        <h3 class="font-bold text-gray-900 text-sm mb-1 line-clamp-2">\${p.title}</h3>
        <p class="text-xs text-gray-500 mb-2 flex items-center gap-1">
          <i class="fas fa-map-marker-alt text-emerald-500"></i> \${p.location}
        </p>
        <div class="flex gap-3 text-xs text-gray-500 mb-3">
          <span><i class="fas fa-bed text-navy-800 mr-0.5"></i>\${p.bedrooms}Q</span>
          <span><i class="fas fa-ruler-combined text-navy-800 mr-0.5"></i>\${p.area}m²</span>
        </div>
        <div class="flex justify-between items-center">
          <div class="font-black text-navy-900">\${new Intl.NumberFormat('pt-PT').format(p.price)}€</div>
          <div class="flex gap-2">
            <a href="/property/\${p.id}" class="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 font-semibold">Ver</a>
            <button onclick="deleteProperty(\${p.id})" class="text-xs px-3 py-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 font-semibold">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </article>
  \`).join('');
}

function updateStats() {
  const active = userProperties.filter(p => p.status === 'active');
  const totalValue = active.reduce((s, p) => s + p.price, 0);
  const savings = active.reduce((s, p) => s + Math.round(p.price * 0.05 - 990), 0);
  
  document.getElementById('stat-active').textContent = active.length;
  document.getElementById('stat-views').textContent = active.length * 47 + Math.floor(Math.random() * 20);
  document.getElementById('stat-contacts').textContent = active.length * 3 + Math.floor(Math.random() * 5);
  document.getElementById('stat-savings').textContent = new Intl.NumberFormat('pt-PT').format(Math.max(0, savings)) + '€';
}

function switchTab(tab) {
  ['properties', 'profile', 'upgrade'].forEach(t => {
    const btn = document.getElementById('tab-' + t);
    const content = document.getElementById('tab-content-' + t);
    if (t === tab) {
      btn.classList.add('bg-white', 'text-navy-900', 'shadow-sm');
      btn.classList.remove('text-gray-500');
      content.classList.remove('hidden');
    } else {
      btn.classList.remove('bg-white', 'text-navy-900', 'shadow-sm');
      btn.classList.add('text-gray-500');
      content.classList.add('hidden');
    }
  });
}

function openNewPropertyModal() {
  const modal = document.getElementById('new-property-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeNewPropertyModal() {
  const modal = document.getElementById('new-property-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

document.getElementById('new-property-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = document.getElementById('submit-property-btn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> A publicar...';
  btn.disabled = true;
  
  const features = Array.from(document.querySelectorAll('input[name="features"]:checked')).map(cb => cb.value);
  
  try {
    const res = await fetch('/api/properties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: currentUser.id,
        title: document.getElementById('new-title').value,
        price: parseInt(document.getElementById('new-price').value),
        type: document.getElementById('new-type').value,
        location: document.getElementById('new-location').value,
        bedrooms: parseInt(document.getElementById('new-bedrooms').value),
        bathrooms: parseInt(document.getElementById('new-bathrooms').value),
        area: parseInt(document.getElementById('new-area').value),
        description: document.getElementById('new-description').value,
        features,
        ownerName: currentUser.name,
        ownerEmail: currentUser.email,
      })
    });
    
    if (!res.ok) throw new Error('Erro ao criar anúncio');
    
    closeNewPropertyModal();
    await loadUserProperties();
    updateStats();
    e.target.reset();
    
    // Show success toast
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 z-50 fade-in';
    toast.innerHTML = '<i class="fas fa-check-circle"></i> Anúncio criado com sucesso!';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
    
  } catch(err) {
    alert('Erro ao criar anúncio: ' + err.message);
  } finally {
    btn.innerHTML = '<i class="fas fa-plus"></i> Criar Anúncio';
    btn.disabled = false;
  }
});

async function deleteProperty(id) {
  if (!confirm('Tem a certeza que quer remover este anúncio?')) return;
  try {
    await fetch('/api/properties/' + id, { method: 'DELETE' });
    await loadUserProperties();
    updateStats();
  } catch(e) {
    alert('Erro ao remover anúncio');
  }
}

document.addEventListener('DOMContentLoaded', initDashboard);
</script>
`
  return c.html(htmlPage('Dashboard', body))
})

export default app
