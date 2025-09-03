# Tião Carreiro e Pardinho - Top 5 (Versão 2.0)

Bem-vindo ao projeto Top 5 - Tião Carreiro e Pardinho! Esta é uma aplicação web moderna que exibe as 5 músicas mais tocadas da lendária dupla caipira, agora completamente reformulada com Laravel 11 e ReactJS.

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como parte de um desafio técnico da Techpines e implementa as seguintes funcionalidades:

- **Frontend ReactJS**: Interface moderna e responsiva com Tailwind CSS
- **Backend Laravel 11**: API REST robusta e bem estruturada
- **Sistema de Autenticação**: Controle de acesso para administradores
- **Gestão de Músicas**: CRUD completo para músicas e sugestões
- **Docker**: Ambiente de desenvolvimento padronizado
- **Testes Automatizados**: Cobertura para backend e frontend

## 🚀 Tecnologias Utilizadas

### Backend

- **Laravel 11**: Framework PHP moderno
- **MySQL 8.0**: Banco de dados relacional
- **Laravel Sanctum**: Autenticação API
- **PHPUnit**: Testes automatizados
- **Redis**: Cache e sessões

### Frontend

- **React 18**: Biblioteca JavaScript para interfaces
- **React Router**: Roteamento SPA
- **Tailwind CSS**: Framework CSS utilitário
- **React Query**: Gerenciamento de estado do servidor
- **React Hook Form**: Gerenciamento de formulários
- **Axios**: Cliente HTTP
- **Jest & React Testing Library**: Testes automatizados

### DevOps

- **Docker**: Containerização
- **Docker Compose**: Orquestração de serviços

## 🛠️ Configuração do Ambiente de Desenvolvimento

### Pré-requisitos

- **Docker** e **Docker Compose** instalados
- **Git** para clonar o repositório

### Passo a Passo

1. **Clone o repositório**

   ```bash
   git clone <url-do-repositorio>
   cd laravel_react
   ```

2. **Configure as variáveis de ambiente do backend**

   ```bash
   cd backend
   cp .env.example .env
   ```

   Edite o arquivo `.env` com as configurações necessárias (as configurações padrão já devem funcionar com Docker).

3. **Configure as variáveis de ambiente do frontend**

   ```bash
   cd ../frontend
   echo "REACT_APP_API_URL=http://localhost:8000/api" > .env
   ```

4. **Inicie os serviços com Docker Compose**

   ```bash
   cd ..
   docker-compose up -d
   ```

5. **Execute as migrações e seeders**

   ```bash
   docker-compose exec backend php artisan migrate --seed
   ```

6. **Gere a chave da aplicação Laravel**
   ```bash
   docker-compose exec backend php artisan key:generate
   ```

### Acessando a Aplicação

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Banco de dados**: localhost:3306

### Credenciais de Administrador

- **Email**: admin@techpines.com.br
- **Senha**: password

## 📱 Funcionalidades

### Para Usuários

- Visualizar top 5 músicas mais tocadas
- Navegar pelas outras músicas com paginação
- Sugerir novas músicas através de links do YouTube
- Interface responsiva e moderna

### Para Administradores

- Todas as funcionalidades de usuário
- Aprovar/rejeitar sugestões de músicas
- Gerenciar posições no ranking
- Adicionar, editar e excluir músicas
- Dashboard administrativo

## 🧪 Executando Testes

### Testes do Backend (Laravel)

```bash
docker-compose exec backend php artisan test
```

### Testes do Frontend (React)

```bash
docker-compose exec frontend npm test
```

## 📚 Documentação da API

### Endpoints Públicos

- `GET /api/musics/top5` - Lista as 5 músicas mais tocadas
- `GET /api/musics/others` - Lista outras músicas (paginado)
- `POST /api/musics` - Sugere uma nova música
- `POST /api/auth/login` - Realiza login

### Endpoints Administrativos (Requer Autenticação)

- `GET /api/musics/pending` - Lista sugestões pendentes
- `POST /api/musics/{id}/approve` - Aprova uma música
- `POST /api/musics/{id}/reject` - Rejeita uma música
- `PUT /api/musics/{id}` - Atualiza uma música
- `DELETE /api/musics/{id}` - Remove uma música
- `GET /api/auth/me` - Dados do usuário autenticado
- `POST /api/auth/logout` - Realiza logout

## 🏗️ Estrutura do Projeto

```
laravel_react/
├── backend/                 # Aplicação Laravel
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/ # Controllers da API
│   │   │   └── Middleware/  # Middlewares customizados
│   │   └── Models/          # Models Eloquent
│   ├── config/              # Configurações
│   ├── database/
│   │   ├── migrations/      # Migrações do banco
│   │   ├── seeders/         # Seeders
│   │   └── factories/       # Factories para testes
│   ├── routes/              # Definição de rotas
│   └── tests/               # Testes automatizados
├── frontend/                # Aplicação React
│   ├── public/              # Arquivos públicos
│   └── src/
│       ├── components/      # Componentes React
│       ├── pages/           # Páginas da aplicação
│       ├── services/        # Serviços de API
│       ├── contexts/        # Contextos React
│       └── hooks/           # Hooks customizados
├── docker-compose.yml       # Configuração Docker
└── README.md               # Este arquivo
```

## 🔧 Scripts Úteis

### Backend

```bash
# Executar migrações
docker-compose exec backend php artisan migrate

# Executar seeders
docker-compose exec backend php artisan db:seed

# Limpar cache
docker-compose exec backend php artisan cache:clear

# Executar testes
docker-compose exec backend php artisan test
```

### Frontend

```bash
# Instalar dependências
docker-compose exec frontend npm install

# Executar testes
docker-compose exec frontend npm test

# Build de produção
docker-compose exec frontend npm run build
```

### Docker

```bash
# Parar todos os serviços
docker-compose down

# Rebuild containers
docker-compose up --build

# Ver logs
docker-compose logs -f [service-name]

# Executar comandos em containers
docker-compose exec [service-name] [command]
```

## 🐛 Troubleshooting

### Problemas Comuns

1. **Erro de conexão com banco de dados**

   - Verifique se o MySQL está rodando: `docker-compose ps`
   - Confira as variáveis de ambiente no `.env`

2. **Erro de CORS no frontend**

   - Verifique se a URL da API está correta no arquivo `.env` do frontend
   - Confirme se o backend está rodando na porta 8000

3. **Erro de permissões no Laravel**

   ```bash
   docker-compose exec backend chmod -R 775 storage bootstrap/cache
   ```

4. **Dependências não instaladas**
   ```bash
   docker-compose exec backend composer install
   docker-compose exec frontend npm install
   ```

## 📈 Próximas Melhorias

- [ ] Implementar websockets para atualizações em tempo real
- [ ] Adicionar sistema de cache avançado
- [ ] Implementar upload de thumbnails customizadas
- [ ] Adicionar sistema de favoritos
- [ ] Implementar notificações push
- [ ] Adicionar analytics de visualizações

## 👥 Contribuição

Este projeto foi desenvolvido como parte de um teste técnico. Para contribuições:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato

**Desenvolvido para**: Techpines  
**Contato**: jansen@techpines.com.br

---

_Este projeto representa a evolução do sistema original, implementando as melhores práticas de desenvolvimento moderno com Laravel e React._
