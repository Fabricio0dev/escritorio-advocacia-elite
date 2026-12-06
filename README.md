# Vanguardia & Alencar — Advocacia Estratégica

Site institucional premium para escritório de advocacia, com direção visual _Architectural Quiet Luxury_:
paleta obsidiana e dourado, tipografia editorial, movimento cinematográfico discreto e foco em
acessibilidade, desempenho e conformidade com a publicidade da advocacia.

> **Identidade demonstrativa.** “Vanguardia & Alencar” é um nome fictício usado para demonstração.
> Advogados, inscrições na OAB, endereço, telefone, CNPJ e demais dados institucionais **não foram
> inventados**: aparecem como “A configurar” até que sejam preenchidos em
> [`src/config/firmData.ts`](src/config/firmData.ts).

---

## Sumário

- [Stack](#stack)
- [Requisitos](#requisitos)
- [Instalação e uso](#instalação-e-uso)
- [Scripts](#scripts)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Personalização](#personalização)
- [Publicação no GitHub Pages](#publicação-no-github-pages)
- [Domínio próprio](#domínio-próprio)
- [SEO](#seo)
- [Acessibilidade e movimento](#acessibilidade-e-movimento)
- [Privacidade do Concierge Jurídico](#privacidade-do-concierge-jurídico)
- [Pendências de configuração](#pendências-de-configuração)

## Stack

| Camada       | Tecnologia                                                                 |
| ------------ | -------------------------------------------------------------------------- |
| Build        | [Vite 8](https://vite.dev) (multipágina)                                    |
| Interface    | React 19 + TypeScript (modo estrito)                                       |
| Estilos      | Tailwind CSS 4 (configuração em CSS, `@theme`)                             |
| Movimento    | Framer Motion + Lenis (rolagem suave sincronizada ao mesmo quadro)         |
| Ícones       | Lucide                                                                     |
| Tipografia   | Cormorant Garamond, Plus Jakarta Sans e JetBrains Mono (auto-hospedadas)   |
| Qualidade    | ESLint (regras do React Compiler/Hooks), `tsc` estrito                     |
| Publicação   | GitHub Actions → GitHub Pages                                              |

Não há backend, banco de dados, cookies de rastreamento nem chaves de API.

## Requisitos

- **Node.js** `20.19+` ou `22.12+` (recomendado: 24 LTS, a mesma versão usada no deploy)
- **npm** 10 ou superior

## Instalação e uso

```bash
npm install
npm run dev          # http://localhost:5173
```

Build de produção e pré-visualização local:

```bash
npm run build
npm run preview      # http://localhost:4173
```

## Scripts

| Comando                 | Descrição                                                                  |
| ----------------------- | -------------------------------------------------------------------------- |
| `npm run dev`           | Servidor de desenvolvimento com recarregamento instantâneo                 |
| `npm run build`         | Verificação de tipos + build de produção em `dist/`                        |
| `npm run preview`       | Serve o conteúdo de `dist/` localmente                                     |
| `npm run typecheck`     | Verificação de tipos (TypeScript)                                          |
| `npm run lint`          | ESLint                                                                     |
| `npm run check`         | `typecheck` + `lint` + `build` — a mesma validação do deploy               |
| `npm run assets:social` | Regenera `public/og-image.png` e `public/apple-touch-icon.png` (ver abaixo) |

## Estrutura de pastas

```
├── .github/workflows/deploy.yml   # Build + publicação no GitHub Pages
├── build/seo-plugin.ts            # Metatags, sitemap.xml, robots.txt e dados estruturados
├── public/                        # favicon, ícones, imagem Open Graph, manifest
├── scripts/render-social-images.mjs
├── index.html                     # Página inicial
├── politica-de-privacidade/index.html
├── 404.html
└── src/
    ├── config/
    │   ├── firmData.ts            # ← TODO o conteúdo institucional fica aqui
    │   ├── navigation.ts
    │   └── types.ts
    ├── components/                # Seções, modais e efeitos
    │   ├── ui/                    # Botões, campos, modal, revelações, monograma…
    │   └── effects/               # Rolagem suave, barra de progresso, luz do cursor
    ├── context/  hooks/  lib/     # Estado compartilhado, hooks e utilitários
    ├── pages/                     # Política de Privacidade e 404
    └── styles/                    # Tokens de design (Tailwind @theme) e fontes
```

## Personalização

Todo o conteúdo editável está centralizado em **[`src/config/firmData.ts`](src/config/firmData.ts)**.
Campos vazios (`''`) são exibidos como “A configurar” e nunca geram links ou dados estruturados inválidos.

### 1. Identidade e contato

```ts
contact: {
  address: { street: 'Av. Exemplo, 1000', complement: 'Conj. 101', district: 'Centro',
             city: 'São Paulo', state: 'SP', zip: '01000-000' },
  phone: '(11) 3000-0000',
  whatsapp: '5511900000000',   // formato: 55 + DDD + número, apenas dígitos
  email: 'contato@seudominio.com.br',
  hours: 'Segunda a sexta, das 9h às 18h',
},
registration: {
  legalName: 'Razão Social Advogados',
  oabSociety: 'OAB/SP nº 00.000',
  cnpj: '00.000.000/0001-00',
  responsibleLawyer: 'Nome — OAB/SP 000.000',
},
```

### 2. WhatsApp do Concierge Jurídico

O número deve conter **apenas dígitos**, no formato `55DDDNÚMERO` (12 ou 13 dígitos para números
brasileiros, por exemplo `5511912345678`). Enquanto o campo estiver vazio ou inválido:

- nenhum link `wa.me` é gerado;
- o Concierge prepara a mensagem e oferece apenas **copiar o texto** (e e-mail/telefone, se preenchidos);
- o botão flutuante abre o Concierge em vez do WhatsApp.

### 3. Sócios e equipe

Preencha `partners` com dados **reais e verificados**: nome, inscrição na OAB, formação, especializações e
foto. Para fotos, salve os arquivos em `public/images/equipe/` e informe o caminho relativo:

```ts
{ name: 'Nome Completo', oab: 'OAB/SP 000.000', photo: 'images/equipe/nome.jpg', /* … */ }
```

Fotos ausentes ou com falha de carregamento exibem um marcador gráfico neutro.

### 4. Publicações

Os artigos ficam em `articles` (título, resumo, data, blocos de conteúdo e referências). Revise o texto
periodicamente: os artigos de demonstração tratam de legislação em transição (por exemplo, a Reforma
Tributária) e devem ser atualizados por um profissional responsável antes da publicação definitiva.
Cada artigo pode ser compartilhado pelo endereço `?artigo=slug-do-artigo`.

### 5. Saindo do modo demonstrativo

Depois de preencher os dados institucionais reais, altere:

```ts
isDemo: false,
```

Com `isDemo: false`, os avisos de identidade demonstrativa deixam de aparecer e o build passa a incluir o
dado estruturado `LegalService` (apenas com os campos preenchidos).

### 6. Imagem de compartilhamento e ícone

Ao alterar o nome do escritório, regenere a imagem Open Graph e o ícone:

```bash
npm run assets:social
```

O script usa o Chrome ou o Edge já instalados em modo _headless_ (nenhum download). Se o navegador estiver
em outro local, defina `BROWSER_PATH`.

### 7. Cores e tipografia

Os tokens de design estão em [`src/styles/globals.css`](src/styles/globals.css), no bloco `@theme`
(cores `obsidian`, `gold`, `ivory`, `paper`…, fontes e curvas de animação).

## Publicação no GitHub Pages

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) roda a cada push na branch
`main` (ou manualmente, em **Actions → Deploy no GitHub Pages → Run workflow**):

1. instala as dependências com `npm ci`;
2. executa `typecheck` e `lint`;
3. obtém do GitHub Pages o caminho-base e a URL pública;
4. gera o build e publica a pasta `dist/`.

**Configuração única no repositório:** _Settings → Pages → Build and deployment → Source:_ **GitHub Actions**.

O site fica disponível em `https://<usuário>.github.io/<repositório>/`. O caminho-base (`BASE_PATH`) e a
URL canônica (`SITE_URL`) são definidos automaticamente pelo workflow.

Para gerar localmente um build equivalente ao do Pages:

```bash
# PowerShell
$env:BASE_PATH="/escritorio-advocacia-elite/"; $env:SITE_URL="https://<usuário>.github.io/escritorio-advocacia-elite/"; npm run build
```

```bash
# bash
BASE_PATH=/escritorio-advocacia-elite/ SITE_URL=https://<usuário>.github.io/escritorio-advocacia-elite/ npm run build
```

## Domínio próprio

1. Crie o arquivo `public/CNAME` contendo apenas o domínio (ex.: `www.seudominio.com.br`).
2. Configure o DNS conforme a documentação do GitHub Pages e informe o domínio em _Settings → Pages_.
3. Opcionalmente, preencha `seo.siteUrl` em `firmData.ts` com `https://www.seudominio.com.br/`.

Com domínio próprio, o GitHub Pages informa ao workflow o caminho-base `/` e a nova URL, sem outras
alterações.

## SEO

Gerado automaticamente no build por [`build/seo-plugin.ts`](build/seo-plugin.ts):

- `title`, `description`, `canonical`, Open Graph e Twitter Card em cada página;
- `sitemap.xml` (página inicial e Política de Privacidade) e `robots.txt`;
- dados estruturados `WebSite`; `LegalService` apenas quando `isDemo: false`, somente com dados preenchidos
  (nenhuma avaliação, prêmio ou informação fictícia);
- página 404 com `noindex`.

## Acessibilidade e movimento

- HTML semântico, link “Pular para o conteúdo”, foco visível e ordem de tabulação lógica;
- modais com `role="dialog"`, `aria-modal`, foco preso, `Esc` para fechar e retorno do foco à origem;
  o restante da página fica `inert` enquanto um modal está aberto;
- formulário com rótulos associados, mensagens de erro anunciadas e foco no primeiro campo inválido;
- contraste conforme WCAG AA nas combinações de texto principais;
- com `prefers-reduced-motion`, a rolagem suave, o pré-carregador, a luz do cursor e as animações de
  deslocamento são desativados.

## Privacidade do Concierge Jurídico

O Concierge organiza um primeiro contato em três etapas e monta uma mensagem para o canal oficial do
escritório. Os dados digitados:

- **não são enviados** a nenhum servidor pelo site;
- **não são armazenados** (sem banco de dados, `localStorage`, `sessionStorage` ou cookies);
- existem apenas na memória da página enquanto ela está aberta.

O envio só acontece se o visitante abrir o WhatsApp (quando configurado) e confirmar a mensagem por conta
própria. O formulário orienta a não enviar documentos ou informações confidenciais por esse canal.

## Pendências de configuração

Antes de usar o site com um escritório real, preencha em `src/config/firmData.ts`:

- [ ] Razão social, registro da sociedade na OAB, CNPJ e advogado(a) responsável
- [ ] Endereço, telefone, e-mail e horário de atendimento
- [ ] Número oficial de WhatsApp (`55DDDNÚMERO`)
- [ ] Sócios e advogados reais (nome, OAB, formação, especializações e fotos autorizadas)
- [ ] Redes sociais oficiais
- [ ] Encarregado(a) pelo tratamento de dados (LGPD) e e-mail de contato
- [ ] Revisão jurídica dos artigos e da Política de Privacidade
- [ ] `isDemo: false` e `npm run assets:social`, se o nome mudar

O conteúdo foi redigido para respeitar o Código de Ética e Disciplina da OAB e o
[Provimento nº 205/2021](https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021)
(publicidade informativa, sem promessa de resultado, captação de clientela ou mercantilização). Ainda
assim, recomenda-se a revisão final por um profissional responsável.
