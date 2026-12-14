# MEMORY.md — UGH! Resgate (`Xlhoube/Hug`)

## Contexto Actual
- **Projecto:** UGH! Resgate (Remake 3D/2D do clássico *Ugh!* de 1992)
- **Repositório:** `Xlhoube/Hug` (ramo `main`)
- **Versão actual:** `v1.0.8` (última release publicada no GitHub: `v1.0.7`, próxima release automática será gerada pelo CI no push)
- **Data:** 2026-12-14
- **Stack:** Vanilla JS (ES Modules), Three.js (`0.187.0`), Canvas 2D Pixel Art, Web Audio procedural, esbuild (bundle IIFE único `game.bundle.js` + `dist/ugh-remake.html` + `www/`), Capacitor 9 (`@capacitor/core` / `@capacitor/android` / `@capacitor/cli` `^9.2.0`), Remotion (`^4.0.550`), GitHub Actions CI.

## Funcionalidades Activas
- 12 níveis jogáveis (10 níveis clássicos com cheia crescente + 2 expedições especiais horizontais `ALDEIA` e `CARAVANA`).
- Modos gráficos 3D (Three.js com câmara próxima e follow-cam X+Y) e 2D Pixel Art (com scrolling horizontal).
- Introdução cinemática Remotion (`Bros99StudioIntro` + `UghGameIntro` em `public/intro.mp4`) integrada no arranque, no bundle/APK (`www/intro.mp4`) e acessível via botão «Rever Intro», com fallback animado caso o vídeo falhe.
- Sistema de actualização automática Android via plugin nativo `AppUpdaterPlugin.java` (`getInstalledVersion` + descarga HTTPS validada + verificação SHA-256 + `FileProvider` + `REQUEST_INSTALL_PACKAGES`) e modal dedicada `#overlay-update`.
- Modo Co-op local (1P/2P) e rede P2P (WebRTC LAN + Web Bluetooth).

## Registo de Decisões e Auditoria (MEMORY PROTOCOL)
- [2026-12-14] | Auditoria Total (AUDIT) + Correcção Integral | Integradas as duas composições Remotion (`Bros99StudioIntro` + `UghGameIntro` via `FullIntro` / `public/intro.mp4`) no `index.html`, `main.js`, `scripts/bundle.mjs` (`dist/` e `www/`) e `scripts/serve.mjs` (suporte `Range` + MIME `.mp4` + bind `127.0.0.1` + bloqueio de caminhos sensíveis); aproximada a câmara 3D em `src/renderer3d.js` (`camZ ~ 68..92`, follow-cam X+Y, sombra dinâmica, cenário alargado para níveis 11–12) e corrigida a projecção do overlay 2D (`overlayWidth`/`overlayHeight`); corrigido scrolling 2D em `src/renderer.js`; implementado `AppUpdaterPlugin.java` + `REQUEST_INSTALL_PACKAGES` + `allowBackup="false"` + modal `#overlay-update` + idempotência/secrets opcionais no workflow CI; endurecidos `.gitignore` (`.env*`, `*.keystore`, `*.jks`) e `src/network.js` (UTF-8 Base64 sem `escape`/`unescape` + validação SDP). | Dívida Técnica: `android/app/ugh-release.keystore` e credenciais fallback continuam no histórico Git e o repositório `Xlhoube/Hug` permanece privado (HTTP 404 na API pública de releases). | Aprendizagem: Google Drive (`G:\`) provoca `EBADF` em instalações `npm` massivas; usar `esbuild`/`three` via cache local ou CI `ubuntu-latest` (`npm ci`).

## Questões Abertas (`open_issues`)
1. Configurar GitHub Secrets (`SIGNING_KEYSTORE_BASE64`, `SIGNING_STORE_PASSWORD`, `SIGNING_KEY_ALIAS`, `SIGNING_KEY_PASSWORD`), rodar nova keystore e remover `android/app/ugh-release.keystore` do repositório antes de tornar o repo público.
2. Tornar o repositório `Xlhoube/Hug` público (ou publicar releases num endpoint público) para que o cliente Android deixe de receber `HTTP 404` da API do GitHub.
3. Instalar manualmente o APK gerado pela próxima release CI no telemóvel (versões antigas sem `AppUpdaterPlugin.java` não se conseguem auto-instalar uma última vez).
4. Validação visual ao vivo no Chrome (`DevToolsActivePort` estava indisponível durante a auditoria).
