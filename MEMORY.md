# MEMORY.md — UGH! Resgate (`Xlhoube/Hug`)

## Contexto Actual
- **Projecto:** UGH! Resgate (Remake 3D/2D do clássico *Ugh!* de 1992)
- **Repositório:** `Xlhoube/Hug` (ramo `main`)
- **Versão actual:** `v1.0.11` (próxima release automática será gerada pelo CI no push)
- **Data:** 2026-12-14
- **Stack:** Vanilla JS (ES Modules), Three.js (`0.187.0`), Canvas 2D Pixel Art, Web Audio procedural, esbuild (bundle IIFE único `game.bundle.js` + `dist/ugh-remake.html` + `www/`), Capacitor 9 (`@capacitor/core` / `@capacitor/android` / `@capacitor/cli` `^9.2.0`), Remotion (`^4.0.550`), GitHub Actions CI.

## Funcionalidades Activas
- 12 níveis jogáveis (10 níveis clássicos com cheia crescente + 2 expedições especiais horizontais `ALDEIA` e `CARAVANA`).
- Modos gráficos 3D (Three.js com câmara próxima e follow-cam X+Y) e 2D Pixel Art (com scrolling horizontal).
- Introdução cinemática Remotion separada em dois vídeos MP4 (`public/bros99-intro.mp4` + `public/ugh-intro.mp4` com `public/icon-512.png`), reproduzidos sequencialmente no arranque e incluídos em `dist/` e `www/` (APK), com botão «Rever Intro» e fallback animado.
- Sistema de actualização automática Android via plugin nativo `AppUpdaterPlugin.java` (`getInstalledVersion` + descarga HTTPS validada + verificação SHA-256 + `FileProvider` + `REQUEST_INSTALL_PACKAGES`) e modal dedicada `#overlay-update`.
- Modo Co-op local (1P/2P) e rede P2P (WebRTC LAN + Web Bluetooth).

## Registo de Decisões e Auditoria (MEMORY PROTOCOL)
- [2026-12-14] | Auditoria Total (AUDIT) + Correcção Integral | Integradas as duas composições Remotion (`Bros99StudioIntro` + `UghGameIntro` via `FullIntro` / `public/intro.mp4`) no `index.html`, `main.js`, `scripts/bundle.mjs` (`dist/` e `www/`) e `scripts/serve.mjs` (suporte `Range` + MIME `.mp4` + bind `127.0.0.1` + bloqueio de caminhos sensíveis); aproximada a câmara 3D em `src/renderer3d.js` (`camZ ~ 68..92`, follow-cam X+Y, sombra dinâmica, cenário alargado para níveis 11–12) e corrigida a projecção do overlay 2D (`overlayWidth`/`overlayHeight`); corrigido scrolling 2D em `src/renderer.js`; implementado `AppUpdaterPlugin.java` + `REQUEST_INSTALL_PACKAGES` + `allowBackup="false"` + modal `#overlay-update` + idempotência/secrets opcionais no workflow CI; endurecidos `.gitignore` (`.env*`, `*.keystore`, `*.jks`) e `src/network.js` (UTF-8 Base64 sem `escape`/`unescape` + validação SDP). | Dívida Técnica: `android/app/ugh-release.keystore` e credenciais fallback continuam no histórico Git e o repositório `Xlhoube/Hug` permanece privado (HTTP 404 na API pública de releases). | Aprendizagem: Google Drive (`G:\`) provoca `EBADF` em instalações `npm` massivas; usar `esbuild`/`three` via cache local ou CI `ubuntu-latest` (`npm ci`).
- [2026-12-14] | Rotação de Keystore, CI Node 24, Repositório Público e Correção de Intro | Gerada nova keystore PKCS12 4096-bit e carregados os 4 secrets (`SIGNING_KEYSTORE_BASE64`, `SIGNING_STORE_PASSWORD`, `SIGNING_KEY_ALIAS`, `SIGNING_KEY_PASSWORD`) no GitHub Actions; removida `android/app/ugh-release.keystore` do Git e removidas passwords hardcoded de `android/app/build.gradle`; actualizado workflow CI para Node 24 (`@capacitor/cli` 9.2.0 exige Node >= 24) com verificação de `assets/public/intro.mp4`; activado `setMediaPlaybackRequiresUserGesture(false)` em `MainActivity.java` e corrigido carregamento/fallback de vídeo em `playIntroSequence()` (`src/main.js`); activado repositório público `Xlhoube/Hug`. | Dívida Técnica: A keystore antiga permanece no histórico Git antigo (revogada na prática pela rotação de assinatura). | Aprendizagem: `video.play()` antes de `loadeddata`/`canplay` pode falhar antes do fallback de `sources`; ligar `play()` em `onloadeddata`/`oncanplay` + watchdog de 2200ms elimina ecrã preto.
- [2026-12-14] | Separação dos 2 Vídeos Remotion e Ícone na Intro | Separada a introdução em dois ficheiros MP4 independentes (`public/bros99-intro.mp4` e `public/ugh-intro.mp4`), incorporado `public/icon-512.png` via `staticFile` em `remotion/UghGameIntro.tsx`, removido `intro.mp4` único legado e actualizado `playIntroSequence()` + `scripts/bundle.mjs` + `scripts/serve.mjs` + CI para reprodução sequencial dos 2 clips (`v1.0.11`). | Dívida Técnica: nenhuma nova. | Aprendizagem: renderizar composições Remotion numa pasta temporária NTFS em `C:\` evita erros `EBADF` do Google Drive (`G:\`).

## Questões Abertas (`open_issues`)
1. Instalar manualmente o novo APK assinado com a chave rodada (desinstalar o APK antigo uma vez antes de instalar este, por mudança de certificado de assinatura).
2. Validação visual ao vivo no Chrome (`DevToolsActivePort` estava indisponível durante a auditoria).
