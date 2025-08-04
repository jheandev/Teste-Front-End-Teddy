# Teddy Front-End Test - Gerenciamento de Clientes (Arquitetura Micro-Frontend)

Um aplicativo moderno de gerenciamento de clientes React desenvolvido com TypeScript, Vite, Zustand e uma arquitetura micro-frontend usando Module Federation.

## Overview

## Visão geral

Este aplicativo fornece um sistema completo de gerenciamento de clientes com arquitetura micro-frontend apresentando:

- Tela de boas-vindas com transições suaves
- Lista de clientes com layout de cartão responsivo
- Operações CRUD (Criar, Ler, Atualizar, Excluir) para clientes
- Formulários baseados em modais para criação e edição de clientes
- Integração de API em tempo real
- Design responsivo para desktop e dispositivos móveis
- Arquitetura micro-frontend com Federação de Módulos
- Sistema de design com temas consistentes
- Containerização Docker

## Architecture

## Arquitetura

### Micro-Frontend Structure

```
/packages
├── /app-shell           # Host application (port 3000)
│   ├── src/
│   │   ├── components/  # WelcomeScreen component
│   │   ├── types/       # Module Federation type declarations
│   │   └── App.tsx      # Main routing and MFE consumption
│   └── vite.config.ts   # Module Federation host configuration
│
├── /mfe-customers       # Customer management micro-frontend (port 3001)
│   ├── src/
│   │   ├── components/  # CustomerCard component
│   │   ├── features/    # CustomerForm component
│   │   ├── hooks/       # useCustomers hook
│   │   ├── pages/       # CustomerList page
│   │   ├── services/    # API integration
│   │   ├── store/       # Zustand state management
│   │   └── App.tsx      # Exposed CustomerApp
│   └── vite.config.ts   # Module Federation remote configuration
│
└── /mfe-design-system   # Shared design system
    ├── src/
    │   ├── components/  # Button, Input, Card, Modal components
    │   ├── tokens/      # Design tokens (colors, typography, spacing)
    │   └── index.ts     # Centralized exports
    └── vite.config.ts   # Library build configuration
```

### Technologies Used

### Tecnologias Utilizadas

- **React 19** - Modern React com recursos mais recentes
- **TypeScript** - Type-safe JavaScript
- **Vite** - Ferramenta de construção rápida e servidor de desenvolvimento
- **Module Federation** - Orquestração de micro-frontend
- **Zustand** - Gerenciamento de estado leve
- **Design System** -Temas e componentes consistentes
- **Docker** - Conteinerização para desenvolvimento

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm

### Instalação e Desenvolvimento

1. **Clone e instale dependências:**

   ```bash
   cd teddy-test
   npm install
   ```

2. **Iniciar todos os micro-frontends simultaneamente:**

   ```bash
   npm run dev
   ```

   This starts:

   - App Shell: http://localhost:3000
   - Customer MFE: http://localhost:3001
   - Design System: Built and watched for changes

3. **Desenvolvimento de pacote individual:**

   ```bash
   # Start app-shell only
   npm run dev:app-shell

   # Start customer MFE only
   npm run dev:mfe-customers

   # Build design system
   npm run build:design-system
   ```

### Scripts Disponíveis

**Nível raiz (Monorepo):**

- `npm run dev` - Start all micro-frontends concurrently
- `npm run build` - Build all packages
- `npm run test` - Run tests across all packages
- `npm run lint` - Lint all packages

**Pacotes Individuais:**

- `npm run dev:app-shell` - Start host application (port 3000)
- `npm run dev:mfe-customers` - Start customer MFE (port 3001)
- `npm run build:design-system` - Build shared design system

## Sistema de Projeto

### Components

- **Button**: Múltiplas variantes (primária, secundária, perigosa) e tamanhos
- **Input**: Entradas de formulário com estados e rótulos de validação
- **Card**: Componente de contêiner com efeitos de foco e sombras
- **Modal**: Componente modal acessível com cenário e gerenciamento de foco

## Features

### Tela de boas-vindas (App Shell)

- Interface de boas-vindas da marca com destaques de recursos
- Transição suave para gerenciamento de clientes
- Design responsivo com estilo moderno

### Responsive Design

- Abordagem mobile-first com considerações de ponto de interrupção
- Interface amigável ao toque para dispositivos móveis
- Layouts adaptáveis que funcionam em todos os tamanhos de tela
- Espaçamento consistente e escala de tipografia

## API Integration

O cliente MFE integra-se com a API Teddy BackOffice:

- **Base URL**: `https://boasorte.teddybackoffice.com.br`
- **Endpoints**:
  - `GET /users` - Buscar todos os clientes
  - `POST /users` - Criar novo cliente
  - `PATCH /users/:id` - Atualizar cliente
  - `DELETE /users/:id` - Excluir cliente

## Configuração da Federação do Módulo

### Host (App Shell)

```typescript
federation({
  name: "app-shell",
  remotes: {
    "mfe-customers": "http://localhost:3001/assets/remoteEntry.js",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
});
```

### Remoto (MFE do Cliente)

```typescript
federation({
  name: "mfe-customers",
  filename: "remoteEntry.js",
  exposes: {
    "./CustomerApp": "./src/App.tsx",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
});
```

## Docker Development

```bash
# Development with Docker
npm run docker:dev

# Stop containers
npm run docker:stop
```

Access at: http://localhost:3000

## Diretrizes de Desenvolvimento

### Gestão de Estado

- Zustand para gerenciamento de estado leve e de alto desempenho no MFE do cliente
- Estado do componente local para questões específicas da UI
- Estado compartilhado somente quando necessário (dados do cliente, estados de carregamento)

### Estratégia de teste

- Testes unitários com Vitest e React Testing Library
- Teste de componentes para componentes de UI
- Testes de integração para interações micro-frontend
- Testes E2E com Cypress para fluxos completos de usuários

### Configuração do ambiente

Nenhuma variável de ambiente necessária para funcionalidade básica. Os endpoints da API são configurados na camada de atendimento ao cliente.
