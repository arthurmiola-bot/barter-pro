# Barter Pro 🌾

App de negociacao de insumos agricolas **em sacas de grao**.
Single-file (index.html) + PWA, hospedado no GitHub Pages, dados no Firebase.

## Arquivos deste pacote
```
barter-pro/
├── index.html        <- o app (todo o codigo esta aqui)
├── manifest.json     <- configuracao do PWA (instalar na tela inicial)
├── sw.js             <- service worker (cache/offline; network-first)
├── firestore.rules   <- regras de seguranca do Firestore
├── README.md         <- este arquivo
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

---

## PARTE 1 — Criar o projeto no Firebase

1. Acesse https://console.firebase.google.com e clique em **Adicionar projeto**. De um nome (ex: `barter-pro`).
2. No menu lateral, **Build > Authentication > Comecar**. Aba **Sign-in method**, ative **E-mail/senha**.
3. **Build > Firestore Database > Criar banco de dados**. Comece em modo de producao, escolha a regiao (ex: `southamerica-east1`).
4. Aba **Regras** do Firestore: apague tudo, cole o conteudo de `firestore.rules` deste pacote e clique em **Publicar**.
5. Clique na engrenagem (canto superior esquerdo) > **Configuracoes do projeto**. Role ate **Seus apps**, clique no icone **Web ( </> )**, de um apelido e registre. O Firebase vai mostrar um bloco `const firebaseConfig = { ... }`. **Copie esses valores.**

## PARTE 2 — Colar a config no app

1. Abra o `index.html` num editor de texto.
2. Procure por `const FB = {` (perto do inicio do `<script type="module">`).
3. Substitua os campos pelos valores que voce copiou:
   ```js
   const FB = {
     apiKey: "...",
     authDomain: "...",
     projectId: "...",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "..."
   };
   ```
4. Salve o arquivo.

## PARTE 3 — Subir no GitHub

1. Em https://github.com, clique em **New repository**. Nome: `barter-pro`. Marque **Public**. Crie.
2. Na pagina do repositorio: **Add file > Upload files**.
3. Arraste **todos os arquivos do pacote** (index.html, manifest.json, sw.js, firestore.rules, README.md) **e a pasta `icons`** (com os 2 PNGs dentro). O GitHub mantem a pasta.
   - Dica: se a pasta `icons` nao subir junto, suba os PNGs e, no campo de nome, digite `icons/icon-192.png` e `icons/icon-512.png` para recriar a pasta.
4. Clique em **Commit changes**.
5. Va em **Settings > Pages**. Em **Source**, escolha **Deploy from a branch**, branch **main**, pasta **/(root)**, e **Save**.
6. Aguarde 1-2 min. O link aparece no topo: `https://SEU-USUARIO.github.io/barter-pro/`

## PARTE 4 — Autorizar o dominio e criar o 1o usuario (Diretor)

1. No Firebase, **Authentication > Settings > Authorized domains > Add domain** e adicione `SEU-USUARIO.github.io`.
2. Ainda em **Authentication > Users > Adicionar usuario**: crie seu e-mail e senha. **Copie o UID** que aparece na lista.
3. No **Firestore Database > Iniciar colecao**, crie a colecao `usuarios`.
   - **ID do documento:** cole exatamente o **UID** do passo anterior.
   - Adicione os campos:
     | Campo      | Tipo   | Valor                |
     |------------|--------|----------------------|
     | nome       | string | Seu Nome             |
     | email      | string | seu@email.com        |
     | perfil     | string | diretor              |
     | empresaId  | string | acf                  |
     | lojaId     | string | (deixe vazio)        |
     | lojaNome   | string | (deixe vazio)        |
   - Salve. (`empresaId` pode ser qualquer texto; use o mesmo para toda a empresa, ex: `acf`.)
4. Abra o link do app, faca login. Como **Diretor** voce ja pode: cadastrar lojas, campanhas, criar os demais usuarios (vendedores/gerentes) direto no app, e importar a tabela de custos pelo Excel.

## PARTE 5 — Importar custos (Excel)

No app, aba **Diretor > Importar Tabela de Custos**. Colunas, nesta ordem:

`Campanha | Grupo | Produto | Principio Ativo | Custo | Valorizacao | Mes Referencia`

- **Valorizacao** = desconto % que entra **so** na conversao para sacas (nao mexe no preco de lista em R$). Pode deixar vazio (= 0).
- Exemplo: `Safra 26/27 | Bayer | Priori Top | azoxistrobina | 120,00 | 5 | ago/26`

---

## Como a negociacao em grao funciona
- O vendedor digita o **grao** (Soja por padrao) e o **R$/saca** em cada cotacao.
- Preco de lista em R$ = custo / (1 - margem do grupo). **A valorizacao nao altera esse valor.**
- Sacas = preco_lista_R$ x (1 - valorizacao/100) / preco_grao.
- O vendedor ve: total em **sacas**, **R$** equivalente e um **semaforo** de margem.

## Atualizar o app depois
Suba o `index.html` novo no GitHub (Add file > Upload, substituindo). Se quiser forcar a atualizacao em quem ja instalou, abra o `sw.js` e troque `barter-pro-v1` por `barter-pro-v2` (e assim por diante) antes de subir.
