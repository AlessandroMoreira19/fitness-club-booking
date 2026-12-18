<div align="center">
  <h1>Fitness Club Booking</h1>

  <p>
    Sistema web <strong>Full Stack</strong> para gerenciamento e agendamento de aulas personalizadas com Personal Trainers, construído com <strong>Node.js</strong>, <strong>Express</strong>, <strong>MongoDB Atlas</strong> e renderização gráfica em <strong>HTML5 Canvas 2D</strong>.
  </p>

  <p>
    <a href="https://fitness-club-booking.vercel.app" target="_blank">
      <img src="https://img.shields.io/badge/Demo_ao_Vivo-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Acessar Demo ao Vivo" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Node.js-Runtime-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express-5.3-000000?style=flat-square&logo=express&logoColor=white" alt="Express.js" />
    <img src="https://img.shields.io/badge/MongoDB_Atlas-6.21-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
    <img src="https://img.shields.io/badge/HTML5-Canvas_2D-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5 Canvas" />
    <img src="https://img.shields.io/badge/JavaScript-Fetch_API-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  </p>
</div>

---

## Sobre o Projeto

O **Fitness Club Booking** digitaliza o fluxo de reserva de sessões de treino em academias e estúdios personalizados, substituindo controles manuais de lotação por validações consistentes no servidor e persistência em nuvem.

A plataforma oferece páginas institucionais completas, composição tipográfica e visual renderizada dinamicamente via **HTML5 Canvas 2D** e um painel retrátil de inscrição assíncrona integrado ao **MongoDB Atlas** para garantir respeito ao limite de vagas por turma e unicidade de CPF em cada horário.

---

## Funcionalidades Principais

- **Agendamento assíncrono em painel retrátil:** gaveta interativa (`#painel`) com transição animada que consulta a grade de horários e envia matrículas via `fetch` (`POST /cadastrar_aulas`) sem recarregar a página.
- **Controle automático de capacidade por turma:** validação no backend que limita cada horário da grade (IDs `1` a `12`, das `08h00` às `19h00`) a no máximo **4 participantes**.
- **Prevenção de agendamentos duplicados:** verificação de unicidade combinando `{ cpf, horario }` no banco de dados antes de confirmar novas reservas.
- **Renderização gráfica adaptativa em HTML5 Canvas 2D:** banners tipográficos desenhados programaticamente com gradientes e sombras (`home.js`, `agendamentos.js` e `sobre.js`), recalculados automaticamente no evento `resize` da janela.
- **Navegação institucional completa:** páginas dedicadas de **Home** (apresentação, diferenciais e mapa), **Agendamentos** (grade de 12 modalidades e reserva), **Sobre** (arquitetura do sistema) e **Autores**.

---

## Arquitetura & Decisões Técnicas

- **Regras de negócio garantidas no servidor (`servidor.js`):** o endpoint `POST /cadastrar_aulas` executa `countDocuments({ horario })` para validar a lotação máxima de 4 vagas e `findOne({ cpf, horario })` para bloquear inscrições repetidas antes de persistir via `insertOne` na coleção `Agendamentos` (banco `DataBase`).
- **Comunicação assíncrona JSON (`public/agendamentos.js`):** interceptação do envio do formulário no cliente com `preventDefault()`, serialização JSON dos campos `usuario`, `cpf` e `horario` via Fetch API e exibição imediata da resposta textual retornada pela API Express.
- **Entrega estática desacoplada no Express 5:** middlewares `express.static` servem as interfaces de `views/` e os ativos de `public/`, mantendo rotas enxutas (`GET /`, `GET /home` e `POST /cadastrar_aulas`).
- **Configuração por variáveis de ambiente (`dotenv`):** porta HTTP (`PORT`) e string de conexão do cluster (`MONGO_URI`) isoladas em arquivo `.env` fora do controle de versão.

---

## Stack Tecnológica

| Camada | Tecnologias / Pacotes (`package.json`) |
| :--- | :--- |
| **Back-end** | Node.js, `express` (`^5.3.0`), `dotenv` (`^16.6.1`) |
| **Banco de Dados** | MongoDB Atlas — Driver oficial `mongodb` (`^6.21.0`) |
| **Front-end** | HTML5, CSS3 (Flexbox & Keyframe Animations), JavaScript ES6+ (`fetch`, HTML5 Canvas 2D API) |

---

## Estrutura do Projeto

```text
fitness-club-booking/
├── servidor.js                 # Servidor Express 5, conexão MongoDB e rota POST /cadastrar_aulas
├── package.json                # Dependências do projeto (express, mongodb, dotenv)
├── views/
│   ├── home.html               # Página inicial institucional
│   ├── agendamentos.html       # Grade de horários e painel retrátil de reserva
│   ├── sobre.html              # Visão geral técnica e referências do sistema
│   └── autores.html            # Apresentação dos desenvolvedores
└── public/
    ├── agendamentos.js         # Controle do painel retrátil, Canvas 2D e requisição Fetch (POST)
    ├── home.js                 # Renderização responsiva em Canvas 2D da Home
    ├── sobre.js                # Renderização responsiva em Canvas 2D da página Sobre
    ├── main.css                # Estilos globais, layout responsivo e animações
    ├── Tabela.png              # Grade visual das 12 aulas e horários disponíveis
    ├── feitness_club.png       # Logotipo do projeto
    ├── Gym-Home.jpg            # Imagem de destaque da Home
    ├── Gym-Agendamentos.jpg    # Imagem de destaque de Agendamentos
    ├── Gym-Sobre.jpg           # Imagem de destaque da página Sobre
    ├── Autores.jpg             # Foto da equipe
    └── favicon.ico             # Ícone do navegador
```

---

## Como Executar Localmente

### Pré-requisitos
- **Node.js** 18+ e **npm**
- Instância MongoDB local ou cluster gratuito no [MongoDB Atlas](https://www.mongodb.com/atlas)

### Passo a passo

1. **Clone o repositório e instale as dependências:**
   ```bash
   git clone https://github.com/AlessandroMoreira19/fitness-club-booking.git
   cd fitness-club-booking
   npm install
   ```

2. **Configure o arquivo `.env` na raiz do projeto:**
   Crie um arquivo `.env` definindo a porta do servidor e a URI de conexão do MongoDB lidas em `servidor.js`:
   ```env
   PORT=3000
   MONGO_URI=mongodb+srv://<usuario>:<senha>@<seu-cluster>.mongodb.net/?retryWrites=true&w=majority
   ```

3. **Inicie o servidor:**
   ```bash
   node servidor.js
   ```
   Acesse `http://localhost:3000` no navegador.

---

## Autor

Desenvolvido por **Alessandro Moreira**

- **Demo ao Vivo:** [fitness-club-booking.vercel.app](https://fitness-club-booking.vercel.app)
- **Portfólio:** [alessandromoreira19.vercel.app](https://alessandromoreira19.vercel.app)
- **Página do Projeto:** [alessandromoreira19.vercel.app/projetos/fitness-club-booking](https://alessandromoreira19.vercel.app/projetos/fitness-club-booking)
- **GitHub:** [@AlessandroMoreira19](https://github.com/AlessandroMoreira19)
