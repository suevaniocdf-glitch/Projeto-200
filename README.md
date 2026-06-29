# Projeto 200 · CRM — Publicação (Netlify + Firebase)

App em **React + Vite**. O front-end vai para a **Netlify** e os dados ficam no **Firebase (Firestore)**.
Enquanto o Firebase não estiver configurado, o app já roda — salvando localmente no navegador (localStorage).

## Estrutura dos arquivos

```
projeto-200/
├── index.html
├── package.json
├── vite.config.js
├── netlify.toml
├── .gitignore
└── src/
    ├── App.jsx            ← o aplicativo (todas as telas)
    ├── main.jsx           ← ponto de entrada
    ├── storage.js         ← salva/carrega (Firestore ou local)
    └── firebase-config.js ← 🔧 SUAS credenciais do Firebase vão AQUI
```

---

## 1. Rodar no seu computador

Precisa do **Node.js 18+** (https://nodejs.org).

```bash
cd projeto-200
npm install      # baixa as dependências
npm run dev      # abre em http://localhost:5173
```

Acesso do desenvolvedor (demonstração): **suevanio@apec / 2012**

Para gerar a versão de produção (pasta `dist/`):

```bash
npm run build
```

---

## 2. Criar o projeto no Firebase e pegar as credenciais

1. Acesse **https://console.firebase.google.com** e clique em **Adicionar projeto**.
2. Dê um nome (ex.: `projeto-200`), avance e crie. (Pode desativar o Google Analytics.)
3. No menu lateral, abra **Criar → Firestore Database** → **Criar banco de dados**.
   - Escolha **Iniciar no modo de teste** (libera leitura/escrita por 30 dias — bom para começar).
   - Escolha o local (ex.: `southamerica-east1`).
4. Volte para a **Visão geral do projeto** (engrenagem ⚙️ → **Configurações do projeto**).
5. Em **Seus apps**, clique no ícone **`</>` (Web)** para registrar um app web. Dê um apelido e registre (não precisa marcar Hosting).
6. O Firebase vai mostrar um bloco `const firebaseConfig = { ... }`. **Copie esses valores.**
7. Cole-os em **`src/firebase-config.js`**, preenchendo os campos:

```js
export const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "projeto-200.firebaseapp.com",
  projectId: "projeto-200",
  storageBucket: "projeto-200.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123",
};
```

Pronto: assim que esses campos têm valor, o app passa a ler e gravar no Firestore automaticamente
(num documento único `projeto200/estado`).

### Regras de segurança (importante)

O “modo de teste” expira em 30 dias. Em **Firestore → Regras**, para um começo simples e aberto:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;   // ⚠️ aberto — qualquer um pode ler/gravar
    }
  }
}
```

> Isso deixa o banco público. Para uso real, recomendo depois adicionar **Firebase Authentication**
> e trocar a regra para `allow read, write: if request.auth != null;`. Posso te ajudar nesse passo.

---

## 3. Publicar na Netlify

**Opção A — via GitHub (recomendada, atualiza sozinho a cada mudança):**

1. Suba a pasta `projeto-200` para um repositório no GitHub.
2. Em **https://app.netlify.com** → **Add new site → Import an existing project** → conecte o GitHub e escolha o repositório.
3. A Netlify lê o `netlify.toml` automaticamente:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Clique em **Deploy**. Em ~1 min o site fica no ar com um endereço `*.netlify.app`.

**Opção B — arrastar e soltar (rápida, sem GitHub):**

1. Rode `npm run build` localmente.
2. Em **https://app.netlify.com/drop**, arraste a pasta **`dist`** gerada.

> Se você mudar as credenciais do Firebase, rode `npm run build` de novo (ou faça novo commit no GitHub) para republicar.

---

## Observações

- **Banco em um único documento:** todo o estado do app fica em `projeto200/estado` (~75 KB; limite do Firestore é 1 MB). Suficiente com folga.
- **Login:** o sistema de login atual é uma **simulação** (senhas em texto, guardadas junto com os dados). Para produção de verdade, o ideal é migrar o login para o **Firebase Authentication**. Me avise que eu adapto.
- **Realizado por PDF:** o botão de “Enviar PDF do ACMS” hoje recalcula os números a partir dos batismos já carregados (demonstração). A leitura real do PDF precisa de um passo extra (função de back-end); posso montar quando quiser.
