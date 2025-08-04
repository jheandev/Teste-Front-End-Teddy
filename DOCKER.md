# 🐳 Docker - Teddy Customer Management

## 🚀 **Setup para Desenvolvimento**

```bash
# Iniciar desenvolvimento
npm run docker:dev

# Iniciar em background  
npm run docker:dev:detached

# Parar serviços
npm run docker:stop
```

**Acesso:** http://localhost:3000

## 📁 **ARQUIVOS:**

```
📦 /
├── 🐳 docker-compose.yml  # Orquestração
├── 🐳 Dockerfile.dev      # Container de desenvolvimento  
└── 📋 DOCKER.md          # Este guia
```

## 🛠 **COMO FUNCIONA:**

1. **Build do Design System** - Constrói primeiro para resolver dependências
2. **Instala dependências** - NPM install em todos os packages
3. **Inicia desenvolvimento** - Roda concurrentemente app-shell + mfe-customers
4. **Resolve aliases** - Vite mapeia `@teddy/design-system` para o build

## 🔍 **TROUBLESHOOTING:**

### **❌ Porta em uso**
```bash
npm run docker:stop
docker system prune -f
```

### **❌ Verificar logs**
```bash
docker compose logs app
```

### **❌ Design System não encontrado**
O container agora constrói automaticamente o design system antes de iniciar.

## 💡 **RECOMENDAÇÃO:**

- **Desenvolvimento:** `npm run dev` (mais rápido)
- **Teste Docker:** `npm run docker:dev` (funcional)