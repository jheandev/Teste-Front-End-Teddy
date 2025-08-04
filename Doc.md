# Teddy Test - Customer Management Application

## 📋 Visão Geral do Projeto

Este é um projeto de gerenciamento de clientes desenvolvido como parte do teste técnico da Teddy. A aplicação utiliza uma **arquitetura de micro-frontends** com React, TypeScript e Vite, demonstrando boas práticas de desenvolvimento moderno.

### 🎯 Objetivos do Projeto

- Criar uma aplicação responsiva de gerenciamento de clientes
- Implementar operações CRUD (Create, Read, Update, Delete)
- Demonstrar arquitetura de micro-frontends
- Seguir padrões de código e commits convencionais
- Aplicar design system consistente

## 🏗️ Arquitetura do Sistema

### Estrutura de Micro-Frontends

O projeto é organizado em **3 micro-frontends principais**:

```
packages/
├── app-shell/          # Aplicação principal (Host)
├── mfe-customers/      # Micro-frontend de clientes
└── mfe-design-system/  # Sistema de design compartilhado
```

#### 1. **App Shell** (Host Application)
- **Porta**: 3000
- **Responsabilidade**: Container principal que carrega outros micro-frontends
- **Tecnologias**: React 19, Vite, Module Federation
- **Funcionalidades**:
  - Tela de boas-vindas
  - Carregamento dinâmico do micro-frontend de clientes
  - Tratamento de erros

#### 2. **MFE Customers** (Remote Application)
- **Porta**: 3001
- **Responsabilidade**: Gerenciamento completo de clientes
- **Tecnologias**: React 19, Zustand, Vite, Module Federation
- **Funcionalidades**:
  - Listagem de clientes
  - Criação de novos clientes
  - Edição de clientes existentes
  - Exclusão de clientes
  - Paginação e busca

#### 3. **MFE Design System** (Shared Library)
- **Responsabilidade**: Componentes UI reutilizáveis e tokens de design
- **Tecnologias**: React, TypeScript
- **Componentes**:
  - Button, Input, Card, Modal
  - Tokens de cores, tipografia e espaçamento

## 🛠️ Tecnologias Utilizadas

### Core Technologies
- **React 19**: Framework principal
- **TypeScript**: Tipagem estática
- **Vite**: Build tool e dev server
- **Module Federation**: Micro-frontends

### State Management & HTTP
- **Zustand**: Gerenciamento de estado
- **Fetch API**: Requisições HTTP

### Styling & Design
- **Design System próprio**: Tokens e componentes
- **CSS-in-JS**: Estilos inline com TypeScript

### Testing
- **Vitest**: Testes unitários
- **React Testing Library**: Testes de componentes
- **Playwright**: Testes E2E

### Development Tools
- **ESLint**: Linting
- **Prettier**: Formatação
- **Conventional Commits**: Padrão de commits

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js 18+ 
- npm, yarn ou pnpm

### Instalação

1. **Clone o repositório**:
```bash
git clone <repository-url>
cd teddy-test
```

2. **Instale as dependências**:
```bash
npm install
```

3. **Instale dependências dos micro-frontends**:
```bash
# Design System
cd packages/mfe-design-system
npm install
npm run build

# MFE Customers
cd ../mfe-customers
npm install

# App Shell
cd ../app-shell
npm install
```

### Executando em Desenvolvimento

**⚠️ ORDEM IMPORTANTE**: Execute sempre nesta ordem:

1. **Primeiro, inicie o MFE Customers** (porta 3001):
```bash
cd packages/mfe-customers
npm run dev
```

2. **Depois, inicie o App Shell** (porta 3000):
```bash
cd packages/app-shell
npm run dev
```

3. **Acesse a aplicação**:
```
http://localhost:3000
```

### Por que essa ordem é importante?

O App Shell (host) precisa do MFE Customers (remote) rodando para conseguir carregar o micro-frontend. Se o remote não estiver disponível, você verá erros de Module Federation.

## 🏛️ Arquitetura Detalhada

### Module Federation

O **Module Federation** é a tecnologia que permite que diferentes aplicações React sejam executadas de forma independente e se comuniquem entre si.

#### Como funciona:

1. **Host (app-shell)**: Consome micro-frontends remotos
2. **Remote (mfe-customers)**: Expõe componentes para serem consumidos
3. **Shared Dependencies**: React e React-DOM são compartilhados

#### Configuração no Host (app-shell):
```typescript
federation({
  name: 'app_shell',
  remotes: {
    'mfe_customers': {
      type: 'module',
      name: 'mfe_customers',
      entry: 'http://localhost:3001/remoteEntry.js',
    },
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
})
```

#### Configuração no Remote (mfe-customers):
```typescript
federation({
  name: 'mfe_customers',
  filename: 'remoteEntry.js',
  library: { type: 'module' },
  exposes: {
    './CustomerApp': './src/App.tsx',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
})
```

### Estado da Aplicação

#### Zustand Store (mfe-customers)
```typescript
interface CustomerStore {
  customers: Customer[];
  loading: boolean;
  error: string | null;
  
  // Actions
  fetchCustomers: () => Promise<void>;
  createCustomer: (data: Omit<Customer, 'id'>) => Promise<void>;
  editCustomer: (id: number, data: Omit<Customer, 'id'>) => Promise<void>;
  removeCustomer: (id: number) => Promise<void>;
}
```

### API Integration

A aplicação consome a API da Teddy:

- **Base URL**: `https://boasorte.teddybackoffice.com.br`
- **Endpoints**:
  - `GET /users` - Listar clientes
  - `POST /users` - Criar cliente  
  - `PATCH /users/{id}` - Atualizar cliente
  - `DELETE /users/{id}` - Deletar cliente

#### Exemplo de Customer:
```typescript
interface Customer {
  id: number;
  name: string;
  salary: number;
  companyValuation: number;
  createdAt: string;
  updatedAt: string;
}
```

## 📁 Estrutura de Pastas

### App Shell
```
packages/app-shell/
├── src/
│   ├── components/
│   │   └── WelcomeScreen.tsx    # Tela inicial
│   ├── types/
│   │   └── federation.d.ts      # Tipos para Module Federation
│   ├── App.tsx                  # Componente principal
│   └── main.tsx                 # Entry point
├── vite.config.ts               # Configuração do Vite + Federation
└── package.json
```

### MFE Customers
```
packages/mfe-customers/
├── src/
│   ├── components/
│   │   └── CustomerCard.tsx     # Card do cliente
│   ├── features/
│   │   └── CustomerForm.tsx     # Formulário de criação/edição
│   ├── hooks/
│   │   └── useCustomers.ts      # Hook personalizado
│   ├── pages/
│   │   └── CustomerList.tsx     # Página principal
│   ├── services/
│   │   └── customerService.ts   # Chamadas à API
│   ├── store/
│   │   └── customerStore.ts     # Estado global com Zustand
│   ├── App.tsx                  # Componente exposto
│   └── main.tsx                 # Entry point
├── vite.config.ts
└── package.json
```

### MFE Design System
```
packages/mfe-design-system/
├── src/
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── index.ts             # Exports
│   ├── tokens/
│   │   ├── colors.ts            # Paleta de cores
│   │   ├── typography.ts        # Configurações de fonte
│   │   ├── spacing.ts          # Espaçamentos
│   │   └── index.ts
│   └── index.ts                 # Entry point principal
├── vite.config.ts
└── package.json
```

## 🎨 Design System

### Paleta de Cores
```typescript
colors: {
  primary: {
    500: '#4F46E5',    // Roxo principal
    600: '#4338CA',
  },
  background: {
    primary: '#FFFFFF',   // Branco
    secondary: '#F9FAFB', // Cinza claro
  },
  text: {
    primary: '#111827',   // Cinza muito escuro
    secondary: '#6B7280', // Cinza médio
  },
  error: {
    500: '#DC2626',      // Vermelho
    600: '#B91C1C',
  }
}
```

### Componentes

#### Button
```typescript
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}
```

#### Input
```typescript
interface InputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
}
```

## 🧪 Testes

### Estrutura de Testes

```
src/
├── components/
│   └── __tests__/
│       ├── Button.test.tsx
│       ├── Card.test.tsx
│       └── Input.test.tsx
├── hooks/
│   └── __tests__/
│       └── useCustomers.test.ts
└── test/
    ├── integration/
    │   └── customer-flow.test.tsx
    └── setup.ts
```

### Executando Testes

```bash
# Testes unitários
npm run test

# Testes com UI
npm run test:ui

# Testes E2E
npm run e2e
```

### Exemplo de Teste
```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button', () => {
  it('should call onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## 🔧 Desenvolvimento

### Comandos Úteis

```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Testes
npm run test
npm run test:ui

# Linting
npm run lint

# Type checking
npm run type-check
```

### Convenções de Código

#### Commits (Conventional Commits)
```bash
feat: add customer creation modal
fix: resolve pagination issue
docs: update API documentation
style: format customer card component
refactor: extract customer service logic
test: add unit tests for customer store
```

#### Naming Conventions
- **Componentes**: PascalCase (`CustomerCard.tsx`)
- **Hooks**: camelCase com prefixo `use` (`useCustomers.ts`)
- **Services**: camelCase (`customerService.ts`)
- **Types**: PascalCase (`Customer`, `CustomerStore`)

#### File Organization
- Um componente por arquivo
- Co-locate testes com componentes
- Barrel exports em `index.ts`
- Separar lógica de UI da lógica de negócio

## 🚨 Troubleshooting

### Problemas Comuns

#### 1. "Failed to resolve import mfe_customers/CustomerApp"
**Causa**: MFE Customers não está rodando na porta 3001

**Solução**:
```bash
cd packages/mfe-customers
npm run dev
```

#### 2. "remoteEntryExports is undefined"
**Causa**: Configuração incorreta do Module Federation

**Solução**:
1. Limpar cache: `rm -rf .__mf__temp node_modules/.vite`
2. Reiniciar ambos os serviços
3. Verificar se as portas estão corretas

#### 3. Tela em branco após "Get Started"
**Causa**: Erro no carregamento do micro-frontend

**Solução**:
1. Abrir DevTools (F12)
2. Verificar console para erros
3. Verificar se ambos os serviços estão rodando
4. Verificar Network tab para requisições falhando

#### 4. Erro de CORS
**Causa**: Configuração de CORS na API

**Solução**:
- Verificar se a API permite requests do localhost
- Adicionar headers necessários nas requisições

#### 5. Tipos TypeScript não encontrados
**Causa**: Design system não foi buildado

**Solução**:
```bash
cd packages/mfe-design-system
npm run build
```

### Debug Tips

1. **Use o ErrorBoundary**: Já implementado no App Shell
2. **Console logs**: Adicione logs para debugar carregamento
3. **Network tab**: Verifique requisições HTTP
4. **React DevTools**: Para debug de componentes
5. **Vite DevTools**: Para debug de Module Federation

### Logs Importantes

```typescript
// Carregamento do micro-frontend
console.log('Loading mfe_customers/CustomerApp...');
console.log('Module loaded:', module);

// Requisições da API
console.log('Fetching customers...');
console.log('API Response:', response);

// Errors
console.error('Module Federation Error:', error);
console.error('API Error:', error);
```

## 🌐 Deploy

### Build para Produção

```bash
# Build design system
cd packages/mfe-design-system
npm run build

# Build mfe-customers
cd ../mfe-customers
npm run build

# Build app-shell
cd ../app-shell
npm run build
```

### Docker (Desenvolvimento)

```bash
# Build da imagem
docker build -t teddy-test .

# Executar container
docker run -p 3000:3000 teddy-test
```

### Vercel (Produção)

O projeto está configurado para deploy no Vercel:

1. Fazer push para o repositório
2. Conectar repositório no Vercel
3. Deploy automático será executado

## 📝 Próximos Passos

### Melhorias Sugeridas

1. **Autenticação**: Implementar login/logout
2. **Caching**: Adicionar cache para requisições
3. **Offline Support**: PWA com Service Workers
4. **Internacionalização**: Suporte a múltiplos idiomas
5. **Acessibilidade**: Melhorar ARIA labels
6. **Performance**: Lazy loading, memoização
7. **Monitoramento**: Adicionar analytics e error tracking

### Arquitetura

1. **Micro-frontend de Auth**: Separar autenticação
2. **Shared State**: Estado compartilhado entre MFEs
3. **Event Bus**: Comunicação entre micro-frontends
4. **Micro-frontend Router**: Roteamento distribuído

## 🤝 Contribuição

### Como Contribuir

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-funcionalidade`
3. Commit suas mudanças: `git commit -m 'feat: add nova funcionalidade'`
4. Push para a branch: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request

### Code Review Checklist

- [ ] Código segue as convenções estabelecidas
- [ ] Testes foram adicionados/atualizados
- [ ] Documentação foi atualizada
- [ ] Build passa sem erros
- [ ] Tipos TypeScript estão corretos
- [ ] Não há console.logs desnecessários

## 📚 Recursos Adicionais

### Documentação Oficial
- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Module Federation](https://module-federation.io/)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [Vitest](https://vitest.dev/)

### Tutoriais Recomendados
- [Micro-frontends with Module Federation](https://webpack.js.org/concepts/module-federation/)
- [React Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)

---

## 🎓 Para Desenvolvedores Junior

### Conceitos Importantes para Entender

1. **Micro-frontends**: Arquitetura que permite dividir uma aplicação em partes menores e independentes
2. **Module Federation**: Tecnologia que permite compartilhar código entre aplicações diferentes
3. **State Management**: Como gerenciar o estado (dados) da aplicação
4. **Component Composition**: Como combinar componentes menores para criar interfaces complexas
5. **API Integration**: Como consumir dados de um servidor externo
6. **Testing Strategy**: Como garantir que o código funciona corretamente

### Dicas de Aprendizado

1. **Comece pelo básico**: Entenda React e TypeScript primeiro
2. **Experimente**: Faça mudanças no código e veja o que acontece
3. **Use o debugger**: Console.log é seu amigo para entender o fluxo
4. **Leia os erros**: As mensagens de erro geralmente dizem exatamente o que está errado
5. **Pratique TDD**: Escreva testes antes do código quando possível

### Exercícios Práticos

1. **Adicione um novo campo**: Adicione "email" ao modelo Customer
2. **Crie um novo componente**: Faça um componente de busca
3. **Implemente filtros**: Adicione filtros por salário
4. **Melhore a UX**: Adicione loading states melhores
5. **Adicione validação**: Valide os dados do formulário

Lembre-se: **não tenha medo de quebrar coisas**! É assim que se aprende. 🚀