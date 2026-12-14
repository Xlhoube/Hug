(()=>{var vl="1.0.0";var jr=.016666666666666666,Mh=235,bh=490,Sl=380,wh=2.4,Th=140,Js=225,Ml=-230,bl=320,Ji=145,Ki=245,Eh=115,Qi=3,ds=100,Ah=8.5,Ch=10,Rh=45,Ks=46,Pn=34,ai={dawn:{skyTop:"#ff9e5e",skyMid:"#ffd089",skyBot:"#fff1c9",sunColor:"#fff4b8",sunGlow:"rgba(255, 224, 130, 0.45)",mountFar:"#c87d55",mountMid:"#9f5d42",cliffBg:"#7a4431",rockTop:"#6c8d3f",rockFace:"#8f593c",rockDeep:"#5b3423",waterTop:"rgba(42, 168, 178, 0.72)",waterBot:"rgba(14, 86, 108, 0.90)",foam:"rgba(225, 252, 255, 0.78)",foliage:"#4f7a2c"},jungle:{skyTop:"#4fa8b8",skyMid:"#95d6c5",skyBot:"#dff5d8",sunColor:"#fff7cc",sunGlow:"rgba(255, 245, 180, 0.4)",mountFar:"#5c937c",mountMid:"#3f7359",cliffBg:"#2e5540",rockTop:"#4b8f38",rockFace:"#7a5438",rockDeep:"#4d3320",waterTop:"rgba(34, 166, 152, 0.74)",waterBot:"rgba(13, 79, 82, 0.91)",foam:"rgba(218, 255, 246, 0.78)",foliage:"#2f6d2c"},canyon:{skyTop:"#e07a47",skyMid:"#f2b16e",skyBot:"#fce2b2",sunColor:"#fff2ba",sunGlow:"rgba(255, 200, 110, 0.42)",mountFar:"#b9643d",mountMid:"#96492c",cliffBg:"#733420",rockTop:"#b0783f",rockFace:"#a55233",rockDeep:"#642c1a",waterTop:"rgba(45, 149, 163, 0.72)",waterBot:"rgba(17, 74, 92, 0.90)",foam:"rgba(220, 248, 255, 0.75)",foliage:"#6a7d32"},grotto:{skyTop:"#2c5364",skyMid:"#4f7f8c",skyBot:"#8db8b5",sunColor:"#e7f5e8",sunGlow:"rgba(180, 235, 220, 0.3)",mountFar:"#3a5d66",mountMid:"#2a464e",cliffBg:"#1e333a",rockTop:"#4e7f63",rockFace:"#5d625e",rockDeep:"#393e3c",waterTop:"rgba(46, 169, 184, 0.76)",waterBot:"rgba(13, 72, 92, 0.92)",foam:"rgba(210, 252, 255, 0.8)",foliage:"#3d6f55"},tropical:{skyTop:"#3c98d1",skyMid:"#7ec9e8",skyBot:"#d9f3f5",sunColor:"#fff6be",sunGlow:"rgba(255, 238, 150, 0.45)",mountFar:"#6199a1",mountMid:"#487a77",cliffBg:"#375c55",rockTop:"#649e3a",rockFace:"#9b6b43",rockDeep:"#614026",waterTop:"rgba(28, 178, 194, 0.72)",waterBot:"rgba(11, 88, 114, 0.90)",foam:"rgba(232, 255, 255, 0.85)",foliage:"#44822b"},geyser:{skyTop:"#64857a",skyMid:"#9eb8a8",skyBot:"#d9e3d5",sunColor:"#fff5d4",sunGlow:"rgba(255, 240, 190, 0.35)",mountFar:"#69786e",mountMid:"#505b53",cliffBg:"#3b423c",rockTop:"#768f56",rockFace:"#6f6556",rockDeep:"#473f36",waterTop:"rgba(54, 163, 168, 0.76)",waterBot:"rgba(18, 82, 92, 0.91)",foam:"rgba(235, 252, 252, 0.82)",foliage:"#587442"},storm:{skyTop:"#263849",skyMid:"#455a6e",skyBot:"#778d9c",sunColor:"#d0dce5",sunGlow:"rgba(175, 200, 220, 0.25)",mountFar:"#394b59",mountMid:"#2a3944",cliffBg:"#1e2932",rockTop:"#4c6d56",rockFace:"#5d554d",rockDeep:"#3a3430",waterTop:"rgba(32, 118, 140, 0.78)",waterBot:"rgba(12, 52, 74, 0.93)",foam:"rgba(212, 236, 246, 0.75)",foliage:"#3a5c44"},cavern:{skyTop:"#3e352b",skyMid:"#635141",skyBot:"#94785b",sunColor:"#ffcf88",sunGlow:"rgba(255, 190, 100, 0.3)",mountFar:"#574637",mountMid:"#423328",cliffBg:"#2e221b",rockTop:"#7c6b4d",rockFace:"#7a5d47",rockDeep:"#4c382a",waterTop:"rgba(38, 146, 152, 0.74)",waterBot:"rgba(14, 72, 82, 0.92)",foam:"rgba(210, 245, 248, 0.75)",foliage:"#5b6639"},volcano:{skyTop:"#7c2b21",skyMid:"#c4582e",skyBot:"#f09f56",sunColor:"#ffe082",sunGlow:"rgba(255, 140, 60, 0.45)",mountFar:"#6d3024",mountMid:"#4e2119",cliffBg:"#361611",rockTop:"#7a4834",rockFace:"#5c3c31",rockDeep:"#39221c",waterTop:"rgba(42, 140, 145, 0.75)",waterBot:"rgba(18, 68, 78, 0.92)",foam:"rgba(255, 224, 190, 0.75)",foliage:"#6b4d2a"},deluge:{skyTop:"#1e3e52",skyMid:"#37677e",skyBot:"#73a5b4",sunColor:"#ffe9aa",sunGlow:"rgba(255, 215, 120, 0.35)",mountFar:"#2c5364",mountMid:"#203f4d",cliffBg:"#162d38",rockTop:"#568548",rockFace:"#7a583f",rockDeep:"#4a3425",waterTop:"rgba(29, 152, 174, 0.76)",waterBot:"rgba(10, 68, 92, 0.93)",foam:"rgba(225, 252, 255, 0.85)",foliage:"#3d703b"}},wl={pt:{gameTitle:"UGH!",subtitle:"Resgate Pr\xE9-Hist\xF3rico",tagline:"Pedala o helic\xF3ptero de bambu, salva os habitantes das cavernas antes que a cheia suba e sobrevive aos dinossauros!",playSolo:"1 Jogador",playCoop:"2 Jogadores Co-op",startGame:"Jogar Agora",continueGame:"Continuar",levelsBtn:"N\xEDveis & Passwords",howToPlayBtn:"Como Jogar",backBtn:"Voltar",closeBtn:"Fechar",resumeBtn:"Retomar",restartBtn:"Reiniciar N\xEDvel",nextLevelBtn:"Pr\xF3ximo N\xEDvel",menuBtn:"Menu Principal",levelLabel:"N\xEDvel",rescuedLabel:"Resgatados",scoreLabel:"Pontos",hullLabel:"Casco",staminaLabel:"F\xF4lego",floodLabel:"Cheia",comboLabel:"Combo",musicOn:"M\xFAsica ON",musicOff:"M\xFAsica OFF",sfxOn:"Efeitos ON",sfxOff:"Efeitos OFF",crtOn:"CRT ON",crtOff:"CRT OFF",touchOn:"Controlos T\xE1teis ON",touchOff:"Controlos T\xE1teis OFF",pauseTitle:"Jogo em Pausa",levelSelectTitle:"Selecionar N\xEDvel",passwordPlaceholder:"INSERIR PASSWORD",passwordGo:"Ir",passwordInvalid:"Password desconhecida!",passwordAccepted:"N\xEDvel desbloqueado!",lockedHint:"Completa os n\xEDveis anteriores ou usa uma password",levelCompleteTitle:"N\xEDvel Conclu\xEDdo!",campaignVictoryTitle:"Salvaste Toda a Tribo!",campaignVictorySub:"Sobreviveste ao Grande Dil\xFAvio e tornaste-te a lenda dos c\xE9us pr\xE9-hist\xF3ricos!",gameOverTitle:"Fim de Jogo",reasonFlood:"A cheia engoliu um sobrevivente antes do resgate!",reasonCrash:"O teu helic\xF3ptero de bambu partiu-se em peda\xE7os!",reasonDrown:"O helic\xF3ptero afundou-se nas \xE1guas da cheia!",reasonExhausted:"Todos os pilotos perderam as for\xE7as!",statRescues:"Resgates & B\xF3nus",statTime:"B\xF3nus de Rapidez",statHull:"B\xF3nus de Casco",statTotal:"Pontua\xE7\xE3o do N\xEDvel",nextPasswordLabel:"Password do Pr\xF3ximo N\xEDvel",controlsTitle:"Controlos & Regras",p1Label:"Jogador 1",p2Label:"Jogador 2",p1Keys:"Setas (Pedalar/Mover) \u2022 Espa\xE7o / Enter (Pedra)",p2Keys:"W A S D (Pedalar/Mover) \u2022 E / Shift Esq. (Pedra)",pauseKeyHint:"P ou Esc para pausar \u2022 R para reiniciar",rule1:"Pedala para ganhar altitude e aterra suavemente (indicador verde) junto aos passageiros.",rule2:"Leva cada passageiro at\xE9 \xE0 plataforma com o n\xFAmero que ele grita no bal\xE3o de fala.",rule3:"Se um passageiro cair \xE0 \xE1gua, paira logo acima dele para o i\xE7ar com a corda de salvamento!",rule4:"Apanha pedras e larga-as nas \xE1rvores para fazer cair fruta (recupera f\xF4lego) ou atordoar dinossauros!",padPrefix:"Plat.",shoutHelp:"SOCORRO!",shoutWater:"\xC1GUA!",shoutPad:"PARA",shoutThanks:"OBRIGADO!",shoutOof:"AI!",shoutStone:"PEDRA!",chiefTag:"Chefe Pesado",elderTag:"Anci\xE3o",kidTag:"Jovem",touchLeft:"ESQ",touchRight:"DIR",touchUp:"PEDALAR",touchAction:"PEDRA",volumeLabel:"Volume",gfx3dLabel:"3D",gfx2dLabel:"2D",menuTitle:"Menu & Op\xE7\xF5es",menuBtnShort:"Menu",tabOptions:"Op\xE7\xF5es",fullscreenOn:"Ecr\xE3 Inteiro: ON",fullscreenOff:"Ecr\xE3 Inteiro: OFF",gfx3dFull:"Gr\xE1ficos: 3D",gfx2dFull:"Gr\xE1ficos: 2D Pixel",langLabel:"Idioma"},en:{gameTitle:"UGH!",subtitle:"Prehistoric Flood Rescue",tagline:"Pedal your bamboo chopper, rescue cave dwellers from rising floodwaters, and outsmart prehistoric beasts!",playSolo:"1 Player",playCoop:"2 Players Co-op",startGame:"Play Now",continueGame:"Continue",levelsBtn:"Levels & Passwords",howToPlayBtn:"How to Play",backBtn:"Back",closeBtn:"Close",resumeBtn:"Resume",restartBtn:"Restart Level",nextLevelBtn:"Next Level",menuBtn:"Main Menu",levelLabel:"Level",rescuedLabel:"Rescued",scoreLabel:"Score",hullLabel:"Hull",staminaLabel:"Stamina",floodLabel:"Flood",comboLabel:"Combo",musicOn:"Music: ON",musicOff:"Music: OFF",sfxOn:"SFX: ON",sfxOff:"SFX: OFF",crtOn:"CRT Filter: ON",crtOff:"CRT Filter: OFF",touchOn:"Touch Controls: ON",touchOff:"Touch Controls: OFF",pauseTitle:"Game Paused",levelSelectTitle:"Select Level",passwordPlaceholder:"ENTER PASSWORD",passwordGo:"Go",passwordInvalid:"Unknown password!",passwordAccepted:"Level unlocked!",lockedHint:"Clear earlier levels or enter a classic password",levelCompleteTitle:"Level Cleared!",campaignVictoryTitle:"You Saved the Whole Tribe!",campaignVictorySub:"You conquered the Great Deluge and became a legend of the Stone-Age skies!",gameOverTitle:"Game Over",reasonFlood:"The rising flood swallowed a survivor before rescue!",reasonCrash:"Your bamboo helicopter shattered into splinters!",reasonDrown:"Your chopper sank beneath the rising flood!",reasonExhausted:"All pilots ran completely out of stamina!",statRescues:"Rescues & Tips",statTime:"Speed Bonus",statHull:"Hull Bonus",statTotal:"Level Score",nextPasswordLabel:"Next Level Password",controlsTitle:"Controls & Rules",p1Label:"Player 1",p2Label:"Player 2",p1Keys:"Arrow Keys (Pedal/Steer) \u2022 Space / Enter (Stone)",p2Keys:"W A S D (Pedal/Steer) \u2022 E / Left Shift (Stone)",pauseKeyHint:"P or Esc to open menu \u2022 R to quick-restart",rule1:"Pedal up to lift off and touch down gently (green landing bar) beside waiting passengers.",rule2:"Fly each passenger to the numbered platform shown in their speech bubble.",rule3:"If someone falls in the flood, hover just above them to hoist them up with the rescue rope!",rule4:"Grab stones and drop them on trees for stamina fruit, or bonk dinosaurs to stun them!",padPrefix:"Pad",shoutHelp:"HELP!",shoutWater:"WATER!",shoutPad:"TO",shoutThanks:"THANKS!",shoutOof:"OOF!",shoutStone:"ROCK!",chiefTag:"Heavy Chief",elderTag:"Elder",kidTag:"Kid",touchLeft:"LEFT",touchRight:"RIGHT",touchUp:"PEDAL",touchAction:"ROCK",volumeLabel:"Volume",gfx3dLabel:"3D",gfx2dLabel:"2D",menuTitle:"Menu & Options",menuBtnShort:"Menu",tabOptions:"Options",fullscreenOn:"Fullscreen: ON",fullscreenOff:"Fullscreen: OFF",gfx3dFull:"Graphics: 3D",gfx2dFull:"Graphics: 2D Pixel",langLabel:"Language"}};function Tl(s){return 440*Math.pow(2,(s-69)/12)}var k=0,en=50;var ta=53,El=55,Qs=57,ea=58;var ps=60;var af=64,Ph=65,Fn=67,de=69,js=70;var me=72,Yt=74,Ue=76,Ee=77,Mn=79,fs=81,Me=38,Ai=41,oi=43,Be=45,Ci=46,Sn=48,Ih=[Yt,k,de,Yt,Ee,k,Yt,me,de,k,Fn,de,me,k,de,k,Yt,k,de,Yt,Ee,k,Mn,Ee,Ue,k,me,de,Yt,k,k,k,Ee,k,Yt,me,Yt,k,de,Fn,de,k,me,Yt,Ue,k,me,k,Mn,k,Ee,Ue,Yt,k,me,de,Fn,k,de,me,Yt,k,k,k],of=[Me,k,en,k,Me,k,en,k,Sn,k,ps,k,Be,k,Qs,k,Me,k,en,k,Ci,k,ea,k,Sn,k,Be,k,Me,k,Be,k,Ai,k,ta,k,Me,k,en,k,Be,k,Qs,k,Sn,k,ps,k,oi,k,El,k,Ci,k,Be,k,oi,k,Be,k,Me,k,en,k],Lh=[Yt,k,Ee,k,Yt,me,de,k,Fn,de,me,k,de,k,Fn,k,Yt,k,Ee,Mn,fs,k,Mn,Ee,Ue,k,me,Ue,Yt,k,k,k,Yt,k,Ee,k,Yt,me,de,Fn,Ph,Fn,de,me,Yt,k,de,k,js,k,Yt,me,de,k,Fn,Ph,af,Fn,de,me,Yt,k,k,k,Ee,k,Ee,Ue,Yt,k,me,Yt,Ue,k,Mn,Ue,me,k,de,k,Mn,k,Ee,Ue,Yt,k,me,de,js,k,Yt,Ee,Ue,k,me,k,de,me,Yt,Ue,Ee,k,Yt,Ee,Mn,k,Ue,me,Yt,k,de,k,js,Yt,Ee,k,Mn,Ee,Ue,me,de,k,Fn,de,Yt,k,k,k],lf=[Me,k,en,Me,k,en,Me,k,Sn,k,ps,Sn,k,Be,oi,k,Me,k,en,Me,k,en,Ai,oi,Be,k,Sn,Be,Me,k,Be,k,Me,k,en,Me,k,en,Me,k,Ai,k,ta,Ai,Me,k,Be,k,Ci,k,ea,Ci,oi,k,El,oi,Be,k,Qs,Sn,Me,k,en,Be,Ai,k,ta,Ai,Me,k,en,Me,Sn,k,ps,Sn,Be,k,Qs,Be,oi,k,El,oi,Me,k,en,Me,Ci,k,ea,Ci,Sn,k,Be,k,Me,k,en,Me,Ai,k,ta,Ai,Sn,k,ps,Sn,Me,k,Be,k,Ci,k,ea,Ci,oi,k,Sn,ps,Be,k,Qs,Be,Me,k,en,k],kh=[k,k,k,k,k,k,k,k,de,k,k,k,Yt,k,k,k,k,k,k,k,Ee,k,k,k,me,k,k,k,de,k,k,k,k,k,k,k,de,k,k,k,me,k,k,k,Yt,k,k,k,Yt,k,k,k,me,k,k,k,de,k,k,k,Yt,k,k,k,fs,k,Mn,Ee,fs,k,Ee,Yt,Mn,k,Ue,me,Ue,k,k,k,js,k,fs,Mn,Ee,k,Yt,k,Yt,k,Ee,Mn,Ue,k,k,k,Yt,k,Ee,fs,Yt,k,fs,k,Ue,k,Mn,Ue,Ee,k,Yt,k,Yt,k,js,Yt,Ue,k,me,Fn,de,k,me,Ue,Yt,k,k,k],na=class{constructor(){this.ctx=null,this.master=null,this.makeupGain=null,this.limiter=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.musicEnabled=!0,this.sfxEnabled=!0,this.masterVolume=1,this.currentTrack=null,this.stepIndex=0,this.nextNoteTime=0,this.schedulerId=null,this.tension=0,this.rotorRunning=!1,this.rotorOsc=null,this.rotorSubOsc=null,this.rotorFilter=null,this.rotorGain=null,this.rotorLfo=null,this.rotorLfoGain=null}_hasAudioSupport(){return typeof window<"u"&&!!(window.AudioContext||window.webkitAudioContext)}_ensureContext(){if(!this._hasAudioSupport())return!1;if(!this.ctx)try{let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t;let e=this.ctx.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=10,e.ratio.value=4,e.attack.value=.004,e.release.value=.14,this.makeupGain=this.ctx.createGain(),this.makeupGain.gain.value=1.65,this.limiter=this.ctx.createDynamicsCompressor(),this.limiter.threshold.value=-1.5,this.limiter.knee.value=2,this.limiter.ratio.value=20,this.limiter.attack.value=.001,this.limiter.release.value=.06,this.master=this.ctx.createGain(),this.master.gain.value=this.masterVolume,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicEnabled?.85:0,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxEnabled?1:0,this.musicGain.connect(e),this.sfxGain.connect(e),e.connect(this.makeupGain),this.makeupGain.connect(this.limiter),this.limiter.connect(this.master),this.master.connect(this.ctx.destination),this.noiseBuffer=this._createNoiseBuffer(1.2)}catch{return this.ctx=null,!1}return!0}_createNoiseBuffer(t){let e=Math.max(1,Math.floor(this.ctx.sampleRate*t)),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return n}unlock(){this._ensureContext()&&(this.nextNoteTime=this.ctx.currentTime+.04,this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.04),this.musicEnabled&&this.currentTrack&&this._startScheduler()}).catch(()=>{}):this.musicEnabled&&this.currentTrack&&this._startScheduler())}setMasterVolume(t){let e=Math.max(0,Math.min(1.5,Number(t)||0));this.masterVolume=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}setMusicEnabled(t){this.musicEnabled=!!t,this.musicGain&&this.ctx&&this.musicGain.gain.setTargetAtTime(this.musicEnabled?.85:0,this.ctx.currentTime,.04),this.musicEnabled?this.currentTrack&&this._startScheduler():this._stopScheduler()}setSfxEnabled(t){this.sfxEnabled=!!t,this.sfxGain&&this.ctx&&this.sfxGain.gain.setTargetAtTime(this.sfxEnabled?1:0,this.ctx.currentTime,.03),this.sfxEnabled||this.stopRotor()}setTension(t){this.tension=Math.max(0,Math.min(1,Number(t)||0))}playMusic(t){this.currentTrack===t&&this.schedulerId||(this.currentTrack=t,this.stepIndex=0,this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.04),this.musicEnabled&&this._ensureContext()&&this._startScheduler())}stopMusic(){this.currentTrack=null,this._stopScheduler()}_startScheduler(){!this.ctx||!this.currentTrack||this.schedulerId||(this.nextNoteTime=this.ctx.currentTime+.04,typeof window<"u"&&(this.schedulerId=window.setInterval(()=>this._schedulerTick(),28)))}_stopScheduler(){this.schedulerId&&typeof window<"u"&&window.clearInterval(this.schedulerId),this.schedulerId=null}_schedulerTick(){if(!this.ctx||!this.musicEnabled||!this.currentTrack||this.ctx.state==="suspended")return;this.nextNoteTime<this.ctx.currentTime-.1&&(this.nextNoteTime=this.ctx.currentTime+.04);let t=.12;for(;this.nextNoteTime<this.ctx.currentTime+t;){this._scheduleStep(this.stepIndex,this.nextNoteTime);let n=60/(this.currentTrack==="title"?124:132+this.tension*26)/4;this.nextNoteTime+=n;let i=this.currentTrack==="title"?Ih.length:Lh.length;this.stepIndex=(this.stepIndex+1)%i}}_scheduleStep(t,e){let n=this.currentTrack==="title",i=n?Ih:Lh,r=n?of:lf,a=i[t%i.length],o=r[t%r.length];if(a>0&&this._playMarimba(Tl(a),e,.16,.44),o>0&&this._playPrehistoricBass(Tl(o),e,.18,.48),!n){let c=kh[t%kh.length];c>0&&this._playPanFlute(Tl(c),e,.26,.28)}let l=t%16;(l===0||l===6||l===10)&&this._playLogDrum(e,l===0?115:148,l===0?.52:.36),(l===4||l===12)&&this._playBongo(e,240,.34),(l===7||l===14||this.tension>.55&&l%4===2)&&this._playBongo(e,310,.24),l%2===1&&this._playShaker(e,l===3||l===11?.16:.1),!n&&this.tension>.65&&(l===15||l===8)&&this._playWoodblock(e,.24)}_playMarimba(t,e,n,i){let r=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(t,e),a.type="sine",a.frequency.setValueAtTime(t*4,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.34,e),l.gain.exponentialRampToValueAtTime(.001,e+.045),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o),a.connect(l),l.connect(o),o.connect(this.musicGain),r.start(e),a.start(e),r.stop(e+n+.02),a.stop(e+n+.02)}_playPrehistoricBass(t,e,n,i){let r=this.ctx.createOscillator(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(t,e),a.type="lowpass",a.frequency.setValueAtTime(620,e),a.frequency.exponentialRampToValueAtTime(220,e+n),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.01),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(a),a.connect(o),o.connect(this.musicGain),r.start(e),r.stop(e+n+.02)}_playPanFlute(t,e,n,i){let r=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createGain(),l=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t,e),a.type="sine",a.frequency.setValueAtTime(5.5,e),o.gain.setValueAtTime(4.5,e),a.connect(o),o.connect(r.frequency),l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i,e+.035),l.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(l),l.connect(this.musicGain),r.start(e),a.start(e),r.stop(e+n+.02),a.stop(e+n+.02)}_playLogDrum(t,e,n){let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e,t),i.frequency.exponentialRampToValueAtTime(44,t+.13),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.15),i.connect(r),r.connect(this.musicGain),i.start(t),i.stop(t+.16)}_playBongo(t,e,n){let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(e,t),i.frequency.exponentialRampToValueAtTime(e*.56,t+.09),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.1),i.connect(r),r.connect(this.musicGain),i.start(t),i.stop(t+.11)}_playWoodblock(t,e){let n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(920,t),n.frequency.exponentialRampToValueAtTime(760,t+.05),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(e,t+.002),i.gain.exponentialRampToValueAtTime(1e-4,t+.06),n.connect(i),i.connect(this.musicGain),n.start(t),n.stop(t+.07)}_playShaker(t,e){if(!this.noiseBuffer)return;let n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.setValueAtTime(5200,t);let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(e,t+.003),r.gain.exponentialRampToValueAtTime(1e-4,t+.045),n.connect(i),i.connect(r),r.connect(this.musicGain),n.start(t),n.stop(t+.05)}updateRotor(t,e,n){if(!this.ctx||!this.sfxEnabled||!n||this.ctx.state==="suspended"){this.stopRotor();return}let i=Math.max(0,Math.min(1,t));if(i<.06&&!e){this.rotorGain&&this.rotorGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05);return}this.rotorRunning||this._initRotorNodes();let r=this.ctx.currentTime,a=54+i*34+(e?10:0),o=7.5+i*14.5+(e?3.5:0),l=.09+i*.22+(e?.11:0);this.rotorOsc.frequency.setTargetAtTime(a,r,.05),this.rotorSubOsc.frequency.setTargetAtTime(a*2.02,r,.05),this.rotorLfo.frequency.setTargetAtTime(o,r,.05),this.rotorFilter.frequency.setTargetAtTime(340+i*580,r,.05),this.rotorGain.gain.setTargetAtTime(l,r,.05)}_initRotorNodes(){if(!this.ctx||this.rotorRunning)return;let t=this.ctx.currentTime;this.rotorOsc=this.ctx.createOscillator(),this.rotorSubOsc=this.ctx.createOscillator(),this.rotorFilter=this.ctx.createBiquadFilter(),this.rotorGain=this.ctx.createGain(),this.rotorLfo=this.ctx.createOscillator(),this.rotorLfoGain=this.ctx.createGain(),this.rotorOsc.type="triangle",this.rotorOsc.frequency.setValueAtTime(60,t),this.rotorSubOsc.type="sawtooth",this.rotorSubOsc.frequency.setValueAtTime(120,t),this.rotorFilter.type="lowpass",this.rotorFilter.frequency.setValueAtTime(420,t),this.rotorFilter.Q.value=2.2,this.rotorGain.gain.setValueAtTime(1e-4,t),this.rotorLfo.type="sine",this.rotorLfo.frequency.setValueAtTime(12,t),this.rotorLfoGain.gain.setValueAtTime(110,t),this.rotorLfo.connect(this.rotorLfoGain),this.rotorLfoGain.connect(this.rotorFilter.frequency);let e=this.ctx.createGain();e.gain.value=.4,this.rotorOsc.connect(this.rotorFilter),this.rotorSubOsc.connect(e),e.connect(this.rotorFilter),this.rotorFilter.connect(this.rotorGain),this.rotorGain.connect(this.sfxGain),this.rotorOsc.start(t),this.rotorSubOsc.start(t),this.rotorLfo.start(t),this.rotorRunning=!0}stopRotor(){if(this.rotorRunning){try{let t=this.ctx?this.ctx.currentTime:0;this.rotorGain&&this.ctx&&this.rotorGain.gain.setTargetAtTime(1e-4,t,.02),this.rotorOsc&&this.rotorOsc.stop(t+.06),this.rotorSubOsc&&this.rotorSubOsc.stop(t+.06),this.rotorLfo&&this.rotorLfo.stop(t+.06)}catch{}this.rotorRunning=!1,this.rotorOsc=null,this.rotorSubOsc=null,this.rotorFilter=null,this.rotorGain=null,this.rotorLfo=null,this.rotorLfoGain=null}}_canPlaySfx(){return!this.sfxEnabled||!this._ensureContext()?!1:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx.state==="running")}_tone(t,e,n,i="sine",r=.25,a=0){if(!this._canPlaySfx())return;let o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=i,l.frequency.setValueAtTime(Math.max(20,t),o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(r,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.sfxGain),l.start(o),l.stop(o+n+.02)}_noise(t,e,n="bandpass",i=.25,r=0){if(!this._canPlaySfx()||!this.noiseBuffer)return;let a=this.ctx.currentTime+r,o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;let l=this.ctx.createBiquadFilter();l.type=n,l.frequency.setValueAtTime(e,a),l.Q.value=1.4;let c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(i,a+.01),c.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(c),c.connect(this.sfxGain),o.start(a),o.stop(a+t+.02)}playUiClick(){this._tone(420,620,.06,"triangle",.34)}playCaveCall(){this._tone(210,155,.12,"sawtooth",.36,0),this._tone(240,310,.14,"triangle",.32,.11)}playBoard(){this._tone(320,660,.09,"triangle",.42,0),this._tone(520,880,.11,"sine",.34,.06)}playDeliver(t=1){let e=523.25*Math.pow(1.06,Math.min(t-1,5));this._tone(e,e,.11,"triangle",.44,0),this._tone(e*1.25,e*1.25,.12,"triangle",.44,.07),this._tone(e*1.5,e*1.5,.18,"sine",.48,.14)}playSoftLand(){this._tone(135,68,.09,"sine",.38,0)}playHardHit(){this._tone(180,55,.16,"sawtooth",.55,0),this._noise(.14,950,"bandpass",.5,0)}playCrash(){this._tone(280,42,.36,"sawtooth",.62,0),this._noise(.35,700,"lowpass",.68,0),this._tone(480,190,.25,"triangle",.38,.12)}playSplash(t=!1){this._noise(t?.36:.2,t?800:1200,"bandpass",t?.56:.4,0),this._tone(280,560,.12,"sine",.28,.05),t&&this._tone(340,680,.14,"sine",.3,.12)}playStonePickup(){this._tone(190,260,.07,"triangle",.38,0)}playStoneDrop(){this._tone(460,170,.22,"sine",.36,0)}playTreeHit(){this._noise(.16,1800,"bandpass",.42,0),this._tone(350,520,.08,"triangle",.36,.04)}playFruitEat(){this._tone(440,660,.09,"sine",.42,0),this._tone(660,880,.09,"sine",.42,.06),this._tone(880,1175,.15,"triangle",.46,.12)}playDinoBonk(){this._tone(260,580,.08,"triangle",.56,0),this._tone(580,180,.18,"sine",.46,.05),this._tone(740,920,.1,"sine",.3,.18)}playPteroScreech(){this._tone(980,1480,.1,"sawtooth",.34,0),this._tone(1480,820,.14,"sawtooth",.3,.09)}playTriceraCharge(){this._tone(130,75,.2,"sawtooth",.44,0),this._noise(.16,480,"lowpass",.4,.02)}playDinoSneeze(){this._tone(220,520,.14,"sine",.3,0),this._noise(.32,1600,"bandpass",.58,.14)}playThunder(){this._noise(.65,220,"lowpass",.62,0)}playVictory(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>{this._tone(e,e,.16,"triangle",.48,n*.11)})}playGameOver(){[392,349.23,311.13,261.63].forEach((e,n)=>{this._tone(e,e*.94,.22,"sawtooth",.38,n*.18)})}};var In=[{id:1,password:"AMANHECER",biome:"dawn",namePt:"Vale do Amanhecer",nameEn:"Dawn Valley",tipPt:"Pedala devagar, aterra suavemente nas plataformas e leva cada passageiro ao n\xFAmero certo!",tipEn:"Pedal gently, touch down softly on platforms, and carry each passenger to their requested pad!",initialWaterY:560,maxWaterY:260,waterRiseSpeed:2.5,windBase:0,rain:!1,spawnP1:{x:165,y:444},spawnP2:{x:225,y:444},platforms:[{padId:1,x:90,y:465,w:185,h:32,hasCave:!0},{padId:2,x:405,y:345,w:170,h:30,hasCave:!0},{padId:3,x:685,y:215,w:195,h:32,hasCave:!0}],obstacles:[],trees:[{x:495,y:345,fruits:3}],stonePiles:[{x:120,y:465}],enemies:[],geysers:[],passengers:[{fromPad:1,toPad:2,type:"normal",delay:.4},{fromPad:2,toPad:3,type:"elder",delay:3},{fromPad:1,toPad:3,type:"kid",delay:7}]},{id:2,password:"BAMBU",biome:"jungle",namePt:"Desfiladeiro dos Pedais",nameEn:"Pedal Gorge",tipPt:"Apanha pedras na pilha para abanar frutas da \xE1rvore ou atordoar o pterod\xE1ctilo!",tipEn:"Pick up stones to knock fruit from trees or bonk the patrolling pterodactyl!",initialWaterY:560,maxWaterY:235,waterRiseSpeed:3,windBase:0,rain:!1,spawnP1:{x:155,y:448},spawnP2:{x:205,y:448},platforms:[{padId:1,x:70,y:470,w:175,h:32,hasCave:!0},{padId:2,x:690,y:420,w:175,h:30,hasCave:!0},{padId:3,x:375,y:295,w:185,h:30,hasCave:!0},{padId:4,x:105,y:170,w:190,h:32,hasCave:!0}],obstacles:[],trees:[{x:468,y:295,fruits:3}],stonePiles:[{x:102,y:470},{x:725,y:420}],enemies:[{type:"pterodactyl",x:520,y:210,minX:250,maxX:830,speed:95,amp:20}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:4,type:"elder",delay:2.5},{fromPad:3,toPad:4,type:"normal",delay:6.5},{fromPad:2,toPad:3,type:"kid",delay:11}]},{id:3,password:"TRICERA",biome:"canyon",namePt:"Rochedo do Tricer\xE1topo",nameEn:"Triceratops Crag",tipPt:"Cuidado ao aterrar perto do Tricer\xE1topo! Atira-lhe uma pedra antes de recolher passageiros.",tipEn:"Watch out when landing near the Triceratops! Drop a stone on it to stun it first.",initialWaterY:560,maxWaterY:220,waterRiseSpeed:3.4,windBase:6,rain:!1,spawnP1:{x:145,y:438},spawnP2:{x:195,y:438},platforms:[{padId:1,x:65,y:460,w:175,h:32,hasCave:!0},{padId:2,x:455,y:415,w:230,h:32,hasCave:!0},{padId:3,x:725,y:265,w:175,h:30,hasCave:!0},{padId:4,x:205,y:175,w:195,h:32,hasCave:!0}],obstacles:[],trees:[{x:290,y:175,fruits:3}],stonePiles:[{x:100,y:460},{x:760,y:265}],enemies:[{type:"triceratops",padId:2,x:560,y:415,minX:475,maxX:665,speed:58}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:4,type:"heavy",delay:2},{fromPad:2,toPad:3,type:"kid",delay:6.5},{fromPad:3,toPad:4,type:"elder",delay:11.5}]},{id:4,password:"CASCATA",biome:"grotto",namePt:"Cavernas da Cascata",nameEn:"Waterfall Grotto",tipPt:"Cuidado com os arcos de rocha por cima! N\xE3o deixes o rotor tocar no teto.",tipEn:"Watch the overhanging rock arches! Keep your bamboo rotor clear of ceilings.",initialWaterY:560,maxWaterY:210,waterRiseSpeed:3.8,windBase:0,rain:!1,spawnP1:{x:145,y:448},spawnP2:{x:195,y:448},platforms:[{padId:1,x:65,y:470,w:175,h:32,hasCave:!0},{padId:2,x:710,y:445,w:175,h:32,hasCave:!0},{padId:3,x:390,y:315,w:185,h:30,hasCave:!0},{padId:4,x:380,y:155,w:205,h:32,hasCave:!0}],obstacles:[{x:255,y:225,w:85,h:50},{x:625,y:225,w:85,h:50}],trees:[{x:475,y:315,fruits:3}],stonePiles:[{x:95,y:470},{x:745,y:445}],enemies:[{type:"pterodactyl",x:480,y:235,minX:110,maxX:850,speed:108,amp:16}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"elder",delay:.4},{fromPad:2,toPad:4,type:"normal",delay:2.2},{fromPad:1,toPad:4,type:"heavy",delay:7},{fromPad:2,toPad:3,type:"kid",delay:11.5}]},{id:5,password:"ESPIRRO",biome:"tropical",namePt:"Sopro do Gigante",nameEn:"Giant\u2019s Sneeze",tipPt:"Quando o Dino inchar as bochechas, prepara-te para a rajada de vento do espirro!",tipEn:"When the wall Dino puffs its cheeks, brace for a mighty sneeze gust!",initialWaterY:560,maxWaterY:205,waterRiseSpeed:4,windBase:-8,rain:!1,spawnP1:{x:150,y:448},spawnP2:{x:200,y:448},platforms:[{padId:1,x:70,y:470,w:175,h:32,hasCave:!0},{padId:2,x:690,y:430,w:185,h:32,hasCave:!0},{padId:3,x:110,y:280,w:185,h:30,hasCave:!0},{padId:4,x:635,y:170,w:200,h:32,hasCave:!0}],obstacles:[{x:425,y:260,w:110,h:48}],trees:[{x:200,y:280,fruits:3},{x:740,y:430,fruits:2}],stonePiles:[{x:100,y:470},{x:715,y:430}],enemies:[{type:"sneeze",x:40,y:340,dir:1,range:430,cycle:6},{type:"pterodactyl",x:540,y:140,minX:280,maxX:870,speed:105,amp:20}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"heavy",delay:.4},{fromPad:2,toPad:4,type:"normal",delay:2},{fromPad:1,toPad:4,type:"elder",delay:6},{fromPad:3,toPad:4,type:"heavy",delay:10.5},{fromPad:2,toPad:3,type:"kid",delay:14.5}]},{id:6,password:"GEISER",biome:"geyser",namePt:"G\xEAiseres de Vapor",nameEn:"Steam Geysers",tipPt:"Usa os jatos de vapor dos g\xEAiseres para poupar f\xF4lego ao subir para o topo!",tipEn:"Ride the rising steam geysers to save stamina on high climbs!",initialWaterY:560,maxWaterY:195,waterRiseSpeed:4.3,windBase:0,rain:!1,spawnP1:{x:135,y:453},spawnP2:{x:185,y:453},platforms:[{padId:1,x:55,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:455,w:175,h:32,hasCave:!0},{padId:3,x:390,y:365,w:175,h:30,hasCave:!0},{padId:4,x:100,y:215,w:175,h:30,hasCave:!0},{padId:5,x:645,y:155,w:205,h:32,hasCave:!0}],obstacles:[],trees:[{x:475,y:365,fruits:3},{x:188,y:215,fruits:2}],stonePiles:[{x:88,y:475},{x:755,y:455}],enemies:[{type:"pterodactyl",x:500,y:235,minX:210,maxX:830,speed:118,amp:24}],geysers:[{x:295,y:555,width:64,height:340,strength:390,period:5,phase:0},{x:605,y:555,width:64,height:360,strength:410,period:5,phase:2.5}],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:5,type:"elder",delay:2},{fromPad:3,toPad:4,type:"kid",delay:5.5},{fromPad:1,toPad:4,type:"heavy",delay:9.5},{fromPad:4,toPad:5,type:"normal",delay:14}]},{id:7,password:"TEMPESTADE",biome:"storm",namePt:"Tempestade Jur\xE1ssica",nameEn:"Jurassic Storm",tipPt:"Vento forte e chuva! Compensa o vento lateral ao aterrar e salva r\xE1pido quem est\xE1 em baixo.",tipEn:"Heavy storm winds! Counteract the crosswind on landing and evacuate lower pads fast.",initialWaterY:555,maxWaterY:190,waterRiseSpeed:4.7,windBase:28,rain:!0,spawnP1:{x:135,y:448},spawnP2:{x:185,y:448},platforms:[{padId:1,x:55,y:470,w:170,h:32,hasCave:!0},{padId:2,x:720,y:440,w:175,h:32,hasCave:!0},{padId:3,x:385,y:340,w:185,h:30,hasCave:!0},{padId:4,x:80,y:200,w:180,h:30,hasCave:!0},{padId:5,x:675,y:150,w:205,h:32,hasCave:!0}],obstacles:[{x:435,y:190,w:90,h:42}],trees:[{x:475,y:340,fruits:3},{x:760,y:440,fruits:2}],stonePiles:[{x:88,y:470},{x:418,y:340}],enemies:[{type:"triceratops",padId:3,x:475,y:340,minX:405,maxX:550,speed:64},{type:"pterodactyl",x:320,y:135,minX:230,maxX:700,speed:122,amp:18}],geysers:[],passengers:[{fromPad:1,toPad:4,type:"normal",delay:.4},{fromPad:2,toPad:5,type:"heavy",delay:1.8},{fromPad:1,toPad:3,type:"kid",delay:5.5},{fromPad:3,toPad:5,type:"elder",delay:9.5},{fromPad:4,toPad:5,type:"normal",delay:13.5}]},{id:8,password:"ESTALACTITE",biome:"cavern",namePt:"Labirinto de Estalactites",nameEn:"Stalactite Cavern",tipPt:"Navega entre as estalactites e mant\xE9m pedras prontas para atordoar os monstros!",tipEn:"Thread carefully past stalactites and keep a stone ready for the beasts!",initialWaterY:560,maxWaterY:185,waterRiseSpeed:4.9,windBase:0,rain:!1,spawnP1:{x:140,y:448},spawnP2:{x:190,y:448},platforms:[{padId:1,x:60,y:470,w:170,h:32,hasCave:!0},{padId:2,x:715,y:460,w:185,h:32,hasCave:!0},{padId:3,x:390,y:350,w:185,h:30,hasCave:!0},{padId:4,x:115,y:205,w:180,h:30,hasCave:!0},{padId:5,x:660,y:150,w:205,h:32,hasCave:!0}],obstacles:[{x:270,y:0,w:58,h:118},{x:595,y:0,w:58,h:118},{x:280,y:245,w:72,h:48},{x:610,y:255,w:72,h:48}],trees:[{x:480,y:350,fruits:3},{x:205,y:205,fruits:2}],stonePiles:[{x:92,y:470},{x:750,y:460}],enemies:[{type:"triceratops",padId:2,x:800,y:460,minX:735,maxX:880,speed:66},{type:"pterodactyl",x:470,y:180,minX:290,maxX:670,speed:128,amp:20}],geysers:[{x:320,y:555,width:58,height:300,strength:360,period:5.5,phase:0}],passengers:[{fromPad:1,toPad:4,type:"elder",delay:.4},{fromPad:2,toPad:5,type:"normal",delay:2},{fromPad:1,toPad:3,type:"heavy",delay:6},{fromPad:3,toPad:5,type:"kid",delay:10.5},{fromPad:2,toPad:4,type:"normal",delay:14.5}]},{id:9,password:"VULCAO",biome:"volcano",namePt:"Cratera do Vulc\xE3o",nameEn:"Volcano Crater",tipPt:"Dois pterod\xE1ctilos vigiam a cratera! Usa as correntes t\xE9rmicas com intelig\xEAncia.",tipEn:"Two pterodactyls guard the crater! Leverage the thermal updrafts wisely.",initialWaterY:560,maxWaterY:180,waterRiseSpeed:5.2,windBase:-18,rain:!1,spawnP1:{x:135,y:453},spawnP2:{x:185,y:453},platforms:[{padId:1,x:55,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:455,w:175,h:32,hasCave:!0},{padId:3,x:390,y:365,w:185,h:30,hasCave:!0},{padId:4,x:95,y:205,w:185,h:30,hasCave:!0},{padId:5,x:670,y:145,w:205,h:32,hasCave:!0}],obstacles:[{x:430,y:175,w:96,h:48}],trees:[{x:485,y:365,fruits:3},{x:185,y:205,fruits:3}],stonePiles:[{x:88,y:475},{x:758,y:455},{x:422,y:365}],enemies:[{type:"pterodactyl",x:350,y:270,minX:140,maxX:840,speed:126,amp:20},{type:"pterodactyl",x:640,y:115,minX:280,maxX:870,speed:134,amp:14},{type:"sneeze",x:920,y:300,dir:-1,range:360,cycle:5.5}],geysers:[{x:265,y:555,width:60,height:340,strength:395,period:4.5,phase:.5},{x:615,y:555,width:60,height:350,strength:405,period:4.5,phase:2.75}],passengers:[{fromPad:1,toPad:4,type:"heavy",delay:.4},{fromPad:2,toPad:5,type:"normal",delay:1.8},{fromPad:1,toPad:3,type:"elder",delay:5},{fromPad:2,toPad:3,type:"kid",delay:8.5},{fromPad:3,toPad:5,type:"heavy",delay:12.5},{fromPad:4,toPad:5,type:"normal",delay:16.5}]},{id:10,password:"DILUVIO",biome:"deluge",namePt:"O Grande Dil\xFAvio",nameEn:"The Great Deluge",tipPt:"Final \xE9pico! Evacua toda a tribo para o santu\xE1rio no cimo antes que o dil\xFAvio cubra tudo!",tipEn:"Epic finale! Evacuate the entire tribe to the summit sanctuary before the deluge hits!",initialWaterY:560,maxWaterY:175,waterRiseSpeed:5.5,windBase:20,rain:!0,spawnP1:{x:130,y:453},spawnP2:{x:180,y:453},platforms:[{padId:1,x:50,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:465,w:180,h:32,hasCave:!0},{padId:3,x:390,y:360,w:195,h:30,hasCave:!0},{padId:4,x:95,y:230,w:175,h:30,hasCave:!0},{padId:5,x:640,y:135,w:235,h:34,hasCave:!0}],obstacles:[{x:320,y:175,w:74,h:46},{x:530,y:0,w:54,h:95}],trees:[{x:490,y:360,fruits:3},{x:180,y:230,fruits:3}],stonePiles:[{x:84,y:475},{x:760,y:465},{x:420,y:360}],enemies:[{type:"triceratops",padId:3,x:485,y:360,minX:410,maxX:565,speed:68},{type:"pterodactyl",x:510,y:210,minX:250,maxX:850,speed:138,amp:22},{type:"sneeze",x:38,y:315,dir:1,range:360,cycle:5.8}],geysers:[{x:275,y:555,width:62,height:350,strength:415,period:4.2,phase:0}],passengers:[{fromPad:1,toPad:5,type:"elder",delay:.4},{fromPad:2,toPad:5,type:"heavy",delay:1.8},{fromPad:1,toPad:4,type:"kid",delay:5},{fromPad:2,toPad:3,type:"normal",delay:8.5},{fromPad:3,toPad:5,type:"heavy",delay:12.5},{fromPad:4,toPad:5,type:"normal",delay:16.5}]},{id:11,password:"ALDEIA",isSpecial:!0,worldWidth:2400,biome:"tropical",namePt:"\u2605 Travessia das Aldeias",nameEn:"\u2605 Village Crossing",tipPt:"N\xEDvel Especial! Voa da esquerda para a direita para levar o alde\xE3o da Aldeia Oeste (1) at\xE9 \xE0 Aldeia Leste (3)!",tipEn:"Special Level! Fly left-to-right across the valley to carry the villager from West Village (1) to East Village (3)!",initialWaterY:560,maxWaterY:360,waterRiseSpeed:1.4,windBase:4,rain:!1,spawnP1:{x:150,y:438},spawnP2:{x:205,y:438},platforms:[{padId:1,x:70,y:460,w:210,h:32,hasCave:!0},{padId:2,x:1100,y:375,w:220,h:32,hasCave:!0},{padId:3,x:2110,y:420,w:220,h:32,hasCave:!0}],obstacles:[{x:640,y:195,w:120,h:52},{x:1620,y:215,w:130,h:52}],trees:[{x:1210,y:375,fruits:4},{x:2210,y:420,fruits:3}],stonePiles:[{x:105,y:460},{x:1140,y:375}],enemies:[{type:"pterodactyl",x:760,y:290,minX:420,maxX:1040,speed:105,amp:24},{type:"pterodactyl",x:1750,y:270,minX:1400,maxX:2040,speed:115,amp:26}],geysers:[{x:920,y:555,width:64,height:340,strength:390,period:5,phase:0}],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:3,type:"elder",delay:2},{fromPad:1,toPad:2,type:"kid",delay:5.5}]},{id:12,password:"CARAVANA",isSpecial:!0,worldWidth:2800,biome:"volcano",namePt:"\u2605 Rota do Vulc\xE3o",nameEn:"\u2605 Volcano Caravan",tipPt:"Expedi\xE7\xE3o Especial! Cruza o desfiladeiro vulc\xE2nico da esquerda para a direita usando os g\xEAiseres at\xE9 \xE0 Aldeia do Cume (4)!",tipEn:"Special Expedition! Cross the volcanic gorge left-to-right riding steam geysers to Summit Village (4)!",initialWaterY:560,maxWaterY:320,waterRiseSpeed:1.7,windBase:10,rain:!1,spawnP1:{x:150,y:443},spawnP2:{x:205,y:443},platforms:[{padId:1,x:70,y:465,w:200,h:32,hasCave:!0},{padId:2,x:960,y:410,w:230,h:32,hasCave:!0},{padId:3,x:1800,y:315,w:210,h:32,hasCave:!0},{padId:4,x:2510,y:240,w:220,h:34,hasCave:!0}],obstacles:[{x:560,y:215,w:115,h:50},{x:1460,y:185,w:120,h:52},{x:2180,y:140,w:105,h:48}],trees:[{x:1070,y:410,fruits:3},{x:1900,y:315,fruits:4}],stonePiles:[{x:102,y:465},{x:1e3,y:410},{x:1835,y:315}],enemies:[{type:"triceratops",padId:2,x:1075,y:410,minX:985,maxX:1170,speed:62},{type:"pterodactyl",x:1550,y:255,minX:1240,maxX:1760,speed:120,amp:24},{type:"pterodactyl",x:2240,y:220,minX:2030,maxX:2470,speed:125,amp:22}],geysers:[{x:740,y:555,width:64,height:360,strength:410,period:4.8,phase:0},{x:1560,y:555,width:64,height:370,strength:420,period:4.8,phase:2.2},{x:2290,y:555,width:64,height:390,strength:430,period:4.6,phase:1}],passengers:[{fromPad:1,toPad:4,type:"heavy",delay:.4},{fromPad:2,toPad:4,type:"kid",delay:2.5},{fromPad:3,toPad:4,type:"elder",delay:5}]}];function Dh(s){if(!s||typeof s!="string")return null;let t=s.trim().toUpperCase();return In.find(e=>e.password===t)||null}var tr={normal:{weight:1,fare:300,color:"#e67e22",hair:"#3d2415",size:1},elder:{weight:.72,fare:400,color:"#9b7b56",hair:"#e8e4dc",size:.94},heavy:{weight:1.48,fare:550,color:"#c0392b",hair:"#2a1810",size:1.24},kid:{weight:.65,fare:350,color:"#27ae60",hair:"#5a3319",size:.8}},er=class{constructor(t,e,n){this.playerIndex=t,this.x=e,this.y=n,this.vx=0,this.vy=0,this.w=Ks,this.h=Pn,this.tilt=0,this.facing=1,this.rotorAngle=0,this.rotorRpm=.2,this.pedalPhase=0,this.isPedaling=!1,this.hull=Qi,this.stamina=ds,this.invulnTimer=0,this.landed=!1,this.landedPadId=null,this.passenger=null,this.carryingStone=!1,this.waterDipTimer=0,this.alive=!0,this.rescueRopeLen=0,this.skidCompress=0,this.sweatTimer=0,this.actionCooldown=0,this.bodyColor=t===0?"#d88b3a":"#3a9fd8",this.bandanaColor=t===0?"#e64227":"#2ecc71"}getWeightMultiplier(){let t=1;return this.passenger&&(t+=(this.passenger.weight-.55)*.36),this.carryingStone&&(t+=.14),t}updatePhysics(t,e,n=0){if(!this.alive)return;this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-t)),this.actionCooldown>0&&(this.actionCooldown=Math.max(0,this.actionCooldown-t)),this.skidCompress>0&&(this.skidCompress=Math.max(0,this.skidCompress-t*5));let i=!!e.up&&this.stamina>.5,r=!!e.left,a=!!e.right,o=!!e.down;if(this.isPedaling=i,this.landed){this.vx=0,this.vy=0,this.tilt*=.8,this.stamina=Math.min(ds,this.stamina+Ch*t),this.rotorRpm=Math.max(.15,this.rotorRpm-t*.9),this.rotorAngle+=this.rotorRpm*14*t,i?(this.landed=!1,this.landedPadId=null,this.vy=-78,this.y-=2):(r||a)&&(this.facing=a?1:-1);return}let l=this.getWeightMultiplier(),c=Mh*l;if(i){c-=bh;let u=Ah*(.85+.25*l);this.stamina=Math.max(0,this.stamina-u*t),this.pedalPhase+=t*15,this.rotorRpm=Math.min(1,this.rotorRpm+t*3.4)}else this.rotorRpm=Math.max(.28,this.rotorRpm-t*.75),this.stamina=Math.min(ds,this.stamina+2.2*t),o&&(c+=Th);let h=n;r&&(h-=Sl,this.facing=-1),a&&(h+=Sl,this.facing=1),h-=this.vx*wh,this.vx+=h*t,this.vy+=c*t,this.vx>Js&&(this.vx=Js),this.vx<-Js&&(this.vx=-Js),this.vy<Ml&&(this.vy=Ml),this.vy>bl&&(this.vy=bl),this.x+=this.vx*t,this.y+=this.vy*t;let d=Math.max(-.28,Math.min(.28,this.vx/480));this.tilt+=(d-this.tilt)*Math.min(1,t*10),this.rotorAngle+=(6+this.rotorRpm*24)*t}},ia=class{constructor(t,e,n){this.id=t,this.fromPad=e.fromPad,this.toPad=e.toPad,this.type=e.type||"normal",this.delay=e.delay||0;let i=tr[this.type]||tr.normal;this.weight=i.weight,this.fare=i.fare,this.tunicColor=i.color,this.hairColor=i.hair,this.scale=i.size;let r=n.find(a=>a.padId===this.fromPad);this.pad=r,this.x=r?r.x+56+t%3*18:100,this.y=r?r.y:400,this.vx=0,this.vy=0,this.state=this.delay<=.5?"waiting":"spawning",this.spawnTimer=this.delay,this.boardTarget=null,this.panic=!1,this.shoutText="",this.shoutTimer=0,this.bobPhase=t*1.4,this.waterBob=0,this.drownTimer=0,this.waitDuration=0,this.deliverTimer=0,this.exitTargetX=this.x}},sa=class{constructor(t,e,n,i,r){this.x=t,this.y=e,this.vx=n,this.vy=i,this.r=7,this.ownerIndex=r,this.active=!0,this.rotation=0}update(t){this.active&&(this.vy+=460*t,this.x+=this.vx*t,this.y+=this.vy*t,this.rotation+=t*7)}},ra=class{constructor(t,e){this.x=t,this.y=e,this.vx=(Math.random()-.5)*45,this.vy=-40,this.r=9,this.active=!0,this.landed=!1,this.life=18,this.bob=Math.random()*Math.PI*2}},aa=class{constructor(t){this.type=t.type,this.x=t.x,this.y=t.y,this.baseY=t.y,this.minX=t.minX??t.x-80,this.maxX=t.maxX??t.x+80,this.speed=t.speed||90,this.dir=t.dir||1,this.amp=t.amp||18,this.padId=t.padId||null,this.range=t.range||340,this.cycle=t.cycle||6,this.phase=Math.random()*Math.PI*2,this.stunTimer=0,this.agitated=!1,this.sneezeTimer=1.5,this.isSneezing=!1,this.isInhaling=!1,this.wingPhase=0}},oa=class{constructor(t){this.x=t.x,this.y=t.y,this.width=t.width||60,this.height=t.height||320,this.strength=t.strength||380,this.period=t.period||5,this.phase=t.phase||0,this.active=!1,this.power=0}update(t){let e=(t+this.phase)%this.period/this.period;if(e>=.25&&e<=.78){this.active=!0;let n=(e-.25)/.53;this.power=Math.sin(n*Math.PI)}else this.active=!1,this.power=0}},li=class{constructor(t,e,n,i,r,a,o,l=220){this.x=t,this.y=e,this.vx=n,this.vy=i,this.color=r,this.size=a,this.life=o,this.maxLife=o,this.gravity=l}},Ri=class{constructor(t,e,n,i="#fff7d6"){this.x=t,this.y=e,this.text=n,this.color=i,this.life=1.35,this.maxLife=1.35}};var Nh="ugh_remake_save_v1";function cf(){try{return typeof window<"u"?window.localStorage:null}catch{return null}}var la=class{constructor(t={}){this.audio=t.audio||null,this.storage=t.storage!==void 0?t.storage:cf(),this.lang=t.lang||"pt",this.onStateChange=t.onStateChange||null,this.state="title",this.playersCount=1,this.currentLevelIndex=0,this.score=0,this.levelScore=0,this.combo=1,this.comboTimer=0,this.gameOverReason="",this.progress=this._loadProgress(),this.level=In[0],this.levelTime=0,this.cameraX=0,this.waterY=560,this.choppers=[],this.passengers=[],this.stones=[],this.fruits=[],this.trees=[],this.stonePiles=[],this.enemies=[],this.geysers=[],this.particles=[],this.floatingTexts=[],this.rainDrops=[],this.lightningAlpha=0,this.lightningTimer=4,this.lastStats={rescuesScore:0,timeBonus:0,hullBonus:0,totalLevelScore:0,stars:3,nextPassword:""},this.startDemo()}_loadProgress(){let t={unlockedLevel:1,highScore:0,stars:{},bestScores:{}};if(!this.storage)return t;try{let e=this.storage.getItem(Nh);if(!e)return t;let n=JSON.parse(e);return{unlockedLevel:Math.max(1,Math.min(In.length,Number(n.unlockedLevel)||1)),highScore:Number(n.highScore)||0,stars:n.stars&&typeof n.stars=="object"?n.stars:{},bestScores:n.bestScores&&typeof n.bestScores=="object"?n.bestScores:{}}}catch{return t}}_saveProgress(){if(this.storage)try{this.storage.setItem(Nh,JSON.stringify(this.progress))}catch{}}unlockLevel(t){t>this.progress.unlockedLevel&&(this.progress.unlockedLevel=Math.min(In.length,t),this._saveProgress())}t(t){return(wl[this.lang]||wl.pt)[t]||t}setLang(t){this.lang=t==="en"?"en":"pt",this._emitState()}_emitState(){this.onStateChange&&this.onStateChange(this.state)}_setState(t){this.state=t,t!=="playing"&&this.audio?.stopRotor(),this._emitState()}startDemo(){this._setupLevel(0,1,!0),this._setState("title"),this.audio?.setTension(0),this.audio?.playMusic("title")}startGame(t=1,e=1){let n=Math.max(0,Math.min(In.length-1,t-1));this.playersCount=e===2?2:1,n===0&&(this.score=0),this._setupLevel(n,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")}restartLevel(){this._setupLevel(this.currentLevelIndex,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")}nextLevel(){this.currentLevelIndex+1<In.length?(this._setupLevel(this.currentLevelIndex+1,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")):this._setState("campaign_victory")}togglePause(){this.state==="playing"?this._setState("paused"):this.state==="paused"&&this._setState("playing")}_setupLevel(t,e,n){if(this.currentLevelIndex=t,this.level=In[t],this.levelTime=0,this.levelScore=0,this.combo=1,this.comboTimer=0,this.gameOverReason="",this.waterY=this.level.initialWaterY,this.particles=[],this.floatingTexts=[],this.stones=[],this.fruits=[],this.trees=(this.level.trees||[]).map(i=>({x:i.x,y:i.y,fruits:i.fruits??3,maxFruits:i.fruits??3,shakeTimer:0,regrowTimer:0})),this.stonePiles=(this.level.stonePiles||[]).map(i=>({x:i.x,y:i.y})),this.enemies=(this.level.enemies||[]).map(i=>new aa(i)),this.geysers=(this.level.geysers||[]).map(i=>new oa(i)),this.choppers=[new er(0,this.level.spawnP1.x,this.level.spawnP1.y)],!n&&e===2&&this.choppers.push(new er(1,this.level.spawnP2.x,this.level.spawnP2.y)),this.passengers=(this.level.passengers||[]).map((i,r)=>new ia(r+1,i,this.level.platforms)),this.rainDrops=[],this.level.rain)for(let i=0;i<85;i++)this.rainDrops.push({x:Math.random()*960,y:Math.random()*600,speed:380+Math.random()*160,len:10+Math.random()*10});this.lightningAlpha=0,this.lightningTimer=3.5}getDeliveredCount(){return this.passengers.filter(t=>t.state==="delivered").length}getFloodRatio(){let t=Math.max(1,this.level.initialWaterY-this.level.maxWaterY);return Math.max(0,Math.min(1,(this.level.initialWaterY-this.waterY)/t))}update(t,e={}){let n=Math.min(.05,Math.max(.001,t));if(this.state==="title"){this._updateDemo(n);return}if(this.state!=="playing"){this.audio?.stopRotor();return}if(this.levelTime+=n,this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-n),this.comboTimer===0&&(this.combo=1)),this.waterY>this.level.maxWaterY&&(this.waterY=Math.max(this.level.maxWaterY,this.waterY-this.level.waterRiseSpeed*n)),this.audio?.setTension(this.getFloodRatio()),this.level.rain){for(let h of this.rainDrops)h.x+=this.level.windBase*1.4*n,h.y+=h.speed*n,h.y>this.waterY&&(h.y=-10,h.x=Math.random()*960),h.x>960&&(h.x-=960),h.x<0&&(h.x+=960);this.lightningTimer-=n,this.lightningTimer<=0&&(this.lightningAlpha=.65,this.lightningTimer=6+Math.random()*7,this.audio?.playThunder()),this.lightningAlpha>0&&(this.lightningAlpha=Math.max(0,this.lightningAlpha-n*2.2))}for(let h of this.geysers)h.update(this.levelTime);for(let h of this.trees)h.shakeTimer>0&&(h.shakeTimer=Math.max(0,h.shakeTimer-n)),h.fruits<h.maxFruits&&(h.regrowTimer+=n,h.regrowTimer>=14&&(h.fruits+=1,h.regrowTimer=0));this._updateEnemies(n);let i=e.p1||{},r=e.p2||{},a=0,o=!1,l=!1;for(let h of this.choppers){if(!h.alive)continue;let d=h.playerIndex===0?i:r;this._updateChopper(h,n,d),h.landed||(l=!0),h.isPedaling&&(o=!0),h.rotorRpm>a&&(a=h.rotorRpm)}if(this.audio?.updateRotor(a,o,l||o),this._updateStones(n),this._updateFruits(n),this._updatePassengers(n),this._updateParticles(n),this.passengers.length>0&&this.getDeliveredCount()===this.passengers.length){this._completeLevel();return}this.choppers.filter(h=>h.alive).length===0&&this._triggerGameOver(this.gameOverReason||"reasonCrash")}_updateDemo(t){this.levelTime+=t;let e=this.choppers[0];if(e){let n=960*.5+Math.sin(this.levelTime*.55)*260,i=230+Math.cos(this.levelTime*.85)*55,r=n-e.x,a=i-e.y;e.vx+=(r*1.4-e.vx)*t*2.2,e.vy+=(a*1.6-e.vy)*t*2.5,e.x+=e.vx*t,e.y+=e.vy*t,e.facing=e.vx>=0?1:-1,e.tilt=Math.max(-.22,Math.min(.22,e.vx/420)),e.rotorRpm=.85,e.rotorAngle+=24*t,e.pedalPhase+=12*t,e.isPedaling=!0}this.audio?.stopRotor()}_computeWindAt(t,e){let n=this.level.windBase?this.level.windBase+Math.sin(this.levelTime*.8)*14:0;for(let i of this.enemies)if(i.type==="sneeze"&&i.isSneezing&&i.stunTimer<=0){let r=Math.abs(e-i.y)<55,a=(t-i.x)*i.dir;r&&a>=0&&a<=i.range&&(n+=i.dir*320)}return n}_updateChopper(t,e,n){let i=this._computeWindAt(t.x,t.y);if(!t.landed)for(let u of this.geysers)u.active&&Math.abs(t.x-u.x)<u.width*.55&&t.y<=u.y&&t.y>=u.y-u.height&&(t.vy-=u.strength*u.power*e,Math.random()<.28&&this.particles.push(new li(t.x+(Math.random()-.5)*26,t.y+16,(Math.random()-.5)*30,-90-Math.random()*80,"rgba(240, 250, 255, 0.75)",4+Math.random()*4,.45,-30)));t.stamina<25&&t.isPedaling&&(t.sweatTimer+=e,t.sweatTimer>.25&&(t.sweatTimer=0,this.particles.push(new li(t.x+t.facing*8,t.y-8,t.facing*35,-35,"#89d4ff",3,.45,250))));let r=t.y,a=t.x;t.updatePhysics(e,n,i);let o=this.level.worldWidth||960,l=Ks*.5,c=Pn*.5;if(t.x<l+4?(t.x=l+4,t.vx=Math.abs(t.vx)*.35):t.x>o-l-4&&(t.x=o-l-4,t.vx=-Math.abs(t.vx)*.35),t.playerIndex===0)if(o>960){let u=Math.max(0,Math.min(o-960,t.x-960*.42));this.cameraX+=(u-this.cameraX)*Math.min(1,e*6)}else this.cameraX=0;if(t.y<c+8&&(t.y=c+8,t.vy<-160&&t.invulnTimer===0&&this._damageChopper(t,1,"reasonCrash"),t.vy=Math.max(25,Math.abs(t.vy)*.35)),n.action&&t.actionCooldown===0){if(t.carryingStone){let u=new sa(t.x,t.y+16,t.vx*.65+t.facing*75,Math.max(30,t.vy*.3+45),t.playerIndex);this.stones.push(u),t.carryingStone=!1,t.actionCooldown=.35,this.audio?.playStoneDrop()}else for(let u of this.stonePiles)if(Math.abs(t.x-u.x)<46&&Math.abs(t.y+c-u.y)<38){t.carryingStone=!0,t.actionCooldown=.35,this.audio?.playStonePickup(),this.floatingTexts.push(new Ri(t.x,t.y-26,this.t("shoutStone"),"#f3d285"));break}}let h=[...this.level.platforms.map(u=>({...u,isPad:!0})),...(this.level.obstacles||[]).map(u=>({...u,isPad:!1,padId:null}))];for(let u of h){let f=u.isPad&&u.y>=this.waterY-4;this._resolveBoxCollision(t,a,r,u,f)}if(t.y+c>=this.waterY?(t.landed=!1,t.landedPadId=null,t._inWater||(t._inWater=!0,this.audio?.playSplash(!1),this._spawnSplash(t.x,this.waterY,10)),t.waterDipTimer+=e,t.vx*=Math.pow(.2,e),t.vy-=130*e,t.waterDipTimer>.72&&(t.hull=0,t.alive=!1,this.gameOverReason="reasonDrown",this.audio?.playSplash(!0),this._spawnSplash(t.x,this.waterY,22))):(t._inWater=!1,t.waterDipTimer=Math.max(0,t.waterDipTimer-e*2.5)),t.invulnTimer<=0&&t.alive){for(let u of this.enemies)if(!(u.stunTimer>0)){if(u.type==="pterodactyl"){if(Math.hypot(t.x-u.x,t.y-u.y)<32){this._damageChopper(t,1,"reasonCrash"),t.vx=(t.x<u.x?-1:1)*145,t.vy=-105;break}}else if(u.type==="triceratops"&&Math.hypot(t.x-u.x,t.y+8-(u.y-16))<34){this._damageChopper(t,1,"reasonCrash"),t.vx=(t.x<u.x?-1:1)*155,t.vy=-135,t.landed=!1,t.landedPadId=null;break}}}}_resolveBoxCollision(t,e,n,i,r){let a=Ks*.5,o=Pn*.5,l=t.x-a,c=t.x+a,h=t.y-o,d=t.y+o;if(c<=i.x||l>=i.x+i.w||d<=i.y||h>=i.y+i.h)return;let u=n+o,f=n-o;if(u<=i.y+10&&t.vy>=0&&!r){let g=t.vy;t.y=i.y-o;for(let _ of this.passengers)_.state==="waiting"&&_.fromPad===i.padId&&Math.abs(t.x-_.x)<22&&(_.state="swimming",_.y=Math.min(this.waterY,i.y+24),_.x=t.x<i.x+i.w/2?i.x-18:i.x+i.w+18,_.drownTimer=15,_.shoutText=this.t("shoutWater"),_.shoutTimer=3,this.audio?.playSplash(!1),this._spawnSplash(_.x,this.waterY,10));g>Ki?(t.vy=-90,t.skidCompress=1,this._damageChopper(t,2,"reasonCrash")):g>Ji?(t.vy=-55,t.skidCompress=1,this._damageChopper(t,1,"reasonCrash")):(!t.landed&&g>30&&(this.audio?.playSoftLand(),this._spawnDust(t.x,i.y,5)),t.vy=0,t.vx=0,t.landed=!0,t.landedPadId=i.padId,t.skidCompress=Math.max(t.skidCompress,Math.min(1,g/Ji)));return}if(f>=i.y+i.h-10&&t.vy<=0){t.y=i.y+i.h+o+1,t.vy=Math.max(65,Math.abs(t.vy)*.45),t.invulnTimer<=0&&this._damageChopper(t,1,"reasonCrash");return}e<i.x+i.w*.5?t.x=i.x-a-1:t.x=i.x+i.w+a+1,Math.abs(t.vx)>Eh&&t.invulnTimer<=0&&this._damageChopper(t,1,"reasonCrash"),t.vx=-t.vx*.45}_damageChopper(t,e,n){!t.alive||t.invulnTimer>0||(t.hull=Math.max(0,t.hull-e),t.invulnTimer=1.25,this.combo=1,this._spawnSplinters(t.x,t.y,e>1?14:8),t.hull<=0?(t.alive=!1,this.gameOverReason=n||"reasonCrash",this.audio?.playCrash()):this.audio?.playHardHit())}_updateEnemies(t){for(let e of this.enemies){if(e.stunTimer>0){e.stunTimer=Math.max(0,e.stunTimer-t),e.isSneezing=!1,e.isInhaling=!1;continue}if(e.type==="pterodactyl")e.phase+=t*3.2,e.wingPhase+=t*11,e.x+=e.dir*e.speed*t,e.x<=e.minX?(e.x=e.minX,e.dir=1,Math.random()<.35&&this.audio?.playPteroScreech()):e.x>=e.maxX&&(e.x=e.maxX,e.dir=-1,Math.random()<.35&&this.audio?.playPteroScreech()),e.y=e.baseY+Math.sin(e.phase)*e.amp;else if(e.type==="triceratops"){let n=this.choppers.find(i=>i.alive&&i.landed&&i.landedPadId===e.padId);n?(e.agitated||(e.agitated=!0,this.audio?.playTriceraCharge()),e.dir=n.x>=e.x?1:-1,e.x+=e.dir*e.speed*2.05*t):(e.agitated=!1,e.x+=e.dir*e.speed*t,e.x<=e.minX?(e.x=e.minX,e.dir=1):e.x>=e.maxX&&(e.x=e.maxX,e.dir=-1)),e.x=Math.max(e.minX,Math.min(e.maxX,e.x))}else if(e.type==="sneeze"){e.sneezeTimer=(e.sneezeTimer+t)%e.cycle;let n=e.cycle-2.4,i=e.cycle-1.3,r=e.isSneezing;e.isInhaling=e.sneezeTimer>=n&&e.sneezeTimer<i,e.isSneezing=e.sneezeTimer>=i,e.isSneezing&&!r&&this.audio?.playDinoSneeze()}}}_updateStones(t){for(let e of this.stones){if(!e.active)continue;e.update(t);for(let i of this.trees){let r=i.x,a=i.y-48;if(Math.hypot(e.x-r,e.y-a)<34){e.active=!1,i.shakeTimer=.55,this.audio?.playTreeHit(),this._spawnLeaves(r,a,8),i.fruits>0&&(i.fruits-=1,this.fruits.push(new ra(r+(Math.random()-.5)*24,a+14)));break}}if(!e.active)continue;for(let i of this.enemies)if(i.type==="sneeze"){if(Math.hypot(e.x-i.x,e.y-i.y)<36&&i.stunTimer<=0){i.stunTimer=6.5,e.active=!1,this.score+=250,this.levelScore+=250,this.audio?.playDinoBonk(),this.floatingTexts.push(new Ri(i.x,i.y-34,"BONK! +250","#ffe57f"));break}}else{let r=i.type==="triceratops"?i.y-16:i.y;if(Math.hypot(e.x-i.x,e.y-r)<34&&i.stunTimer<=0){i.stunTimer=6,i.agitated=!1,e.active=!1,this.score+=250,this.levelScore+=250,this.audio?.playDinoBonk(),this.floatingTexts.push(new Ri(i.x,r-28,"BONK! +250","#ffe57f"));break}}if(!e.active)continue;let n=[...this.level.platforms,...this.level.obstacles||[]];for(let i of n)if(e.x>i.x&&e.x<i.x+i.w&&e.y+e.r>=i.y&&e.y<i.y+i.h){e.active=!1,this._spawnDust(e.x,i.y,4);break}e.active&&e.y>=this.waterY&&(e.active=!1,this.audio?.playSplash(!1),this._spawnSplash(e.x,this.waterY,7))}this.stones=this.stones.filter(e=>e.active&&e.y<630)}_updateFruits(t){for(let e of this.fruits)if(e.active){if(e.life-=t,e.bob+=t*4,e.life<=0){e.active=!1;continue}if(e.landed)e.y>=this.waterY-4&&(e.y=this.waterY-4);else{e.vy+=290*t,e.x+=e.vx*t,e.y+=e.vy*t;for(let n of this.level.platforms)n.y<this.waterY&&e.x>=n.x&&e.x<=n.x+n.w&&e.y+e.r>=n.y&&e.y-e.r<=n.y+12&&e.vy>0&&(e.y=n.y-e.r,e.vy=-e.vy*.35,e.vx*=.5,Math.abs(e.vy)<35&&(e.vy=0,e.vx=0,e.landed=!0));e.y>=this.waterY-4&&(e.y=this.waterY-4,e.vy=0,e.vx*=.85)}for(let n of this.choppers)if(n.alive&&Math.hypot(n.x-e.x,n.y-e.y)<32){e.active=!1,n.stamina=Math.min(ds,n.stamina+Rh),this.score+=100,this.levelScore+=100,this.audio?.playFruitEat(),this.floatingTexts.push(new Ri(n.x,n.y-28,"+F\xD4LEGO +100","#a8ff78"));break}}this.fruits=this.fruits.filter(e=>e.active)}_updatePassengers(t){let e=this.level.platforms.filter(i=>i.y<this.waterY-6),n=e.length?e.reduce((i,r)=>r.y<i.y?r:i,e[0]):null;for(let i of this.passengers){if(i.bobPhase+=t*5,i.shoutTimer>0&&(i.shoutTimer=Math.max(0,i.shoutTimer-t)),i.state==="spawning"){i.spawnTimer-=t,i.spawnTimer<=0&&(i.state="waiting",i.shoutText=`${this.t("shoutPad")} ${i.toPad}!`,i.shoutTimer=3.2,this.audio?.playCaveCall());continue}if(i.state==="waiting"){if(i.waitDuration+=t,i.pad&&this.waterY<=i.pad.y+4){i.state="swimming",i.y=this.waterY,i.drownTimer=15,i.panic=!0,i.shoutText=this.t("shoutHelp"),i.shoutTimer=4,this.audio?.playSplash(!1),this._spawnSplash(i.x,this.waterY,10);continue}i.pad&&this.waterY-i.pad.y<60?(i.panic=!0,i.shoutTimer<=0&&(i.shoutText=this.t("shoutWater"),i.shoutTimer=2)):i.shoutTimer<=0&&(i.shoutText=`${i.toPad}!`,i.shoutTimer=2.6);for(let r of this.choppers){if(!r.alive||r.passenger)continue;let a=r.landed&&r.landedPadId===i.fromPad,o=Math.abs(r.x-i.x)<42&&Math.abs(r.y+Pn*.5-i.y)<18&&Math.abs(r.vy)<45;if(a||o){let l=r.x-i.x;if(Math.abs(l)<28){this._boardPassenger(i,r);break}else i.x+=Math.sign(l)*65*t}}}else if(i.state==="swimming"){if(i.y=this.waterY,i.waterBob+=t*4,i.drownTimer-=t,i.drownTimer<=0){this._triggerGameOver("reasonFlood");return}for(let r of this.choppers){if(!r.alive||r.passenger||r.landed)continue;let a=Math.abs(r.x-i.x),o=i.y-r.y;if(a<36&&o>=12&&o<=76){if(r.rescueRopeLen=o,i.x+=(r.x-i.x)*Math.min(1,t*6),i.drownTimer=Math.min(15,i.drownTimer+t*1.4),o<36){this._boardPassenger(i,r),r.rescueRopeLen=0;break}}else r.rescueRopeLen>0&&(r.rescueRopeLen=Math.max(0,r.rescueRopeLen-t*120))}}else if(i.state==="aboard"){let r=this.choppers.find(c=>c.passenger===i);if(!r||!r.alive){i.state="swimming",i.y=Math.min(this.waterY,i.y),i.drownTimer=14;continue}i.x=r.x-r.facing*6,i.y=r.y+4;let a=this.level.platforms.find(c=>c.padId===i.toPad),o=a&&a.y>=this.waterY-4;r.landed&&(r.landedPadId===i.toPad||o&&n&&r.landedPadId===n.padId)&&this._deliverPassenger(i,r)}else i.state==="exiting"&&(i.deliverTimer-=t,i.x+=(i.exitTargetX-i.x)*Math.min(1,t*4.5),i.deliverTimer<=0&&(i.state="delivered"))}}_boardPassenger(t,e){t.state="aboard",t.panic=!1,t.shoutText=`${t.toPad}!`,t.shoutTimer=2,e.passenger=t,this.audio?.playBoard()}_deliverPassenger(t,e){e.passenger=null,t.state="exiting",t.deliverTimer=.7;let n=this.level.platforms.find(o=>o.padId===e.landedPadId);t.y=n?n.y:e.y+Pn*.5,t.exitTargetX=n?n.x+28:t.x,t.shoutText=this.t("shoutThanks"),t.shoutTimer=1.4;let i=Math.round(Math.max(0,220-t.waitDuration*5.5)),r=Math.round((t.fare+i)*this.combo);this.score+=r,this.levelScore+=r,this.combo=Math.min(5,this.combo+1),this.comboTimer=24,this.audio?.playDeliver(this.combo-1);let a=this.combo>2?`+${r} (x${this.combo-1})`:`+${r}`;this.floatingTexts.push(new Ri(e.x,e.y-30,a,"#ffe066"))}_completeLevel(){let e=Math.max(0,Math.round((this.waterY-this.level.maxWaterY)*.8))*4,i=this.choppers.reduce((d,u)=>d+(u.alive?u.hull:0),0)*200;this.score+=e+i,this.levelScore+=e+i;let r=this.choppers.reduce((d,u)=>d+u.hull,0)/(this.choppers.length*Qi),a=1;r>=.66&&this.getFloodRatio()<.88&&(a=2),r>=.99&&this.getFloodRatio()<.75&&(a=3);let o=this.level.id,l=this.progress.stars[o]||0;a>l&&(this.progress.stars[o]=a);let c=this.progress.bestScores[o]||0;this.levelScore>c&&(this.progress.bestScores[o]=this.levelScore),this.score>this.progress.highScore&&(this.progress.highScore=this.score);let h=In[this.currentLevelIndex+1]||null;h&&this.unlockLevel(h.id),this._saveProgress(),this.lastStats={rescuesScore:this.levelScore-e-i,timeBonus:e,hullBonus:i,totalLevelScore:this.levelScore,stars:a,nextPassword:h?h.password:""},this.audio?.playVictory(),this.currentLevelIndex+1>=In.length?this._setState("campaign_victory"):this._setState("level_complete")}_triggerGameOver(t){this.gameOverReason=t,this.score>this.progress.highScore&&(this.progress.highScore=this.score,this._saveProgress()),this.audio?.playGameOver(),this._setState("game_over")}_updateParticles(t){for(let e of this.particles)e.life-=t,e.vy+=e.gravity*t,e.x+=e.vx*t,e.y+=e.vy*t;this.particles=this.particles.filter(e=>e.life>0);for(let e of this.floatingTexts)e.life-=t,e.y-=28*t;this.floatingTexts=this.floatingTexts.filter(e=>e.life>0)}_spawnSplash(t,e,n){for(let i=0;i<n;i++)this.particles.push(new li(t+(Math.random()-.5)*20,e,(Math.random()-.5)*140,-60-Math.random()*140,"#d8fbff",3+Math.random()*3,.45+Math.random()*.25,340))}_spawnDust(t,e,n){for(let i=0;i<n;i++)this.particles.push(new li(t+(Math.random()-.5)*24,e-2,(Math.random()-.5)*80,-20-Math.random()*35,"rgba(220, 195, 155, 0.75)",3+Math.random()*3,.35+Math.random()*.2,20))}_spawnSplinters(t,e,n){for(let i=0;i<n;i++)this.particles.push(new li(t,e,(Math.random()-.5)*220,-90-Math.random()*140,i%2===0?"#c9893a":"#6f9d3a",3+Math.random()*4,.65+Math.random()*.35,380))}_spawnLeaves(t,e,n){for(let i=0;i<n;i++)this.particles.push(new li(t+(Math.random()-.5)*32,e,(Math.random()-.5)*90,-20-Math.random()*60,"#59a335",4+Math.random()*3,.7+Math.random()*.4,120))}};var Uh=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],ms={" ":["00","00","00","00","00","00","00"],0:["0000","0110","1001","1001","1001","0110","0000"],1:["0000","0100","1100","0100","0100","1110","0000"],2:["0000","1110","0001","0110","1000","1111","0000"],3:["0000","1110","0001","0110","0001","1110","0000"],4:["0000","1010","1010","1111","0010","0010","0000"],5:["0000","1111","1000","1110","0001","1110","0000"],6:["0000","0111","1000","1110","1001","0110","0000"],7:["0000","1111","0001","0010","0100","0100","0000"],8:["0000","0110","1001","0110","1001","0110","0000"],9:["0000","0110","1001","0111","0001","1110","0000"],A:["0000","0110","1001","1111","1001","1001","0000"],B:["0000","1110","1001","1110","1001","1110","0000"],C:["0000","0111","1000","1000","1000","0111","0000"],D:["0000","1110","1001","1001","1001","1110","0000"],E:["0000","1111","1000","1110","1000","1111","0000"],F:["0000","1111","1000","1110","1000","1000","0000"],G:["0000","0111","1000","1011","1001","0110","0000"],H:["0000","1001","1001","1111","1001","1001","0000"],I:["000","111","010","010","010","111","000"],J:["0000","0001","0001","0001","1001","0110","0000"],K:["0000","1001","1010","1100","1010","1001","0000"],L:["0000","1000","1000","1000","1000","1111","0000"],M:["00000","10001","11011","10101","10001","10001","00000"],N:["0000","1001","1101","1011","1001","1001","0000"],O:["0000","0110","1001","1001","1001","0110","0000"],P:["0000","1110","1001","1110","1000","1000","0000"],Q:["0000","0110","1001","1001","1011","0111","0000"],R:["0000","1110","1001","1110","1010","1001","0000"],S:["0000","0111","1000","0110","0001","1110","0000"],T:["00000","11111","00100","00100","00100","00100","00000"],U:["0000","1001","1001","1001","1001","0110","0000"],V:["0000","1001","1001","1001","0110","0110","0000"],W:["00000","10001","10001","10101","11011","10001","00000"],X:["0000","1001","0110","0110","0110","1001","0000"],Y:["00000","10001","01010","00100","00100","00100","00000"],Z:["0000","1111","0010","0100","1000","1111","0000"],\u00C1:["0010","0110","1001","1111","1001","1001","0000"],\u00C0:["0100","0110","1001","1111","1001","1001","0000"],\u00C2:["0110","1001","1111","1001","1001","1001","0000"],\u00C3:["1101","0110","1001","1111","1001","1001","0000"],\u00C9:["0010","1111","1000","1110","1000","1111","0000"],\u00CA:["0110","1111","1000","1110","1000","1111","0000"],\u00CD:["010","111","010","010","010","111","000"],\u00D3:["0010","0110","1001","1001","1001","0110","0000"],\u00D4:["0110","1001","1001","1001","1001","0110","0000"],\u00D5:["1101","0110","1001","1001","1001","0110","0000"],\u00DA:["0010","1001","1001","1001","1001","0110","0000"],\u00C7:["0000","0111","1000","1000","1000","0111","0010"],"!":["00","10","10","10","00","10","00"],"+":["000","000","010","111","010","000","000"],"-":["000","000","000","111","000","000","000"],"/":["000","001","001","010","100","100","000"],":":["00","00","10","00","10","00","00"],".":["00","00","00","00","00","10","00"],"?":["0000","0110","1001","0010","0000","0010","0000"],"(":["00","01","10","10","10","01","00"],")":["00","10","01","01","01","10","00"]};function Cl(s){let t=String(s||"").toUpperCase(),e=0;for(let n=0;n<t.length;n++){let i=ms[t[n]]||ms[" "];e+=i[0].length+(n<t.length-1?1:0)}return e}function nr(s,t,e,n,i,r=null,a="center"){let o=String(t||"").toUpperCase(),l=Cl(o),c=Math.round(e);a==="center"?c=Math.round(e-l*.5):a==="right"&&(c=Math.round(e-l));let h=Math.round(n-3);if(r){s.fillStyle=r;let d=c;for(let u=0;u<o.length;u++){let f=ms[o[u]]||ms[" "];for(let g=0;g<f.length;g++)for(let _=0;_<f[g].length;_++)f[g][_]==="1"&&(s.fillRect(d+_-1,h+g,3,1),s.fillRect(d+_,h+g-1,1,3));d+=f[0].length+1}}s.fillStyle=i;for(let d=0;d<o.length;d++){let u=ms[o[d]]||ms[" "];for(let f=0;f<u.length;f++)for(let g=0;g<u[f].length;g++)u[f][g]==="1"&&s.fillRect(c+g,h+f,1,1);c+=u[0].length+1}}var hf={chopperFrame0:["..............kkk...............",".............kBBBk..............","............kkdddkk.............","...........kbBkkkBbk............","....kk....kBk.khhk..kBk.........","...krrk...kb.krrrrk..kBk........","..krBrrk.kb.krhswsk...kBk.......","..kGGrBkkkBkkhssssSk...kBk......","...kggbbbbbbbbhhssSkk..kdk......","...kBBBBbkkkkdbBbbBkkk.kdk......","..kkbbddk....kbBBbbbBkkBBk......","....kkk......kbbkBBkbbbBbk......",".............kdkssksdkkdk.......",".............kbBBBBbk.kdk.......","............kBkkddkkBkkdk.......","...........kdk......kdk..kk.....","..........kdk........kdkkBBk....","........kkBBBBBBBBBBBBBBBBk.....","........kkkkkkkkkkkkkkkkkk......","................................"],chopperFrame1:["..............kkk...............",".............kBBBk..............","............kkdddkk.............","...........kbBkkkBbk............","....kk....kBk.khhk..kBk.........","...krrk...kb.krrrrk..kBk........","..krBrrk.kb.krhswsk...kBk.......","..kGGrBkkkBkkhssssSk...kBk......","...kggbbbbbbbbhhssSkk..kdk......","...kBBBBbkkkkdBBbbbBkk.kdk......","..kkbbddk....kbBbbBbbkkBBk......","....kkk......kdkbBBkbbBBbk......",".............ksskdksdkkdk.......",".............kbBBBBbk.kdk.......","............kBkkddkkBkkdk.......","...........kdk......kdk..kk.....","..........kdk........kdkkBBk....","........kkBBBBBBBBBBBBBBBBk.....","........kkkkkkkkkkkkkkkkkk......","................................"],passengerNormal0:["....kkkk....","...khhhhk...","..khhssssk..","..khsSskSk..","...kssssk...","..kkTTTTkk..",".kttTkkTttk.",".ksttTTttsk.","..kkttttkk..","...ktTttk...","...kttttk...","...ksSSsk...","...ks..sk...","...kS..Sk...","..kkS..Skk..","..kkk..kkk..","............"],passengerNormal1:[".........kk.","....kkkkksk.","...khhhhssk.","..khhssssk..","..khsSskSk..","...kssssk...","..kkTTTTkk..",".ksttTtkk...","..kttttkk...","...ktTttk...","...kttttk...","...ksSSsk...","...ks..sk...","...kS..Sk...","..kkS..Skk..","..kkk..kkk..","............"],passengerElder0:["....kkkk....","...kwwwwk...","..kwwssssk..","..kwsSskSk..","...kwwwwk...","..kkwwwwkk..",".kttTwwTttk.","kctttwwttsk.","kc.kttttkk..","kc.ktTttk...","kc.kttttk...","kc.ksSSsk...","kc.ks..sk...","kc.kS..Sk...","kckkS..Skk..","kckkk..kkk..","............"],passengerElder1:[".........kk.","....kkkkksk.","...kwwwwssk.","..kwwssssk..","..kwsSskSk..","...kwwwwk...","..kkwwwwkk..","kctttwwtk...","kc.kwwwwk...","kc.ktTttk...","kc.kttttk...","kc.ksSSsk...","kc.ks..sk...","kc.kS..Sk...","kckkS..Skk..","kckkk..kkk..","............"],passengerHeavy0:["...kkkkkk...","..khhhhhhk..",".khhssssssk.",".khsSsksSsk.","..kssssssk..",".kkTTTTTTkk.","kTTTccccTTTk","ksttTTTTttsk","kttttttttttk",".kttttttttk.",".kttTccTttk.","..kssSSssk..","..kss..ssk..","..kSS..SSk..",".kkSS..SSkk.",".kkkk..kkkk.","............"],passengerHeavy1:["..........kk","...kkkkkkssk","..khhhhhhssk",".khhssssssk.",".khsSsksSsk.","..kssssssk..",".kkTTTTTTkk.","kTTTccccTTk.","ksttTTTTttk.",".kttttttttk.",".kttTccTttk.","..kssSSssk..","..kss..ssk..","..kSS..SSk..",".kkSS..SSkk.",".kkkk..kkkk.","............"],passengerKid0:["............","............","....kkkk....","...khhhhk...","..khhssssk..","..khsSskSk..","...kssssk...","...kTTTTk...","..kstTTtsk..","..kttttttk..","...kttttk...","...ks..sk...","...ks..sk...","..kkS..Skk..","..kkk..kkk..","............","............"],passengerKid1:["............",".........kk.","....kkkkksk.","...khhhhssk.","..khhssssk..","..khsSskSk..","...kssssk...","...kTTTTk...","..kstTTtk...","...kttttk...","...kttttk...","...ks..sk...","...ks..sk...","..kkS..Skk..","..kkk..kkk..","............","............"],ptero0:["......kkk...............",".....kPPPk..............","....kPPPPpk.............","....kPPPppk..kkk........",".....kPpppk.kpppk.......","......kpppkkmmpwk.kkk...",".....kmmmmmmmmmmmkYYyk..","..kkkmmmmmmmmmmmmYYYYYk.",".kmmmmmkkkkmmmmmkkkkkk..","..kkkk.....kkkk.........","........................","........................","........................","........................","........................"],ptero1:["........................","........................",".............kkk........","............kpppk.......",".....kkkkkkkmmpwk.kkk...","..kkkPPPPppmmmmmmkYYyk..",".kmmPPPPppmmmmmmmYYYYYk.","..kkkkkppmmmmmmmkkkkkk..","......kkkk.kkkk.........","........................","........................","........................","........................","........................","........................"],ptero2:["........................","........................",".............kkk........","............kpppk.......","...........kmmpwk.kkk...","..kkkkkkkkkmmmmmmkYYyk..",".kmmmmmmmmmmmmmmmYYYYYk.","..kkkkkpppmmmmmmkkkkkk..",".....kPPppk.kkkk........","....kPPPppk.............","....kPPppk..............",".....kPpk...............","......kk................","........................","........................"],tricera0:["................kkkk........","...............kffffk.......","......kkkkkkk.kfGGGGfk...kk.","....kkGGGGGGGkfGGGGGGk..kwwk","..kkGGGGgggggkfGGggGGkkkwwk.",".kGGGGgggggggkkggggggkkwk...","kGGGgggggddddkfggwkggGGk....","kggddddddddddkffgggggggkkkk.","kddggggddddddkffgggggggwwkwk","kddggggggggggkffggggggggkkk.",".kkddddddggggggddddddkkk....","..kdddsk.kdddddk.kdddk......","..kdddk...kdddk...kdddk.....","..kddwk...kddwk...kddwk.....","..kkkkk...kkkkk...kkkkk.....","............................","............................"],tricera1:["................kkkk........","...............kffffk.......","......kkkkkkk.kfGGGGfk...kk.","....kkGGGGGGGkfGGGGGGk..kwwk","..kkGGGGgggggkfGGggGGkkkwwk.",".kGGGGgggggggkkggggggkkwk...","kGGGgggggddddkfggwkggGGk....","kggddddddddddkffgggggggkkkk.","kddggggddddddkffgggggggwwkwk","kddggggggggggkffggggggggkkk.",".kkddddddggggggddddddkkk....","...kdddk..kdddsk..kdddk.....","...kdddk...kdddk...kdddk....","...kddwk...kddwk...kddwk....","...kkkkk...kkkkk...kkkkk....","............................","............................"],sneezeIdle:["....kkkkkk........","..kkGGGGGGkk......",".kGGggggggggk.....","kGGggggwkggggk....","kGgggggkkgggggk...","kggggggggggggggk..","kggggdddgggggggk..","kgggddddrrrrrrrrk.","kgggdddrrrrrrrrrk.","kggggddrrrrrrrrk..",".kggggggggggggk...",".kdddggggggdddk...","..kkddddddddkk....","....kkkkkkkk......","..................",".................."],sneezeInhale:["...kkkkkkkk.......",".kkGGGGGGGGkk.....","kGGGgggggggggk....","kGGggggwkgggggk...","kGgggggkkggggggk..","kgggggggggrrrrrk..","kggggdddgrrrrrrrk.","kgggddddrrrrrrrrk.","kgggddddrrrrrrrrk.","kggggddgrrrrrrrk..","kgggggggggrrrrrk..",".kdddgggggggggk...",".kkdddddddddkk....","...kkkkkkkkk......","..................",".................."],sneezeBlast:["....kkkkkk........","..kkGGGGGGkk......",".kGGggggggggk.....","kGGggggwkggggk....","kGgggggkkgggggk...","kggggggggggggggk..","kggggdddggggwwwwk.","kgggddddrrrrrrrrk.","kgggdddrrrrrrrrrk.","kggggddgggggwwwwk.",".kggggggggggggk...",".kdddggggggdddk...","..kkddddddddkk....","....kkkkkkkk......","..................",".................."],treeCrown:["........kkkkkkkkkk........","......kkGGGGGGGGGGkk......","....kkGGGGGGggggGGGGkk....","...kGGGGggggggggggGGGGk...","..kGGGggggggggggggggGGGk..",".kGGgggggGGGGggggggggggGk.",".kGgggggGGGGGGggggggggggk.","kGGggggggggggggggGGGGggggk","kGggggddddggggggggGGGGgggk","kggggddddddggggggggggggggk","kgggddddddddgggggddddggggk",".kggddddddddddddddddddggk.",".kddddddddddddddddddddddk.","..kkddddddddddddddddddkk..","....kkkkddddddddddkkkk....","........kkkkkkkkkk........","..........................",".........................."],fruit:["...kgg.","..kggk.",".kwoork","koooork","kooorrk",".krrrk.","..kkk.."],stone:["..kkk..",".kllmk.","klmmmdk","kmmdddk",".kdddk.","..kkk.."],stonePile:[".....kkkk.......","....kllmmk......","....kmmddk......",".kkkkkdddkkkkk..","kllmmkddkllmmmk.","kmmdddkkmmddddk.","kdddddkdddddkkk.",".kkkkk.kkkkk....","................"],torch0:["...y...","..yoy..","..ror..",".kror..","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."],torch1:["..y....","...oy..","..ror..","..rork.","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."],torch2:["....y..","..yo...",".yror..","..rokk.","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."]},Al=new Map;function bn(s,t,e=!1){let n=hf[s];if(!n||typeof document>"u")return null;let i=Object.keys(t).sort().map(h=>`${h}:${t[h]}`).join("|"),r=`${s}|${e?1:0}|${i}`;if(Al.has(r))return Al.get(r);let a=n.length,o=n[0].length,l=document.createElement("canvas");l.width=o,l.height=a;let c=l.getContext("2d");c.imageSmoothingEnabled=!1;for(let h=0;h<a;h++){let d=n[h];for(let u=0;u<o;u++){let f=d[u];if(f===".")continue;let g=t[f];if(!g)continue;c.fillStyle=g;let _=e?o-1-u:u;c.fillRect(_,h,1,1)}}return Al.set(r,l),l}var gn={chopper0:{k:"#1e110a",b:"#c47f35",B:"#f0bb65",d:"#73431a",s:"#ebbd94",S:"#c48a5f",h:"#3b2012",r:"#e64227",g:"#4f8f33",G:"#88cf53",w:"#f6e8c8"},chopper1:{k:"#1e110a",b:"#398ec4",B:"#72c4f5",d:"#1e5378",s:"#ebbd94",S:"#c48a5f",h:"#3b2012",r:"#2ecc71",g:"#4f8f33",G:"#88cf53",w:"#f6e8c8"},normal:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#3d2415",t:"#d86c1e",T:"#f59b42",c:"#8a5226",w:"#f6eedc"},elder:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#d6d0c4",t:"#7f6343",T:"#b39069",c:"#8c5b2e",w:"#f5f1e6"},heavy:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#2a1810",t:"#a82b1e",T:"#e34b39",c:"#f0c965",w:"#f6eedc"},kid:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#5a3319",t:"#239452",T:"#4cd480",c:"#8a5226",w:"#f6eedc"},ptero:{k:"#1e110a",p:"#7d4368",P:"#b56b96",m:"#9e5882",y:"#d98f32",Y:"#ffd066",w:"#ffffff"},triceraCalm:{k:"#1e110a",g:"#5d8a49",G:"#8ec26d",d:"#3f6130",f:"#37542a",w:"#f5eedc",s:"#4f753d"},triceraAngry:{k:"#1e110a",g:"#c94c2c",G:"#f07b51",d:"#872814",f:"#6b1c0b",w:"#fff3cc",s:"#a6351a"},sneeze:{k:"#1e110a",g:"#6f9442",G:"#9ec95f",d:"#476326",r:"#e67367",w:"#ffffff"},fruit:{k:"#1e110a",r:"#d9411e",o:"#ff7833",w:"#fff3c4",g:"#59b336"},stone:{k:"#1e110a",d:"#595650",m:"#858178",l:"#b8b3a8"},torch:{k:"#1e110a",b:"#9e632b",d:"#593414",r:"#e64a19",o:"#ffa726",y:"#fff59d"}};function ci(s,t){let e=s.replace("#",""),n=parseInt(e,16),i=Math.max(0,Math.min(255,Math.round((n>>16&255)*t))),r=Math.max(0,Math.min(255,Math.round((n>>8&255)*t))),a=Math.max(0,Math.min(255,Math.round((n&255)*t)));return`rgb(${i},${r},${a})`}var ca=class{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.animTime=0,this.backdropCache=new Map,this.resize()}resize(){this.canvas&&(this.canvas.width=480,this.canvas.height=300,this.ctx.imageSmoothingEnabled=!1)}_px(t){return Math.round(t*.5)}_getBackdropCanvas(t,e){let n=`${e.id}_${t}`;if(this.backdropCache.has(n))return this.backdropCache.get(n);let i=ai[t]||ai.dawn,r=document.createElement("canvas");r.width=480,r.height=300;let a=r.getContext("2d");a.imageSmoothingEnabled=!1;let o=165;for(let p=0;p<300;p++){let m=p<o?i.skyTop:i.skyMid,y=p<o?i.skyMid:i.skyBot,w=p<o?p/o:(p-o)/(300-o),S=Uh[p&3];for(let A=0;A<480;A++){let E=(S[A&3]+.5)/16;a.fillStyle=w>E?y:m,a.fillRect(A,p,1,1)}}if(t==="storm"||t==="deluge"||t==="cavern"||t==="grotto")for(let p=0;p<32;p++){let m=(p*73+19)%456+12,y=(p*41+9)%105;a.fillStyle=p%3===0?"#fff5cc":"rgba(255,255,255,0.6)",a.fillRect(m,y,1,1)}let l=380,c=52;for(let p=-34;p<=34;p++)for(let m=-34;m<=34;m++){let y=m*m+p*p,w=l+m,S=c+p;y<=256||y<=625&&(w+S&1)===0?(a.fillStyle=i.sunColor,a.fillRect(w,S,1,1)):y<=1156&&(w&1)===0&&(S&1)===0&&(a.fillStyle=i.sunGlow,a.fillRect(w,S,1,1))}let h=t==="volcano"?[{x0:0,y0:170,px:68,py:112,x1:145,y1:168},{x0:120,y0:168,px:215,py:98,x1:300,y1:165},{x0:265,y0:165,px:345,py:74,x1:480,y1:156,volcano:!0}]:[{x0:0,y0:170,px:68,py:112,x1:145,y1:168},{x0:120,y0:168,px:215,py:98,x1:318,y1:162},{x0:280,y0:162,px:392,py:105,x1:480,y1:152}],d=i.mountFar,u=ci(i.mountFar,.78);for(let p of h){for(let m=p.x0;m<=p.x1;m++){let y;if(p.volcano&&Math.abs(m-p.px)<=14)y=p.py+2;else if(m<=p.px){let w=(m-p.x0)/Math.max(1,p.px-p.x0);y=Math.round(p.y0+(p.py-p.y0)*w)}else{let w=(m-p.px)/Math.max(1,p.x1-p.px);y=Math.round(p.py+(p.y1-p.py)*w)}a.fillStyle=m<=p.px?d:u,a.fillRect(m,y,1,300-y),a.fillStyle="#3b2419",a.fillRect(m,y,1,1)}p.volcano&&(a.fillStyle="#ff6d2e",a.fillRect(p.px-12,p.py+1,24,3),a.fillStyle="#ffe066",a.fillRect(p.px-7,p.py+1,14,2))}let f=ci(i.mountMid,.85),g=[[0,210],[85,180],[175,224],[275,188],[375,218],[480,178]];for(let p=0;p<g.length-1;p++){let[m,y]=g[p],[w,S]=g[p+1],A=S<y;for(let E=m;E<w;E++){let x=(E-m)/(w-m),b=Math.round(y+(S-y)*x);a.fillStyle=A?i.mountMid:f,a.fillRect(E,b,1,300-b),a.fillStyle=ci(i.mountMid,.65),a.fillRect(E,b,1,1)}}let _=ci(i.cliffBg,.72);for(let p=0;p<300;p++){let m=9+(p*7+(p>>3)*3)%4,y=9+(p*5+(p>>2)*3)%4;a.fillStyle=i.cliffBg,a.fillRect(0,p,m,1),a.fillRect(480-y,p,y,1),a.fillStyle=_,a.fillRect(m-1,p,1,1),a.fillRect(480-y,p,1,1),p%28===0&&(a.fillStyle=i.rockTop,a.fillRect(0,p,m+1,2),a.fillRect(480-y-1,p,y+1,2))}return this.backdropCache.set(n,r),r}render(t,e=.016){this.animTime+=e;let n=this.ctx;n.imageSmoothingEnabled=!1;let i=t.level,r=i.biome||"dawn",a=ai[r]||ai.dawn;n.save(),n.drawImage(this._getBackdropCanvas(r,i),0,0),this._drawClouds(n,i),this._drawWaterfall(n,r,t.waterY);let o=this._px(t.cameraX||0);n.save(),n.translate(-o,0),this._drawGeysers(n,t.geysers),this._drawObstacles(n,i.obstacles||[],a),this._drawPlatforms(n,i.platforms,a,t),this._drawStonePiles(n,t.stonePiles),this._drawTrees(n,t.trees,a),this._drawFruits(n,t.fruits),this._drawEnemies(n,t.enemies),this._drawPassengers(n,t.passengers,t),this._drawStones(n,t.stones),this._drawChoppers(n,t.choppers,i.platforms),this._drawParticles(n,t.particles,t.floatingTexts),n.restore(),this._drawWater(n,t.waterY,a,t),this._drawWeather(n,t),this._drawFloodIndicator(n,t),n.restore()}_drawClouds(t,e){for(let n=0;n<4;n++){let i=Math.round((n*135+this.animTime*(5+n*1.5))%570-45),r=26+n%2*18;t.fillStyle="rgba(255,250,235,0.45)",t.fillRect(i-18,r,36,6),t.fillRect(i-12,r-3,24,3),t.fillRect(i-6,r-5,11,2),t.fillStyle="rgba(220,210,195,0.35)",t.fillRect(i-16,r+5,32,2)}if(e.biome==="volcano")for(let n=0;n<4;n++){let i=(this.animTime*.4+n*.25)%1,r=Math.round(345-i*20),a=Math.round(68-i*44),o=Math.round(6+i*10);t.fillStyle=`rgba(95,78,72,${(1-i)*.55})`,t.fillRect(r-(o>>1),a-(o>>1),o,o)}}_drawWaterfall(t,e,n){if(e!=="dawn"&&e!=="jungle"&&e!=="grotto"&&e!=="tropical"&&e!=="deluge")return;let i=e==="grotto"?112:318,r=186,a=Math.min(300,this._px(n)+2);if(a<=r)return;t.fillStyle="rgba(72, 188, 204, 0.55)",t.fillRect(i,r,10,a-r),t.fillStyle="rgba(218, 250, 255, 0.72)";let o=Math.floor(this.animTime*28)%8;for(let c=r+o;c<a-2;c+=8)t.fillRect(i+2,c,2,4),t.fillRect(i+6,c+3,2,3);let l=Math.floor(this.animTime*8)%2;t.fillStyle="#e8ffff",t.fillRect(i-2-l,a-3,14+l*2,2)}_drawGeysers(t,e){for(let n of e){let i=this._px(n.x),r=this._px(n.y);if(t.fillStyle="#242927",t.fillRect(i-12,r-4,24,4),t.fillStyle="#5c6662",t.fillRect(i-10,r-5,20,2),n.active&&n.power>.05){let a=Math.round(n.height*.5*n.power),o=r-a,l=Math.max(4,Math.round(n.width*.2));for(let c=o;c<r;c+=3){let h=(c-o)/Math.max(1,a),d=Math.round(l*(1.5-h*.7));t.fillStyle=c%6===0?"rgba(245,252,255,0.7)":"rgba(195,235,245,0.45)",t.fillRect(i-d,c,d*2,2)}for(let c=0;c<4;c++){let h=(this.animTime*1.9+c*.25)%1,d=Math.round(r-h*a),u=i+Math.round(Math.sin(this.animTime*6+c)*5);t.fillStyle="rgba(255,255,255,0.65)",t.fillRect(u-3,d-2,6,4)}}}}_drawObstacles(t,e,n){let i=ci(n.rockFace,1.25);for(let r of e){let a=this._px(r.x),o=this._px(r.y),l=Math.max(8,this._px(r.w)),c=Math.max(8,this._px(r.h));t.fillStyle="#1e110a",t.fillRect(a,o,l,c),t.fillStyle=n.rockDeep,t.fillRect(a+1,o+1,l-2,c-2),t.fillStyle=n.rockFace,t.fillRect(a+2,o+2,l-4,Math.max(2,c-6)),t.fillStyle=i,t.fillRect(a+2,o+2,l-4,2),t.fillStyle=n.rockDeep;for(let u=a+6;u<a+l-6;u+=11)t.fillRect(u,o+5,1,4),t.fillRect(u+1,o+8,2,1);let h=Math.max(2,Math.floor(l/10)),d=l/h;for(let u=0;u<h;u++){let f=Math.round(a+u*d+d*.5);t.fillStyle="#1e110a",t.fillRect(f-3,o+c,6,2),t.fillRect(f-2,o+c+2,4,2),t.fillRect(f-1,o+c+4,2,2),t.fillStyle=n.rockDeep,t.fillRect(f-2,o+c,4,2),t.fillRect(f-1,o+c+2,2,2)}}}_drawPlatforms(t,e,n,i){let r=new Set(i.choppers.filter(h=>h.alive&&h.passenger).map(h=>h.passenger.toPad)),a=ci(n.rockFace,1.22),o=ci(n.rockTop,1.28),l=`torch${Math.floor(this.animTime*9)%3}`,c=bn(l,gn.torch);for(let h of e){let d=this._px(h.x),u=this._px(h.y),f=this._px(h.w),g=this._px(h.h);t.fillStyle="#1e110a",t.fillRect(d,u,f,g-2),t.fillRect(d+2,u+g-2,f-4,2),t.fillRect(d+5,u+g,f-10,1),t.fillStyle=n.rockDeep,t.fillRect(d+1,u+1,f-2,g-3),t.fillRect(d+3,u+g-2,f-6,1),t.fillStyle=n.rockFace,t.fillRect(d+2,u+2,f-4,Math.max(4,g-6)),t.fillStyle=a;for(let w=d+5;w<d+f-8;w+=13)t.fillRect(w,u+6,4,1);t.fillStyle=n.rockDeep;for(let w=d+9;w<d+f-6;w+=15)t.fillRect(w,u+9,3,2);t.fillStyle=n.rockTop,t.fillRect(d,u,f,3),t.fillStyle=o,t.fillRect(d+1,u,f-2,1);for(let w=d+2;w<d+f-3;w+=5)t.fillStyle=n.rockTop,t.fillRect(w,u+3,2,w%2+1),w%25===0&&(t.fillStyle=n.foliage,t.fillRect(w,u+4,1,6));let _=d+24,p=f-31;t.fillStyle="#5c3416",t.fillRect(_,u-1,p,3);for(let w=_+1;w<_+p-2;w+=6)t.fillStyle="#d99a52",t.fillRect(w,u-1,5,1),t.fillStyle="#9e622b",t.fillRect(w,u,5,1);if(h.hasCave){let w=d+6;t.fillStyle="#1e110a",t.fillRect(w+3,u-18,12,1),t.fillRect(w+1,u-17,16,2),t.fillRect(w-1,u-15,20,15),t.fillStyle=n.rockFace,t.fillRect(w+3,u-17,12,2),t.fillRect(w+1,u-15,16,15),t.fillStyle=a,t.fillRect(w+4,u-17,4,1),t.fillRect(w+10,u-17,4,1),t.fillStyle="#120a06",t.fillRect(w+4,u-14,10,14),t.fillRect(w+3,u-11,12,11);let S=w+21,A=u-11;for(let E=-6;E<=3;E++)for(let x=-5;x<=5;x++)x*x+E*E<=28&&(S+x+A+E&1)===0&&(t.fillStyle="rgba(255, 175, 55, 0.36)",t.fillRect(S+x,A+2+E,1,1));c&&t.drawImage(c,S-3,A)}let m=d+f-11,y=u-13;if(t.fillStyle="#1e110a",t.fillRect(m-6,y,12,13),t.fillStyle="#7b7467",t.fillRect(m-5,y+1,10,11),t.fillStyle="#a1998a",t.fillRect(m-5,y+1,10,1),t.fillRect(m-5,y+1,1,11),nr(t,String(h.padId),m,y+6,r.has(h.padId)?"#ffe066":"#f7eed8","#1e110a"),r.has(h.padId)){let w=Math.round(Math.sin(this.animTime*6)*2.5),S=d+Math.round(f*.55),A=u-22+w;t.fillStyle="#1e110a",t.fillRect(S-2,A-6,4,6),t.fillRect(S-5,A,10,2),t.fillRect(S-3,A+2,6,2),t.fillRect(S-1,A+4,2,2),t.fillStyle="#ffd54f",t.fillRect(S-1,A-5,2,6),t.fillRect(S-4,A+1,8,1),t.fillRect(S-2,A+2,4,1),t.fillRect(S-1,A+3,2,1)}}}_drawStonePiles(t,e){let n=bn("stonePile",gn.stone);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-8,this._px(i.y)-8)}_drawTrees(t,e,n){let i={k:"#1e110a",d:ci(n.foliage,.72),g:n.foliage,G:ci(n.foliage,1.32)},r=bn("treeCrown",i),a=bn("fruit",gn.fruit),o=[{dx:-6,dy:-21},{dx:5,dy:-20},{dx:-1,dy:-25}];for(let l of e){let c=this._px(l.x),h=this._px(l.y),d=l.shakeTimer>0?Math.round(Math.sin(this.animTime*55)*2):0,u=Math.round(Math.sin(this.animTime*2+l.x*.01))+d;if(t.fillStyle="#1e110a",t.fillRect(c-3,h-23,6,23),t.fillStyle="#6e4222",t.fillRect(c-2,h-23,4,23),t.fillStyle="#9c6236",t.fillRect(c-1,h-22,1,21),r&&t.drawImage(r,c-13+u,h-34),a)for(let f=0;f<l.fruits;f++){let g=o[f%3];t.drawImage(a,c+u+g.dx-3,h+g.dy-3)}}}_drawFruits(t,e){let n=bn("fruit",gn.fruit);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-3,this._px(i.y)-3)}_drawStones(t,e){let n=bn("stone",gn.stone);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-3,this._px(i.y)-3)}_drawEnemies(t,e){let n=["ptero0","ptero1","ptero2","ptero1"];for(let i of e){let r=this._px(i.x),a=this._px(i.y);if(i.type==="pterodactyl"){let o=i.stunTimer>0?1:Math.floor(i.wingPhase*.45)%4,l=bn(n[o],gn.ptero,i.dir<0);l&&t.drawImage(l,r-12,a-7)}else if(i.type==="triceratops"){let o=i.stunTimer>0||Math.floor(this.animTime*(i.agitated?10:5))%2===0?"tricera0":"tricera1",l=i.agitated?gn.triceraAngry:gn.triceraCalm,c=bn(o,l,i.dir<0);c&&t.drawImage(c,r-14,a-15),i.agitated&&i.stunTimer<=0&&nr(t,"!",r,a-20,"#ff4d40","#1e110a")}else if(i.type==="sneeze"){let o=i.isSneezing&&i.stunTimer<=0?"sneezeBlast":i.isInhaling?"sneezeInhale":"sneezeIdle",l=bn(o,gn.sneeze,i.dir<0);if(l&&t.drawImage(l,r-9,a-8),i.isSneezing&&i.stunTimer<=0){let c=this._px(i.range);for(let h=-1;h<=1;h++){let d=Math.round((this.animTime*210+(h+1)*30)%c),u=i.dir>0?r+10+d:r-22-d;t.fillStyle="#e8fbff",t.fillRect(u,a+h*7,14,2),t.fillStyle="rgba(200,242,255,0.65)",t.fillRect(u+3,a+h*7+2,8,1)}}}if(i.stunTimer>0){let o=i.type==="triceratops"?a-19:a-11;for(let l=0;l<3;l++){let c=this.animTime*6+l*Math.PI*2/3,h=r+Math.round(Math.cos(c)*8),d=o+Math.round(Math.sin(c)*3);t.fillStyle="#ffe14d",t.fillRect(h-1,d-1,2,2)}}}}_drawPassengers(t,e,n){for(let i of e){if(i.state==="spawning"||i.state==="delivered"||i.state==="aboard")continue;let r=i.state==="swimming"?Math.round(Math.sin(i.waterBob)*1.5):0,a=this._px(i.x),o=this._px(i.y)+r,l=i.type==="elder"?"passengerElder":i.type==="heavy"?"passengerHeavy":i.type==="kid"?"passengerKid":"passengerNormal",c=gn[l.replace("passenger","").toLowerCase()]||gn.normal,h=(i.state==="waiting"||i.state==="swimming")&&Math.floor(this.animTime*(i.panic?8:4)+i.id)%2===1?"1":"0",d=bn(l+h,c,!1);if(d&&(i.state==="swimming"?(t.drawImage(d,0,0,12,10,a-6,o-9,12,10),t.fillStyle="#e8ffff",t.fillRect(a-6,o+1,12,1)):t.drawImage(d,a-6,o-16)),i.state==="swimming"){let u=Math.max(0,Math.min(1,i.drownTimer/15));t.fillStyle="#1e110a",t.fillRect(a-9,o-18,18,3),t.fillStyle=u>.4?"#ffbe3d":"#ff4757",t.fillRect(a-8,o-17,Math.round(16*u),1)}if(i.shoutText&&(i.shoutTimer>0||i.state==="waiting"||i.state==="swimming")){let u=i.shoutText||`${n.t("shoutPad")} ${i.toPad}!`,f=Math.max(14,Cl(u)+6),g=Math.max((f>>1)+4,Math.min(480-(f>>1)-4,a)),_=o-24;t.fillStyle=i.panic?"#b02318":"#3a2410",t.fillRect(g-(f>>1)-1,_-5,f+2,11),t.fillRect(a-1,_+6,2,2),t.fillStyle=i.panic?"#ffe0d9":"#fff8e7",t.fillRect(g-(f>>1),_-4,f,9),nr(t,u,g,_,i.panic?"#b02318":"#3a2410")}}}_drawChoppers(t,e,n){for(let i of e){if(!i.alive)continue;let r=this._px(i.x),a=this._px(i.y)+Math.round(i.skidCompress*1.5);if(i.rescueRopeLen>4){let f=this._px(i.rescueRopeLen),g=a+this._px(Pn*.4);for(let _=g;_<a+f;_++)t.fillStyle=_%2===0?"#d8a65a":"#6e4019",t.fillRect(r,_,1,1)}if(!i.landed&&i.vy>10&&n.find(g=>i.x>=g.x-10&&i.x<=g.x+g.w+10&&g.y>i.y&&g.y-i.y<140)){let g="#2ecc71";i.vy>Ki?g="#e74c3c":i.vy>Ji&&(g="#f39c12");let _=a+this._px(Pn*.5)+3;t.fillStyle="#1e110a",t.fillRect(r-9,_,18,3),t.fillStyle=g,t.fillRect(r-8,_+1,Math.round(16*Math.min(1,i.vy/(Ki+40))),1)}i.invulnTimer>0&&Math.floor(i.invulnTimer*14)%2===0&&(t.globalAlpha=.45);let o=Math.floor(i.pedalPhase*.4)%2===0?"chopperFrame0":"chopperFrame1",l=i.playerIndex===0?gn.chopper0:gn.chopper1,c=bn(o,l,i.facing<0);if(c&&t.drawImage(c,r-16,a-10),i.passenger){let f=i.facing>0?-6:2;t.fillStyle="#1e110a",t.fillRect(r+f-1,a-5,5,6),t.fillStyle=i.passenger.tunicColor,t.fillRect(r+f,a-2,3,3),t.fillStyle="#ebbd94",t.fillRect(r+f,a-4,3,2)}if(i.carryingStone){let f=bn("stone",gn.stone);f&&t.drawImage(f,r-3,a+6)}let h=Math.floor(i.rotorAngle*.7)%3,d=h===0?16:h===1?9:4,u=a-10;t.fillStyle="rgba(245, 225, 165, 0.38)",t.fillRect(r-16,u,32,1),t.fillStyle="#1e110a",t.fillRect(r-d-1,u-1,d*2+2,3),t.fillStyle="#4f8f33",t.fillRect(r-d,u,d*2,1),t.fillStyle="#9be364",t.fillRect(r-Math.max(1,d>>1),u,Math.max(2,d),1),t.globalAlpha=1}}_drawWater(t,e,n,i){let r=this._px(e);if(r>=300)return;let a=n.waterTop,o=n.waterBot;for(let c=0;c<480;c+=2){let h=Math.round(Math.sin(c*.06+this.animTime*3.2)*1.6+Math.cos(c*.11-this.animTime*2.1)*1),d=r+h;t.fillStyle=n.foam,t.fillRect(c,d,2,1),t.fillStyle=a,t.fillRect(c,d+1,2,10),t.fillStyle=o,t.fillRect(c,d+11,2,Math.max(0,300-(d+11))),(c&2)===0&&(t.fillStyle=a,t.fillRect(c,d+11,2,2)),(c+Math.floor(this.animTime*16))%22===0&&(t.fillStyle="rgba(235, 255, 255, 0.55)",t.fillRect(c,d+4,4,1))}let l=300-r;if(l>12){t.fillStyle="rgba(235, 255, 255, 0.45)";for(let c=0;c<8;c++){let h=(c*63+22)%480,d=300-Math.round((this.animTime*19+c*16)%l);t.fillRect(h,d,2,2)}}if(i.getFloodRatio()>.78&&i.state==="playing"){let c=.08+Math.sin(this.animTime*6)*.05;t.fillStyle=`rgba(255, 70, 50, ${c})`,t.fillRect(0,0,480,4)}}_drawParticles(t,e,n){for(let i of e){t.globalAlpha=Math.max(0,i.life/i.maxLife),t.fillStyle=i.color;let r=Math.max(1,Math.round(i.size*.6));t.fillRect(this._px(i.x),this._px(i.y),r,r)}t.globalAlpha=1;for(let i of n)t.globalAlpha=Math.max(0,i.life/i.maxLife),nr(t,i.text,this._px(i.x),this._px(i.y),i.color,"#1e110a");t.globalAlpha=1}_drawWeather(t,e){if(!e.level.rain)return;t.fillStyle="rgba(215, 238, 255, 0.52)";let n=Math.round(e.level.windBase*.04);for(let i of e.rainDrops){let r=this._px(i.x),a=this._px(i.y);t.fillRect(r,a,1,3),t.fillRect(r+Math.sign(n),a+3,1,2)}e.lightningAlpha>0&&(t.fillStyle=`rgba(245, 252, 255, ${e.lightningAlpha})`,t.fillRect(0,0,480,300))}_drawFloodIndicator(t,e){if(e.state!=="playing")return;let n=473,i=this._px(e.level.maxWaterY),r=this._px(e.level.initialWaterY),a=this._px(e.waterY);t.fillStyle="#1e110a",t.fillRect(n-1,i-1,5,r-i+2),t.fillStyle="#38d9e8",t.fillRect(n,a,3,Math.max(0,r-a)),t.fillStyle="#ff6b6b",t.fillRect(n-1,i-1,5,2)}};var hu=0,ac=1,uu=2;var Lr=1,po=2,zs=3,Hi=0,un=1,dn=2,ss=0,Vs=1,kr=2,oc=3,lc=4,du=5;var rs=100,fu=101,pu=102,mu=103,gu=104,xu=200,yu=201,_u=202,vu=203,cc=204,hc=205,Su=206,Mu=207,bu=208,wu=209,Tu=210,Eu=211,Au=212,Cu=213,Ru=214,Da=0,Na=1,Ua=2,Ps=3,Fa=4,Ba=5,Oa=6,Ga=7,uc=0,Pu=1,Iu=2,ei=0,dc=1,fc=2,pc=3,Dr=4,mc=5,gc=6,xc=7;var yc=300,as=301,Hs=302,mo=303,go=304,Vn=1e3,Kn=1001,za=1002,$e=1003,Lu=1004;var Nr=1005;var cn=1006,xo=1007;var vi=1008;var yn=1009,_c=1010,vc=1011,Ws=1012,yo=1013,Xn=1014,Yn=1015,qn=1016,_o=1017,vo=1018,os=1020,Sc=35902,Mc=35899,bc=1021,wc=1022,$n=1023,gi=1026,Si=1027,Tc=1028,So=1029,Wi=1030,Mo=1031;var bo=1033,Ur=33776,Fr=33777,Br=33778,Or=33779,wo=35840,To=35841,Eo=35842,Ao=35843,Co=36196,Ro=37492,Po=37496,Io=37488,Lo=37489,Gr=37490,ko=37491,Do=37808,No=37809,Uo=37810,Fo=37811,Bo=37812,Oo=37813,Go=37814,zo=37815,Vo=37816,Ho=37817,Wo=37818,Xo=37819,Yo=37820,qo=37821,$o=36492,Zo=36494,Jo=36495,Ko=36283,Qo=36284,zr=36285,jo=36286;var cr=2300,Va=2301,La=2302,Ql=2303,jl=2400,tc=2401,ec=2402;var ku=3200;var tl=0,Du=1,Mi="",Ge="srgb",hr="srgb-linear",ur="linear",he="srgb";var ka=7680;var Nu=519,Uu=512,Fu=513,Bu=514,Ec=515,Ou=516,Gu=517,Ac=518,Cc=519,zu=35044;var Rc="300 es",kn=2e3,Is=2001;function uf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function df(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vu(){let s=dr("canvas");return s.style.display="block",s}var Fh={},Ls=null;function Pc(...s){let t="THREE."+s.shift();Ls?Ls("log",t,...s):console.log(t,...s)}function Hu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ut(...s){s=Hu(s);let t="THREE."+s.shift();if(Ls)Ls("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=Hu(s);let t="THREE."+s.shift();if(Ls)Ls("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function lr(...s){let t=s.join(" ");t in Fh||(Fh[t]=!0,Ut(...s))}function Wu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xu={[Da]:Da,[Ua]:Oa,[Fa]:Fa,[Ps]:Ba,[Na]:Na,[Oa]:Ua,[Ga]:Ga,[Ba]:Ps},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rl=Math.PI/180,Ha=180/Math.PI;function Vr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function ff(s,t){return(s%t+t)%t}function Pl(s,t,e){return(1-e)*s+e*t}function Yu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ic(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pf(s,t){if(t.constructor===Float32Array)return s;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function mf(s,t){if(t.constructor===Float32Array)return s;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Uc=class Uc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var Jt=Uc,jn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fc=class Fc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fc.prototype.isVector3=!0;var B=Fc,Il=new B,Bh=new jn,Bc=class Bc{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],w=i[4],S=i[7],A=i[2],E=i[5],x=i[8];return r[0]=a*_+o*y+l*A,r[3]=a*p+o*w+l*E,r[6]=a*m+o*S+l*x,r[1]=c*_+h*y+d*A,r[4]=c*p+h*w+d*E,r[7]=c*m+h*S+d*x,r[2]=u*_+f*y+g*A,r[5]=u*p+f*w+g*E,r[8]=u*m+f*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bc.prototype.isMatrix3=!0;var zt=Bc,Ll=new zt,Oh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){let s={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hr]:{primaries:t,whitePoint:n,transfer:ur,toXYZ:Oh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Oh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}var ee=gf();function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gs,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gs===void 0&&(gs=dr("canvas")),gs.width=t.width,gs.height=t.height;let i=gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xf=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(kl(i[a].image)):r.push(kl(i[a]))}else r=kl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function kl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var yf=0,Dl=new B,hn=class s extends Qn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Kn,i=Kn,r=cn,a=vi,o=$n,l=yn,c=s.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Vr(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=yc;hn.DEFAULT_ANISOTROPY=1;var Oc=class Oc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(f+1)/2,A=(m+1)/2,E=(h+u)/4,x=(d+_)/4,b=(g+p)/4;return w>S&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=E/n,r=x/n):S>A?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=E/i,r=b/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=x/r,i=b/r),this.set(n,i,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oc.prototype.isVector4=!0;var Ae=Oc,Xa=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fr=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fo=class fo{constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,g,_,p)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),a=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_f,t,vf)}lookAt(t,e,n){let i=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ii.crossVectors(n,Tn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ii.crossVectors(n,Tn)),Ii.normalize(),ha.crossVectors(Tn,Ii),i[0]=Ii.x,i[4]=ha.x,i[8]=Tn.x,i[1]=Ii.y,i[5]=ha.y,i[9]=Tn.y,i[2]=Ii.z,i[6]=ha.z,i[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],w=n[7],S=n[11],A=n[15],E=i[0],x=i[4],b=i[8],I=i[12],R=i[1],N=i[5],F=i[9],X=i[13],L=i[2],Z=i[6],j=i[10],q=i[14],lt=i[3],Q=i[7],nt=i[11],rt=i[15];return r[0]=a*E+o*R+l*L+c*lt,r[4]=a*x+o*N+l*Z+c*Q,r[8]=a*b+o*F+l*j+c*nt,r[12]=a*I+o*X+l*q+c*rt,r[1]=h*E+d*R+u*L+f*lt,r[5]=h*x+d*N+u*Z+f*Q,r[9]=h*b+d*F+u*j+f*nt,r[13]=h*I+d*X+u*q+f*rt,r[2]=g*E+_*R+p*L+m*lt,r[6]=g*x+_*N+p*Z+m*Q,r[10]=g*b+_*F+p*j+m*nt,r[14]=g*I+_*X+p*q+m*rt,r[3]=y*E+w*R+S*L+A*lt,r[7]=y*x+w*N+S*Z+A*Q,r[11]=y*b+w*F+S*j+A*nt,r[15]=y*I+w*X+S*q+A*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=l*f-c*u,w=o*f-c*d,S=o*u-l*d,A=a*f-c*h,E=a*u-l*h,x=a*d-o*h;return e*(_*y-p*w+m*S)-n*(g*y-p*A+m*E)+i*(g*w-_*A+m*x)-r*(g*S-_*E+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*o-n*a,w=e*l-i*a,S=e*c-r*a,A=n*l-i*o,E=n*c-r*o,x=i*c-r*l,b=h*_-d*g,I=h*p-u*g,R=h*m-f*g,N=d*p-u*_,F=d*m-f*_,X=u*m-f*p,L=y*X-w*F+S*N+A*R-E*I+x*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/L;return t[0]=(o*X-l*F+c*N)*Z,t[1]=(i*F-n*X-r*N)*Z,t[2]=(_*x-p*E+m*A)*Z,t[3]=(u*E-d*x-f*A)*Z,t[4]=(l*R-a*X-c*I)*Z,t[5]=(e*X-i*R+r*I)*Z,t[6]=(p*S-g*x-m*w)*Z,t[7]=(h*x-u*S+f*w)*Z,t[8]=(a*F-o*R+c*b)*Z,t[9]=(n*R-e*F-r*b)*Z,t[10]=(g*E-_*S+m*y)*Z,t[11]=(d*S-h*E-f*y)*Z,t[12]=(o*I-a*N-l*b)*Z,t[13]=(e*N-n*I+i*b)*Z,t[14]=(_*w-g*A-p*y)*Z,t[15]=(h*A-d*w+u*y)*Z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,y=l*c,w=l*h,S=l*d,A=n.x,E=n.y,x=n.z;return i[0]=(1-(_+m))*A,i[1]=(f+S)*A,i[2]=(g-w)*A,i[3]=0,i[4]=(f-S)*E,i[5]=(1-(u+m))*E,i[6]=(p+y)*E,i[7]=0,i[8]=(g+w)*x,i[9]=(p-y)*x,i[10]=(1-(u+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=xs.set(i[0],i[1],i[2]).length(),o=xs.set(i[4],i[5],i[6]).length(),l=xs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,h=1/o,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===kn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Is)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=kn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===kn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Is)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fo.prototype.isMatrix4=!0;var we=fo,xs=new B,Bn=new we,_f=new B(0,0,0),vf=new B(1,1,1),Ii=new B,ha=new B,Tn=new B,zh=new we,Vh=new jn,xi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sf=0,Hh=new B,ys=new jn,hi=new we,ua=new B,ir=new B,Mf=new B,bf=new jn,Wh=new B(1,0,0),Xh=new B(0,1,0),Yh=new B(0,0,1),qh={type:"added"},wf={type:"removed"},_s={type:"childadded",child:null},Nl={type:"childremoved",child:null},Ke=class s extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new B,e=new xi,n=new jn,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new zt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ua.copy(t):ua.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ir,ua,this.up):hi.lookAt(ua,ir,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(hi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),_s.child=t,this.dispatchEvent(_s),_s.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wf),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new B(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tf={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},da={h:0,s:0,l:0};function Ul(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=ff(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ul(a,r,t+1/3),this.g=Ul(a,r,t),this.b=Ul(a,r,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ee.workingToColorSpace(sn.copy(this),t),Math.round(ie(sn.r*255,0,255))*65536+Math.round(ie(sn.g*255,0,255))*256+Math.round(ie(sn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(sn.copy(this),e);let n=sn.r,i=sn.g,r=sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ge){ee.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,i=sn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(da);let n=Pl(Li.h,da.h,e),i=Pl(Li.s,da.s,e),r=Pl(Li.l,da.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Vt;Vt.NAMES=qu;var mr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gr=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new B,ui=new B,Fl=new B,di=new B,vs=new B,Ss=new B,$h=new B,Bl=new B,Ol=new B,Gl=new B,zl=new Ae,Vl=new Ae,Hl=new Ae,Ui=class s{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),On.subVectors(t,e),i.cross(On);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){On.subVectors(i,e),ui.subVectors(n,e),Fl.subVectors(t,e);let a=On.dot(On),o=On.dot(ui),l=On.dot(Fl),c=ui.dot(ui),h=ui.dot(Fl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return zl.setScalar(0),Vl.setScalar(0),Hl.setScalar(0),zl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Hl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(zl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Hl,r.z),a}static isFrontFacing(t,e,n,i){return On.subVectors(n,e),ui.subVectors(t,e),On.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),On.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;vs.subVectors(i,n),Ss.subVectors(r,n),Bl.subVectors(t,n);let l=vs.dot(Bl),c=Ss.dot(Bl);if(l<=0&&c<=0)return e.copy(n);Ol.subVectors(t,i);let h=vs.dot(Ol),d=Ss.dot(Ol);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(vs,a);Gl.subVectors(t,r);let f=vs.dot(Gl),g=Ss.dot(Gl);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ss,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return $h.subVectors(r,i),o=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector($h,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(vs,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),pa.subVectors(this.max,sr),Ms.subVectors(t.a,sr),bs.subVectors(t.b,sr),ws.subVectors(t.c,sr),ki.subVectors(bs,Ms),Di.subVectors(ws,bs),ji.subVectors(Ms,ws);let e=[0,-ki.z,ki.y,0,-Di.z,Di.y,0,-ji.z,ji.y,ki.z,0,-ki.x,Di.z,0,-Di.x,ji.z,0,-ji.x,-ki.y,ki.x,0,-Di.y,Di.x,0,-ji.y,ji.x,0];return!Wl(e,Ms,bs,ws,pa)||(e=[1,0,0,0,1,0,0,0,1],!Wl(e,Ms,bs,ws,pa))?!1:(ma.crossVectors(ki,Di),e=[ma.x,ma.y,ma.z],Wl(e,Ms,bs,ws,pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new B,new B,new B,new B,new B,new B,new B,new B],Gn=new B,fa=new Fi,Ms=new B,bs=new B,ws=new B,ki=new B,Di=new B,ji=new B,sr=new B,pa=new B,ma=new B,ts=new B;function Wl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ts.fromArray(s,r);let o=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fe=new B,ga=new Jt,Ef=0,Dn=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?Ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mf(t,this.array)}};var xr=class extends Dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends Dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Af=new Fi,rr=new B,Xl=new B,is=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Af.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(Xl)),this.expandByPoint(rr.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cf=0,Ln=new we,Yl=new Ke,Ts=new B,En=new Fi,ar=new Fi,qe=new B,Qe=class s extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?yr:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Yl.lookAt(t),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(En.min,ar.min),En.expandByPoint(qe),qe.addVectors(En.max,ar.max),En.expandByPoint(qe)):(En.expandByPoint(ar.min),En.expandByPoint(ar.max))}En.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qe.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(t,c),qe.add(Ts)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new B,l[I]=new B;let h=new B,d=new B,u=new B,f=new Jt,g=new Jt,_=new Jt,p=new B,m=new B;function y(I,R,N){c[I]=c[R]=c[N]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(F),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(F),o[I].add(p),o[R].add(p),o[N].add(p),l[I].add(m),l[R].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let N=w[I],F=N.start,X=N.count;for(let L=F,Z=F+X;L<Z;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let S=new B,A=new B,E=new B,x=new B;function b(I){E.fromBufferAttribute(i,I),x.copy(E);let R=o[I];S.copy(R),S.sub(E.multiplyScalar(E.dot(R))).normalize(),A.crossVectors(x,R);let F=A.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,F)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Dn(u,h,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ql=new B,Rf=new B,Pf=new zt,zn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ql.subVectors(n,e).cross(Rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pf.getNormalMatrix(t),i=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},If=0,yi=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Vs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=hc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new B,$l=new B,xa=new B,ya=new B,_r=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$l.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),ya.copy(this.origin).sub($l);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=ya.dot(this.direction),l=-ya.dot(xa),c=ya.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy($l).addScaledVector(xa,u),f}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,y=n.y-a.y,w=n.z-a.z,S=Math.abs(l),A=Math.abs(c),E=Math.abs(h),x,b,I,R,N,F,X,L,Z,j,q,lt;if(S>=A&&S>=E?(I=l,F=d,Z=g,lt=m,l>=0?(x=c,b=h,R=u,N=f,X=_,L=p,j=y,q=w):(x=h,b=c,R=f,N=u,X=p,L=_,j=w,q=y)):A>=E?(I=c,F=u,Z=_,lt=y,c>=0?(x=h,b=l,R=f,N=d,X=p,L=g,j=w,q=m):(x=l,b=h,R=d,N=f,X=g,L=p,j=m,q=w)):(I=h,F=f,Z=p,lt=w,h>=0?(x=l,b=c,R=d,N=u,X=g,L=_,j=m,q=y):(x=c,b=l,R=u,N=d,X=_,L=g,j=y,q=m)),I===0)return null;let Q=x/I,nt=b/I,rt=1/I,At=R-Q*F,ct=N-nt*F,H=X-Q*Z,st=L-nt*Z,ht=j-Q*lt,_t=q-nt*lt,it=ht*st-_t*H,St=At*_t-ct*ht,Nt=H*ct-st*At;if(i){if(it<0||St<0||Nt<0)return null}else if((it<0||St<0||Nt<0)&&(it>0||St>0||Nt>0))return null;let Et=it+St+Nt;if(Et===0)return null;let Qt=rt*(it*F+St*Z+Nt*lt);return(Et>0?Qt<0:Qt>0)?null:this.at(Qt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zh=new we,es=new _r,_a=new is,Jh=new B,va=new B,Sa=new B,Ma=new B,Zl=new B,ba=new B,Kh=new B,wa=new B,K=class extends Ke{constructor(t=new Qe,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Zl.fromBufferAttribute(d,t),a?ba.addScaledVector(Zl,h):ba.addScaledVector(Zl.sub(e),h))}e.add(ba)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(_a.containsPoint(es.origin)===!1&&(es.intersectSphere(_a,Jh)===null||es.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Zh.copy(r).invert(),es.copy(t.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,A=w;S<A;S+=3){let E=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);i=Ta(this,m,t,n,c,h,d,E,x,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=o.getX(p),w=o.getX(p+1),S=o.getX(p+2);i=Ta(this,a,t,n,c,h,d,y,w,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=y,A=w;S<A;S+=3){let E=S,x=S+1,b=S+2;i=Ta(this,m,t,n,c,h,d,E,x,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,w=p+1,S=p+2;i=Ta(this,a,t,n,c,h,d,y,w,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Lf(s,t,e,n,i,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Hi,o),l===null)return null;wa.copy(o),wa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:s}}function Ta(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,va),s.getVertexPosition(l,Sa),s.getVertexPosition(c,Ma);let h=Lf(s,t,e,n,va,Sa,Ma,Kh);if(h){let d=new B;Ui.getBarycoord(Kh,va,Sa,Ma,d),i&&(h.uv=Ui.getInterpolatedAttribute(i,o,l,c,d,new Jt)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,o,l,c,d,new Jt)),a&&(h.normal=Ui.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Ui.getNormal(va,Sa,Ma,u.normal),h.face=u,h.barycoord=d}return h}var qa=class extends hn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=$e,h=$e,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=new is,kf=new Jt(.5,.5),Ea=new B,Bi=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,a=new zn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],w=r[13],S=r[14],A=r[15];if(i[0].setComponents(c-a,f-h,m-g,A-y).normalize(),i[1].setComponents(c+a,f+h,m+g,A+y).normalize(),i[2].setComponents(c+o,f+d,m+_,A+w).normalize(),i[3].setComponents(c-o,f-d,m-_,A-w).normalize(),n)i[4].setComponents(l,u,p,S).normalize(),i[5].setComponents(c-l,f-u,m-p,A-S).normalize();else if(i[4].setComponents(c-l,f-u,m-p,A-S).normalize(),e===kn)i[5].setComponents(c+l,f+u,m+p,A+S).normalize();else if(e===Is)i[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=kf.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ea.x=i.normal.x>0?t.max.x:t.min.x,Ea.y=i.normal.y>0?t.max.y:t.min.y,Ea.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qh=new we,$a=class s{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Bi),n[i].setFromProjectionMatrix(Qh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Bi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ns=class extends yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Za=new B,Ja=new B,jh=new we,or=new _r,Aa=new is,Jl=new B,tu=new B,Ka=class extends Ke{constructor(t=new Qe,e=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Za.fromBufferAttribute(e,i-1),Ja.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Za.distanceTo(Ja);t.setAttribute("lineDistance",new re(n,1))}else Ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;jh.copy(i).invert(),or.copy(t.ray).applyMatrix4(jh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),y=h.getX(_+1),w=Ca(this,t,or,l,m,y,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=Ca(this,t,or,l,_,p,g-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=Ca(this,t,or,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Ca(this,t,or,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ca(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Za.fromBufferAttribute(o,i),Ja.fromBufferAttribute(o,r),e.distanceSqToSegment(Za,Ja,Jl,tu)>n)return;Jl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Jl);if(!(c<t.near||c>t.far))return{distance:c,point:tu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var eu=new B,nu=new B,vr=class extends Ka{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)eu.fromBufferAttribute(e,i),nu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+eu.distanceTo(nu);t.setAttribute("lineDistance",new re(n,1))}else Ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sr=class extends hn{constructor(t=[],e=as,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oi=class extends hn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends hn{constructor(t,e,n=Xn,i,r,a,o=$e,l=$e,c,h=gi,d=1){if(h!==gi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mr=class extends _i{constructor(t,e=Xn,n=as,i,r,a=$e,o=$e,l,c=gi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},br=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ne=class s extends Qe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function g(_,p,m,y,w,S,A,E,x,b,I){let R=S/x,N=A/b,F=S/2,X=A/2,L=E/2,Z=x+1,j=b+1,q=0,lt=0,Q=new B;for(let nt=0;nt<j;nt++){let rt=nt*N-X;for(let At=0;At<Z;At++){let ct=At*R-F;Q[_]=ct*y,Q[p]=rt*w,Q[m]=L,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[p]=0,Q[m]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(At/x),d.push(1-nt/b),q+=1}}for(let nt=0;nt<b;nt++)for(let rt=0;rt<x;rt++){let At=u+rt+Z*nt,ct=u+rt+Z*(nt+1),H=u+(rt+1)+Z*(nt+1),st=u+(rt+1)+Z*nt;l.push(At,ct,st),l.push(ct,H,st),lt+=6}o.addGroup(f,lt,I),f+=lt,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hn=class s extends Qe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=n*2+r,_=i+1,p=new B,m=new B;for(let y=0;y<=g;y++){let w=0,S=0,A=0,E=0;if(y<=n){let I=y/n,R=I*Math.PI/2;S=-h-t*Math.cos(R),A=t*Math.sin(R),E=-t*Math.cos(R),w=I*d}else if(y<=n+r){let I=(y-n)/r;S=-h+I*e,A=t,E=0,w=d+I*u}else{let I=(y-n-r)/n,R=I*Math.PI/2;S=h+t*Math.sin(R),A=t*Math.cos(R),E=t*Math.sin(R),w=d+u+I*d}let x=Math.max(0,Math.min(1,w/f)),b=0;y===0?b=.5/i:y===g&&(b=-.5/i);for(let I=0;I<=i;I++){let R=I/i,N=R*Math.PI*2,F=Math.sin(N),X=Math.cos(N);m.x=-A*X,m.y=S,m.z=A*F,o.push(m.x,m.y,m.z),p.set(-A*X,E,A*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+b,x)}if(y>0){let I=(y-1)*_;for(let R=0;R<i;R++){let N=I+R,F=I+R+1,X=y*_+R,L=y*_+R+1;a.push(N,F,X),a.push(F,L,X)}}}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Bt=class s extends Qe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=n/2,m=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function y(){let S=new B,A=new B,E=0,x=(e-t)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,N=R*(e-t)+t;for(let F=0;F<=i;F++){let X=F/i,L=X*l+o,Z=Math.sin(L),j=Math.cos(L);A.x=N*Z,A.y=-R*n+p,A.z=N*j,d.push(A.x,A.y,A.z),S.set(Z,x,j).normalize(),u.push(S.x,S.y,S.z),f.push(X,1-R),I.push(g++)}_.push(I)}for(let b=0;b<i;b++)for(let I=0;I<r;I++){let R=_[I][b],N=_[I+1][b],F=_[I+1][b+1],X=_[I][b+1];(t>0||I!==0)&&(h.push(R,N,X),E+=3),(e>0||I!==r-1)&&(h.push(N,F,X),E+=3)}c.addGroup(m,E,0),m+=E}function w(S){let A=g,E=new Jt,x=new B,b=0,I=S===!0?t:e,R=S===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let N=g;for(let F=0;F<=i;F++){let L=F/i*l+o,Z=Math.cos(L),j=Math.sin(L);x.x=I*j,x.y=p*R,x.z=I*Z,d.push(x.x,x.y,x.z),u.push(0,R,0),E.x=Z*.5+.5,E.y=j*.5*R+.5,f.push(E.x,E.y),g++}for(let F=0;F<i;F++){let X=A+F,L=N+F;S===!0?h.push(L,L+1,X):h.push(L+1,L,X),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ze=class s extends Bt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wr=class s extends Qe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new B,S=new B,A=new B;for(let E=0;E<e.length;E+=3)f(e[E+0],w),f(e[E+1],S),f(e[E+2],A),l(w,S,A,y)}function l(y,w,S,A){let E=A+1,x=[];for(let b=0;b<=E;b++){x[b]=[];let I=y.clone().lerp(S,b/E),R=w.clone().lerp(S,b/E),N=E-b;for(let F=0;F<=N;F++)F===0&&b===E?x[b][F]=I:x[b][F]=I.clone().lerp(R,F/N)}for(let b=0;b<E;b++)for(let I=0;I<2*(E-b)-1;I++){let R=Math.floor(I/2);I%2===0?(u(x[b][R+1]),u(x[b+1][R]),u(x[b][R])):(u(x[b][R+1]),u(x[b+1][R+1]),u(x[b+1][R]))}}function c(y){let w=new B;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(y),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let y=new B;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let S=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;a.push(S,1-A)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let w=a[y+0],S=a[y+2],A=a[y+4],E=Math.max(w,S,A),x=Math.min(w,S,A);E>.9&&x<.1&&(w<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,w){let S=y*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function g(){let y=new B,w=new B,S=new B,A=new B,E=new Jt,x=new Jt,b=new Jt;for(let I=0,R=0;I<r.length;I+=9,R+=6){y.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),E.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),A.copy(y).add(w).add(S).divideScalar(3);let N=p(A);_(E,R+0,y,N),_(x,R+2,w,N),_(b,R+4,S,N)}}function _(y,w,S,A){A<0&&y.x===1&&(a[w]=y.x-1),S.x===0&&S.z===0&&(a[w]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Wn=class s extends wr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Tr=class s extends wr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ti=class s extends Qe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*u-a;for(let w=0;w<c;w++){let S=w*d-r;g.push(S,-y,0),_.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let w=y+c*m,S=y+c*(m+1),A=y+1+c*(m+1),E=y+1+c*m;f.push(w,S,E),f.push(S,A,E)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Us=class s extends Qe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new B,g=new Jt;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){let p=_*(n+1);for(let m=0;m<n;m++){let y=m+p,w=y,S=y+n+1,A=y+n+2,E=y+1;o.push(w,S,E),o.push(S,A,E)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ce=class s extends Qe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],w=m/n,S=a+w*o,A=t*Math.cos(S),E=Math.sqrt(t*t-A*A),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,R=i+I*r;d.x=-E*Math.cos(R),d.y=A,d.z=E*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(I+x,1-w),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let w=h[m][y+1],S=h[m][y],A=h[m+1][y],E=h[m+1][y+1];(m!==0||a>0)&&f.push(w,S,E),(m!==n-1||l<Math.PI)&&f.push(S,A,E)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fs=class s extends Qe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new B,f=new B,g=new B;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=i;m++){let y=m/i*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=i;p++){let m=(i+1)*_+p-1,y=(i+1)*(_-1)+p-1,w=(i+1)*(_-1)+p,S=(i+1)*_+p;l.push(m,y,S),l.push(y,w,S)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ls(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(iu(i))i.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(iu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function an(s){let t={};for(let e=0;e<s.length;e++){let n=ls(s[e]);for(let i in n)t[i]=n[i]}return t}function iu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Df(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Lc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var $u={clone:ls,merge:an},Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(i.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new we().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qa=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ja=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},to=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ra(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Gi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends Gi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case tc:r=t,o=2*e-n;break;case ec:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:a=t,l=2*n-e;break;case ec:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,w=(-1-f)*p+(1.5+f)*_+.5*g,S=f*p-f*_;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+w*a[l+A]+S*a[d+A];return r}},no=class extends Gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},io=class extends Gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},so=class extends Gi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(i-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*u+g*2,y=d[m],w=d[m+1],S=t*u+g*2,A=h[S],E=h[S+1],x=Bf(n,e,y,A,i);r[g]=Zu(x,_,w,E,p)}return r}};function Zu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Ff(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Bf(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Zu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Ff(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ra(t.settings)&&(n.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new so(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case Ql:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ra(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ra(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&df(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ra(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function su(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function ru(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Va;var zi=class extends Cn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=cr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};ro.prototype.ValueTypeName="color";var ao=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};ao.prototype.ValueTypeName="number";var oo=class extends Gi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Er=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=cr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Cn{constructor(t,e,n,i){super(t,e,n,i)}};lo.prototype.ValueTypeName="vector";var co=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ju=new co,ho=class{constructor(t){this.manager=t!==void 0?t:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ar=class extends Bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kl=new we,au=new B,ou=new B,Cr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Is||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Kl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pa=new B,Ia=new jn,Jn=new B,Rr=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,Ia,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Pa,Ia,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ni=new B,lu=new Jt,cu=new Jt,rn=class extends Rr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(Rl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nc=class extends Cr{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Pr=class extends Bs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ir=class extends Rr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ic=class extends Cr{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var As=-90,Cs=1,Gs=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(As,Cs,t,e);i.layers=this.layers,this.add(i);let r=new rn(As,Cs,t,e);r.layers=this.layers,this.add(r);let a=new rn(As,Cs,t,e);a.layers=this.layers,this.add(a);let o=new rn(As,Cs,t,e);o.layers=this.layers,this.add(o);let l=new rn(As,Cs,t,e);l.layers=this.layers,this.add(l);let c=new rn(As,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},uo=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",Of=new RegExp("["+kc+"]","g"),Dc="[^"+kc+"]",Gf="[^"+kc.replace("\\.","")+"]",zf=/((?:WC+[\/:])*)/.source.replace("WC",Dc),Vf=/(WCOD+)?/.source.replace("WCOD",Gf),Hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),Wf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),Xf=new RegExp("^"+zf+Vf+Hf+Wf+"$"),Yf=["material","materials","bones","map"],sc=class{constructor(t,e,n){let i=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(t){let e=Xf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Yf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=sc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var Gc=class Gc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Gc.prototype.isMatrix2=!0;var rc=Gc;function Nc(s,t,e,n){let i=qf(n);switch(e){case bc:return s*t;case Tc:return s*t/i.components*i.byteLength;case So:return s*t/i.components*i.byteLength;case Wi:return s*t*2/i.components*i.byteLength;case Mo:return s*t*2/i.components*i.byteLength;case wc:return s*t*3/i.components*i.byteLength;case $n:return s*t*4/i.components*i.byteLength;case bo:return s*t*4/i.components*i.byteLength;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Br:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case To:case Ao:return Math.max(s,16)*Math.max(t,8)/4;case wo:case Eo:return Math.max(s,8)*Math.max(t,8)/2;case Co:case Ro:case Io:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Po:case Gr:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $o:case Zo:case Jo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ko:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case zr:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qf(s){switch(s){case yn:case _c:return{byteLength:1,components:1};case Ws:case vc:case qn:return{byteLength:2,components:1};case _o:case vo:return{byteLength:2,components:4};case Xn:case yo:case Yn:return{byteLength:4,components:1};case Sc:case Mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zf(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,zp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$p=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,v0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,w0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,T0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:Jf,alphahash_pars_fragment:Kf,alphamap_fragment:Qf,alphamap_pars_fragment:jf,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:ap,beginnormal_vertex:op,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:xp,color_vertex:yp,common:_p,defaultnormal_vertex:vp,displacementmap_pars_vertex:Sp,displacementmap_vertex:Mp,emissivemap_fragment:bp,emissivemap_pars_fragment:wp,colorspace_fragment:Tp,colorspace_pars_fragment:Ep,envmap_fragment:Ap,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Rp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:zp,envmap_vertex:Ip,fog_vertex:Lp,fog_pars_vertex:kp,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Fp,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:Op,lights_pars_begin:Gp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Wp,lights_phong_pars_fragment:Xp,lights_physical_fragment:Yp,lights_physical_pars_fragment:qp,lights_fragment_begin:$p,lights_fragment_maps:Zp,lights_fragment_end:Jp,lightprobes_pars_fragment:Kp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:am,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:dm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:xm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Mm,opaque_fragment:bm,packing:wm,premultiplied_alpha_fragment:Tm,project_vertex:Em,dithering_fragment:Am,dithering_pars_fragment:Cm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Lm,shadowmap_vertex:km,shadowmask_pars_fragment:Dm,skinbase_vertex:Nm,skinning_pars_vertex:Um,skinning_vertex:Fm,skinnormal_vertex:Bm,specularmap_fragment:Om,specularmap_pars_fragment:Gm,tonemapping_fragment:zm,tonemapping_pars_fragment:Vm,transmission_fragment:Hm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:Ym,uv_vertex:qm,worldpos_vertex:$m,background_vert:Zm,background_frag:Jm,backgroundCube_vert:Km,backgroundCube_frag:Qm,cube_vert:jm,cube_frag:t0,depth_vert:e0,depth_frag:n0,distance_vert:i0,distance_frag:s0,equirect_vert:r0,equirect_frag:a0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:h0,meshlambert_vert:u0,meshlambert_frag:d0,meshmatcap_vert:f0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:x0,meshphong_frag:y0,meshphysical_vert:_0,meshphysical_frag:v0,meshtoon_vert:S0,meshtoon_frag:M0,points_vert:b0,points_frag:w0,shadow_vert:T0,shadow_frag:E0,sprite_vert:A0,sprite_frag:C0},wt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ii={basic:{uniforms:an([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:an([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:an([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:an([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:an([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:an([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:an([wt.points,wt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:an([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:an([wt.common,wt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:an([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:an([wt.sprite,wt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:an([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:an([wt.lights,wt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ii.physical={uniforms:an([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var el={r:0,b:0,g:0},R0=new we,_d=new zt;_d.set(-1,0,0,0,1,0,0,0,1);function P0(s,t,e,n,i,r){let a=new Vt(0),o=i===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let S=y.backgroundBlurriness>0;w=t.get(w,S)}return w}function g(y){let w=!1,S=f(y);S===null?p(a,o):S&&S.isColor&&(p(S,1),w=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(y,w){let S=f(w);S&&S.isCubeTexture?(c===void 0&&(c=new K(new ne(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ls(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R0.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=ee.getTransfer(S.colorSpace)!==he,(h!==S||d!==S.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new K(new ti(2,2),new xn({name:"BackgroundMaterial",uniforms:ls(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ee.getTransfer(S.colorSpace)!==he,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(el,Lc(s)),e.buffers.color.setClear(el.r,el.g,el.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:_,dispose:m}}function I0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(N,F,X,L,Z){let j=!1,q=d(N,L,X,F);r!==q&&(r=q,c(r.object)),j=f(N,L,X,Z),j&&g(N,L,X,Z),Z!==null&&t.update(Z,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(N,F,X,L),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function d(N,F,X,L){let Z=L.wireframe===!0,j=n[F.id];j===void 0&&(j={},n[F.id]=j);let q=N.isInstancedMesh===!0?N.id:0,lt=j[q];lt===void 0&&(lt={},j[q]=lt);let Q=lt[X.id];Q===void 0&&(Q={},lt[X.id]=Q);let nt=Q[Z];return nt===void 0&&(nt=u(l()),Q[Z]=nt),nt}function u(N){let F=[],X=[],L=[];for(let Z=0;Z<e;Z++)F[Z]=0,X[Z]=0,L[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:L,object:N,attributes:{},index:null}}function f(N,F,X,L){let Z=r.attributes,j=F.attributes,q=0,lt=X.getAttributes();for(let Q in lt)if(lt[Q].location>=0){let rt=Z[Q],At=j[Q];if(At===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(At=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(At=N.instanceColor)),rt===void 0||rt.attribute!==At||At&&rt.data!==At.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function g(N,F,X,L){let Z={},j=F.attributes,q=0,lt=X.getAttributes();for(let Q in lt)if(lt[Q].location>=0){let rt=j[Q];rt===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(rt=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(rt=N.instanceColor));let At={};At.attribute=rt,rt&&rt.data&&(At.data=rt.data),Z[Q]=At,q++}r.attributes=Z,r.attributesNum=q,r.index=L}function _(){let N=r.newAttributes;for(let F=0,X=N.length;F<X;F++)N[F]=0}function p(N){m(N,0)}function m(N,F){let X=r.newAttributes,L=r.enabledAttributes,Z=r.attributeDivisors;X[N]=1,L[N]===0&&(s.enableVertexAttribArray(N),L[N]=1),Z[N]!==F&&(s.vertexAttribDivisor(N,F),Z[N]=F)}function y(){let N=r.newAttributes,F=r.enabledAttributes;for(let X=0,L=F.length;X<L;X++)F[X]!==N[X]&&(s.disableVertexAttribArray(X),F[X]=0)}function w(N,F,X,L,Z,j,q){q===!0?s.vertexAttribIPointer(N,F,X,Z,j):s.vertexAttribPointer(N,F,X,L,Z,j)}function S(N,F,X,L){_();let Z=L.attributes,j=X.getAttributes(),q=F.defaultAttributeValues;for(let lt in j){let Q=j[lt];if(Q.location>=0){let nt=Z[lt];if(nt===void 0&&(lt==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),lt==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor)),nt!==void 0){let rt=nt.normalized,At=nt.itemSize,ct=t.get(nt);if(ct===void 0)continue;let H=ct.buffer,st=ct.type,ht=ct.bytesPerElement,_t=st===s.INT||st===s.UNSIGNED_INT||nt.gpuType===yo;if(nt.isInterleavedBufferAttribute){let it=nt.data,St=it.isInterleavedBuffer===!0?it.stride:it.itemSize,Nt=nt.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let Et=0;Et<Q.locationSize;Et++)m(Q.location+Et,it.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Et=0;Et<Q.locationSize;Et++)p(Q.location+Et);s.bindBuffer(s.ARRAY_BUFFER,H);for(let Et=0;Et<Q.locationSize;Et++)w(Q.location+Et,At/Q.locationSize,st,rt,St*ht,(Nt+At/Q.locationSize*Et)*ht,_t)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<Q.locationSize;it++)m(Q.location+it,nt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<Q.locationSize;it++)p(Q.location+it);s.bindBuffer(s.ARRAY_BUFFER,H);for(let it=0;it<Q.locationSize;it++)w(Q.location+it,At/Q.locationSize,st,rt,At*ht,At/Q.locationSize*it*ht,_t)}}else if(q!==void 0){let rt=q[lt];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(Q.location,rt);break;case 3:s.vertexAttrib3fv(Q.location,rt);break;case 4:s.vertexAttrib4fv(Q.location,rt);break;default:s.vertexAttrib1fv(Q.location,rt)}}}}y()}function A(){I();for(let N in n){let F=n[N];for(let X in F){let L=F[X];for(let Z in L){let j=L[Z];for(let q in j)h(j[q].object),delete j[q];delete L[Z]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let X in F){let L=F[X];for(let Z in L){let j=L[Z];for(let q in j)h(j[q].object),delete j[q];delete L[Z]}}delete n[N.id]}function x(N){for(let F in n){let X=n[F];for(let L in X){let Z=X[L];if(Z[N.id]===void 0)continue;let j=Z[N.id];for(let q in j)h(j[q].object),delete j[q];delete Z[N.id]}}}function b(N){for(let F in n){let X=n[F],L=N.isInstancedMesh===!0?N.id:0,Z=X[L];if(Z!==void 0){for(let j in Z){let q=Z[j];for(let lt in q)h(q[lt].object),delete q[lt];delete Z[j]}delete X[L],Object.keys(X).length===0&&delete n[F]}}}function I(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function L0(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function k0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==$n&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==Yn&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:E}}function D0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new zn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,w=y*4,S=m.clippingState||null;l.value=S,S=h(g,u,w,f);for(let A=0;A!==w;++A)S[A]=e[A];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,S=f;w!==_;++w,S+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Xr=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ne(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ss});r.uniforms.tEquirect.value=e;let a=new K(i,r),o=e.minFilter;return e.minFilter===vi&&(e.minFilter=cn),new Gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Ku=256,N0=3,U0=20,vd=256,Sd=16,F0=3,B0=new B,O0=new Vt,il=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new K(new ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=B0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(O0));let p=new Gs(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ku,Yu(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Hs?this._setSize(t.image.length===0?Ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qu(t,!1,!1),n=Math.log2(t)-N0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===as||t.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G0(),this._integrationMaterial=z0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-F0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=V0());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Qu(s,t,e){return new Xr(s,{minFilter:vi,generateMipmaps:t,type:qn,colorSpace:hr,depthBuffer:e})}function Yr(s,t,e){return new xn({name:s,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:un,blending:ss,depthTest:!1,depthWrite:!1})}function G0(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function z0(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function V0(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ju(){return Yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function td(){return Yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===mo||f===go)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Xr(g.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===mo||f===go,_=f===as||f===Hs;if(g||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new il(s)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new il(s)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===mo?u.mapping=as:f===go&&(u.mapping=Hs),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function W0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&lr("WebGLRenderer: "+n+" extension not supported."),i}}}function X0(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,w=p.count>=65535?yr:xr,S=new w(Math.ceil(y/3)*6,1),A=S.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,I=0;b<y;b+=3){let R=x[b+0],N=x[b+1],F=x[b+2];A[I++]=R,A[I++]=N,A[I++]=N,A[I++]=F,A[I++]=F,A[I++]=R}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let I=x+0,R=x+1,N=x+2;A[b++]=I,A[b++]=R,A[b++]=R,A[b++]=N,A[b++]=N,A[b++]=I}}S.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,S)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let _=i[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Y0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function q0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $0(s,t,e){let n=new WeakMap,i=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let S=o.attributes.position.count*w,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*A*4*d),x=new fr(E,S,A,d);x.type=Yn,x.needsUpdate=!0;let b=w*4;for(let R=0;R<d;R++){let N=p[R],F=m[R],X=y[R],L=S*A*4*R;for(let Z=0;Z<N.count;Z++){let j=Z*b;f===!0&&(i.fromBufferAttribute(N,Z),E[L+j+0]=i.x,E[L+j+1]=i.y,E[L+j+2]=i.z,E[L+j+3]=0),g===!0&&(i.fromBufferAttribute(F,Z),E[L+j+4]=i.x,E[L+j+5]=i.y,E[L+j+6]=i.z,E[L+j+7]=0),_===!0&&(i.fromBufferAttribute(X,Z),E[L+j+8]=i.x,E[L+j+9]=i.y,E[L+j+10]=i.z,E[L+j+11]=X.itemSize===4?i.w:1)}}u={count:d,texture:x,size:new Jt(S,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Z0(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var J0={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[Dr]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function K0(s,t,e,n,i,r){let a=new An(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qe;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let d=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new K(h,d),f=new Ir(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,w=[],S=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),l!==null&&l.setSize(A,E);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(A,E)}},this.setEffects=function(A){w=A,S=w.length>0&&w[0].isRenderPass===!0;let E=a.width,x=a.height;w.length>0&&o===null&&(o=new An(E,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new An(E,x,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&w.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new _i(E,x),r===!0&&(c.format=Si,c.type=os)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<w.length;I++){let R=w[I];R.setSize&&R.setSize(E,x),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,E){if(p||A.toneMapping===ei&&w.length===0)return!1;if(y=E,E!==null){let x=E.width,b=E.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return S===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=ei,!0},this.hasRenderPass=function(){return S},this.end=function(A,E){A.toneMapping=m,p=!0;let x=a,b=o;for(let I=0;I<w.length;I++){let R=w[I];R.enabled!==!1&&(R.render(A,b,x,E),R.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,d.defines={},ee.getTransfer(g)===he&&(d.defines.SRGB_TRANSFER="");let I=J0[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Md=new hn,bd=new _i(1,1),wd=new Mr(1),Td=new fr,Ed=new Ya,Ad=new Sr,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function Ys(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ed[i];if(r===void 0&&(r=new Float32Array(i),ed[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function rl(s,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function j0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function ng(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;rd.set(n),s.uniformMatrix2fv(this.addr,!1,rd),He(e,n)}}function ig(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;sd.set(n),s.uniformMatrix3fv(this.addr,!1,sd),He(e,n)}}function sg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;id.set(n),s.uniformMatrix4fv(this.addr,!1,id),He(e,n)}}function rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function al(s){return s.version===0&&(s.compareFunction=Cc,s.needsUpdate=!0),s}function fg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=al(bd):r=Md,e.setTexture2D(t||r,i)}function pg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ed,i)}function mg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=al(wd):r=Ad,e.setTextureCube(t||r,i)}function gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Td,i)}function xg(s){switch(s){case 5126:return Q0;case 35664:return j0;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function yg(s,t){s.uniform1fv(this.addr,t)}function _g(s,t){let e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function vg(s,t){let e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function Sg(s,t){let e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function Mg(s,t){let e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function bg(s,t){let e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wg(s,t){let e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Tg(s,t){s.uniform1iv(this.addr,t)}function Eg(s,t){s.uniform2iv(this.addr,t)}function Ag(s,t){s.uniform3iv(this.addr,t)}function Cg(s,t){s.uniform4iv(this.addr,t)}function Rg(s,t){s.uniform1uiv(this.addr,t)}function Pg(s,t){s.uniform2uiv(this.addr,t)}function Ig(s,t){s.uniform3uiv(this.addr,t)}function Lg(s,t){s.uniform4uiv(this.addr,t)}function kg(s,t,e){let n=this.cache,i=t.length,r=rl(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),He(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=al(bd):a=Md;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Dg(s,t,e){let n=this.cache,i=t.length,r=rl(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ed,r[a])}function Ng(s,t,e){let n=this.cache,i=t.length,r=rl(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),He(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=al(wd):a=Ad;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Ug(s,t,e){let n=this.cache,i=t.length,r=rl(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Td,r[a])}function Fg(s){switch(s){case 5126:return yg;case 35664:return _g;case 35665:return vg;case 35666:return Sg;case 35674:return Mg;case 35675:return bg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Pg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Ug}}var Hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}},Wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}},Xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function ad(s,t){s.seq.push(t),s.map[t.id]=t}function Bg(s,t,e){let n=s.name,i=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),a=zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ad(e,c===void 0?new Hc(o,s,t):new Wc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Xc(o),ad(e,d)),e=d}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Bg(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function od(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Og=37297,Gg=0;function zg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ld=new zt;function Vg(s){ee._getMatrix(ld,ee.workingColorSpace,s);let t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case ur:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function cd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zg(s.getShaderSource(t),o)}else return r}function Hg(s,t){let e=Vg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wg={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[Dr]:"ACESFilmic",[gc]:"AgX",[xc]:"Neutral",[mc]:"Custom"};function Xg(s,t){let e=Wg[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nl=new B;function Yg(){ee.getLuminanceCoefficients(nl);let s=nl.x.toFixed(4),t=nl.y.toFixed(4),e=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function $g(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Wr(s){return s!==""}function hd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ud(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(s){return s.replace(Jg,Kg)}function Kg(s,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yc(e)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(s){return s.replace(Qg,jg)}function jg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function fd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tx={[Lr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function ex(s){return tx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nx={[Hs]:"ENVMAP_MODE_REFRACTION"};function ix(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":nx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sx={[uc]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function rx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":sx[s.combine]||"ENVMAP_BLENDING_NONE"}function ax(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ex(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ix(e),d=rx(e),u=qg(e),f=$g(r),g=i.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wr).join(`
`),p.length>0&&(p+=`
`)):(_=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),p=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ei?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Hg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Yc(a),a=hd(a,e),a=ud(a,e),o=Yc(o),o=hd(o,e),o=ud(o,e),a=dd(a),o=dd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+a,w=m+p+o,S=od(i,i.VERTEX_SHADER,y),A=od(i,i.FRAGMENT_SHADER,w);i.attachShader(g,S),i.attachShader(g,A),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(g)||"",F=i.getShaderInfoLog(S)||"",X=i.getShaderInfoLog(A)||"",L=N.trim(),Z=F.trim(),j=X.trim(),q=!0,lt=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,S,A);else{let Q=cd(i,S,"vertex"),nt=cd(i,A,"fragment");Gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+Q+`
`+nt)}else L!==""?Ut("WebGLProgram: Program Info Log:",L):(Z===""||j==="")&&(lt=!1);lt&&(R.diagnostics={runnable:q,programLog:L,vertexShader:{log:Z,prefix:_},fragmentShader:{log:j,prefix:p}})}i.deleteShader(S),i.deleteShader(A),x=new Xs(i,g),b=Zg(i,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(g,Og)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var ox=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=ox++,this.code=t,this.usedTimes=0}};function lx(s){return s===Wi||s===Gr||s===zr}function cx(s,t,e,n,i,r){let a=new pr,o=new qc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,R,N,F){let X=R.fog,L=N.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||Z,j),lt=u[x.type],Q=n.precision;x.precision!==null&&(Q=n.getMaxPrecision(x.precision),Q!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",Q,"instead."));let nt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,rt=nt!==void 0?nt.length:0,At=0;L.morphAttributes.position!==void 0&&(At=1),L.morphAttributes.normal!==void 0&&(At=2),L.morphAttributes.color!==void 0&&(At=3);let ct,H,st,ht;if(lt){let bt=ii[lt];ct=bt.vertexShader,H=bt.fragmentShader}else{ct=x.vertexShader,H=x.fragmentShader;let bt=o.getVertexShaderStage(x),ue=o.getFragmentShaderStage(x);o.update(x,bt,ue),st=bt.id,ht=ue.id}let _t=s.getRenderTarget(),it=s.state.buffers.depth.getReversed(),St=N.isInstancedMesh===!0,Nt=N.isBatchedMesh===!0,Et=!!x.map,Qt=!!x.matcap,Ht=!!q,Xt=Ht&&q.isPMREMTexture===!0,Se=!!x.aoMap,ge=!!x.lightMap,De=!!x.bumpMap&&x.wireframe===!1,ae=!!x.normalMap,Te=!!x.displacementMap,fe=!!x.emissiveMap,Ie=!!x.metalnessMap,pe=!!x.roughnessMap,We=x.anisotropy>0,U=x.clearcoat>0,Le=x.diffuseRoughness>0,le=x.dispersion>0,ce=x.retroreflectivity>0,pt=x.iridescence>0,ye=x.sheen>0,Lt=x.transmission>0,Ft=We&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,O=U&&!!x.clearcoatRoughnessMap,at=Le&&!!x.diffuseRoughnessMap,et=pt&&!!x.iridescenceMap,dt=pt&&!!x.iridescenceThicknessMap,mt=ye&&!!x.sheenColorMap,z=ye&&!!x.sheenRoughnessMap,V=!!x.specularMap,ot=!!x.specularColorMap,P=!!x.specularIntensityMap,tt=Lt&&!!x.transmissionMap,J=Lt&&!!x.thicknessMap,xt=!!x.gradientMap,ft=!!x.alphaMap,gt=x.alphaTest>0,kt=!!x.alphaHash,Zt=!!x.extensions,ut=ei;x.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(ut=s.toneMapping);let Dt=Xt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,$t={shaderID:lt,shaderType:x.type,shaderName:x.name,vertexShader:ct,fragmentShader:H,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Q,batching:Nt,batchingColor:Nt&&N._colorsTexture!==null,instancing:St,instancingColor:St&&N.instanceColor!==null,instancingMorph:St&&N.morphTexture!==null,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Et,matcap:Qt,envMap:Ht,envMapMode:Ht&&q.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Dt.length-1:null,envMapSize:Xt?Dt[0].width:null,aoMap:Se,lightMap:ge,bumpMap:De,normalMap:ae,displacementMap:Te,emissiveMap:fe,normalMapObjectSpace:ae&&x.normalMapType===Du,normalMapTangentSpace:ae&&x.normalMapType===tl,packedNormalMap:ae&&x.normalMapType===tl&&lx(x.normalMap.format),metalnessMap:Ie,roughnessMap:pe,anisotropy:We,anisotropyMap:Ft,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:Le,diffuseRoughnessMap:at,dispersion:le,retroreflection:ce,iridescence:pt,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:ye,sheenColorMap:mt,sheenRoughnessMap:z,specularMap:V,specularColorMap:ot,specularIntensityMap:P,transmission:Lt,transmissionMap:tt,thicknessMap:J,gradientMap:xt,opaque:x.transparent===!1&&x.blending===Vs&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:gt,alphaHash:kt,combine:x.combine,mapUv:Et&&f(x.map.channel),aoMapUv:Se&&f(x.aoMap.channel),lightMapUv:ge&&f(x.lightMap.channel),bumpMapUv:De&&f(x.bumpMap.channel),normalMapUv:ae&&f(x.normalMap.channel),displacementMapUv:Te&&f(x.displacementMap.channel),emissiveMapUv:fe&&f(x.emissiveMap.channel),metalnessMapUv:Ie&&f(x.metalnessMap.channel),roughnessMapUv:pe&&f(x.roughnessMap.channel),anisotropyMapUv:Ft&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:z&&f(x.sheenRoughnessMap.channel),specularMapUv:V&&f(x.specularMap.channel),specularColorMapUv:ot&&f(x.specularColorMap.channel),specularIntensityMapUv:P&&f(x.specularIntensityMap.channel),transmissionMapUv:tt&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ft&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ae||We),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Et||ft),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ae===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:it,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:At,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Et&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===he,decodeVideoTextureEmissive:fe&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=u[x.type],I;if(b){let R=ii[b];I=$u.clone(R.uniforms)}else I=x.uniforms;return I}function w(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new ax(s,b,x,i),c.push(I),h.set(b,I)),I}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:E}}function hx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ux(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function pd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function md(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},s[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=m),t++,y}function l(u,f,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let w=o(u,f,g,_,p,m);g.transmission>0?n.push(w):g.transparent===!0?i.push(w):e.push(w)}function c(u,f,g,_,p,m){let y=o(u,f,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?i.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||ux),n.length>1&&n.sort(f||pd),i.length>1&&i.sort(f||pd)}function d(){for(let u=t,f=s.length;u<f;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function dx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new md,s.set(n,[a])):i>=r.length?(a=new md,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function fx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Vt};break;case"SpotLight":e={position:new B,direction:new B,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function px(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var mx=0;function gx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xx(s){let t=new fx,e=px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let i=new B,r=new we,a=new we;function o(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,y=0,w=0,S=0,A=0,E=0,x=0,b=0,I=0,R=0;c.sort(gx);for(let F=0,X=c.length;F<X;F++){let L=c[F],Z=L.color,j=L.intensity,q=L.distance,lt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wi?lt=L.shadow.map.texture:lt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=Z.r*j,d+=Z.g*j,u+=Z.b*j;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(L.sh.coefficients[Q],j);R++}else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,rt=e.get(L);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[g]=rt,n.sunShadowMap[g]=lt;let At=nt.getViewportCount();for(let ct=0;ct<At;ct++)n.sunShadowMatrix[_+ct]=nt.getMatrix(ct),n.sunShadowCascade[_+ct]=nt._cascadeData[ct];_+=At,g++}n.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,rt=e.get(L);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=lt,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=Q,p++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(Z).multiplyScalar(j),Q.distance=q,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[y]=Q;let nt=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,nt.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[y]=nt.matrix,L.castShadow){let rt=e.get(L);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,n.spotShadow[y]=rt,n.spotShadowMap[y]=lt,x++}y++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(Z).multiplyScalar(j),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=Q,w++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let nt=L.shadow,rt=e.get(L);rt.shadowIntensity=nt.intensity,rt.shadowBias=nt.bias,rt.shadowNormalBias=nt.normalBias,rt.shadowRadius=nt.radius,rt.shadowMapSize=nt.mapSize,rt.shadowCameraNear=nt.camera.near,rt.shadowCameraFar=nt.camera.far,n.pointShadow[m]=rt,n.pointShadowMap[m]=lt,n.pointShadowMatrix[m]=L.shadow.matrix,E++}n.point[m]=Q,m++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(j),Q.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[S]=Q,S++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==y||N.rectAreaLength!==w||N.hemiLength!==S||N.numSunShadows!==g||N.numDirectionalShadows!==A||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==b||N.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,N.sunLength=f,N.directionalLength=p,N.pointLength=m,N.spotLength=y,N.rectAreaLength=w,N.hemiLength=S,N.numSunShadows=g,N.numDirectionalShadows=A,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=b,N.numLightProbes=R,n.version=mx++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(S.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function gd(s){let t=new xx(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new gd(s),t.set(i,[o])):r>=a.length?(o=new gd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var _x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Mx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],xd=new we,Hr=new B,Vc=new B;function bx(s,t,e){let n=new Bi,i=new Jt,r=new Jt,a=new Ae,o=new ja,l=new to,c={},h=e.maxTextureSize,d={[Hi]:un,[un]:Hi,[dn]:dn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:_x,fragmentShader:vx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new K(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let m=this.type;this.render=function(E,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===po&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ss),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=m!==this.type;X&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Z=>Z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Z=E.length;L<Z;L++){let j=E[L],q=j.shadow;if(q===void 0){Ut("WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let lt=q.getFrameExtents();i.multiply(lt),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/lt.x),i.x=r.x*lt.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/lt.y),i.y=r.y*lt.y,q.mapSize.y=r.y));let Q=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Q,q.map===null||X===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===zs){if(j.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new An(i.x,i.y,{format:Wi,type:qn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),q.map.texture.name=j.name+".shadowMap",q.map.depthTexture=new _i(i.x,i.y,Yn),q.map.depthTexture.name=j.name+".shadowMapDepth",q.map.depthTexture.format=gi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$e,q.map.depthTexture.magFilter=$e}else j.isPointLight?(q.map=new Xr(i.x),q.map.depthTexture=new Mr(i.x,Xn)):(q.map=new An(i.x,i.y),q.map.depthTexture=new _i(i.x,i.y,Xn)),q.map.depthTexture.name=j.name+".shadowMap",q.map.depthTexture.format=gi,this.type===Lr?(q.map.depthTexture.compareFunction=Q?Ac:Ec,q.map.depthTexture.minFilter=cn,q.map.depthTexture.magFilter=cn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$e,q.map.depthTexture.magFilter=$e);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let nt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();j.isPointLight!==!0&&q.updateMatrices(j,b);let rt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let At=0;At<nt;At++){let ct=q.getCamera(At);if(j.isPointLight){let H=q.camera,st=q.matrix,ht=j.distance||H.far;ht!==H.far&&(H.far=ht,H.updateProjectionMatrix()),Hr.setFromMatrixPosition(j.matrixWorld),H.position.copy(Hr),Vc.copy(H.position),Vc.add(Sx[At]),H.up.copy(Mx[At]),H.lookAt(Vc),H.updateMatrixWorld(),st.makeTranslation(-Hr.x,-Hr.y,-Hr.z),xd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),q._frustum.setFromProjectionMatrix(xd,H.coordinateSystem,H.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,At),s.clear();else{At===0&&(s.setRenderTarget(q.map),s.clear());let H=q.getViewport(At);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),F.viewport(a)}n=q.getFrustum(At),S(x,b,ct,j,rt,this.type)}q.isPointLightShadow!==!0&&this.type===zs&&y(q,b),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(I,R,N)};function y(E,x){let b=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new An(i.x,i.y,{format:Wi,type:qn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,b,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,b,f,_,null)}function w(E,x,b,I){let R=null,N=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,X=x.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let Z=L[X];Z===void 0&&(Z=R.clone(),L[X]=Z,x.addEventListener("dispose",A)),R=Z}if(R.visible=x.visible,R.wireframe=x.wireframe,I===zs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=b}return R}function S(E,x,b,I,R,N){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===zs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let L=t.update(E),Z=E.material;if(Array.isArray(Z)){let j=L.groups;for(let q=0,lt=j.length;q<lt;q++){let Q=j[q],nt=Z[Q.materialIndex];if(nt&&nt.visible){let rt=w(E,nt,I,N);E.onBeforeShadow(s,E,x,b,L,rt,Q),s.renderBufferDirect(b,null,L,rt,E,Q),E.onAfterShadow(s,E,x,b,L,rt,Q)}}}else if(Z.visible){let j=w(E,Z,I,N);E.onBeforeShadow(s,E,x,b,L,j,null),s.renderBufferDirect(b,null,L,j,E,null),E.onAfterShadow(s,E,x,b,L,j,null)}}let X=E.children;for(let L=0,Z=X.length;L<Z;L++)S(X[L],x,b,I,R,N)}function A(E){E.target.removeEventListener("dispose",A);for(let b in c){let I=c[b],R=E.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function wx(s,t){function e(){let P=!1,tt=new Ae,J=null,xt=new Ae(0,0,0,0);return{setMask:function(ft){J!==ft&&!P&&(s.colorMask(ft,ft,ft,ft),J=ft)},setLocked:function(ft){P=ft},setClear:function(ft,gt,kt,Zt,ut){ut===!0&&(ft*=Zt,gt*=Zt,kt*=Zt),tt.set(ft,gt,kt,Zt),xt.equals(tt)===!1&&(s.clearColor(ft,gt,kt,Zt),xt.copy(tt))},reset:function(){P=!1,J=null,xt.set(-1,0,0,0)}}}function n(){let P=!1,tt=!1,J=null,xt=null,ft=null;return{setReversed:function(gt){if(tt!==gt){let kt=t.get("EXT_clip_control");gt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),tt=gt;let Zt=ft;ft=null,this.setClear(Zt)}},getReversed:function(){return tt},setTest:function(gt){gt?it(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(gt){J!==gt&&!P&&(s.depthMask(gt),J=gt)},setFunc:function(gt){if(tt&&(gt=Xu[gt]),xt!==gt){switch(gt){case Da:s.depthFunc(s.NEVER);break;case Na:s.depthFunc(s.ALWAYS);break;case Ua:s.depthFunc(s.LESS);break;case Ps:s.depthFunc(s.LEQUAL);break;case Fa:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case Oa:s.depthFunc(s.GREATER);break;case Ga:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xt=gt}},setLocked:function(gt){P=gt},setClear:function(gt){ft!==gt&&(ft=gt,tt&&(gt=1-gt),s.clearDepth(gt))},reset:function(){P=!1,J=null,xt=null,ft=null,tt=!1}}}function i(){let P=!1,tt=null,J=null,xt=null,ft=null,gt=null,kt=null,Zt=null,ut=null;return{setTest:function(Dt){P||(Dt?it(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(Dt){tt!==Dt&&!P&&(s.stencilMask(Dt),tt=Dt)},setFunc:function(Dt,$t,bt){(J!==Dt||xt!==$t||ft!==bt)&&(s.stencilFunc(Dt,$t,bt),J=Dt,xt=$t,ft=bt)},setOp:function(Dt,$t,bt){(gt!==Dt||kt!==$t||Zt!==bt)&&(s.stencilOp(Dt,$t,bt),gt=Dt,kt=$t,Zt=bt)},setLocked:function(Dt){P=Dt},setClear:function(Dt){ut!==Dt&&(s.clearStencil(Dt),ut=Dt)},reset:function(){P=!1,tt=null,J=null,xt=null,ft=null,gt=null,kt=null,Zt=null,ut=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,S=null,A=null,E=null,x=null,b=new Vt(0,0,0),I=0,R=!1,N=null,F=null,X=null,L=null,Z=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,lt=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=lt>=1):Q.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=lt>=2);let nt=null,rt={},At=s.getParameter(s.SCISSOR_BOX),ct=s.getParameter(s.VIEWPORT),H=new Ae().fromArray(At),st=new Ae().fromArray(ct);function ht(P,tt,J,xt){let ft=new Uint8Array(4),gt=s.createTexture();s.bindTexture(P,gt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<J;kt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(tt+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return gt}let _t={};_t[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(s.DEPTH_TEST),a.setFunc(Ps),De(!1),ae(ac),it(s.CULL_FACE),Se(ss);function it(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function St(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Nt(P,tt){return u[P]!==tt?(s.bindFramebuffer(P,tt),u[P]=tt,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=tt),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function Et(P,tt){let J=g,xt=!1;if(P){J=f.get(tt),J===void 0&&(J=[],f.set(tt,J));let ft=P.textures;if(J.length!==ft.length||J[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,kt=ft.length;gt<kt;gt++)J[gt]=s.COLOR_ATTACHMENT0+gt;J.length=ft.length,xt=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,xt=!0);xt&&s.drawBuffers(J)}function Qt(P){return _!==P?(s.useProgram(P),_=P,!0):!1}let Ht={[rs]:s.FUNC_ADD,[fu]:s.FUNC_SUBTRACT,[pu]:s.FUNC_REVERSE_SUBTRACT};Ht[mu]=s.MIN,Ht[gu]=s.MAX;let Xt={[xu]:s.ZERO,[yu]:s.ONE,[_u]:s.SRC_COLOR,[cc]:s.SRC_ALPHA,[Tu]:s.SRC_ALPHA_SATURATE,[bu]:s.DST_COLOR,[Su]:s.DST_ALPHA,[vu]:s.ONE_MINUS_SRC_COLOR,[hc]:s.ONE_MINUS_SRC_ALPHA,[wu]:s.ONE_MINUS_DST_COLOR,[Mu]:s.ONE_MINUS_DST_ALPHA,[Eu]:s.CONSTANT_COLOR,[Au]:s.ONE_MINUS_CONSTANT_COLOR,[Cu]:s.CONSTANT_ALPHA,[Ru]:s.ONE_MINUS_CONSTANT_ALPHA};function Se(P,tt,J,xt,ft,gt,kt,Zt,ut,Dt){if(P===ss){p===!0&&(St(s.BLEND),p=!1);return}if(p===!1&&(it(s.BLEND),p=!0),P!==du){if(P!==m||Dt!==R){if((y!==rs||A!==rs)&&(s.blendEquation(s.FUNC_ADD),y=rs,A=rs),Dt)switch(P){case Vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kr:s.blendFunc(s.ONE,s.ONE);break;case oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",P);break}else switch(P){case Vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case oc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",P);break}w=null,S=null,E=null,x=null,b.set(0,0,0),I=0,m=P,R=Dt}return}ft=ft||tt,gt=gt||J,kt=kt||xt,(tt!==y||ft!==A)&&(s.blendEquationSeparate(Ht[tt],Ht[ft]),y=tt,A=ft),(J!==w||xt!==S||gt!==E||kt!==x)&&(s.blendFuncSeparate(Xt[J],Xt[xt],Xt[gt],Xt[kt]),w=J,S=xt,E=gt,x=kt),(Zt.equals(b)===!1||ut!==I)&&(s.blendColor(Zt.r,Zt.g,Zt.b,ut),b.copy(Zt),I=ut),m=P,R=!1}function ge(P,tt){P.side===dn?St(s.CULL_FACE):it(s.CULL_FACE);let J=P.side===un;tt&&(J=!J),De(J),P.blending===Vs&&P.transparent===!1?Se(ss):Se(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let xt=P.stencilWrite;o.setTest(xt),xt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),fe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function De(P){N!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),N=P)}function ae(P){P!==hu?(it(s.CULL_FACE),P!==F&&(P===ac?s.cullFace(s.BACK):P===uu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),F=P}function Te(P){P!==X&&(q&&s.lineWidth(P),X=P)}function fe(P,tt,J){P?(it(s.POLYGON_OFFSET_FILL),(L!==tt||Z!==J)&&(L=tt,Z=J,a.getReversed()&&(tt=-tt,J=-J),s.polygonOffset(tt,J))):St(s.POLYGON_OFFSET_FILL)}function Ie(P){P?it(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function pe(P){P===void 0&&(P=s.TEXTURE0+j-1),nt!==P&&(s.activeTexture(P),nt=P)}function We(P,tt,J){J===void 0&&(nt===null?J=s.TEXTURE0+j-1:J=nt);let xt=rt[J];xt===void 0&&(xt={type:void 0,texture:void 0},rt[J]=xt),(xt.type!==P||xt.texture!==tt)&&(nt!==J&&(s.activeTexture(J),nt=J),s.bindTexture(P,tt||_t[P]),xt.type=P,xt.texture=tt)}function U(){let P=rt[nt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Le(){try{s.compressedTexImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function le(){try{s.compressedTexImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function ce(){try{s.texSubImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function pt(){try{s.texSubImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function ye(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function Ft(){try{s.texStorage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function C(){try{s.texStorage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function v(){try{s.texImage2D(...arguments)}catch(P){Gt("WebGLState:",P)}}function O(){try{s.texImage3D(...arguments)}catch(P){Gt("WebGLState:",P)}}function at(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function et(P,tt){d[P]!==tt&&(s.pixelStorei(P,tt),d[P]=tt)}function dt(P){H.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),H.copy(P))}function mt(P){st.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),st.copy(P))}function z(P,tt){let J=c.get(tt);J===void 0&&(J=new WeakMap,c.set(tt,J));let xt=J.get(P);xt===void 0&&(xt=s.getUniformBlockIndex(tt,P.name),s.uniformBlockBinding(tt,xt,xt),J.set(P,xt))}function V(P,tt,J){let ft=c.get(tt).get(P);l[ft]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,J),l[ft]=J)}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,rt={},u={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,w=null,S=null,A=null,E=null,x=null,b=new Vt(0,0,0),I=0,R=!1,N=null,F=null,X=null,L=null,Z=null,H.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:St,bindFramebuffer:Nt,drawBuffers:Et,useProgram:Qt,setBlending:Se,setMaterial:ge,setFlipSided:De,setCullFace:ae,setLineWidth:Te,setPolygonOffset:fe,setScissorTest:Ie,activeTexture:pe,bindTexture:We,unbindTexture:U,compressedTexImage2D:Le,compressedTexImage3D:le,texImage2D:v,texImage3D:O,pixelStorei:et,getParameter:at,updateUBOMapping:z,uniformBlockBinding:V,texStorage2D:Ft,texStorage3D:C,texSubImage2D:ce,texSubImage3D:pt,compressedTexSubImage2D:ye,compressedTexSubImage3D:Lt,scissor:dt,viewport:mt,reset:ot}}function Tx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,v){return p?new OffscreenCanvas(C,v):dr("canvas")}function y(C,v,O){let at=1,et=Ft(C);if((et.width>O||et.height>O)&&(at=O/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(at*et.width),mt=Math.floor(at*et.height);u===void 0&&(u=m(dt,mt));let z=v?m(dt,mt):u;return z.width=dt,z.height=mt,z.getContext("2d").drawImage(C,0,0,dt,mt),Ut("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+mt+")."),z}else return"data"in C&&Ut("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function w(C){return C.generateMipmaps}function S(C){s.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(C,v,O,at,et,dt=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let mt;at&&(mt=t.get("EXT_texture_norm16"),mt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=v;if(v===s.RED&&(O===s.FLOAT&&(z=s.R32F),O===s.HALF_FLOAT&&(z=s.R16F),O===s.UNSIGNED_BYTE&&(z=s.R8),O===s.UNSIGNED_SHORT&&mt&&(z=mt.R16_EXT),O===s.SHORT&&mt&&(z=mt.R16_SNORM_EXT)),v===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(z=s.R8UI),O===s.UNSIGNED_SHORT&&(z=s.R16UI),O===s.UNSIGNED_INT&&(z=s.R32UI),O===s.BYTE&&(z=s.R8I),O===s.SHORT&&(z=s.R16I),O===s.INT&&(z=s.R32I)),v===s.RG&&(O===s.FLOAT&&(z=s.RG32F),O===s.HALF_FLOAT&&(z=s.RG16F),O===s.UNSIGNED_BYTE&&(z=s.RG8),O===s.UNSIGNED_SHORT&&mt&&(z=mt.RG16_EXT),O===s.SHORT&&mt&&(z=mt.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(z=s.RG8UI),O===s.UNSIGNED_SHORT&&(z=s.RG16UI),O===s.UNSIGNED_INT&&(z=s.RG32UI),O===s.BYTE&&(z=s.RG8I),O===s.SHORT&&(z=s.RG16I),O===s.INT&&(z=s.RG32I)),v===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(z=s.RGB8UI),O===s.UNSIGNED_SHORT&&(z=s.RGB16UI),O===s.UNSIGNED_INT&&(z=s.RGB32UI),O===s.BYTE&&(z=s.RGB8I),O===s.SHORT&&(z=s.RGB16I),O===s.INT&&(z=s.RGB32I)),v===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(z=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(z=s.RGBA16UI),O===s.UNSIGNED_INT&&(z=s.RGBA32UI),O===s.BYTE&&(z=s.RGBA8I),O===s.SHORT&&(z=s.RGBA16I),O===s.INT&&(z=s.RGBA32I)),v===s.RGB&&(O===s.UNSIGNED_SHORT&&mt&&(z=mt.RGB16_EXT),O===s.SHORT&&mt&&(z=mt.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(z=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(z=s.R11F_G11F_B10F)),v===s.RGBA){let V=dt?ur:ee.getTransfer(et);O===s.FLOAT&&(z=s.RGBA32F),O===s.HALF_FLOAT&&(z=s.RGBA16F),O===s.UNSIGNED_BYTE&&(z=V===he?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&mt&&(z=mt.RGBA16_EXT),O===s.SHORT&&mt&&(z=mt.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(z=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(z=s.RGB5_A1)}return(z===s.R16F||z===s.R32F||z===s.RG16F||z===s.RG32F||z===s.RGBA16F||z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function x(C,v){let O;return C?v===null||v===Xn||v===os?O=s.DEPTH24_STENCIL8:v===Yn?O=s.DEPTH32F_STENCIL8:v===Ws&&(O=s.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Xn||v===os?O=s.DEPTH_COMPONENT24:v===Yn?O=s.DEPTH_COMPONENT32F:v===Ws&&(O=s.DEPTH_COMPONENT16),O}function b(C,v){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==$e&&C.minFilter!==cn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function I(C){let v=new WeakRef(C);n.get(C).__ref=v,g.add(v),_.register(C,v,v)}function R(C){let v=n.get(C).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function N(C){X(C.target)}function F(C){L(C.target)}function X(C){C.removeEventListener("dispose",N),R(C),j(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function L(C){C.removeEventListener("dispose",F),R(C),lt(C)}function Z(){for(let C of g){let v=C.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):X(v))}g.clear(),d.clear()}function j(C){let v=n.get(C);if(v.__webglInit===void 0)return;let O=C.source,at=f.get(O);if(at){let et=at[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&q(C),Object.keys(at).length===0&&f.delete(O)}n.remove(C)}function q(C){let v=n.get(C);s.deleteTexture(v.__webglTexture);let O=C.source,at=f.get(O);delete at[v.__cacheKey],a.memory.textures--}function lt(C){let v=n.get(C);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=C.depthTexture;if(O&&O.renderTarget===C&&X(O),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let dt=0;dt<v.__webglFramebuffer[et].length;dt++)s.deleteFramebuffer(v.__webglFramebuffer[et][dt]);else s.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)s.deleteFramebuffer(v.__webglFramebuffer[et]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let at=C.textures;for(let et=0,dt=at.length;et<dt;et++){let mt=n.get(at[et]);mt.__webglTexture&&(s.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(at[et])}n.remove(C)}let Q=0;function nt(){Q=0}function rt(){return Q}function At(C){Q=C}function ct(){let C=Q;return C>=i.maxTextures&&Ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),Q+=1,C}function H(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.mipmapsAutoUpdate),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function st(C,v){let O=n.get(C);if(C.isVideoTexture&&ye(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let at=C.image;if(at===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(O,C,v);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+v)}function ht(C,v){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){ge(O,C,v);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+v)}function _t(C,v){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){ge(O,C,v);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+v)}function it(C,v){let O=n.get(C);if(C.version>0&&O.__version!==C.version){De(O,C,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+v)}let St={[Vn]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[za]:s.MIRRORED_REPEAT},Nt={[$e]:s.NEAREST,[Lu]:s.NEAREST_MIPMAP_NEAREST,[Nr]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[xo]:s.LINEAR_MIPMAP_NEAREST,[vi]:s.LINEAR_MIPMAP_LINEAR},Et={[Uu]:s.NEVER,[Cc]:s.ALWAYS,[Fu]:s.LESS,[Ec]:s.LEQUAL,[Bu]:s.EQUAL,[Ac]:s.GEQUAL,[Ou]:s.GREATER,[Gu]:s.NOTEQUAL};function Qt(C,v){if(v.type===Yn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===cn||v.magFilter===xo||v.magFilter===Nr||v.magFilter===vi||v.minFilter===cn||v.minFilter===xo||v.minFilter===Nr||v.minFilter===vi)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,St[v.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,St[v.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,St[v.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Nt[v.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Nt[v.minFilter]),v.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Et[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$e||v.minFilter!==Nr&&v.minFilter!==vi||v.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ht(C,v){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",N),I(v));let at=v.source,et=f.get(at);et===void 0&&(et={},f.set(at,et));let dt=H(v);if(dt!==C.__cacheKey){et[dt]===void 0&&(et[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),et[dt].usedTimes++;let mt=et[C.__cacheKey];mt!==void 0&&(et[C.__cacheKey].usedTimes--,mt.usedTimes===0&&q(v)),C.__cacheKey=dt,C.__webglTexture=et[dt].texture}return O}function Xt(C,v,O){return Math.floor(Math.floor(C/O)/v)}function Se(C,v,O,at){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,O,at,v.data);else{dt.sort((P,tt)=>P.start-tt.start);let mt=0;for(let P=1;P<dt.length;P++){let tt=dt[mt],J=dt[P],xt=tt.start+tt.count,ft=Xt(J.start,v.width,4),gt=Xt(tt.start,v.width,4);J.start<=xt+1&&ft===gt&&Xt(J.start+J.count-1,v.width,4)===ft?tt.count=Math.max(tt.count,J.start+J.count-tt.start):(++mt,dt[mt]=J)}dt.length=mt+1;let z=e.getParameter(s.UNPACK_ROW_LENGTH),V=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let P=0,tt=dt.length;P<tt;P++){let J=dt[P],xt=Math.floor(J.start/4),ft=Math.ceil(J.count/4),gt=xt%v.width,kt=Math.floor(xt/v.width),Zt=ft,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(s.TEXTURE_2D,0,gt,kt,Zt,ut,O,at,v.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,V),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function ge(C,v,O){let at=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=s.TEXTURE_3D);let et=Ht(C,v),dt=v.source;e.bindTexture(at,C.__webglTexture,s.TEXTURE0+O);let mt=n.get(dt);if(dt.version!==mt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ut=ee.getPrimaries(ee.workingColorSpace),Dt=v.colorSpace===Mi?null:ee.getPrimaries(v.colorSpace),$t=v.colorSpace===Mi||ut===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let V=y(v.image,!1,i.maxTextureSize);V=Lt(v,V);let ot=r.convert(v.format,v.colorSpace),P=r.convert(v.type),tt=E(v.internalFormat,ot,P,v.normalized,v.colorSpace,v.isVideoTexture);Qt(at,v);let J,xt=v.mipmaps,ft=v.isVideoTexture!==!0,gt=mt.__version===void 0||et===!0,kt=dt.dataReady,Zt=b(v,V);if(v.isDepthTexture)tt=x(v.format===Si,v.type),gt&&(ft?e.texStorage2D(s.TEXTURE_2D,1,tt,V.width,V.height):e.texImage2D(s.TEXTURE_2D,0,tt,V.width,V.height,0,ot,P,null));else if(v.isDataTexture)if(xt.length>0){ft&&gt&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,xt[0].width,xt[0].height);for(let ut=0,Dt=xt.length;ut<Dt;ut++)J=xt[ut],ft?kt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,J.width,J.height,ot,P,J.data):e.texImage2D(s.TEXTURE_2D,ut,tt,J.width,J.height,0,ot,P,J.data);v.generateMipmaps=!1}else ft?(gt&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,V.width,V.height),kt&&Se(v,V,ot,P)):e.texImage2D(s.TEXTURE_2D,0,tt,V.width,V.height,0,ot,P,V.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ft&&gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,tt,xt[0].width,xt[0].height,V.depth);for(let ut=0,Dt=xt.length;ut<Dt;ut++)if(J=xt[ut],v.format!==$n)if(ot!==null)if(ft){if(kt)if(v.layerUpdates.size>0){let $t=Nc(J.width,J.height,v.format,v.type);for(let bt of v.layerUpdates){let ue=J.data.subarray(bt*$t/J.data.BYTES_PER_ELEMENT,(bt+1)*$t/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,bt,J.width,J.height,1,ot,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,J.width,J.height,V.depth,ot,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,tt,J.width,J.height,V.depth,0,J.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?kt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,J.width,J.height,V.depth,ot,P,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,tt,J.width,J.height,V.depth,0,ot,P,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ft&&gt&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,xt[0].width,xt[0].height);for(let ut=0,Dt=xt.length;ut<Dt;ut++)J=xt[ut],v.format!==$n?ot!==null?ft?kt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,J.width,J.height,ot,J.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,tt,J.width,J.height,0,J.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?kt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,J.width,J.height,ot,P,J.data):e.texImage2D(s.TEXTURE_2D,ut,tt,J.width,J.height,0,ot,P,J.data)}else if(v.isDataArrayTexture)if(ft){if(gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,tt,V.width,V.height,V.depth),kt)if(v.layerUpdates.size>0){let ut=Nc(V.width,V.height,v.format,v.type);for(let Dt of v.layerUpdates){let $t=V.data.subarray(Dt*ut/V.data.BYTES_PER_ELEMENT,(Dt+1)*ut/V.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Dt,V.width,V.height,1,ot,P,$t)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ot,P,V.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,V.width,V.height,V.depth,0,ot,P,V.data);else if(v.isData3DTexture)ft?(gt&&e.texStorage3D(s.TEXTURE_3D,Zt,tt,V.width,V.height,V.depth),kt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ot,P,V.data)):e.texImage3D(s.TEXTURE_3D,0,tt,V.width,V.height,V.depth,0,ot,P,V.data);else if(v.isFramebufferTexture){if(gt)if(ft)e.texStorage2D(s.TEXTURE_2D,Zt,tt,V.width,V.height);else{let ut=V.width,Dt=V.height;for(let $t=0;$t<Zt;$t++)e.texImage2D(s.TEXTURE_2D,$t,tt,ut,Dt,0,ot,P,null),ut>>=1,Dt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in s){let ut=s.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),V.parentNode!==ut){ut.appendChild(V),d.add(v),ut.onpaint=Dt=>{let $t=Dt.changedElements;for(let bt of d)$t.includes(bt.image)&&(bt.needsUpdate=!0)},ut.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,V);else{let $t=s.RGBA,bt=s.RGBA,ue=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,$t,bt,ue,V)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ft&&gt){let ut=Ft(xt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,tt,ut.width,ut.height)}for(let ut=0,Dt=xt.length;ut<Dt;ut++)J=xt[ut],ft?kt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,ot,P,J):e.texImage2D(s.TEXTURE_2D,ut,tt,ot,P,J);v.generateMipmaps=!1}else if(ft){if(gt){let ut=Ft(V);e.texStorage2D(s.TEXTURE_2D,Zt,tt,ut.width,ut.height)}kt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,P,V)}else e.texImage2D(s.TEXTURE_2D,0,tt,ot,P,V);w(v)&&v.mipmapsAutoUpdate===!0&&S(at),mt.__version=dt.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function De(C,v,O){if(v.image.length!==6)return;let at=Ht(C,v),et=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+O);let dt=n.get(et);if(et.version!==dt.__version||at===!0){e.activeTexture(s.TEXTURE0+O);let mt=ee.getPrimaries(ee.workingColorSpace),z=v.colorSpace===Mi?null:ee.getPrimaries(v.colorSpace),V=v.colorSpace===Mi||mt===z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let ot=v.isCompressedTexture||v.image[0].isCompressedTexture,P=v.image[0]&&v.image[0].isDataTexture,tt=[];for(let bt=0;bt<6;bt++)!ot&&!P?tt[bt]=y(v.image[bt],!0,i.maxCubemapSize):tt[bt]=P?v.image[bt].image:v.image[bt],tt[bt]=Lt(v,tt[bt]);let J=tt[0],xt=r.convert(v.format,v.colorSpace),ft=r.convert(v.type),gt=E(v.internalFormat,xt,ft,v.normalized,v.colorSpace),kt=v.isVideoTexture!==!0,Zt=dt.__version===void 0||at===!0,ut=et.dataReady,Dt=b(v,J);Qt(s.TEXTURE_CUBE_MAP,v);let $t;if(v.isDepthTexture){if(gt=x(v.format===Si,v.type),Zt)if(kt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,gt,J.width,J.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,J.width,J.height,0,xt,ft,null)}else if(ot){kt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,gt,J.width,J.height);for(let bt=0;bt<6;bt++){$t=tt[bt].mipmaps;for(let ue=0;ue<$t.length;ue++){let Xe=$t[ue];v.format!==$n?xt!==null?kt?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,0,0,Xe.width,Xe.height,xt,Xe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,gt,Xe.width,Xe.height,0,Xe.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,0,0,Xe.width,Xe.height,xt,ft,Xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue,gt,Xe.width,Xe.height,0,xt,ft,Xe.data)}}}else{if($t=v.mipmaps,kt&&Zt){$t.length>0&&Dt++;let bt=Ft(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,gt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(P){kt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,tt[bt].width,tt[bt].height,xt,ft,tt[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,tt[bt].width,tt[bt].height,0,xt,ft,tt[bt].data);for(let ue=0;ue<$t.length;ue++){let Ti=$t[ue].image[bt].image;kt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,0,0,Ti.width,Ti.height,xt,ft,Ti.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,gt,Ti.width,Ti.height,0,xt,ft,Ti.data)}}else{kt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,xt,ft,tt[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,xt,ft,tt[bt]);for(let ue=0;ue<$t.length;ue++){let Xe=$t[ue];kt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,0,0,xt,ft,Xe.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ue+1,gt,xt,ft,Xe.image[bt])}}}w(v)&&v.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),dt.__version=et.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ae(C,v,O,at,et,dt){let mt=r.convert(O.format,O.colorSpace),z=r.convert(O.type),V=E(O.internalFormat,mt,z,O.normalized,O.colorSpace),ot=n.get(v),P=n.get(O);if(P.__renderTarget=v,!ot.__hasExternalTextures){let tt=Math.max(1,v.width>>dt),J=Math.max(1,v.height>>dt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,V,tt,J,v.depth,0,mt,z,null):e.texImage2D(et,dt,V,tt,J,0,mt,z,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),pt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,et,P.__webglTexture,0,ce(v)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,et,P.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(C,v,O){if(s.bindRenderbuffer(s.RENDERBUFFER,C),v.depthBuffer){let at=v.depthTexture,et=at&&at.isDepthTexture?at.type:null,dt=x(v.stencilBuffer,et),mt=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce(v),dt,v.width,v.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce(v),dt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,dt,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,mt,s.RENDERBUFFER,C)}else{let at=v.textures;for(let et=0;et<at.length;et++){let dt=at[et],mt=r.convert(dt.format,dt.colorSpace),z=r.convert(dt.type),V=E(dt.internalFormat,mt,z,dt.normalized,dt.colorSpace);pt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce(v),V,v.width,v.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce(v),V,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,V,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function fe(C,v,O){let at=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(v.depthTexture);et.__renderTarget=v;let dt=at?v.depthTexture.image[0]:v.depthTexture.image;(!et.__webglTexture||dt.width!==v.width||dt.height!==v.height)&&(dt.width=v.width,dt.height=v.height,v.depthTexture.needsUpdate=!0),at?it(v.depthTexture,0):st(v.depthTexture,0);let mt=et.__webglTexture,z=ce(v),V=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,ot=v.depthTexture.format===Si?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===gi)pt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,V,mt,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,ot,V,mt,0);else if(v.depthTexture.format===Si)pt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,V,mt,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,ot,V,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(C){let v=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=at}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let at=0;at<6;at++)fe(v.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?fe(v.__webglFramebuffer[0],C,0):fe(v.__webglFramebuffer,C,0);else if(O){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=s.createRenderbuffer(),Te(v.__webglDepthbuffer[at],C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Te(v.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(C,v,O){let at=n.get(C);v!==void 0&&ae(at.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ie(C)}function We(C){let v=C.texture,O=n.get(C),at=n.get(v);C.addEventListener("dispose",F),I(C);let et=C.textures,dt=C.isWebGLCubeRenderTarget===!0,mt=et.length>1;if(mt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=v.version,a.memory.textures++),dt){O.__webglFramebuffer=[];for(let z=0;z<6;z++)if(v.mipmaps.length>0){O.__webglFramebuffer[z]=[];for(let V=0;V<v.mipmaps.length;V++)O.__webglFramebuffer[z][V]=s.createFramebuffer()}else O.__webglFramebuffer[z]=s.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let z=0;z<v.mipmaps.length;z++)O.__webglFramebuffer[z]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(mt)for(let z=0,V=et.length;z<V;z++){let ot=n.get(et[z]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&pt(C)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let z=0;z<et.length;z++){let V=et[z];O.__webglColorRenderbuffer[z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[z]);let ot=r.convert(V.format,V.colorSpace),P=r.convert(V.type),tt=E(V.internalFormat,ot,P,V.normalized,V.colorSpace,C.isXRRenderTarget===!0),J=ce(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,tt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+z,s.RENDERBUFFER,O.__webglColorRenderbuffer[z])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Te(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,v);for(let z=0;z<6;z++)if(v.mipmaps.length>0)for(let V=0;V<v.mipmaps.length;V++)ae(O.__webglFramebuffer[z][V],C,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+z,V);else ae(O.__webglFramebuffer[z],C,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);w(v)?S(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let z=0,V=et.length;z<V;z++){let ot=et[z],P=n.get(ot),tt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,P.__webglTexture),Qt(tt,ot),ae(O.__webglFramebuffer,C,ot,s.COLOR_ATTACHMENT0+z,tt,0),w(ot)&&S(tt)}e.unbindTexture()}else{let z=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(z=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(z,at.__webglTexture),Qt(z,v),v.mipmaps.length>0)for(let V=0;V<v.mipmaps.length;V++)ae(O.__webglFramebuffer[V],C,v,s.COLOR_ATTACHMENT0,z,V);else ae(O.__webglFramebuffer,C,v,s.COLOR_ATTACHMENT0,z,0);w(v)?S(z):v.mipmaps.length>0&&s.texParameteri(z,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ie(C)}function U(C){let v=C.textures;for(let O=0,at=v.length;O<at;O++){let et=v[O];if(w(et)&&et.mipmapsAutoUpdate===!0){let dt=A(C),mt=n.get(et).__webglTexture;e.bindTexture(dt,mt),S(dt),e.unbindTexture()}}}let Le=[];function le(C){if(C.samples>0){if(pt(C)===!1){let v=C.textures,O=C.width,at=C.height,et=s.COLOR_BUFFER_BIT,dt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=n.get(C),z=v.length>1;if(z)for(let ot=0;ot<v.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ot=0;ot<v.length;ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,mt.__webglColorRenderbuffer[ot]);let P=n.get(v[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,O,at,0,0,O,at,et,s.NEAREST),l===!0&&(Le.length=0,Le.push(s.COLOR_ATTACHMENT0+ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Le.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),z)for(let ot=0;ot<v.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,mt.__webglColorRenderbuffer[ot]);let P=n.get(v[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let v=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function ce(C){return Math.min(i.maxSamples,C.samples)}function pt(C){let v=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ye(C){let v=a.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function Lt(C,v){let O=C.colorSpace,at=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==hr&&O!==Mi&&(ee.getTransfer(O)===he?(at!==$n||et!==yn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",O)),v}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=nt,this.getTextureUnits=rt,this.setTextureUnits=At,this.setTexture2D=st,this.setTexture2DArray=ht,this.setTexture3D=_t,this.setTextureCube=it,this.rebindTextures=pe,this.setupRenderTarget=We,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=pt,this.dispose=Z}function Ex(s,t){function e(n,i=Mi){let r,a=ee.getTransfer(i);if(n===yn)return s.UNSIGNED_BYTE;if(n===_o)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===_c)return s.BYTE;if(n===vc)return s.SHORT;if(n===Ws)return s.UNSIGNED_SHORT;if(n===yo)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===qn)return s.HALF_FLOAT;if(n===bc)return s.ALPHA;if(n===wc)return s.RGB;if(n===$n)return s.RGBA;if(n===gi)return s.DEPTH_COMPONENT;if(n===Si)return s.DEPTH_STENCIL;if(n===Tc)return s.RED;if(n===So)return s.RED_INTEGER;if(n===Wi)return s.RG;if(n===Mo)return s.RG_INTEGER;if(n===bo)return s.RGBA_INTEGER;if(n===Ur||n===Fr||n===Br||n===Or)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===To||n===Eo||n===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Gr||n===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Ro)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Po)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Io)return r.COMPRESSED_R11_EAC;if(n===Lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Do||n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===Go||n===zo||n===Vo||n===Ho||n===Wo||n===Xo||n===Yo||n===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===Zo||n===Jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ko||n===Qo||n===zr||n===jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:Ax,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new K(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Qn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Zc,m={},y=e.getContextAttributes(),w=null,S=null,A=[],E=[],x=new Jt,b=null,I=null,R=new rn;R.viewport=new Ae;let N=new rn;N.viewport=new Ae;let F=[R,N],X=new uo,L=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let st=A[H];return st===void 0&&(st=new Ds,A[H]=st),st.getTargetRaySpace()},this.getControllerGrip=function(H){let st=A[H];return st===void 0&&(st=new Ds,A[H]=st),st.getGripSpace()},this.getHand=function(H){let st=A[H];return st===void 0&&(st=new Ds,A[H]=st),st.getHandSpace()};function j(H){let st=E.indexOf(H.inputSource);if(st===-1)return;let ht=A[st];ht!==void 0&&(ht.update(H.inputSource,H.frame,c||a),ht.dispatchEvent({type:H.type,data:H.inputSource}))}function q(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",lt);for(let H=0;H<A.length;H++){let st=E[H];st!==null&&(E[H]=null,A[H].disconnect(st))}L=null,Z=null,p.reset();for(let H in m)delete m[H];if(t.setRenderTarget(w),f=null,u=null,d=null,i=null,S=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",q),i.addEventListener("inputsourceschange",lt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,_t=null,it=null;y.depth&&(it=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?Si:gi,_t=y.stencil?os:Xn);let St={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(St),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new An(u.textureWidth,u.textureHeight,{format:$n,type:yn,depthTexture:new _i(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new An(f.framebufferWidth,f.framebufferHeight,{format:$n,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ct.setContext(i),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function lt(H){for(let st=0;st<H.removed.length;st++){let ht=H.removed[st],_t=E.indexOf(ht);_t>=0&&(E[_t]=null,A[_t].disconnect(ht))}for(let st=0;st<H.added.length;st++){let ht=H.added[st],_t=E.indexOf(ht);if(_t===-1){for(let St=0;St<A.length;St++)if(St>=E.length){E.push(ht),_t=St;break}else if(E[St]===null){E[St]=ht,_t=St;break}if(_t===-1)break}let it=A[_t];it&&it.connect(ht)}}function Q(H,st){st===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(st.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let st=H.near,ht=H.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),X.near=N.near=R.near=st,X.far=N.far=R.far=ht,(L!==X.near||Z!==X.far)&&(i.updateRenderState({depthNear:X.near,depthFar:X.far}),L=X.near,Z=X.far),X.layers.mask=H.layers.mask|6,R.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let _t=H.parent,it=X.cameras;Q(X,_t);for(let St=0;St<it.length;St++)Q(it[St],_t);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),nt(H,X,_t)};function nt(H,st,ht){ht===null?H.matrix.copy(st.matrixWorld):(H.matrix.copy(ht.matrixWorld),H.matrix.invert(),H.matrix.multiply(st.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(st.projectionMatrix),H.projectionMatrixInverse.copy(st.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ha*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(H){return m[H]};let rt=null;function At(H,st){if(h=st.getViewerPose(c||a),g=st,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let _t=!1;ht.length!==X.cameras.length&&(X.cameras.length=0,_t=!0);for(let Et=0;Et<ht.length;Et++){let Qt=ht[Et],Ht=null;if(f!==null)Ht=f.getViewport(Qt);else{let Se=d.getViewSubImage(u,Qt);Ht=Se.viewport,Et===0&&(t.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(S))}let Xt=F[Et];Xt===void 0&&(Xt=new rn,Xt.layers.enable(Et),Xt.viewport=new Ae,F[Et]=Xt),Xt.matrix.fromArray(Qt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Qt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Et===0&&(X.matrix.copy(Xt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),_t===!0&&X.cameras.push(Xt)}let it=i.enabledFeatures;if(it&&it.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Et=d.getDepthInformation(ht[0]);Et&&Et.isValid&&Et.texture&&p.init(Et,i.renderState)}if(it&&it.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Et=0;Et<ht.length;Et++){let Qt=ht[Et].camera;if(Qt){let Ht=m[Qt];Ht||(Ht=new br,m[Qt]=Ht);let Xt=d.getCameraImage(Qt);Ht.sourceTexture=Xt}}}}for(let ht=0;ht<A.length;ht++){let _t=E[ht],it=A[ht];_t!==null&&it!==void 0&&it.update(_t,st,c||a)}rt&&rt(H,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let ct=new yd;ct.setAnimationLoop(At),this.setAnimationLoop=function(H){rt=H},this.dispose=function(){}}},Rx=new we,Cd=new zt;Cd.set(-1,0,0,0,1,0,0,0,1);function Px(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Lc(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),w=y.envMap,S=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ix(s,t,e,n){let i={},r={};function a(y,w){let S=w.program;n.uniformBlockBinding(y,S,i[y.id])}function o(y,w){let S=i[y.id];S===void 0&&(g(y),S=l(y),i[y.id]=S,y.addEventListener("dispose",p));let A=w.program;n.updateUBOMapping(y,A);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let w=s.createBuffer(),S=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,S,A),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=i[y.id],S=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,x=S.length;E<x;E++){let b=S[E];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)h(b[I],E,I,A);else h(b,E,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,w,S,A){if(u(y,w,S,A)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let R=x[I],N=_(R,!0);d(R,y.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function d(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function u(y,w,S,A){let E=y.value,x=w+"_"+S;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let b=A[x],I=!1;for(let R=0;R<E.length;R++)f(E[R],b,R)===!0&&(I=!0);return I}return f(E,A,x)}function f(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let A=w[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let w=y.uniforms,S=0,A=16;for(let x=0,b=w.length;x<b;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,N=I.length;R<N;R++){let F=I[R],X=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(w[x])||Array.isArray(F.value),Z=S;for(let q=0,lt=X.length;q<lt;q++){let Q=X[q],nt=_(Q,L),rt=S%A,At=rt%nt.boundary,ct=rt+At;S+=At,ct!==0&&A-ct<nt.storage&&(S+=A-ct),q===0&&(Z=S),S+=nt.storage}let j=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new j((S-Z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Z}}let E=S%A;return E>0&&(S+=A-E),y.__size=S,y.__cache={},this}function _(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let w=y.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:m}}var Lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function kx(){return ni===null&&(ni=new qa(Lx,16,16,Wi,qn),ni.name="DFG_LUT",ni.minFilter=cn,ni.magFilter=cn,ni.wrapS=Kn,ni.wrapT=Kn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var sl=class{constructor(t={}){let{canvas:e=Vu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=yn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([bo,Mo,So]),m=new Set([yn,Xn,Ws,os,_o,vo]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},A=null,E=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,X=null,L=null,Z=null;this._outputColorSpace=Ge;let j=0,q=0,lt=null,Q=-1,nt=null,rt=new Ae,At=new Ae,ct=null,H=new Vt(0),st=0,ht=e.width,_t=e.height,it=1,St=null,Nt=null,Et=new Ae(0,0,ht,_t),Qt=new Ae(0,0,ht,_t),Ht=!1,Xt=new Bi,Se=new $a,ge=!1,De=!1,ae=new we,Te=new B,fe=new Ae,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function We(){return lt===null?it:1}let U=n;function Le(M,D){return e.getContext(M,D)}let le,ce,pt,ye,Lt,Ft,C,v,O,at,et,dt,mt,z,V,ot,P,tt,J,xt,ft,gt,kt;try{let M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){let D="webgl2";if(U=Le(D,M),U===null)throw Le(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(M){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Gt("WebGLRenderer: "+M.message),M}function Zt(){le=new W0(U),le.init(),ft=new Ex(U,le),ce=new k0(U,le,t,ft),pt=new wx(U,le),ce.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),X=U.createFramebuffer(),L=U.createFramebuffer(),Z=U.createFramebuffer(),ye=new q0(U),Lt=new hx,Ft=new Tx(U,le,pt,Lt,ce,ft,ye),C=new H0(R),v=new Zf(U),gt=new I0(U,v),O=new X0(U,v,ye,gt),at=new Z0(U,O,v,gt,ye),tt=new $0(U,ce,Ft),V=new D0(Lt),et=new cx(R,C,le,ce,gt,V),dt=new Px(R,Lt),mt=new dx,z=new yx(le),P=new P0(R,C,pt,at,g,l),ot=new bx(R,at,ce),kt=new Ix(U,ye,ce,pt),J=new L0(U,le,ye),xt=new Y0(U,le,ye),ye.programs=et.programs,R.capabilities=ce,R.extensions=le,R.properties=Lt,R.renderLists=mt,R.shadowMap=ot,R.state=pt,R.info=ye}_!==yn&&(I=new K0(_,e.width,e.height,o,i,r));let ut=new Jc(R,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=le.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=le.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(M){M!==void 0&&(it=M,this.setSize(ht,_t,!1))},this.getSize=function(M){return M.set(ht,_t)},this.setSize=function(M,D,$=!0){if(ut.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=M,_t=D,e.width=Math.floor(M*it),e.height=Math.floor(D*it),$===!0&&(e.style.width=M+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(ht*it,_t*it).floor()},this.setDrawingBufferSize=function(M,D,$){ht=M,_t=D,it=$,e.width=Math.floor(M*$),e.height=Math.floor(D*$),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(_===yn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(rt)},this.getViewport=function(M){return M.copy(Et)},this.setViewport=function(M,D,$,G){M.isVector4?Et.set(M.x,M.y,M.z,M.w):Et.set(M,D,$,G),pt.viewport(rt.copy(Et).multiplyScalar(We()).round())},this.getScissor=function(M){return M.copy(Qt)},this.setScissor=function(M,D,$,G){M.isVector4?Qt.set(M.x,M.y,M.z,M.w):Qt.set(M,D,$,G),pt.scissor(At.copy(Qt).multiplyScalar(We()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(M){pt.setScissorTest(Ht=M)},this.setOpaqueSort=function(M){St=M},this.setTransparentSort=function(M){Nt=M},this.getClearColor=function(M){return M.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,$=!0){let G=0;if(M){let W=!1;if(lt!==null){let vt=lt.texture.format;W=p.has(vt)}if(W){let vt=lt.texture.type,Ct=m.has(vt),yt=P.getClearColor(),Tt=P.getClearAlpha(),It=yt.r,Wt=yt.g,jt=yt.b;Ct?(y[0]=It,y[1]=Wt,y[2]=jt,y[3]=Tt,U.clearBufferuiv(U.COLOR,0,y)):(w[0]=It,w[1]=Wt,w[2]=jt,w[3]=Tt,U.clearBufferiv(U.COLOR,0,w))}else G|=U.COLOR_BUFFER_BIT}D&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),P.dispose(),mt.dispose(),z.dispose(),Ft.dispose(),Lt.dispose(),C.dispose(),at.dispose(),O.dispose(),gt.dispose(),kt.dispose(),et.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",dh),ut.removeEventListener("sessionend",fh),qi.stop()};function Dt(M){M.preventDefault(),Pc("WebGLRenderer: Context Lost."),N=!0}function $t(){Pc("WebGLRenderer: Context Restored."),N=!1;let M=ye.autoReset,D=ot.enabled,$=ot.autoUpdate,G=ot.needsUpdate,W=ot.type;Zt(),ye.autoReset=M,ot.enabled=D,ot.autoUpdate=$,ot.needsUpdate=G,ot.type=W}function bt(M){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ue(M){let D=M.target;D.removeEventListener("dispose",ue),Xe(D)}function Xe(M){Ti(M),Lt.remove(M)}function Ti(M){let D=Lt.get(M).programs;D!==void 0&&(D.forEach(function($){et.releaseProgram($)}),M.isShaderMaterial&&et.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,$,G,W,vt){D===null&&(D=Ie);let Ct=W.isMesh&&W.matrixWorld.determinantAffine()<0,yt=nf(M,D,$,G,W);pt.setMaterial(G,Ct);let Tt=$.index,It=1;if(G.wireframe===!0){if(Tt=O.getWireframeAttribute($),Tt===void 0)return;It=2}let Wt=$.drawRange,jt=$.attributes.position,Rt=Wt.start*It,te=(Wt.start+Wt.count)*It;vt!==null&&(Rt=Math.max(Rt,vt.start*It),te=Math.min(te,(vt.start+vt.count)*It)),Tt!==null?(Rt=Math.max(Rt,0),te=Math.min(te,Tt.count)):jt!=null&&(Rt=Math.max(Rt,0),te=Math.min(te,jt.count));let Ne=te-Rt;if(Ne<0||Ne===1/0)return;gt.setup(W,G,yt,$,Tt);let _e,xe=J;if(Tt!==null&&(_e=v.get(Tt),xe=xt,xe.setIndex(_e)),W.isMesh)G.wireframe===!0?(pt.setLineWidth(G.wireframeLinewidth*We()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(W.isLine){let je=G.linewidth;je===void 0&&(je=1),pt.setLineWidth(je*We()),W.isLineSegments?xe.setMode(U.LINES):W.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else W.isPoints?xe.setMode(U.POINTS):W.isSprite&&xe.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(le.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let je=W._multiDrawStarts,Pt=W._multiDrawCounts,ln=W._multiDrawCount,oe=Tt?v.get(Tt).bytesPerElement:1,$i=Lt.get(G).currentProgram.getUniforms();for(let tn=0;tn<ln;tn++)$i.setValue(U,"_gl_DrawID",tn),xe.render(je[tn]/oe,Pt[tn])}else if(W.isInstancedMesh)xe.renderInstances(Rt,Ne,W.count);else if($.isInstancedBufferGeometry){let je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pt=Math.min($.instanceCount,je);xe.renderInstances(Rt,Ne,Pt)}else xe.render(Rt,Ne)};function uh(M,D,$,G){F!==null&&M.isNodeMaterial&&F.setObject(G,M),ge===!0&&V.setState(M,$,!1),M.transparent===!0&&M.side===dn&&M.forceSinglePass===!1?(M.side=un,M.needsUpdate=!0,Zs(M,D,G),M.side=Hi,M.needsUpdate=!0,Zs(M,D,G),M.side=dn):Zs(M,D,G)}this.compile=function(M,D,$=null){$===null&&($=M),F!==null&&F.renderStart(M,D,$),E=z.get($),E.init(D),b.push(E),$.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),M!==$&&M.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),De=this.localClippingEnabled,ge=V.init(this.clippingPlanes,De),ge===!0&&V.setGlobalState(this.clippingPlanes,D),F!==null&&ot.render(E.state.shadowsArray,$,D);let G=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let vt=W.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){let yt=vt[Ct];uh(yt,$,D,W),G.add(yt)}else uh(vt,$,D,W),G.add(vt)}),E=b.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(M,D,$=null){let G=this.compile(M,D,$);return new Promise(W=>{function vt(){if(G.forEach(function(Ct){let Tt=Lt.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&G.delete(Ct)}),G.size===0){W(M);return}setTimeout(vt,10)}le.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let yl=null;function tf(M){yl&&yl(M)}function dh(){qi.stop()}function fh(){qi.start()}let qi=new yd;qi.setAnimationLoop(tf),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(M){yl=M,ut.setAnimationLoop(M),M===null?qi.stop():qi.start()},ut.addEventListener("sessionstart",dh),ut.addEventListener("sessionend",fh),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(M,D);let $=ut.enabled===!0&&ut.isPresenting===!0,G=I!==null&&(lt===null||$)&&I.begin(R,lt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(D),D=ut.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,D,lt),E=z.get(M,b.length),E.init(D),E.state.textureUnits=Ft.getTextureUnits(),b.push(E),ae.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Se.setFromArrayCamera(D):Xt.setFromProjectionMatrix(ae,kn,D.reversedDepth),De=this.localClippingEnabled,ge=V.init(this.clippingPlanes,De),A=mt.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&_l(Ct,D,-1/0,R.sortObjects)}_l(M,D,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(St,Nt),pe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,pe&&P.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),ge===!0&&V.beginShadows();let W=E.state.shadowsArray;if(ot.render(W,M,D),ge===!0&&V.endShadows(),(G&&I.hasRenderPass())===!1){let Ct=A.opaque,yt=A.transmissive;if(E.setupLights(),D.isArrayCamera){let Tt=D.cameras;if(yt.length>0)for(let It=0,Wt=Tt.length;It<Wt;It++){let jt=Tt[It];mh(Ct,yt,M,jt)}pe&&P.render(M);for(let It=0,Wt=Tt.length;It<Wt;It++){let jt=Tt[It];ph(A,M,jt,jt.viewport)}}else yt.length>0&&mh(Ct,yt,M,D),pe&&P.render(M),ph(A,M,D)}lt!==null&&q===0&&(Ft.updateMultisampleRenderTarget(lt),Ft.updateRenderTargetMipmap(lt)),G&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,D),gt.resetDefaultState(),Q=-1,nt=null,b.pop(),b.length>0?(E=b[b.length-1],Ft.setTextureUnits(E.state.textureUnits),ge===!0&&V.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function _l(M,D,$,G){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){let Ct=D.isArrayCamera?Se:Xt;if(!M.frustumCulled||M.intersectsFrustum(Ct)){G&&fe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ae);let yt=at.update(M),Tt=M.material;Tt.visible&&A.push(M,yt,Tt,$,fe.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Ct=D.isArrayCamera?Se:Xt;if(!M.frustumCulled||M.intersectsFrustum(Ct)){let yt=at.update(M),Tt=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),fe.copy(M.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),fe.copy(yt.boundingSphere.center)),fe.applyMatrix4(M.matrixWorld).applyMatrix4(ae)),Array.isArray(Tt)){let It=yt.groups;for(let Wt=0,jt=It.length;Wt<jt;Wt++){let Rt=It[Wt],te=Tt[Rt.materialIndex];te&&te.visible&&A.push(M,yt,te,$,fe.z,Rt,D)}}else Tt.visible&&A.push(M,yt,Tt,$,fe.z,null,D)}}}let vt=M.children;for(let Ct=0,yt=vt.length;Ct<yt;Ct++)_l(vt[Ct],D,$,G)}function ph(M,D,$,G){let{opaque:W,transmissive:vt,transparent:Ct}=M;E.setupLightsView($),ge===!0&&V.setGlobalState(R.clippingPlanes,$),G&&pt.viewport(rt.copy(G)),W.length>0&&Kr(W,D,$),vt.length>0&&Kr(vt,D,$),Ct.length>0&&Kr(Ct,D,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function mh(M,D,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Rt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new An(1,1,{generateMipmaps:!0,type:Rt?qn:yn,minFilter:vi,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let vt=E.state.transmissionRenderTarget[G.id],Ct=G.viewport||rt;vt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor(H),st=R.getClearAlpha(),st<1&&R.setClearColor(16777215,.5),R.clear(),pe&&P.render($);let Wt=R.toneMapping;R.toneMapping=ei;let jt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),ge===!0&&V.setGlobalState(R.clippingPlanes,G),Kr(M,$,G),Ft.updateMultisampleRenderTarget(vt),Ft.updateRenderTargetMipmap(vt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let te=0,Ne=D.length;te<Ne;te++){let _e=D[te],{object:xe,geometry:je,material:Pt,group:ln}=_e;if(Pt.side===dn&&xe.layers.test(G.layers)){let oe=Pt.side;Pt.side=un,Pt.needsUpdate=!0,gh(xe,$,G,je,Pt,ln),Pt.side=oe,Pt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Ft.updateMultisampleRenderTarget(vt),Ft.updateRenderTargetMipmap(vt))}R.setRenderTarget(yt,Tt,It),R.setClearColor(H,st),jt!==void 0&&(G.viewport=jt),R.toneMapping=Wt}function Kr(M,D,$){let G=D.isScene===!0?D.overrideMaterial:null;for(let W=0,vt=M.length;W<vt;W++){let Ct=M[W],{object:yt,geometry:Tt,group:It}=Ct,Wt=Ct.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),yt.layers.test($.layers)&&gh(yt,D,$,Tt,Wt,It)}}function gh(M,D,$,G,W,vt){F!==null&&W.isNodeMaterial&&F.setObject(M,W),M.onBeforeRender(R,D,$,G,W,vt),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(R,D,$,G,M,vt),W.transparent===!0&&W.side===dn&&W.forceSinglePass===!1?(W.side=un,W.needsUpdate=!0,R.renderBufferDirect($,D,G,W,M,vt),W.side=Hi,W.needsUpdate=!0,R.renderBufferDirect($,D,G,W,M,vt),W.side=dn):R.renderBufferDirect($,D,G,W,M,vt),M.onAfterRender(R,D,$,G,W,vt)}function xh(M){let D=0;for(let $ of M)$.texture!==null&&D++;return D}function Zs(M,D,$){D.isScene!==!0&&(D=Ie);let G=Lt.get(M),W=E.state.lights,vt=E.state.shadowsArray,Ct=W.state.version,yt=et.getParameters(M,W.state,vt,D,$,E.state.lightProbeGridArray),Tt=et.getProgramCacheKey(yt),It=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let Wt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=C.get(M.envMap||G.environment,Wt),G.envMapRotation=G.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,It===void 0&&(M.addEventListener("dispose",ue),It=new Map,G.programs=It,G.programVariants=new Map);let jt=It.get(Tt);if(jt!==void 0){if(G.currentProgram===jt&&G.lightsStateVersion===Ct)return _h(M,yt),jt}else yt.uniforms=et.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,$,yt),M.onBeforeCompile(yt,R),jt=et.acquireProgram(yt,Tt),It.set(Tt,jt),G.uniforms=yt.uniforms;let Rt=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Rt.clippingPlanes=V.uniform),_h(M,yt),G.needsLights=rf(M),G.lightsStateVersion=Ct,G.needsLights&&(Rt.ambientLightColor.value=W.state.ambient,Rt.lightProbe.value=W.state.probe,Rt.sunLights.value=W.state.sun,Rt.sunLightShadows.value=W.state.sunShadow,Rt.directionalLights.value=W.state.directional,Rt.directionalLightShadows.value=W.state.directionalShadow,Rt.spotLights.value=W.state.spot,Rt.spotLightShadows.value=W.state.spotShadow,Rt.rectAreaLights.value=W.state.rectArea,Rt.ltc_1.value=W.state.rectAreaLTC1,Rt.ltc_2.value=W.state.rectAreaLTC2,Rt.pointLights.value=W.state.point,Rt.pointLightShadows.value=W.state.pointShadow,Rt.hemisphereLights.value=W.state.hemi,Rt.sunShadowMatrix.value=W.state.sunShadowMatrix,Rt.sunShadowCascade.value=W.state.sunShadowCascade,Rt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Rt.spotLightMatrix.value=W.state.spotLightMatrix,Rt.spotLightMap.value=W.state.spotLightMap,Rt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=xh(E.state.lightProbeGridArray),G.currentProgram=jt,G.uniformsList=null,jt}function ef(M,D,$,G,W){let vt=Lt.get(M),Ct=vt.currentProgram.id+","+G+","+W,yt=vt.programVariants.get(Ct);return yt===void 0?(yt=Zs(M,D,$),vt.programVariants.set(Ct,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=W),yt}function yh(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Xs.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function _h(M,D){let $=Lt.get(M);$.outputColorSpace=D.outputColorSpace,$.batching=D.batching,$.batchingColor=D.batchingColor,$.instancing=D.instancing,$.instancingColor=D.instancingColor,$.instancingMorph=D.instancingMorph,$.skinning=D.skinning,$.morphTargets=D.morphTargets,$.morphNormals=D.morphNormals,$.morphColors=D.morphColors,$.morphTargetsCount=D.morphTargetsCount,$.numClippingPlanes=D.numClippingPlanes,$.numIntersection=D.numClipIntersection,$.vertexAlphas=D.vertexAlphas,$.vertexTangents=D.vertexTangents,$.toneMapping=D.toneMapping}function nf(M,D,$,G,W){D.isScene!==!0&&(D=Ie),Ft.resetTextureUnits();let vt=D.fog,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,yt=lt===null?R.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ee.workingColorSpace,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=C.get(G.envMap||Ct,Tt),Wt=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,jt=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!$.morphAttributes.position,te=!!$.morphAttributes.normal,Ne=!!$.morphAttributes.color,_e=ei;G.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(_e=R.toneMapping);let xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,je=xe!==void 0?xe.length:0,Pt=Lt.get(G),ln=E.state.lights;if(ge===!0&&(De===!0||M!==nt)){let Re=M===nt&&G.id===Q;V.setState(G,M,Re)}let oe=!1,$i=!1;G.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==ln.state.version||W.isBatchedMesh&&Pt.batching===!1||!W.isBatchedMesh&&Pt.batching===!0||W.isBatchedMesh&&Pt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Pt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Pt.instancing===!1||!W.isInstancedMesh&&Pt.instancing===!0||W.isSkinnedMesh&&Pt.skinning===!1||!W.isSkinnedMesh&&Pt.skinning===!0||W.isInstancedMesh&&Pt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pt.instancingMorph===!1&&W.morphTexture!==null||Pt.envMap!==It||G.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==V.numPlanes||Pt.numIntersection!==V.numIntersection)||Pt.vertexAlphas!==Wt||Pt.vertexTangents!==jt||Pt.morphTargets!==Rt||Pt.morphNormals!==te||Pt.morphColors!==Ne||Pt.morphTargetsCount!==je||Pt.numLightProbeGrids!==xh(E.state.lightProbeGridArray)?oe=!0:(Pt.outputColorSpace!==yt||Pt.toneMapping!==_e)&&($i=!0):(oe=!0,Pt.__version=G.version);let tn=Pt.currentProgram;(oe===!0||$i===!0)&&(tn=$i===!0?ef(G,D,W,yt,_e):Zs(G,D,W),F&&G.isNodeMaterial&&F.onUpdateProgram(G,tn,Pt));let Qr=!1,Ei=!1,Zi=!1,se=tn.getUniforms(),Je=Pt.uniforms;if(pt.useProgram(tn.program)&&(Qr=!0,Ei=!0,Zi=!0),G.id!==Q&&(Q=G.id,Ei=!0),Qr||nt!==M){pt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),se.setValue(U,"projectionMatrix",M.projectionMatrix),se.setValue(U,"viewMatrix",M.matrixWorldInverse);let Ye=se.map.cameraPosition;Ye!==void 0&&Ye.setValue(U,Te.setFromMatrixPosition(M.matrixWorld)),ce.logarithmicDepthBuffer&&se.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&se.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),nt!==M&&(nt=M,Ei=!0,Zi=!0)}if(Pt.needsLights&&(ln.state.sunShadowMap.length>0&&se.setValue(U,"sunShadowMap",ln.state.sunShadowMap,Ft),ln.state.directionalShadowMap.length>0&&se.setValue(U,"directionalShadowMap",ln.state.directionalShadowMap,Ft),ln.state.spotShadowMap.length>0&&se.setValue(U,"spotShadowMap",ln.state.spotShadowMap,Ft),ln.state.pointShadowMap.length>0&&se.setValue(U,"pointShadowMap",ln.state.pointShadowMap,Ft)),W.isSkinnedMesh){se.setOptional(U,W,"bindMatrix"),se.setOptional(U,W,"bindMatrixInverse");let Re=W.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),se.setValue(U,"boneTexture",Re.boneTexture,Ft))}W.isBatchedMesh&&(se.setOptional(U,W,"batchingTexture"),se.setValue(U,"batchingTexture",W._matricesTexture,Ft),se.setOptional(U,W,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",W._indirectTexture,Ft),se.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&se.setValue(U,"batchingColorTexture",W._colorsTexture,Ft));let Un=$.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&tt.update(W,$,tn),(Ei||Pt.receiveShadow!==W.receiveShadow)&&(Pt.receiveShadow=W.receiveShadow,se.setValue(U,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(Je.envMapIntensity.value=D.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=kx()),Ei){if(se.setValue(U,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&sf(Je,Zi),vt&&G.fog===!0&&dt.refreshFogUniforms(Je,vt),dt.refreshMaterialUniforms(Je,G,it,_t,E.state.transmissionRenderTarget[M.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Re=S,Ye=0;for(let ri of E.state.lightProbeGridArray)ri.texture!==null&&(Re.textures[Ye]=ri.texture,Re.min[Ye]=ri.boundingBox.min,Re.max[Ye]=ri.boundingBox.max,Re.resolution[Ye]=ri.resolution,Ye++);for(let ri in Re)Re[ri].length=Ye;Je.probesSH.value=Re.textures,Je.probesMin.value=Re.min,Je.probesMax.value=Re.max,Je.probesResolution.value=Re.resolution}Xs.upload(U,yh(Pt),Je,Ft)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Xs.upload(U,yh(Pt),Je,Ft),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&se.setValue(U,"center",W.center),se.setValue(U,"modelViewMatrix",W.modelViewMatrix),se.setValue(U,"normalMatrix",W.normalMatrix),se.setValue(U,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Re=G.uniformsGroups;for(let Ye=0,ri=Re.length;Ye<ri;Ye++){let Sh=Re[Ye];kt.update(Sh,tn),kt.bind(Sh,tn)}}return tn}function sf(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function rf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(M,D,$){let G=Lt.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Lt.get(M.texture).__webglTexture=D,Lt.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let $=Lt.get(M);$.__webglFramebuffer=D,$.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,$=0){lt=M,j=D,q=$;let G=null,W=!1,vt=!1;if(M){let yt=Lt.get(M);if(yt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,yt.__webglFramebuffer),rt.copy(M.viewport),At.copy(M.scissor),ct=M.scissorTest,pt.viewport(rt),pt.scissor(At),pt.setScissorTest(ct),Q=-1;return}else if(yt.__webglFramebuffer===void 0)Ft.setupRenderTarget(M);else if(yt.__hasExternalTextures)Ft.rebindTextures(M,Lt.get(M.texture).__webglTexture,Lt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Wt=M.depthTexture;if(yt.__boundDepthTexture!==Wt){if(Wt!==null&&Lt.has(Wt)&&(M.width!==Wt.image.width||M.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(M)}}let Tt=M.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);let It=Lt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(It[D])?G=It[D][$]:G=It[D],W=!0):M.samples>0&&Ft.useMultisampledRTT(M)===!1?G=Lt.get(M).__webglMultisampledFramebuffer:Array.isArray(It)?G=It[$]:G=It,rt.copy(M.viewport),At.copy(M.scissor),ct=M.scissorTest}else rt.copy(Et).multiplyScalar(it).floor(),At.copy(Qt).multiplyScalar(it).floor(),ct=Ht;if($!==0&&(G=X),pt.bindFramebuffer(U.FRAMEBUFFER,G)&&pt.drawBuffers(M,G),pt.viewport(rt),pt.scissor(At),pt.setScissorTest(ct),W){let yt=Lt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,yt.__webglTexture,$)}else if(vt){let yt=D;for(let Tt=0;Tt<M.textures.length;Tt++){let It=Lt.get(M.textures[Tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Tt,It.__webglTexture,$,yt)}}else if(M!==null&&$!==0){let yt=Lt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,$)}Q=-1};function vh(M){let D=Lt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=ce.textureFormatReadable(M.format),D.__typeReadable=ce.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,$,G,W,vt,Ct,yt=0){if(!(M&&M.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){pt.bindFramebuffer(U.FRAMEBUFFER,Tt);try{let It=M.textures[yt],Wt=It.format,jt=It.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let Rt=vh(It);if(Rt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-G&&$>=0&&$<=M.height-W&&U.readPixels(D,$,G,W,ft.convert(Wt),ft.convert(jt),vt)}finally{let It=lt!==null?Lt.get(lt).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(M,D,$,G,W,vt,Ct,yt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(D>=0&&D<=M.width-G&&$>=0&&$<=M.height-W){pt.bindFramebuffer(U.FRAMEBUFFER,Tt);let It=M.textures[yt],Wt=It.format,jt=It.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let Rt=vh(It);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),U.readPixels(D,$,G,W,ft.convert(Wt),ft.convert(jt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ne=lt!==null?Lt.get(lt).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Ne);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wu(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(te),U.deleteSync(_e),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,$=0){let G=Math.pow(2,-$),W=Math.floor(M.image.width*G),vt=Math.floor(M.image.height*G),Ct=D!==null?D.x:0,yt=D!==null?D.y:0;Ft.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Ct,yt,W,vt),pt.unbindTexture()},this.copyTextureToTexture=function(M,D,$=null,G=null,W=0,vt=0){let Ct,yt,Tt,It,Wt,jt,Rt,te,Ne,_e=M.isCompressedTexture?M.mipmaps[vt]:M.image;if($!==null)Ct=$.max.x-$.min.x,yt=$.max.y-$.min.y,Tt=$.isBox3?$.max.z-$.min.z:1,It=$.min.x,Wt=$.min.y,jt=$.isBox3?$.min.z:0;else{let se=Math.pow(2,-W);Ct=Math.floor(_e.width*se),yt=Math.floor(_e.height*se),M.isDataArrayTexture?Tt=_e.depth:M.isData3DTexture?Tt=Math.floor(_e.depth*se):Tt=1,It=0,Wt=0,jt=0}G!==null?(Rt=G.x,te=G.y,Ne=G.z):(Rt=0,te=0,Ne=0);let xe=ft.convert(D.format),je=ft.convert(D.type),Pt;D.isData3DTexture?(Ft.setTexture3D(D,0),Pt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ft.setTexture2DArray(D,0),Pt=U.TEXTURE_2D_ARRAY):(Ft.setTexture2D(D,0),Pt=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let ln=pt.getParameter(U.UNPACK_ROW_LENGTH),oe=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),$i=pt.getParameter(U.UNPACK_SKIP_PIXELS),tn=pt.getParameter(U.UNPACK_SKIP_ROWS),Qr=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,It),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);let Ei=M.isDataArrayTexture||M.isData3DTexture,Zi=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let se=Lt.get(M),Je=Lt.get(D),Un=Lt.get(se.__renderTarget),Re=Lt.get(Je.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,Un.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ye=0;Ye<Tt;Ye++)Ei&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(M).__webglTexture,W,jt+Ye),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(D).__webglTexture,vt,Ne+Ye)),U.blitFramebuffer(It,Wt,It+Ct,Wt+yt,Rt,te,Rt+Ct,te+yt,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Lt.has(M)){let se=Lt.get(M),Je=Lt.get(D);pt.bindFramebuffer(U.READ_FRAMEBUFFER,L),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Z);for(let Un=0;Un<Tt;Un++)Ei?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.__webglTexture,W,jt+Un):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,se.__webglTexture,W),Zi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.__webglTexture,vt,Ne+Un):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Je.__webglTexture,vt),W!==0?U.blitFramebuffer(It,Wt,It+Ct,Wt+yt,Rt,te,Rt+Ct,te+yt,U.COLOR_BUFFER_BIT,U.NEAREST):Zi?U.copyTexSubImage3D(Pt,vt,Rt,te,Ne+Un,It,Wt,Ct,yt):U.copyTexSubImage2D(Pt,vt,Rt,te,It,Wt,Ct,yt);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Zi?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Pt,vt,Rt,te,Ne,Ct,yt,Tt,xe,je,_e.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,vt,Rt,te,Ne,Ct,yt,Tt,xe,_e.data):U.texSubImage3D(Pt,vt,Rt,te,Ne,Ct,yt,Tt,xe,je,_e):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vt,Rt,te,Ct,yt,xe,je,_e.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vt,Rt,te,_e.width,_e.height,xe,_e.data):U.texSubImage2D(U.TEXTURE_2D,vt,Rt,te,Ct,yt,xe,je,_e);pt.pixelStorei(U.UNPACK_ROW_LENGTH,ln),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,$i),pt.pixelStorei(U.UNPACK_SKIP_ROWS,tn),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,Qr),vt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Pt),pt.unbindTexture()},this.initRenderTarget=function(M){Lt.get(M).__webglFramebuffer===void 0&&Ft.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ft.setTextureCube(M,0):M.isData3DTexture?Ft.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ft.setTexture2DArray(M,0):Ft.setTexture2D(M,0),pt.unbindTexture()},this.resetState=function(){j=0,q=0,lt=null,pt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var fn=.1,Dx=960*.5,Nx=600*.5;function ve(s){return(s-Dx)*fn}function Ze(s){return(Nx-s)*fn}function on(s,t,e){return s<t?t:s>e?e:s}function Xi(s){if(!s)return new Vt("#1b6e84");let t=String(s).match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);return t?new Vt(Number(t[1])/255,Number(t[2])/255,Number(t[3])/255):new Vt(s)}function Rd(s,t,e,n,i,r){let a=Math.min(r,n*.5,i*.5);s.beginPath(),s.moveTo(t+a,e),s.lineTo(t+n-a,e),s.quadraticCurveTo(t+n,e,t+n,e+a),s.lineTo(t+n,e+i-a),s.quadraticCurveTo(t+n,e+i,t+n-a,e+i),s.lineTo(t+a,e+i),s.quadraticCurveTo(t,e+i,t,e+i-a),s.lineTo(t,e+a),s.quadraticCurveTo(t,e,t+a,e),s.closePath()}var ol=class{constructor(t,e){if(this.canvas3d=t,this.overlayCanvas=e,this.ctx2d=e?e.getContext("2d"):null,this.supported=!1,this.animTime=0,!(!t||typeof window>"u")){try{this.renderer=new sl({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch{this.supported=!1;return}this.supported=!0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=po,this.renderer.toneMapping=Dr,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=Ge,t.addEventListener("webglcontextlost",n=>{n.preventDefault()}),this.scene=new gr,this.camera=new rn(36,960/600,1,1e3),this.camera.position.set(0,0,108),this.camera.lookAt(0,0,0),this.camX=0,this.camY=0,this.textures={rock:this._createNoiseTexture("#b5aba0","#6d6259",128,3),bamboo:this._createBambooTexture(),grass:this._createNoiseTexture("#86ba5c","#4d782d",128,2),leopardP1:this._createLeopardTexture("#f29b2e","#5a2b0d"),leopardP2:this._createLeopardTexture("#30b9e8","#145073"),pads:new Map},this.sharedGeo={box1:new ne(1,1,1),sphere1:new Ce(1,14,12),sphereLow:new Wn(1,0),cyl1:new Bt(1,1,1,10),cone6:new ze(1,1,6),capsule:new Hn(.32,.55,4,8),star:new Tr(.28,0),particle:new Wn(.25,0)},this.sharedMat={stoneDark:new Ot({color:"#47433e",roughness:.9,flatShading:!0}),stoneMid:new Ot({color:"#78726a",roughness:.85,flatShading:!0}),stoneLight:new Ot({color:"#a59f94",roughness:.8,flatShading:!0}),fruit:new Ot({color:"#e64227",emissive:"#5a1004",emissiveIntensity:.45,roughness:.25,metalness:.1}),leafFruit:new Ot({color:"#5bb83b",roughness:.65}),wood:new Ot({color:"#784824",roughness:.85}),rope:new Ot({color:"#e8d090",roughness:.7}),star:new Pe({color:"#ffe566"})},this.levelGroup=new qt,this.entityGroup=new qt,this.scene.add(this.levelGroup),this.scene.add(this.entityGroup),this.currentLevelKey="",this.biome=ai.dawn,this.sunDir=null,this.cloudMinX=-62,this.cloudMaxX=62,this.skyMat=null,this.waterSurfaceMat=null,this.waterGroup=null,this.waterfallMat=null,this.waterfallGroup=null,this.waterfallMist=null,this.clouds=[],this.torchLights=[],this.torchFlames=[],this.padSignMeshes=new Map,this.treeFruitGroups=[],this.geyserGroups=[],this.chopperMap=new Map,this.passengerMap=new Map,this.enemyMap=new Map,this.stoneMap=new Map,this.fruitMap=new Map,this.particlePool=[],this.rainLines=null,this.rainPositions=null,this._projVec=new B,this.resize()}}_createNoiseTexture(t,e,n=128,i=3){let r=document.createElement("canvas");r.width=n,r.height=n;let a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,n,n);let o=new Vt(e),l=new Vt(t),c=i;for(let d=0;d<n;d+=c)for(let u=0;u<n;u+=c){let f=Math.abs(Math.sin(u*12.9898+d*78.233)*43758.5453)%1,g=o.clone().lerp(l,f);a.fillStyle=`#${g.getHexString()}`,a.fillRect(u,d,c,c)}let h=new Oi(r);return h.wrapS=Vn,h.wrapT=Vn,h.colorSpace=Ge,h}_createBambooTexture(){let t=document.createElement("canvas");t.width=128,t.height=64;let e=t.getContext("2d");e.fillStyle="#c58f48",e.fillRect(0,0,128,64);for(let i=0;i<128;i+=16)e.fillStyle="#8e5a23",e.fillRect(i,0,2,64),e.fillStyle="#e5b76d",e.fillRect(i+3,0,3,64);e.fillStyle="#6c4016",e.fillRect(0,30,128,3);let n=new Oi(t);return n.wrapS=Vn,n.wrapT=Vn,n.colorSpace=Ge,n}_createLeopardTexture(t,e){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,128,128),i.fillStyle=e;let r=[[18,22,8,6],[52,16,7,9],[96,26,9,7],[34,52,10,7],[78,48,8,10],[112,62,7,8],[16,84,9,8],[58,88,10,7],[94,92,8,9],[32,114,7,6],[76,118,9,6],[114,110,7,7]];for(let[o,l,c,h]of r)i.beginPath(),i.ellipse(o,l,c,h,(o+l)*.05,0,Math.PI*2),i.fill();let a=new Oi(n);return a.wrapS=Vn,a.wrapT=Vn,a.colorSpace=Ge,a}_getPadTexture(t){if(this.textures.pads.has(t))return this.textures.pads.get(t);let e=document.createElement("canvas");e.width=128,e.height=128;let n=e.getContext("2d");n.fillStyle="#6b665d",n.fillRect(0,0,128,128),n.strokeStyle="#332e29",n.lineWidth=10,n.strokeRect(5,5,118,118),n.fillStyle="#25190d",n.fillRect(18,18,92,92),n.fillStyle="#ffe585",n.font='bold 74px "Trebuchet MS", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(String(t),64,68);let i=new Oi(e);return i.colorSpace=Ge,this.textures.pads.set(t,i),i}resize(){if(!this.supported||!this.canvas3d)return;let t=this.canvas3d.parentElement,e=t&&t.clientWidth>0?t.clientWidth:window.innerWidth||960,n=t&&t.clientHeight>0?t.clientHeight:window.innerHeight||600;this._lastW=e,this._lastH=n;let i=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(i),this.renderer.setSize(e,n,!1);let r=e/Math.max(1,n),a=18*Math.PI/180,o=Math.tan(a);if(r<1)this.camZ=on(27.5/o,74,88);else{let l=47.5/(o*Math.max(.5,r)),c=28.5/o;this.camZ=on(Math.min(c,l),68,92)}this.visibleHalfH=this.camZ*o,this.visibleHalfW=this.visibleHalfH*r,this.camera&&(this.camera.aspect=r,this.camera.updateProjectionMatrix()),this.overlayWidth=Math.max(1,Math.round(e)),this.overlayHeight=Math.max(1,Math.round(n)),this.overlayCanvas&&(this.overlayCanvas.width!==this.overlayWidth||this.overlayCanvas.height!==this.overlayHeight)&&(this.overlayCanvas.width=this.overlayWidth,this.overlayCanvas.height=this.overlayHeight)}_disposeGroup(t){t.traverse(e=>{if(e.geometry&&!e.userData.sharedGeo&&e.geometry.dispose(),e.material){let n=Array.isArray(e.material)?e.material:[e.material];for(let i of n)i&&!i.userData?.sharedMat&&i.dispose()}}),t.clear()}_rebuildLevel(t){this._disposeGroup(this.levelGroup),this.clouds=[],this.torchLights=[],this.torchFlames=[],this.padSignMeshes.clear(),this.treeFruitGroups=[],this.geyserGroups=[];let e=ai[t.biome]||ai.dawn;this.biome=e,this.currentLevelKey=`${t.id}:${t.biome}`;let n=t.worldWidth||960,i=n*fn,r=ve(n*.5),a=Math.max(220,i+160),o=Xi(e.skyBot);this.scene.background=o,this.scene.fog=new mr(o.getHex(),55e-5);let l=new Ar(e.skyMid,e.cliffBg,1.05);this.levelGroup.add(l);let c=new Os(e.sunColor,1.85);c.position.set(28,36,42),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.camera.left=-56,c.shadow.camera.right=56,c.shadow.camera.top=36,c.shadow.camera.bottom=-36,c.shadow.camera.near=5,c.shadow.camera.far=140,c.shadow.bias=-8e-4,this.sunDir=c,this.levelGroup.add(c),this.levelGroup.add(c.target);let h=new Os("#6ee7f5",.45);h.position.set(-22,-26,28),this.levelGroup.add(h),this.skyMat=new xn({uniforms:{uTop:{value:Xi(e.skyTop)},uMid:{value:Xi(e.skyMid)},uBot:{value:Xi(e.skyBot)},uSun:{value:Xi(e.sunColor)},uFlash:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uBot;
        uniform vec3 uSun;
        uniform float uFlash;
        varying vec2 vUv;
        void main() {
          vec3 col = vUv.y > 0.55
            ? mix(uMid, uTop, (vUv.y - 0.55) / 0.45)
            : mix(uBot, uMid, vUv.y / 0.55);
          float d = distance(vUv, vec2(0.75, 0.77));
          float halo = smoothstep(0.28, 0.04, d);
          col = mix(col, uSun, halo * 0.42);
          col = mix(col, vec3(0.95, 0.98, 1.0), clamp(uFlash, 0.0, 0.85));
          gl_FragColor = vec4(col, 1.0);
        }
      `,depthWrite:!1});let d=new K(new ti(Math.max(820,i+600),640),this.skyMat);d.position.set(r,0,-110),this.levelGroup.add(d);let u=new qt;u.position.set(34,24,-68);let f=new K(new Ce(5.8,18,14),new Pe({color:e.sunColor,fog:!1})),g=new K(new Us(5.9,10.5,24),new Pe({color:e.sunColor,transparent:!0,opacity:.28,blending:kr,depthWrite:!1,fog:!1}));u.add(f,g),this.levelGroup.add(u);let _=new Ot({color:"#fff8ea",emissive:e.skyMid,emissiveIntensity:.25,roughness:.9,transparent:!0,opacity:.86});this.cloudMinX=ve(0)-20,this.cloudMaxX=ve(n)+20;let p=this.cloudMaxX-this.cloudMinX,m=Math.max(6,Math.round(i/16));for(let ct=0;ct<m;ct++){let H=new qt,st=.75+ct%3*.28,ht=[[0,0,0,2.2],[-2,-.35,.3,1.55],[2.1,-.25,-.2,1.65],[.8,.75,.1,1.45]];for(let[_t,it,St,Nt]of ht){let Et=new K(new Wn(Nt*st,1),_);Et.position.set(_t*st,it*st,St*st),H.add(Et)}H.position.set(this.cloudMinX+ct/m*p,14+ct%3*4.5,-24-ct%3*6),H.userData.speed=.65+ct%4*.22,H.userData.baseY=H.position.y,this.clouds.push(H),this.levelGroup.add(H)}let y=new Ot({color:e.mountFar,roughness:.95,flatShading:!0}),w=new Ot({color:e.mountMid,roughness:.92,flatShading:!0}),S=[[-42,-2,22,34,6],[-20,4,24,40,7],[4,2,26,44,6],[27,-1,21,36,5],[44,1,20,34,6]],A=[[-36,-6,17,26,6],[-10,-4,19,30,6],[15,-5,18,28,7],[38,-7,17,25,5]];for(let ct=0;ct<i;ct+=96){for(let[H,st,ht,_t,it]of S){let St=new K(new ze(ht,_t,it),y);St.position.set(H+ct,st-10,-56),this.levelGroup.add(St)}for(let[H,st,ht,_t,it]of A){let St=new K(new ze(ht,_t,it),w);St.position.set(H+ct,st-12,-32),St.receiveShadow=!0,this.levelGroup.add(St)}}if(t.biome==="volcano"||t.biome==="deluge"){let ct=new K(new ze(12,22,7,1,!0),new Ot({color:e.cliffBg,roughness:.92,flatShading:!0}));ct.position.set(22,-7,-38);let H=new K(new Bt(3.4,2.2,1.2,10),new Pe({color:"#ff6d1f"}));H.position.set(22,3.8,-38),this.levelGroup.add(ct,H)}let E=new Ot({color:e.cliffBg,map:this.textures.rock,roughness:.92,flatShading:!0}),x=ve(0)-2.2,b=ve(n)+2.2;for(let[ct,H]of[[-1,x],[1,b]])for(let st=0;st<6;st++){let ht=-25+st*10.5,_t=4.2+st*7%3*.65,it=new K(new Wn(_t,0),E);it.scale.set(.95,1.9,1.8),it.position.set(H,ht,-1.5+st%2*1.2),it.rotation.set(st*.3,st*.6,ct*.15),it.receiveShadow=!0,this.levelGroup.add(it)}let I=new qt;I.position.set(17,2,-20),this.waterfallMat=new xn({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float flow = fract(vUv.y * 5.0 + uTime * 1.8);
          float streak = sin(vUv.x * 24.0 + uTime * 3.0) * 0.5 + 0.5;
          float foam = smoothstep(0.55, 0.95, flow * 0.7 + streak * 0.45);
          vec3 col = mix(vec3(0.45, 0.88, 0.96), vec3(0.93, 0.99, 1.0), foam);
          float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          gl_FragColor = vec4(col, edge * (0.58 + foam * 0.32));
        }
      `});let R=new K(new ti(3.8,48),this.waterfallMat);I.add(R),this.waterfallMist=new K(new Bt(3.2,4.4,1.2,12),new Pe({color:"#e6fcff",transparent:!0,opacity:.42,depthWrite:!1})),I.add(this.waterfallMist),this.waterfallGroup=I,this.levelGroup.add(I);let N=new Ot({color:e.rockTop,map:this.textures.grass,roughness:.82}),F=new Ot({color:e.rockFace,map:this.textures.rock,roughness:.9,flatShading:!0}),X=new Ot({color:e.rockDeep,roughness:.94,flatShading:!0}),L=new Ot({color:"#d89d54",map:this.textures.bamboo,roughness:.72});for(let ct of t.platforms){let H=ve(ct.x+ct.w*.5),st=Ze(ct.y),ht=ct.w*fn,_t=ct.h*fn,it=new qt;it.position.set(H,st,0);let St=new K(new ne(ht+.3,.52,6.4),N);St.position.set(0,-.26,0),St.castShadow=!0,St.receiveShadow=!0,it.add(St);let Nt=new K(new ne(ht,_t,5.8),F);Nt.position.set(0,-.52-_t*.5,0),Nt.castShadow=!0,Nt.receiveShadow=!0,it.add(Nt);let Et=Math.max(2,Math.floor(ht/4.5));for(let Te=0;Te<Et;Te++){let fe=-ht*.34+(Et>1?Te/(Et-1)*ht*.68:0),Ie=1.6+Te%2*.4,pe=new K(new ze(Ie,2.2,5),X);pe.rotation.x=Math.PI,pe.position.set(fe,-_t-1.3,(Te%2-.5)*1.2),it.add(pe)}let Qt=Math.max(4,ht-7.5),Ht=new K(new ne(Qt,.14,3.6),L);if(Ht.position.set(.5,.05,0),Ht.receiveShadow=!0,it.add(Ht),ct.hasCave){let Te=ve(ct.x+36)-H,fe=new qt;fe.position.set(Te,0,-1.35);let Ie=new K(new ne(3.4,3.3,2.6),this.sharedMat.stoneDark);Ie.position.set(0,1.65,0),Ie.castShadow=!0;let pe=new K(new Wn(2.15,0),this.sharedMat.stoneMid);pe.scale.set(1,.72,.85),pe.position.set(0,3.2,0),pe.castShadow=!0;let We=new K(new ne(2.1,2.55,.35),new Pe({color:"#100a06"}));We.position.set(0,1.28,1.22);let U=new K(new Ce(.45,8,8),new Pe({color:"#ff6e24"}));U.position.set(0,.4,1.05),fe.add(Ie,pe,We,U),it.add(fe);let Le=new qt;Le.position.set(Te+2.45,0,-.35);let le=new K(new Bt(.11,.14,1.65,6),this.sharedMat.wood);le.position.y=.82;let ce=new K(new Bt(.24,.14,.25,6),this.sharedMat.stoneDark);ce.position.y=1.68;let pt=new Pe({color:"#ffaa2b"}),ye=new K(new ze(.28,.72,6),pt);if(ye.position.y=2.08,ye.userData.phase=ct.padId*1.9,Le.add(le,ce,ye),this.torchFlames.push(ye),this.torchLights.length<4){let Lt=new Pr("#ff9a36",4.8,18,1.6);Lt.position.set(0,2.25,.8),Lt.userData.phase=ct.padId*1.9,Le.add(Lt),this.torchLights.push(Lt)}it.add(Le)}let Xt=ve(ct.x+ct.w-28)-H,Se=new qt;Se.position.set(Xt,0,-.75);let ge=new K(new ne(.28,1.4,.28),this.sharedMat.wood);ge.position.y=.7;let De=new Ot({map:this._getPadTexture(ct.padId),roughness:.65,emissive:new Vt("#f0b143"),emissiveIntensity:0}),ae=new K(new ne(1.8,1.8,.34),De);ae.position.y=2.15,ae.castShadow=!0,Se.add(ge,ae),this.padSignMeshes.set(ct.padId,ae),it.add(Se),this.levelGroup.add(it)}for(let ct of t.obstacles||[]){let H=ve(ct.x+ct.w*.5),st=Ze(ct.y+ct.h*.5),ht=ct.w*fn,_t=ct.h*fn,it=new qt;it.position.set(H,st,0);let St=new K(new ne(ht*.92,_t*.88,5.2),F);St.castShadow=!0,St.receiveShadow=!0;let Nt=new K(new ne(ht+.25,.45,5.6),N);Nt.position.y=_t*.46;let Et=new K(new ze(ht*.34,1.8,5),X);Et.rotation.x=Math.PI,Et.position.y=-_t*.55,it.add(St,Nt,Et),this.levelGroup.add(it)}let Z=new Ot({color:e.foliage,roughness:.8,flatShading:!0});for(let ct of t.trees||[]){let H=new qt;H.position.set(ve(ct.x),Ze(ct.y),-.9);let st=new K(new Bt(.32,.52,5.8,7),this.sharedMat.wood);st.position.y=2.9,st.castShadow=!0,H.add(st);let ht=[[0,6.2,0,2.25],[-1.6,5.5,.4,1.55],[1.65,5.6,-.25,1.6],[.15,7.1,.2,1.45]];for(let[St,Nt,Et,Qt]of ht){let Ht=new K(new Wn(Qt,1),Z);Ht.position.set(St,Nt,Et),Ht.castShadow=!0,H.add(Ht)}let _t=[],it=[[-1.1,4.9,1.35],[1.05,5.1,1.3],[0,4.5,1.65],[.45,5.6,1.5]];for(let St=0;St<4;St++){let Nt=new K(this.sharedGeo.sphere1,this.sharedMat.fruit);Nt.userData.sharedGeo=!0,Nt.userData.sharedMat=!0,Nt.scale.setScalar(.38),Nt.position.set(it[St][0],it[St][1],it[St][2]),H.add(Nt),_t.push(Nt)}this.treeFruitGroups.push({tree:ct,fruitMeshes:_t}),this.levelGroup.add(H)}for(let ct of t.stonePiles||[]){let H=new qt;H.position.set(ve(ct.x),Ze(ct.y),.7);let st=[[-.55,.38,.2,.55],[.45,.35,-.1,.5],[0,.82,.05,.48],[.95,.25,.25,.38]];for(let[ht,_t,it,St]of st){let Nt=new K(this.sharedGeo.sphereLow,this.sharedMat.stoneMid);Nt.userData.sharedGeo=!0,Nt.userData.sharedMat=!0,Nt.scale.setScalar(St),Nt.position.set(ht,_t,it),Nt.castShadow=!0,H.add(Nt)}this.levelGroup.add(H)}for(let ct of t.geysers||[]){let H=ve(ct.x),st=Ze(ct.y),ht=new qt;ht.position.set(H,st,-.2);let _t=new K(new Bt(1.4,2.2,1,10),this.sharedMat.stoneDark);_t.position.y=.5,ht.add(_t);let it=new Pe({color:"#ebfcff",transparent:!0,opacity:0,depthWrite:!1}),St=new K(new Bt(ct.width*fn*.42,.9,ct.height*fn,12,1,!0),it);St.position.y=ct.height*fn*.5,ht.add(St);let Nt=[];for(let Et=0;Et<6;Et++){let Qt=new Pe({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),Ht=new K(this.sharedGeo.sphereLow,Qt);Ht.userData.sharedGeo=!0,Ux(ht,Ht),Nt.push(Ht)}this.geyserGroups.push({source:ct,group:ht,column:St,columnMat:it,puffs:Nt,maxH:ct.height*fn}),this.levelGroup.add(ht)}let j=new qt,q=Xi(e.waterTop),lt=Xi(e.waterBot),Q=Xi(e.foam);this.waterSurfaceMat=new xn({uniforms:{uTime:{value:0},uWaterTop:{value:q},uWaterBot:{value:lt},uFoam:{value:Q}},transparent:!0,side:dn,vertexShader:`
        uniform float uTime;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float w1 = sin(pos.x * 0.38 + uTime * 2.4) * 0.35;
          float w2 = cos(pos.x * 0.72 - uTime * 3.1 + pos.y * 0.25) * 0.20;
          pos.z += w1 + w2;
          vWave = w1 + w2;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uWaterTop;
        uniform vec3 uWaterBot;
        uniform vec3 uFoam;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          float depthFade = clamp(vUv.y, 0.0, 1.0);
          vec3 base = mix(uWaterBot, uWaterTop, depthFade * 0.85 + 0.15);
          float crest = smoothstep(0.18, 0.48, vWave);
          float frontFoam = smoothstep(0.06, 0.0, vUv.y);
          vec3 col = mix(base, uFoam, max(crest * 0.45, frontFoam * 0.88));
          gl_FragColor = vec4(col, 0.84);
        }
      `});let nt=new K(new ti(a,26,Math.max(56,Math.round(a*.3)),10),this.waterSurfaceMat);nt.rotation.x=-Math.PI*.5,nt.position.set(r,0,-2);let rt=new K(new ti(a,120),new Pe({color:lt,transparent:!0,opacity:.78,depthWrite:!1}));rt.position.set(r,-60,8.8);let At=new K(new ne(a,.32,.5),new Pe({color:Q,transparent:!0,opacity:.85}));At.position.set(r,.08,8.85),j.add(nt,rt,At),this.waterGroup=j,this.levelGroup.add(j)}_buildChopperMesh(t){let e=new qt,n=new qt;n.scale.setScalar(1.16),e.add(n);let i=t===0?"#e63928":"#24d16c",r=new Ot({color:"#dfa960",map:this.textures.bamboo,roughness:.62}),a=new Ot({color:"#a86a2e",roughness:.78}),o=new Ot({color:"#4e2c14",roughness:.88}),l=new Ot({color:"#2b180a",roughness:.95}),c=new Ot({color:"#ebb962",roughness:.55}),h=new Ot({map:t===0?this.textures.leopardP1:this.textures.leopardP2,roughness:.76}),d=new Ot({color:"#ebb78a",roughness:.72}),u=new Ot({color:"#361c0e",roughness:.9}),f=new Ot({color:i,roughness:.55}),g=new Ot({color:"#f5c542",roughness:.45}),_=new Ot({color:"#5cc43e",roughness:.55}),p=new Ot({color:"#9ae854",roughness:.5}),m=new Ot({color:"#ffffff",roughness:.35}),y=new Ot({color:"#140b05",roughness:.5}),w=new qt;for(let z of[-.88,.88]){let V=new K(new Bt(.11,.11,3.25,8),a);V.rotation.z=Math.PI*.5,V.position.set(.05,-1.33,z),V.castShadow=!0;let ot=new K(new Bt(.08,.11,.78,8),a);ot.rotation.z=-.95,ot.position.set(1.88,-1.11,z),ot.castShadow=!0;let P=new K(new Bt(.08,.11,.45,8),a);P.rotation.z=1.05,P.position.set(-1.68,-1.22,z);let tt=new K(new Bt(.07,.08,.75,6),o);tt.position.set(.82,-1.04,z*.9),tt.rotation.z=-.32,tt.rotation.x=z>0?.22:-.22;let J=new K(new Bt(.07,.08,.75,6),o);J.position.set(-.78,-1.04,z*.9),J.rotation.z=.28,J.rotation.x=z>0?.22:-.22,w.add(V,ot,P,tt,J)}for(let z of[-.78,.82]){let V=new K(new Bt(.06,.06,1.82,6),o);V.rotation.x=Math.PI*.5,V.position.set(z,-1.32,0),w.add(V)}n.add(w);let S=new K(new ne(2.35,.15,1.46),r);S.position.set(.05,-.8,0),S.castShadow=!0;for(let z of[-.75,.75]){let V=new K(new Bt(.11,.11,2.55,8),r);V.rotation.z=Math.PI*.5,V.position.set(.08,-.78,z),V.castShadow=!0;let ot=new K(new Bt(.075,.085,1.15,8),r);ot.position.set(1.26,-.26,z*.82),ot.rotation.z=-.18;let P=new K(new Bt(.07,.08,1.56,8),r);P.position.set(.62,.8,z*.68),P.rotation.z=.76;let tt=new K(new Bt(.105,.105,.16,8),l);tt.position.set(1.18,.28,z*.8),n.add(V,ot,P,tt)}let A=new K(new Bt(.1,.1,1.56,8),o);A.rotation.x=Math.PI*.5,A.position.set(1.36,-.78,0);let E=new K(new Bt(.065,.065,1.18,8),o);E.rotation.x=Math.PI*.5,E.position.set(.95,.02,0);let x=new K(new Bt(.065,.08,.82,6),r);x.position.set(1.06,-.38,0),x.rotation.z=.25;let b=new K(new ne(.86,.18,1.24),a);b.position.set(-.74,-.6,0);let I=new K(new Bt(.065,.065,1.28,8),r);I.rotation.x=Math.PI*.5,I.position.set(-1.12,-.18,0),n.add(S,A,E,x,b,I);let R=new K(new Bt(.14,.19,2.32,8),r);R.position.set(0,.36,0),R.castShadow=!0;let N=new K(new Bt(.19,.19,.18,8),l);N.position.set(0,-.58,0);let F=new K(new Bt(.32,.24,.34,10),o);F.position.set(0,1.38,0);let X=new K(new Bt(.045,.045,2.08,6),l);X.position.set(.41,.42,.26),X.rotation.z=-.38,n.add(R,N,F,X);let L=new qt;L.position.set(.76,-.54,0);let Z=new K(new Fs(.38,.065,6,14),c),j=new K(new Bt(.09,.09,1.06,8),o);j.rotation.x=Math.PI*.5,L.add(Z,j);for(let z=0;z<4;z++){let V=new K(new ne(.7,.07,.07),a);V.rotation.z=z*Math.PI/4,L.add(V)}for(let[z,V]of[[.52,1],[-.52,-1]]){let ot=new K(new ne(.38,.08,.08),o);ot.position.set(V*.18,0,z);let P=new K(new ne(.24,.08,.18),c);P.position.set(V*.36,0,z+V*.04),L.add(ot,P)}n.add(L);let q=new K(new Bt(.07,.1,2.38,8),r);q.rotation.z=Math.PI*.5-.16,q.position.set(-1.95,.02,0),q.castShadow=!0;let lt=new K(new Bt(.065,.095,2.36,8),r);lt.rotation.z=Math.PI*.5+.14,lt.position.set(-1.95,-.4,0);for(let[z,V]of[[-1.35,.72],[-2.05,.46],[-2.68,.28]]){let ot=new K(new Bt(.045,.045,V,6),o);ot.position.set(z,-.19,0),n.add(ot)}let Q=new K(new ne(.78,1.02,.14),f);Q.position.set(-3.04,.28,0),Q.rotation.z=.26;let nt=new K(new ne(.62,.22,.16),g);nt.position.set(-3.16,.78,0),nt.rotation.z=.26;let rt=new qt;rt.position.set(-3.08,.18,.26);let At=new K(new Bt(.11,.11,.16,8),o);At.rotation.x=Math.PI*.5;let ct=new K(new ne(.16,1.05,.06),p),H=new K(new ne(1.05,.16,.06),p);rt.add(At,ct,H),n.add(q,lt,Q,nt,rt);let st=new qt;st.position.set(.24,-.22,0);let ht=new K(new Bt(.38,.45,.86,10),h);ht.position.set(0,.06,0),ht.castShadow=!0;let _t=new qt;_t.position.set(.06,.74,0);let it=new K(new Ce(.44,14,12),d);it.castShadow=!0;let St=new K(new Ce(.16,10,8),d);St.scale.set(1.25,.95,.9),St.position.set(.43,-.02,0);let Nt=new K(new Ce(.34,10,8),u);Nt.scale.set(.95,.72,.95),Nt.position.set(.12,-.22,0);for(let z of[-.18,.18]){let V=new K(new Ce(.11,8,8),m);V.position.set(.34,.14,z);let ot=new K(new Ce(.055,6,6),y);ot.position.set(.43,.14,z),_t.add(V,ot)}let Et=new K(new Ce(.45,10,8,0,Math.PI*2,0,Math.PI*.54),u);Et.position.set(-.05,.06,0);for(let[z,V,ot,P,tt]of[[-.36,.36,0,0,.95],[-.22,.46,.18,.3,.5],[-.22,.46,-.18,-.3,.5]]){let J=new K(new ze(.16,.42,5),u);J.position.set(z,V,ot),J.rotation.set(P,0,tt),_t.add(J)}let Qt=new K(new Bt(.455,.455,.17,14),f);Qt.position.set(0,.18,0);let Ht=new qt;Ht.position.set(-.42,.18,0);let Xt=new K(new ne(.55,.12,.08),f);Xt.position.set(-.26,.05,.06),Xt.rotation.z=.22;let Se=new K(new ne(.48,.1,.08),f);Se.position.set(-.22,-.06,-.06),Se.rotation.z=-.18,Ht.add(Xt,Se),_t.add(it,St,Nt,Et,Qt,Ht);for(let z of[-.46,.46]){let V=new K(new Hn(.095,.48,4,6),d);V.position.set(.36,.2,z),V.rotation.z=-1.18,st.add(V)}let ge=new qt;ge.position.set(.28,-.28,.34);let De=new K(new Hn(.11,.38,4,6),d);De.position.set(.14,-.14,0),De.rotation.z=.65;let ae=new K(new ne(.26,.12,.18),d);ae.position.set(.32,-.28,0),ge.add(De,ae);let Te=new qt;Te.position.set(.28,-.28,-.34);let fe=new K(new Hn(.11,.38,4,6),d);fe.position.set(.14,-.14,0),fe.rotation.z=.65;let Ie=new K(new ne(.26,.12,.18),d);Ie.position.set(.32,-.28,0),Te.add(fe,Ie),st.add(ht,_t,ge,Te),n.add(st);let pe=new qt;pe.position.set(-.76,-.2,0);let We=new Ot({color:"#e67e22",roughness:.72}),U=new Ot({color:"#3d2415",roughness:.88}),Le=new K(new Bt(.32,.38,.72,8),We);Le.position.y=.08,Le.castShadow=!0;let le=new K(new Ce(.36,10,8),d);le.position.y=.66;let ce=new K(new Ce(.37,10,8,0,Math.PI*2,0,Math.PI*.56),U);ce.position.set(-.04,.71,0);for(let z of[-.42,.42]){let V=new K(new Hn(.08,.36,4,6),d);V.position.set(0,.35,z),V.rotation.x=z>0?2.4:-2.4,pe.add(V)}pe.add(Le,le,ce),pe.visible=!1,n.add(pe);let pt=new qt;pt.position.set(0,1.62,0);let ye=new K(new Bt(.26,.3,.28,8),g),Lt=new K(new Bt(.07,.07,6.2,6),o);Lt.rotation.z=Math.PI*.5;let Ft=new K(new ne(5.9,.08,.62),_);Ft.rotation.x=.22,Ft.castShadow=!0;let C=new K(new ne(.62,.08,5.9),p);C.rotation.z=-.22,C.castShadow=!0;let v=new Pe({color:"#dcf5b8",transparent:!0,opacity:.18,side:dn,depthWrite:!1}),O=new K(new Us(.45,3.05,28),v);O.rotation.x=-Math.PI*.5,pt.add(ye,Lt,Ft,C,O),n.add(pt);let at=new K(this.sharedGeo.sphereLow,this.sharedMat.stoneMid);at.userData.sharedGeo=!0,at.userData.sharedMat=!0,at.scale.setScalar(.66),at.position.set(.1,-1.78,0),at.visible=!1,n.add(at);let et=new qt;et.position.set(0,-1.45,0);let dt=new K(new Bt(.06,.06,1,6),this.sharedMat.rope);dt.position.y=-.5;let mt=new K(new Fs(.24,.07,6,12),this.sharedMat.wood);return mt.position.y=-1,et.add(dt,mt),et.visible=!1,e.add(et),this.entityGroup.add(e),{root:e,yawPivot:n,yawAngle:.16,skidGroup:w,crankGroup:L,tailRotorHub:rt,bandanaTail:Ht,rotorHub:pt,blurMat:v,legL:ge,legR:Te,seatSlot:pe,seatMat:We,seatHairMat:U,stoneMesh:at,ropeGroup:et,ropeLine:dt,ropeHook:mt}}_buildPassengerMesh(t){let e=tr[t]||tr.normal,n=new qt,i=e.size||1;n.scale.setScalar(i);let r=new Ot({color:e.color,roughness:.72}),a=new Ot({color:e.hair,roughness:.88}),o=new Ot({color:"#ebbd94",roughness:.75}),l=t==="heavy"?.56:.42,c=new K(new Bt(l*.85,l,1.15,8),r);c.position.y=.85,c.castShadow=!0;let h=new K(new Ce(.45,10,8),o);h.position.y=1.72,h.castShadow=!0;let d=new K(new Ce(.47,10,8,0,Math.PI*2,0,Math.PI*.58),a);d.position.set(-.04,1.78,0);let u=new K(new Hn(.1,.52,4,6),o);u.position.set(-l-.14,1.15,0);let f=new K(new Hn(.1,.52,4,6),o);if(f.position.set(l+.14,1.15,0),n.add(c,h,d,u,f),t==="elder"){let g=new K(new Bt(.06,.06,1.85,6),this.sharedMat.wood);g.position.set(.58,.92,.22),n.add(g)}else if(t==="heavy"){let g=new K(new Bt(l*.97,l*.97,.2,8),new Ot({color:"#f0c965",roughness:.4}));g.position.y=.75,n.add(g)}return this.entityGroup.add(n),{root:n,armL:u,armR:f}}_buildEnemyMesh(t){let e=new qt,n=[],i=new qt;for(let w=0;w<3;w++){let S=new K(this.sharedGeo.star,this.sharedMat.star);S.userData.sharedGeo=!0,S.userData.sharedMat=!0,i.add(S),n.push(S)}if(i.visible=!1,t.type==="pterodactyl"){let w=new Ot({color:"#8c4c74",roughness:.72,flatShading:!0}),S=new Ot({color:"#b56b96",roughness:.7,side:dn}),A=new Ot({color:"#f0b143",roughness:.5}),E=new K(new ze(.65,2.6,6),w);E.rotation.z=-Math.PI*.5,E.castShadow=!0;let x=new K(new Ce(.55,8,8),w);x.position.set(1.35,.35,0);let b=new K(new ze(.32,1.5,5),w);b.rotation.z=1.15,b.position.set(.85,.85,0);let I=new K(new ze(.32,1.65,5),A);I.rotation.z=-Math.PI*.5,I.position.set(2.35,.22,0);let R=new qt;R.position.set(0,.25,.45);let N=new K(new ne(1.7,.12,2.7),S);N.position.set(-.2,0,1.35),N.castShadow=!0,R.add(N);let F=new qt;F.position.set(0,.25,-.45);let X=new K(new ne(1.7,.12,2.7),S);return X.position.set(-.2,0,-1.35),X.castShadow=!0,F.add(X),i.position.set(0,1.7,0),e.add(E,x,b,I,R,F,i),this.entityGroup.add(e),{root:e,kind:"pterodactyl",wingL:R,wingR:F,stunGroup:i,stunStars:n}}if(t.type==="triceratops"){let w=new Ot({color:"#5d8a49",roughness:.8,flatShading:!0}),S=new Ot({color:"#f5eedc",roughness:.45}),A=new K(new Bt(.95,1,2.6,8),w);A.rotation.z=Math.PI*.5,A.position.set(-.1,1.2,0),A.castShadow=!0;let E=new qt;E.position.set(1.45,1.28,0);let x=new K(new ne(1.25,.95,1.1),w);x.position.set(.35,-.1,0),x.castShadow=!0;let b=new K(new Bt(1.1,1,.28,7),w);b.rotation.z=Math.PI*.38,b.position.set(-.22,.42,0),b.castShadow=!0;let I=new K(new ze(.14,1.05,6),S);I.rotation.z=-1.25,I.position.set(.9,.35,.34);let R=new K(new ze(.14,1.05,6),S);R.rotation.z=-1.25,R.position.set(.9,.35,-.34);let N=new K(new ze(.12,.55,6),S);N.rotation.z=-.7,N.position.set(1.05,-.05,0),E.add(x,b,I,R,N);let F=[];for(let[L,Z]of[[-.85,.62],[-.85,-.62],[.75,.62],[.75,-.62]]){let j=new K(new Bt(.24,.22,.95,6),w);j.position.set(L,.48,Z),e.add(j),F.push(j)}let X=new K(new ze(.45,1.4,6),w);return X.rotation.z=1.25,X.position.set(-1.8,1.05,0),i.position.set(0,2.7,0),e.add(A,E,X,i),this.entityGroup.add(e),{root:e,kind:"triceratops",bodyMat:w,headGroup:E,legs:F,stunGroup:i,stunStars:n}}let r=new Ot({color:"#6f9442",roughness:.75,flatShading:!0}),a=new Ot({color:"#8cb852",roughness:.65}),o=new Pe({color:"#ffffff"}),l=new Pe({color:"#1b110a"}),c=new K(new Wn(1.9,1),r);c.scale.set(1.3,1.05,1),c.castShadow=!0;let h=new K(new Ce(.85,10,8),a);h.position.set(.6,-.35,1.15);let d=new K(new Ce(.85,10,8),a);d.position.set(.6,-.35,-1.15);let u=new K(new Ce(.36,8,8),o);u.position.set(.55,1.05,.72);let f=new K(new Ce(.18,6,6),l);f.position.set(.82,1.05,.78);let g=new K(new Ce(.36,8,8),o);g.position.set(.55,1.05,-.72);let _=new K(new Ce(.18,6,6),l);_.position.set(.82,1.05,-.78);let p=new qt,m=new Pe({color:"#ccf7ff",transparent:!0,opacity:.42,side:dn,depthWrite:!1}),y=new K(new Bt(.7,3.6,Math.max(10,t.range*fn),12,1,!0),m);return y.rotation.z=-Math.PI*.5,y.position.set(Math.max(10,t.range*fn)*.5+1.8,0,0),p.add(y),p.visible=!1,e.add(c,h,d,u,f,g,_,p),this.entityGroup.add(e),{root:e,kind:"sneeze",cheekL:h,cheekR:d,cheekMat:a,blastGroup:p,blastMat:m}}_syncChopper(t,e){let n=this.chopperMap.get(t);if(n||(n=this._buildChopperMesh(t.playerIndex),this.chopperMap.set(t,n)),!t.alive){n.root.visible=!1;return}let i=t.invulnTimer>0&&Math.floor(t.invulnTimer*16)%2===0;n.root.visible=!i,n.root.position.set(ve(t.x),Ze(t.y),0);let a=(t.facing>=0?-.16:Math.PI+.16)-n.yawAngle;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;n.yawAngle+=a*Math.min(1,e*14),n.yawPivot.rotation.y=n.yawAngle,n.root.rotation.z=-t.tilt,n.rotorHub.rotation.y=t.rotorAngle,n.blurMat.opacity=on((t.rotorRpm-.35)*.48,.04,.32),n.tailRotorHub.rotation.z+=(12+t.rotorRpm*28)*e,n.crankGroup.rotation.z=-t.pedalPhase,n.bandanaTail.rotation.z=Math.sin(this.animTime*16+t.rotorAngle)*.25*(.4+t.rotorRpm),n.skidGroup.position.y=t.skidCompress*.14;let o=Math.sin(t.pedalPhase)*.48;if(n.legL.rotation.z=o,n.legR.rotation.z=-o,t.passenger?(n.seatSlot.visible=!0,n.seatMat.color.set(t.passenger.tunicColor||"#e67e22"),n.seatHairMat.color.set(t.passenger.hairColor||"#3d2415")):n.seatSlot.visible=!1,n.stoneMesh.visible=!!t.carryingStone,t.rescueRopeLen>0){let l=t.rescueRopeLen*fn;n.ropeGroup.visible=!0,n.ropeLine.scale.y=l,n.ropeLine.position.y=-l*.5,n.ropeHook.position.y=-l}else n.ropeGroup.visible=!1}_syncDynamicEntities(t,e){let n=new Set(t.choppers);for(let[h,d]of this.chopperMap.entries())n.has(h)||(this._disposeGroup(d.root),this.entityGroup.remove(d.root),this.chopperMap.delete(h));for(let h of t.choppers)this._syncChopper(h,e);let i=new Set(t.passengers);for(let[h,d]of this.passengerMap.entries())i.has(h)||(this._disposeGroup(d.root),this.entityGroup.remove(d.root),this.passengerMap.delete(h));for(let h of t.passengers){let d=this.passengerMap.get(h);d||(d=this._buildPassengerMesh(h.type),this.passengerMap.set(h,d));let u=h.state==="aboard"||h.state==="delivered"||h.state==="spawning";if(d.root.visible=!u,u)continue;let f=h.state==="swimming"?Math.sin(this.animTime*5+h.bobPhase)*.25:Math.abs(Math.sin(this.animTime*4.5+h.bobPhase))*.22,g=h.panic?Math.sin(this.animTime*28)*.14:0;d.root.position.set(ve(h.x)+g,Ze(h.y)+f,.55);let _=Math.sin(this.animTime*(h.panic?14:6)+h.bobPhase)*.65;d.armL.rotation.z=2.4+_,d.armR.rotation.z=-2.4-_}let r=new Set(t.enemies);for(let[h,d]of this.enemyMap.entries())r.has(h)||(this._disposeGroup(d.root),this.entityGroup.remove(d.root),this.enemyMap.delete(h));for(let h of t.enemies){let d=this.enemyMap.get(h);if(d||(d=this._buildEnemyMesh(h),this.enemyMap.set(h,d)),d.root.position.set(ve(h.x),Ze(h.y),h.type==="sneeze"?-.4:.2),d.kind==="pterodactyl"){d.root.rotation.y=h.dir>=0?0:Math.PI;let u=h.stunTimer>0?.25:Math.sin(h.wingPhase)*.62;d.wingL.rotation.x=u,d.wingR.rotation.x=-u,d.root.rotation.z=h.stunTimer>0?Math.sin(this.animTime*16)*.18:0}else if(d.kind==="triceratops"){d.root.rotation.y=h.dir>=0?0:Math.PI,h.agitated?(d.bodyMat.color.set("#d44d2a"),d.bodyMat.emissive.set("#661100"),d.bodyMat.emissiveIntensity=.4,d.headGroup.rotation.z=-.22):(d.bodyMat.color.set("#5d8a49"),d.bodyMat.emissiveIntensity=0,d.headGroup.rotation.z=0);let u=h.stunTimer>0?0:Math.sin(this.animTime*(h.agitated?18:10))*.45;d.legs[0].rotation.z=u,d.legs[1].rotation.z=-u,d.legs[2].rotation.z=-u,d.legs[3].rotation.z=u}else d.kind==="sneeze"&&(d.root.rotation.y=h.dir>=0?0:Math.PI,h.isInhaling?(d.cheekL.scale.setScalar(1.52),d.cheekR.scale.setScalar(1.52),d.cheekMat.color.set("#e67367")):(d.cheekL.scale.setScalar(1),d.cheekR.scale.setScalar(1),d.cheekMat.color.set("#8cb852")),d.blastGroup.visible=!!h.isSneezing,h.isSneezing&&(d.blastGroup.rotation.x+=e*10,d.blastMat.opacity=.32+Math.sin(this.animTime*24)*.14));if(d.stunGroup&&(d.stunGroup.visible=h.stunTimer>0,h.stunTimer>0))for(let u=0;u<d.stunStars.length;u++){let f=this.animTime*6+u*Math.PI*2/d.stunStars.length;d.stunStars[u].position.set(Math.cos(f)*1.1,0,Math.sin(f)*.8),d.stunStars[u].rotation.y=f}}let a=new Set(t.stones.filter(h=>h.active));for(let[h,d]of this.stoneMap.entries())a.has(h)||(this.entityGroup.remove(d),this.stoneMap.delete(h));for(let h of a){let d=this.stoneMap.get(h);d||(d=new K(this.sharedGeo.sphereLow,this.sharedMat.stoneMid),d.scale.setScalar(.68),d.castShadow=!0,this.entityGroup.add(d),this.stoneMap.set(h,d)),d.position.set(ve(h.x),Ze(h.y),.3),d.rotation.set(h.rotation,h.rotation*.6,0)}let o=new Set(t.fruits.filter(h=>h.active));for(let[h,d]of this.fruitMap.entries())o.has(h)||(this.entityGroup.remove(d),this.fruitMap.delete(h));for(let h of o){let d=this.fruitMap.get(h);d||(d=new K(this.sharedGeo.sphere1,this.sharedMat.fruit),d.scale.setScalar(.55),d.castShadow=!0,this.entityGroup.add(d),this.fruitMap.set(h,d));let u=h.landed?Math.sin(this.animTime*5+h.bob)*.16:0;d.position.set(ve(h.x),Ze(h.y)+u,.45)}for(let h of this.treeFruitGroups){let d=h.tree.fruits||0;for(let u=0;u<h.fruitMeshes.length;u++)h.fruitMeshes[u].visible=u<d}let l=Math.min(t.particles.length,120);for(;this.particlePool.length<l;){let h=new Pe({color:"#ffffff",transparent:!0,opacity:1}),d=new K(this.sharedGeo.particle,h);d.userData.sharedGeo=!0,this.entityGroup.add(d),this.particlePool.push(d)}for(let h=0;h<this.particlePool.length;h++){let d=this.particlePool[h];if(h<l){let u=t.particles[h];d.visible=!0,d.position.set(ve(u.x),Ze(u.y),.7),d.scale.setScalar(Math.max(.25,u.size*.08)),d.material.color.set(u.color||"#ffffff"),d.material.opacity=on(u.life/(u.maxLife||1),0,1)}else d.visible=!1}let c=t.rainDrops||[];if(c.length>0){if(!this.rainLines||this.rainPositions.length!==c.length*6){this.rainLines&&(this.rainLines.geometry.dispose(),this.entityGroup.remove(this.rainLines)),this.rainPositions=new Float32Array(c.length*6);let h=new Qe;h.setAttribute("position",new Dn(this.rainPositions,3)),this.rainLines=new vr(h,new Ns({color:"#bfe6ff",transparent:!0,opacity:.55})),this.entityGroup.add(this.rainLines)}this.rainLines.visible=!0;for(let h=0;h<c.length;h++){let d=c[h],u=h*6,f=ve(d.x),g=Ze(d.y);this.rainPositions[u]=f,this.rainPositions[u+1]=g,this.rainPositions[u+2]=2,this.rainPositions[u+3]=f-.35,this.rainPositions[u+4]=g-(d.len||12)*fn,this.rainPositions[u+5]=2}this.rainLines.geometry.attributes.position.needsUpdate=!0}else this.rainLines&&(this.rainLines.visible=!1)}_updateEnvironment(t,e){if(this.skyMat&&(this.skyMat.uniforms.uFlash.value=t.lightningAlpha||0),this.waterSurfaceMat&&(this.waterSurfaceMat.uniforms.uTime.value=this.animTime),this.waterGroup&&(this.waterGroup.position.y=Ze(t.waterY)),this.waterfallMat&&this.waterfallMist){this.waterfallMat.uniforms.uTime.value=this.animTime;let i=Ze(t.waterY)-this.waterfallGroup.position.y;this.waterfallMist.position.y=i,this.waterfallMist.scale.setScalar(.92+Math.sin(this.animTime*8)*.12)}for(let i of this.clouds)i.position.x+=i.userData.speed*e,i.position.x>this.cloudMaxX&&(i.position.x=this.cloudMinX),i.position.y=i.userData.baseY+Math.sin(this.animTime*.7+i.position.x*.1)*.45;for(let i of this.torchFlames){let r=.85+Math.sin(this.animTime*16+i.userData.phase)*.25;i.scale.set(.9+r*.15,r,.9+r*.15)}for(let i of this.torchLights)i.intensity=4.2+Math.sin(this.animTime*19+i.userData.phase)*1.1;let n=new Set;for(let i of t.choppers)i.alive&&i.passenger&&n.add(i.passenger.toPad);for(let[i,r]of this.padSignMeshes.entries()){let a=n.has(i);r.material.emissiveIntensity=a?.55+Math.sin(this.animTime*8)*.35:0}for(let i of this.geyserGroups){let r=i.source.power||0;i.columnMat.opacity=r*.36,i.column.scale.set(.6+r*.5,.2+r*.8,.6+r*.5);for(let a=0;a<i.puffs.length;a++){let o=i.puffs[a];if(r<=.04){o.material.opacity=0;continue}let l=(this.animTime*1.4+a/i.puffs.length)%1;o.position.set(Math.sin(l*9+a)*.85,l*i.maxH*r,Math.cos(l*7+a)*.55),o.scale.setScalar(.55+l*1.1),o.material.opacity=(1-l)*r*.55}}}_projectTo2D(t,e,n=0){let i=this.overlayWidth||960,r=this.overlayHeight||600;return this._projVec.set(ve(t),Ze(e),n),this._projVec.project(this.camera),{x:(this._projVec.x*.5+.5)*i,y:(-this._projVec.y*.5+.5)*r}}_renderOverlay2D(t){let e=this.ctx2d;if(!e)return;let n=this.overlayWidth||960,i=this.overlayHeight||600;e.clearRect(0,0,n,i);let r=new Set;for(let u of t.choppers)u.alive&&u.passenger&&r.add(u.passenger.toPad);for(let u of t.level.platforms){if(!r.has(u.padId))continue;let f=this._projectTo2D(u.x+u.w-28,u.y-46+Math.sin(this.animTime*6)*5,0);e.save(),e.fillStyle="#ffe066",e.strokeStyle="#3b1e08",e.lineWidth=2.5,f.x<22?(e.translate(22,on(f.y,70,Math.max(70,i-90))),e.rotate(Math.PI*.5)):f.x>n-22?(e.translate(n-22,on(f.y,70,Math.max(70,i-90))),e.rotate(-Math.PI*.5)):e.translate(f.x,on(f.y,56,Math.max(56,i-84))),e.beginPath(),e.moveTo(0,12),e.lineTo(-10,-2),e.lineTo(-4,-2),e.lineTo(-4,-12),e.lineTo(4,-12),e.lineTo(4,-2),e.lineTo(10,-2),e.closePath(),e.fill(),e.stroke(),e.restore()}e.font='800 13px "Trebuchet MS", sans-serif',e.textAlign="center",e.textBaseline="middle";for(let u of t.passengers){if(u.state==="aboard"||u.state==="delivered"||u.state==="spawning")continue;let f=u.state==="swimming"?"SOS!":u.shoutText||`${t.lang==="en"?"PAD":"PARA"} ${u.toPad}!`,g=this._projectTo2D(u.x,u.y-46,.6),_=e.measureText(f).width+18;if(g.x<-_||g.x>n+_)continue;let p=on(g.x-_*.5,8,Math.max(8,n-_-8)),m=on(g.y-14,56,Math.max(56,i-90));e.save(),e.fillStyle=u.panic?"#ffe4df":"#fff8e6",e.strokeStyle=u.panic?"#d93829":"#3d2410",e.lineWidth=2,Rd(e,p,m,_,24,8),e.fill(),e.stroke(),e.fillStyle=u.panic?"#b31d12":"#2b1808",e.fillText(f,p+_*.5,m+12.5),e.restore()}for(let u of t.choppers){if(!u.alive||u.landed)continue;let f=this._projectTo2D(u.x,u.y+Pn*.5+14,.5);if(u.vy>35){let g="#55e070";u.vy>Ki?g="#ff4d3b":u.vy>Ji&&(g="#ffc845"),e.save(),e.fillStyle=g,e.strokeStyle="#1f1208",e.lineWidth=1.5,e.beginPath(),e.moveTo(f.x,f.y+8),e.lineTo(f.x-8,f.y-1),e.lineTo(f.x+8,f.y-1),e.closePath(),e.fill(),e.stroke(),e.restore()}if(u.stamina<25){let g=this._projectTo2D(u.x,u.y-34,.5);e.save(),e.fillStyle=Math.floor(this.animTime*8)%2===0?"#ff5242":"#ffd54f",e.font='800 12px "Trebuchet MS", sans-serif',e.fillText(t.lang==="en"?"LOW STAMINA!":"SEM F\xD4LEGO!",g.x,g.y),e.restore()}}for(let u of t.floatingTexts){let f=on(u.life/(u.maxLife||1),0,1),g=this._projectTo2D(u.x,u.y,1);e.save(),e.globalAlpha=f,e.font='900 16px "Trebuchet MS", sans-serif',e.strokeStyle="#1c0f06",e.lineWidth=4,e.strokeText(u.text,g.x,g.y),e.fillStyle=u.color||"#fff7d6",e.fillText(u.text,g.x,g.y),e.restore()}let a=n-14,o=64,l=Math.max(o+40,i-84),c=l-o,h=on((t.level.initialWaterY-t.waterY)/Math.max(1,t.level.initialWaterY-t.level.maxWaterY),0,1);e.save(),e.fillStyle="rgba(18, 12, 8, 0.55)",e.strokeStyle="#8a6842",e.lineWidth=1.5,Rd(e,a,o,7,c,3),e.fill(),e.stroke(),e.fillStyle=h>.72?"#ff6248":"#34d4e6";let d=Math.max(4,c*h);e.fillRect(a+1.5,l-d,4,d),e.restore()}render(t,e=1/60){if(!this.supported)return;let n=this.canvas3d&&this.canvas3d.parentElement;n&&(n.clientWidth!==this._lastW||n.clientHeight!==this._lastH)&&this.resize(),this.animTime+=e,`${t.level.id}:${t.level.biome}`!==this.currentLevelKey&&this._rebuildLevel(t.level);let r=t.choppers.filter(I=>I.alive),a,o,l=0;if(r.length>=2)a=ve((r[0].x+r[1].x)*.5),o=Ze((r[0].y+r[1].y)*.5),l=(r[0].vx+r[1].vx)*.5;else if(r.length===1)a=ve(r[0].x),o=Ze(r[0].y),l=r[0].vx;else{let I=t.choppers[0];a=ve(I?I.x:(t.cameraX||0)+960*.5),o=I?Ze(I.y):0}let c=t.level.worldWidth||960,h=ve(0)-1.5,d=ve(c)+1.5,u=(d-h)*.5,f=(h+d)*.5,g=this.visibleHalfW||52,_=this.visibleHalfH||30,p=g<u-.5,m=on(l*.015,-3,3),y=p?on(a+m,h+g,d-g):f+on((a-f)*.04,-1.5,1.5),w=-30.2,S=30.2,E=_<30.2-.5,x=E?on(o,w+_,S-_):on(o*.05,-1.2,1.2),b=Math.min(1,e*(p||E?7:5));this.camX+=(y-this.camX)*b,this.camY+=(x-this.camY)*b,this.camera.position.set(this.camX,this.camY,this.camZ||82),this.camera.lookAt(this.camX,this.camY,0),this.camera.updateMatrixWorld(),this.sunDir&&(this.sunDir.position.x=this.camX+28,this.sunDir.target.position.x=this.camX,this.sunDir.target.updateMatrixWorld()),this._updateEnvironment(t,e),this._syncDynamicEntities(t,e),this.renderer.render(this.scene,this.camera),this._renderOverlay2D(t)}dispose(){this.supported&&(this._disposeGroup(this.levelGroup),this._disposeGroup(this.entityGroup),this.renderer.dispose())}};function Ux(s,t){s.add(t)}var Id="Xlhoube/Hug",Fx=`https://api.github.com/repos/${Id}/releases/latest`,Bx=`https://github.com/${Id}/releases/latest`,Ox=new Set(["github.com","objects.githubusercontent.com","release-assets.githubusercontent.com"]);function Pd(s){let e=String(s||"").trim().replace(/^v/i,"").split(".").map(n=>parseInt(n,10));return[e[0]||0,e[1]||0,e[2]||0]}function Gx(s,t){let e=Pd(s),n=Pd(t);for(let i=0;i<3;i++){if(e[i]>n[i])return!0;if(e[i]<n[i])return!1}return!1}function Kc(s){if(!s||typeof s!="string")return!1;try{let t=new URL(s);if(t.protocol!=="https:")return!1;let e=t.hostname.toLowerCase();return Ox.has(e)||e.endsWith(".githubusercontent.com")}catch{return!1}}function zx(s){if(typeof s!="string")return"";let t=s.trim().toLowerCase();return t.startsWith("sha256:")?t.slice(7):/^[0-9a-f]{64}$/.test(t)?t:""}async function Ld(s,t=typeof fetch=="function"?fetch:null){if(!t)return{status:"unavailable",currentVersion:s};try{let e=await t(Fx,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});if(!e.ok)return e.status===404?{status:"private_or_not_found",currentVersion:s,httpStatus:404}:e.status===403?{status:"rate_limited",currentVersion:s,httpStatus:403}:{status:"error",currentVersion:s,httpStatus:e.status};let n=await e.json(),i=n.tag_name||"",r=Array.isArray(n.assets)?n.assets.find(d=>typeof d.name=="string"&&d.name.toLowerCase().endsWith(".apk")):null,a=r&&Kc(r.browser_download_url)?r.browser_download_url:null,o=Kc(n.html_url)?n.html_url:Bx,l=a||o,c=r?zx(r.digest):"";return{status:Gx(i,s)?"update_available":"up_to_date",currentVersion:s,latestVersion:i.replace(/^v/i,""),downloadUrl:l,isDirectApk:!!a,releaseUrl:o,sha256:c,releaseNotes:typeof n.body=="string"?n.body:""}}catch{return{status:"offline",currentVersion:s}}}function kd(){return typeof window>"u"?null:window.Capacitor?.Plugins?.AppUpdater||null}async function Dd(s){let t=kd();if(!t||typeof t.getInstalledVersion!="function")return s;try{let e=await t.getInstalledVersion();if(e&&typeof e.versionName=="string"&&e.versionName.trim())return e.versionName.trim()}catch{}return s}async function Nd(s,t){if(!s||!Kc(s.downloadUrl))throw new Error("Untrusted download URL");let e=kd();if(e&&typeof e.downloadAndInstall=="function"&&s.isDirectApk!==!1){let n=null;typeof t=="function"&&typeof e.addListener=="function"&&(n=await e.addListener("downloadProgress",i=>{t(i)}));try{return await e.downloadAndInstall({url:s.downloadUrl,sha256:s.sha256||""})}finally{if(n&&typeof n.remove=="function")try{await n.remove()}catch{}}}return typeof window<"u"&&typeof window.open=="function"?(window.open(s.downloadUrl,"_blank","noopener,noreferrer"),{status:"opened_browser"}):{status:"unavailable"}}var Ud="0000ffe0-0000-1000-8000-00805f9b34fb",Vx="0000ffe1-0000-1000-8000-00805f9b34fb";function Hx(s){let t=0;return s&&s.up&&(t|=1),s&&s.down&&(t|=2),s&&s.left&&(t|=4),s&&s.right&&(t|=8),s&&s.action&&(t|=16),t}function qs(s){let t=Number(s)||0;return{up:!!(t&1),down:!!(t&2),left:!!(t&4),right:!!(t&8),action:!!(t&16)}}function Wx(s){if(typeof TextEncoder<"u"&&typeof btoa=="function"){let t=new TextEncoder().encode(s),e="";for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e)}return Buffer.from(s,"utf8").toString("base64")}function Xx(s){if(typeof TextDecoder<"u"&&typeof atob=="function"){let t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new TextDecoder().decode(e)}return Buffer.from(s,"base64").toString("utf8")}function Fd(s){if(!s||s.type!=="offer"&&s.type!=="answer"||typeof s.sdp!="string")throw new Error("Invalid signal descriptor");if(s.sdp.length>65536)throw new Error("Signal payload too large");return Wx(JSON.stringify({t:s.type,s:s.sdp}))}function Bd(s){let t=String(s||"").trim();if(!t)throw new Error("Empty signal code");if(t.length>98304)throw new Error("Signal code too large");let e=Xx(t),n=JSON.parse(e);if(!n||n.t!=="offer"&&n.t!=="answer"||typeof n.s!="string"||n.s.length===0||n.s.length>65536)throw new Error("Invalid signal payload");return{type:n.t,sdp:n.s}}function Yx(s){return{type:"state",levelId:s.level.id,state:s.state,waterY:Math.round(s.waterY*10)/10,score:s.score,combo:s.combo,cameraX:Math.round((s.cameraX||0)*10)/10,choppers:s.choppers.map(t=>({x:Math.round(t.x*10)/10,y:Math.round(t.y*10)/10,vx:Math.round(t.vx),vy:Math.round(t.vy),f:t.facing,t:Math.round(t.tilt*100)/100,r:Math.round(t.rotorAngle*10)/10,rpm:Math.round(t.rotorRpm*100)/100,p:Math.round(t.pedalPhase*10)/10,h:t.hull,st:Math.round(t.stamina),a:t.alive?1:0,l:t.landed?1:0,cs:t.carryingStone?1:0,rp:Math.round(t.rescueRopeLen)})),passengers:s.passengers.map(t=>({x:Math.round(t.x),y:Math.round(t.y),s:t.state,pn:t.panic?1:0}))}}function Od(s,t){if(!(!t||t.type!=="state")){if(s.level.id!==t.levelId&&t.state==="playing"&&s.startGame(t.levelId,2),s.waterY=t.waterY,s.score=t.score,s.combo=t.combo,s.cameraX=t.cameraX||0,Array.isArray(t.choppers))for(let e=0;e<t.choppers.length&&e<s.choppers.length;e++){let n=t.choppers[e],i=s.choppers[e];i.x=n.x,i.y=n.y,i.vx=n.vx,i.vy=n.vy,i.facing=n.f,i.tilt=n.t,i.rotorAngle=n.r,i.rotorRpm=n.rpm,i.pedalPhase=n.p,i.hull=n.h,i.stamina=n.st,i.alive=!!n.a,i.landed=!!n.l,i.carryingStone=!!n.cs,i.rescueRopeLen=n.rp}if(Array.isArray(t.passengers))for(let e=0;e<t.passengers.length&&e<s.passengers.length;e++){let n=t.passengers[e],i=s.passengers[e];i.x=n.x,i.y=n.y,i.state=n.s,i.panic=!!n.pn}}}var ll=class{constructor(t={}){this.onStatus=t.onStatus||(()=>{}),this.onRemoteInput=t.onRemoteInput||(()=>{}),this.onStateSnapshot=t.onStateSnapshot||(()=>{}),this.role="none",this.transport="none",this.connected=!1,this.remoteInput=qs(0),this.pc=null,this.dc=null,this.btDevice=null,this.btChar=null}_setStatus(t){this.onStatus(t,this.connected,this.role,this.transport)}_waitIceGathering(t,e=2500){return new Promise(n=>{if(t.iceGatheringState==="complete"){n();return}let i=setTimeout(n,e),r=()=>{t.iceGatheringState==="complete"&&(clearTimeout(i),t.removeEventListener("icegatheringstatechange",r),n())};t.addEventListener("icegatheringstatechange",r)})}_wireDataChannel(t){this.dc=t,t.onopen=()=>{this.connected=!0,this._setStatus(this.role==="host"?"Ligado (Anfitri\xE3o J1)":"Ligado (Convidado J2)")},t.onclose=()=>{this.connected=!1,this.remoteInput=qs(0),this._setStatus("Desligado")},t.onmessage=e=>{try{let n=JSON.parse(e.data);n.type==="input"?(this.remoteInput=qs(n.m),this.onRemoteInput(this.remoteInput)):n.type==="state"&&this.onStateSnapshot(n)}catch{}}}async createLanHostOffer(){if(typeof RTCPeerConnection>"u")throw new Error("WebRTC n\xE3o suportado neste navegador.");this.disconnect(),this.role="host",this.transport="lan",this.pc=new RTCPeerConnection({iceServers:[]});let t=this.pc.createDataChannel("ugh-coop",{ordered:!1,maxRetransmits:0});this._wireDataChannel(t);let e=await this.pc.createOffer();return await this.pc.setLocalDescription(e),await this._waitIceGathering(this.pc),this._setStatus("A aguardar resposta do Jogador 2..."),Fd(this.pc.localDescription)}async acceptLanHostAnswer(t){if(!this.pc||this.role!=="host")throw new Error("Cria primeiro uma sala como Anfitri\xE3o.");let e=Bd(t);await this.pc.setRemoteDescription(e)}async joinLanAsGuest(t){if(typeof RTCPeerConnection>"u")throw new Error("WebRTC n\xE3o suportado neste navegador.");this.disconnect(),this.role="guest",this.transport="lan",this.pc=new RTCPeerConnection({iceServers:[]}),this.pc.ondatachannel=i=>this._wireDataChannel(i.channel);let e=Bd(t);await this.pc.setRemoteDescription(e);let n=await this.pc.createAnswer();return await this.pc.setLocalDescription(n),await this._waitIceGathering(this.pc),this._setStatus("Envia o c\xF3digo de resposta ao Anfitri\xE3o..."),Fd(this.pc.localDescription)}async connectBluetooth(t="guest"){if(typeof navigator>"u"||!navigator.bluetooth)throw new Error("Bluetooth Web n\xE3o dispon\xEDvel neste dispositivo. Usa a liga\xE7\xE3o na Mesma Rede (Wi-Fi).");this.disconnect(),this.role=t,this.transport="bluetooth",this._setStatus("A procurar dispositivos Bluetooth...");let e=await navigator.bluetooth.requestDevice({acceptAllDevices:!0,optionalServices:[Ud]});this.btDevice=e,e.addEventListener("gattserverdisconnected",()=>{this.connected=!1,this.remoteInput=qs(0),this._setStatus("Bluetooth desligado")});let r=await(await(await e.gatt.connect()).getPrimaryService(Ud)).getCharacteristic(Vx);this.btChar=r,r.properties.notify&&(await r.startNotifications(),r.addEventListener("characteristicvaluechanged",a=>{let o=a.target.value;o&&o.byteLength>=1&&(this.remoteInput=qs(o.getUint8(0)),this.onRemoteInput(this.remoteInput))})),this.connected=!0,this._setStatus(`Bluetooth ligado (${e.name||"UGH! Peer"})`)}sendInput(t){if(!this.connected)return;let e=Hx(t);if(this.transport==="lan"&&this.dc&&this.dc.readyState==="open")try{this.dc.send(JSON.stringify({type:"input",m:e}))}catch{}else if(this.transport==="bluetooth"&&this.btChar)try{let n=new Uint8Array([e]);this.btChar.writeValueWithoutResponse?this.btChar.writeValueWithoutResponse(n).catch(()=>{}):this.btChar.writeValue&&this.btChar.writeValue(n).catch(()=>{})}catch{}}sendState(t){if(!(!this.connected||this.role!=="host")&&this.transport==="lan"&&this.dc&&this.dc.readyState==="open")try{this.dc.send(JSON.stringify(Yx(t)))}catch{}}disconnect(){if(this.connected=!1,this.role="none",this.transport="none",this.remoteInput=qs(0),this.dc){try{this.dc.close()}catch{}this.dc=null}if(this.pc){try{this.pc.close()}catch{}this.pc=null}if(this.btDevice&&this.btDevice.gatt&&this.btDevice.gatt.connected)try{this.btDevice.gatt.disconnect()}catch{}this.btDevice=null,this.btChar=null,this._setStatus("Desligado")}};var nh=document.getElementById("game-canvas-3d"),Zr=document.getElementById("game-canvas"),Gd=Zr?Zr.parentElement:null,us=new ol(nh,Zr),ml=new ca(Zr),Mt=new na,T={hudLevelLabel:document.getElementById("hud-level-label"),hudLevelVal:document.getElementById("hud-level-val"),hudRescuedLabel:document.getElementById("hud-rescued-label"),hudRescuedVal:document.getElementById("hud-rescued-val"),hudScoreLabel:document.getElementById("hud-score-label"),hudScoreVal:document.getElementById("hud-score-val"),hudComboBadge:document.getElementById("hud-combo-badge"),hudHullLabel:document.getElementById("hud-hull-label"),hudHullHearts:document.getElementById("hud-hull-hearts"),hudStaminaLabel:document.getElementById("hud-stamina-label"),hudStaminaFill:document.getElementById("hud-stamina-fill"),hudFloodLabel:document.getElementById("hud-flood-label"),hudFloodFill:document.getElementById("hud-flood-fill"),uiHudMenuLbl:document.getElementById("ui-hud-menu-lbl"),btnPause:document.getElementById("btn-pause"),crtOverlay:document.getElementById("crt-overlay"),levelBanner:document.getElementById("level-banner"),overlayTitle:document.getElementById("overlay-title"),overlayMenu:document.getElementById("overlay-menu"),overlayComplete:document.getElementById("overlay-complete"),overlayGameover:document.getElementById("overlay-gameover"),uiGameTitle:document.getElementById("ui-game-title"),uiSubtitle:document.getElementById("ui-subtitle"),uiTagline:document.getElementById("ui-tagline"),btnPlay:document.getElementById("btn-play"),btnOpenMenu:document.getElementById("btn-open-menu"),uiMenuTitle:document.getElementById("ui-menu-title"),btnMenuClose:document.getElementById("btn-menu-close"),tabBtnOptions:document.getElementById("tab-btn-options"),tabBtnLevels:document.getElementById("tab-btn-levels"),tabBtnCoop:document.getElementById("tab-btn-coop"),tabBtnHelp:document.getElementById("tab-btn-help"),tabPanelOptions:document.getElementById("tab-panel-options"),tabPanelLevels:document.getElementById("tab-panel-levels"),tabPanelCoop:document.getElementById("tab-panel-coop"),tabPanelHelp:document.getElementById("tab-panel-help"),coopStatusBadge:document.getElementById("coop-status-badge"),btnLanHost:document.getElementById("btn-lan-host"),btnLanJoin:document.getElementById("btn-lan-join"),btnLanAccept:document.getElementById("btn-lan-accept"),btnCoopCopy:document.getElementById("btn-coop-copy"),coopSignalOut:document.getElementById("coop-signal-out"),coopSignalIn:document.getElementById("coop-signal-in"),btnBtConnect:document.getElementById("btn-bt-connect"),btnCoopDisconnect:document.getElementById("btn-coop-disconnect"),menuGameActions:document.getElementById("menu-game-actions"),btnResume:document.getElementById("btn-resume"),btnPauseRestart:document.getElementById("btn-pause-restart"),btnPauseMenu:document.getElementById("btn-pause-menu"),btnMode1p:document.getElementById("btn-mode-1p"),btnMode2p:document.getElementById("btn-mode-2p"),uiVolumeLabel:document.getElementById("ui-volume-label"),volumeSlider:document.getElementById("volume-slider"),volumeVal:document.getElementById("volume-val"),btnMusic:document.getElementById("btn-music"),btnSfx:document.getElementById("btn-sfx"),btnGfx:document.getElementById("btn-gfx"),btnFullscreen:document.getElementById("btn-fullscreen"),btnCrt:document.getElementById("btn-crt"),btnTouchToggle:document.getElementById("btn-touch-toggle"),btnLang:document.getElementById("btn-lang"),btnReplayIntro:document.getElementById("btn-replay-intro"),btnUpdateCheck:document.getElementById("btn-update-check"),overlayIntro:document.getElementById("overlay-intro"),introVideo:document.getElementById("intro-video"),introFallback:document.getElementById("intro-fallback"),introFallbackBros:document.getElementById("intro-fallback-bros"),introFallbackUgh:document.getElementById("intro-fallback-ugh"),introStagePill:document.getElementById("intro-stage-pill"),btnIntroSound:document.getElementById("btn-intro-sound"),btnSkipIntro:document.getElementById("btn-skip-intro"),overlayUpdate:document.getElementById("overlay-update"),btnUpdateClose:document.getElementById("btn-update-close"),uiUpdateTitle:document.getElementById("ui-update-title"),uiUpdateVersions:document.getElementById("ui-update-versions"),uiUpdateStatus:document.getElementById("ui-update-status"),updateProgressWrap:document.getElementById("update-progress-wrap"),updateProgressFill:document.getElementById("update-progress-fill"),updateProgressPct:document.getElementById("update-progress-pct"),btnUpdateInstall:document.getElementById("btn-update-install"),btnUpdateLater:document.getElementById("btn-update-later"),uiLockedHint:document.getElementById("ui-locked-hint"),levelsGrid:document.getElementById("levels-grid"),passwordForm:document.getElementById("password-form"),passwordInput:document.getElementById("password-input"),btnPasswordGo:document.getElementById("btn-password-go"),passwordFeedback:document.getElementById("password-feedback"),uiP1Label:document.getElementById("ui-p1-label"),uiP1Keys:document.getElementById("ui-p1-keys"),uiP2Label:document.getElementById("ui-p2-label"),uiP2Keys:document.getElementById("ui-p2-keys"),uiPauseHint:document.getElementById("ui-pause-hint"),uiRule1:document.getElementById("ui-rule-1"),uiRule2:document.getElementById("ui-rule-2"),uiRule3:document.getElementById("ui-rule-3"),uiRule4:document.getElementById("ui-rule-4"),uiCompleteTitle:document.getElementById("ui-complete-title"),uiCompleteSub:document.getElementById("ui-complete-sub"),uiStarsDisplay:document.getElementById("ui-stars-display"),statRescuesLbl:document.getElementById("stat-rescues-lbl"),statRescuesVal:document.getElementById("stat-rescues-val"),statTimeLbl:document.getElementById("stat-time-lbl"),statTimeVal:document.getElementById("stat-time-val"),statHullLbl:document.getElementById("stat-hull-lbl"),statHullVal:document.getElementById("stat-hull-val"),statTotalLbl:document.getElementById("stat-total-lbl"),statTotalVal:document.getElementById("stat-total-val"),nextPasswordBox:document.getElementById("next-password-box"),uiNextPwdLbl:document.getElementById("ui-next-pwd-lbl"),uiNextPwdVal:document.getElementById("ui-next-pwd-val"),btnNextLevel:document.getElementById("btn-next-level"),btnCompleteReplay:document.getElementById("btn-complete-replay"),btnCompleteMenu:document.getElementById("btn-complete-menu"),uiGameoverTitle:document.getElementById("ui-gameover-title"),uiGameoverReason:document.getElementById("ui-gameover-reason"),uiGoScoreLbl:document.getElementById("ui-go-score-lbl"),uiGoScoreVal:document.getElementById("ui-go-score-val"),btnRetry:document.getElementById("btn-retry"),btnGoMenu:document.getElementById("btn-go-menu"),touchControls:document.getElementById("touch-controls"),touchDpad:document.getElementById("touch-dpad"),touchLeft:document.getElementById("touch-left"),touchRight:document.getElementById("touch-right"),touchUp:document.getElementById("touch-up"),touchAction:document.getElementById("touch-action")},bi=1,$r=!1,cs=us.supported?"3d":"2d",Zn=!1,qx="options",hs="ontouchstart"in window||navigator.maxTouchPoints>0||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),cl=0,ke=new Set,Nn={left:!1,right:!1,up:!1,action:!1},Y=null;Y=new la({audio:Mt,lang:"pt",onStateChange:()=>{Y&&qd()}});function $s(s,t=5.5){T.levelBanner.textContent=s,T.levelBanner.classList.remove("hidden"),cl=t}function Wd(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function wi(){T.btnMusic.textContent=Mt.musicEnabled?Y.t("musicOn"):Y.t("musicOff"),T.btnMusic.classList.toggle("active-toggle",Mt.musicEnabled),T.btnMusic.classList.toggle("muted",!Mt.musicEnabled),T.btnSfx.textContent=Mt.sfxEnabled?Y.t("sfxOn"):Y.t("sfxOff"),T.btnSfx.classList.toggle("active-toggle",Mt.sfxEnabled),T.btnSfx.classList.toggle("muted",!Mt.sfxEnabled);let s=cs==="2d";T.btnGfx.textContent=s?Y.t("gfx2dFull"):Y.t("gfx3dFull"),T.btnGfx.classList.toggle("active-toggle",!s),T.btnGfx.disabled=!us.supported;let t=Wd();T.btnFullscreen.textContent=t?Y.t("fullscreenOn"):Y.t("fullscreenOff"),T.btnFullscreen.classList.toggle("active-toggle",t),T.btnCrt.textContent=$r?Y.t("crtOn"):Y.t("crtOff"),T.btnCrt.classList.toggle("active-toggle",$r),T.btnTouchToggle.textContent=hs?Y.t("touchOn"):Y.t("touchOff"),T.btnTouchToggle.classList.toggle("active-toggle",hs),T.btnLang.textContent=`${Y.t("langLabel")}: ${Y.lang.toUpperCase()}`}function Jr(s){qx=s;let t=s==="options",e=s==="levels",n=s==="coop",i=s==="help";T.tabBtnOptions.classList.toggle("active",t),T.tabBtnLevels.classList.toggle("active",e),T.tabBtnCoop&&T.tabBtnCoop.classList.toggle("active",n),T.tabBtnHelp.classList.toggle("active",i),T.tabBtnOptions.setAttribute("aria-selected",String(t)),T.tabBtnLevels.setAttribute("aria-selected",String(e)),T.tabBtnCoop&&T.tabBtnCoop.setAttribute("aria-selected",String(n)),T.tabBtnHelp.setAttribute("aria-selected",String(i)),T.tabPanelOptions.classList.toggle("hidden",!t),T.tabPanelLevels.classList.toggle("hidden",!e),T.tabPanelCoop&&T.tabPanelCoop.classList.toggle("hidden",!n),T.tabPanelHelp.classList.toggle("hidden",!i),e&&sh()}function gl(s="options"){Y.state==="playing"&&Y.togglePause(),Zn=!0,Jr(s),T.passwordFeedback.textContent="",T.overlayMenu.classList.remove("hidden"),Xd(),wi()}function xl(){Zn=!1,T.overlayMenu.classList.add("hidden"),Y.state==="paused"&&Y.togglePause()}function Xd(){let s=Y.state==="paused"||Y.state==="playing";T.menuGameActions.classList.toggle("hidden",!s)}function Yd(){T.hudLevelLabel.textContent=Y.t("levelLabel"),T.hudRescuedLabel.textContent=Y.t("rescuedLabel"),T.hudScoreLabel.textContent=Y.t("scoreLabel"),T.hudHullLabel.textContent=Y.t("hullLabel"),T.hudStaminaLabel.textContent=Y.t("staminaLabel"),T.hudFloodLabel.textContent=Y.t("floodLabel"),T.uiHudMenuLbl.textContent=Y.t("menuBtnShort"),T.uiGameTitle.textContent=Y.t("gameTitle"),T.uiSubtitle.textContent=Y.t("subtitle"),T.uiTagline.textContent=Y.t("tagline"),T.btnPlay.textContent=Y.t("startGame"),T.btnOpenMenu.textContent=Y.t("menuTitle"),T.uiMenuTitle.textContent=Y.t("menuTitle"),T.tabBtnOptions.textContent=Y.t("tabOptions"),T.tabBtnLevels.textContent=Y.t("levelsBtn"),T.tabBtnHelp.textContent=Y.t("howToPlayBtn"),T.btnMode1p.textContent=Y.t("playSolo"),T.btnMode2p.textContent=Y.t("playCoop"),T.uiVolumeLabel.textContent=Y.t("volumeLabel"),T.btnResume.textContent=Y.t("resumeBtn"),T.btnPauseRestart.textContent=Y.t("restartBtn"),T.btnPauseMenu.textContent=Y.t("menuBtn"),T.uiLockedHint.textContent=Y.t("lockedHint"),T.passwordInput.placeholder=Y.t("passwordPlaceholder"),T.btnPasswordGo.textContent=Y.t("passwordGo"),T.uiP1Label.textContent=Y.t("p1Label"),T.uiP1Keys.textContent=Y.t("p1Keys"),T.uiP2Label.textContent=Y.t("p2Label"),T.uiP2Keys.textContent=Y.t("p2Keys"),T.uiPauseHint.textContent=Y.t("pauseKeyHint"),T.uiRule1.textContent=Y.t("rule1"),T.uiRule2.textContent=Y.t("rule2"),T.uiRule3.textContent=Y.t("rule3"),T.uiRule4.textContent=Y.t("rule4"),T.statRescuesLbl.textContent=Y.t("statRescues"),T.statTimeLbl.textContent=Y.t("statTime"),T.statHullLbl.textContent=Y.t("statHull"),T.statTotalLbl.textContent=Y.t("statTotal"),T.uiNextPwdLbl.textContent=Y.t("nextPasswordLabel"),T.btnNextLevel.textContent=Y.t("nextLevelBtn"),T.btnCompleteReplay.textContent=Y.t("restartBtn"),T.btnCompleteMenu.textContent=Y.t("menuBtn"),T.uiGameoverTitle.textContent=Y.t("gameOverTitle"),T.uiGoScoreLbl.textContent=Y.t("scoreLabel"),T.btnRetry.textContent=Y.t("restartBtn"),T.btnGoMenu.textContent=Y.t("menuBtn"),document.documentElement.lang=Y.lang,document.querySelector('[data-touch="left"]').textContent=Y.t("touchLeft"),document.querySelector('[data-touch="right"]').textContent=Y.t("touchRight"),document.querySelector('[data-touch="up"]').textContent=Y.t("touchUp"),document.querySelector('[data-touch="action"]').textContent=Y.t("touchAction"),wi(),sh(),rh()}function sh(){T.levelsGrid.innerHTML="";for(let s of In){let t=!!s.isSpecial||s.id<=Y.progress.unlockedLevel,e=Y.progress.stars[s.id]||0,n=document.createElement("button");n.type="button",n.className="level-card",n.disabled=!t;let i=Y.lang==="en"?s.nameEn:s.namePt,r=t?"\u2605".repeat(e)+"\u2606".repeat(3-e):"\u{1F512}",a=document.createElement("span");a.className="level-card-num",a.textContent=`${Y.t("levelLabel")} ${s.id}`;let o=document.createElement("span");o.className="level-card-name",o.textContent=i;let l=document.createElement("span");l.className="level-card-stars",l.textContent=r,n.append(a,o,l),n.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),Zn=!1,T.overlayMenu.classList.add("hidden"),ah(s.id)}),T.levelsGrid.appendChild(n)}}function qd(){T.overlayTitle.classList.toggle("hidden",Y.state!=="title"),T.overlayGameover.classList.toggle("hidden",Y.state!=="game_over");let s=Y.state==="level_complete"||Y.state==="campaign_victory";if(T.overlayComplete.classList.toggle("hidden",!s),Y.state==="paused"?(Zn=!0,T.overlayMenu.classList.remove("hidden")):Zn||T.overlayMenu.classList.add("hidden"),Xd(),s){let t=Y.lastStats,e=Y.state==="campaign_victory";T.uiCompleteTitle.textContent=e?Y.t("campaignVictoryTitle"):Y.t("levelCompleteTitle"),T.uiCompleteSub.textContent=Y.t("campaignVictorySub"),T.uiCompleteSub.classList.toggle("hidden",!e),T.uiStarsDisplay.textContent="\u2605".repeat(t.stars)+"\u2606".repeat(3-t.stars),T.statRescuesVal.textContent=String(t.rescuesScore),T.statTimeVal.textContent=String(t.timeBonus),T.statHullVal.textContent=String(t.hullBonus),T.statTotalVal.textContent=String(t.totalLevelScore),T.nextPasswordBox.classList.toggle("hidden",!t.nextPassword),T.uiNextPwdVal.textContent=t.nextPassword,T.btnNextLevel.classList.toggle("hidden",e)}Y.state==="game_over"&&(T.uiGameoverReason.textContent=Y.t(Y.gameOverReason||"reasonCrash"),T.uiGoScoreVal.textContent=String(Y.score)),Y.state!=="playing"&&(T.levelBanner.classList.add("hidden"),T.touchUp.classList.remove("hint-pulse")),sh(),rh()}function rh(){let s=Y.level,t=Y.lang==="en"?s.nameEn:s.namePt;T.hudLevelVal.textContent=`${s.id} \u2014 ${t}`;let e=Y.passengers.length,n=Y.getDeliveredCount();T.hudRescuedVal.textContent=`${n} / ${e}`,T.hudScoreVal.textContent=String(Y.score),Y.combo>1?(T.hudComboBadge.textContent=`x${Y.combo}`,T.hudComboBadge.classList.remove("hidden")):T.hudComboBadge.classList.add("hidden");let i=Y.choppers[0],r=Y.choppers[1];if(i){let l="\u2665".repeat(i.hull)+"\u2661".repeat(Math.max(0,Qi-i.hull));if(r){let h="\u2665".repeat(r.hull)+"\u2661".repeat(Math.max(0,Qi-r.hull));T.hudHullHearts.textContent=`${l} | ${h}`}else T.hudHullHearts.textContent=l;let c=r&&r.alive?Math.min(i.stamina,r.stamina):i.stamina;T.hudStaminaFill.style.width=`${Math.max(0,Math.min(100,c))}%`}let a=Math.round(Y.getFloodRatio()*100);T.hudFloodFill.style.width=`${a}%`;let o=Y.state==="playing"&&Y.levelTime<6&&!!(i&&i.landed);T.touchUp.classList.toggle("hint-pulse",o)}function ah(s){Y.startGame(s,bi);let t=Y.lang==="en"?Y.level.tipEn:Y.level.tipPt;$s(`${Y.t("levelLabel")} ${Y.level.id}: ${t}`,6)}function $d(){let s=cs==="2d";Gd&&Gd.classList.toggle("pixel-mode",s),wi(),s?ml.resize():us.resize()}function oh(s){hs=!!s,T.touchControls.classList.toggle("hidden",!hs),wi()}T.btnPlay.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),ah(1)});T.btnOpenMenu.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),gl("options")});T.btnPause.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),Zn?xl():gl("options")});T.btnMenuClose.addEventListener("click",()=>{Mt.playUiClick(),xl()});T.tabBtnOptions.addEventListener("click",()=>{Mt.playUiClick(),Jr("options")});T.tabBtnLevels.addEventListener("click",()=>{Mt.playUiClick(),Jr("levels")});T.tabBtnHelp.addEventListener("click",()=>{Mt.playUiClick(),Jr("help")});T.tabBtnCoop&&T.tabBtnCoop.addEventListener("click",()=>{Mt.playUiClick(),Jr("coop")});var pn=new ll({onStatus:(s,t,e)=>{T.coopStatusBadge&&(T.coopStatusBadge.textContent=`Estado: ${s}`),t&&(bi=2,T.btnMode2p.classList.add("active"),T.btnMode1p.classList.remove("active"),e==="host"&&Y.state==="playing"&&Y.playersCount<2&&Y.startGame(Y.level.id,2))},onStateSnapshot:s=>{pn.role==="guest"&&Od(Y,s)}});T.btnLanHost&&T.btnLanHost.addEventListener("click",async()=>{Mt.unlock(),Mt.playUiClick();try{let s=await pn.createLanHostOffer();T.coopSignalOut&&(T.coopSignalOut.value=s)}catch(s){T.coopStatusBadge&&(T.coopStatusBadge.textContent=`Erro: ${s.message}`)}});T.btnLanJoin&&T.btnLanJoin.addEventListener("click",async()=>{Mt.unlock(),Mt.playUiClick();try{let s=T.coopSignalIn?T.coopSignalIn.value:"",t=await pn.joinLanAsGuest(s);T.coopSignalOut&&(T.coopSignalOut.value=t)}catch(s){T.coopStatusBadge&&(T.coopStatusBadge.textContent=`Erro: ${s.message}`)}});T.btnLanAccept&&T.btnLanAccept.addEventListener("click",async()=>{Mt.unlock(),Mt.playUiClick();try{let s=T.coopSignalIn?T.coopSignalIn.value:"";await pn.acceptLanHostAnswer(s)}catch(s){T.coopStatusBadge&&(T.coopStatusBadge.textContent=`Erro: ${s.message}`)}});T.btnCoopCopy&&T.btnCoopCopy.addEventListener("click",async()=>{Mt.playUiClick();let s=T.coopSignalOut?T.coopSignalOut.value:"";if(s)try{navigator.clipboard&&navigator.clipboard.writeText?await navigator.clipboard.writeText(s):T.coopSignalOut&&(T.coopSignalOut.select(),document.execCommand("copy")),T.coopStatusBadge&&(T.coopStatusBadge.textContent="Estado: C\xF3digo copiado!")}catch{}});T.btnBtConnect&&T.btnBtConnect.addEventListener("click",async()=>{Mt.unlock(),Mt.playUiClick();try{await pn.connectBluetooth("guest")}catch(s){T.coopStatusBadge&&(T.coopStatusBadge.textContent=`Estado: ${s.message}`)}});T.btnCoopDisconnect&&T.btnCoopDisconnect.addEventListener("click",()=>{Mt.playUiClick(),pn.disconnect()});T.btnResume.addEventListener("click",()=>{Mt.playUiClick(),xl()});T.btnPauseRestart.addEventListener("click",()=>{Mt.playUiClick(),Zn=!1,T.overlayMenu.classList.add("hidden"),Y.restartLevel();let s=Y.lang==="en"?Y.level.tipEn:Y.level.tipPt;$s(s,4.5)});T.btnPauseMenu.addEventListener("click",()=>{Mt.playUiClick(),Zn=!1,T.overlayMenu.classList.add("hidden"),Y.startDemo()});T.btnMode1p.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),bi=1,T.btnMode1p.classList.add("active"),T.btnMode2p.classList.remove("active")});T.btnMode2p.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),bi=2,T.btnMode2p.classList.add("active"),T.btnMode1p.classList.remove("active")});T.volumeSlider.addEventListener("input",()=>{Mt.unlock();let s=Math.max(0,Math.min(150,Number(T.volumeSlider.value)||0));Mt.setMasterVolume(s/100),T.volumeVal.textContent=`${s}%`});T.btnMusic.addEventListener("click",()=>{Mt.unlock(),Mt.setMusicEnabled(!Mt.musicEnabled),wi()});T.btnSfx.addEventListener("click",()=>{Mt.unlock(),Mt.setSfxEnabled(!Mt.sfxEnabled),wi()});T.btnGfx.addEventListener("click",()=>{us.supported&&(Mt.unlock(),Mt.playUiClick(),cs=cs==="3d"?"2d":"3d",$d())});T.btnFullscreen.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick();try{if(Wd()){let s=document.exitFullscreen||document.webkitExitFullscreen;s&&s.call(document)}else{let s=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;s&&s.call(document.documentElement)}}catch{}wi()});document.addEventListener("fullscreenchange",()=>{wi(),cs==="3d"?us.resize():ml.resize()});T.btnCrt.addEventListener("click",()=>{$r=!$r,T.crtOverlay.classList.toggle("hidden",!$r),wi()});T.btnTouchToggle.addEventListener("click",()=>{Mt.unlock(),oh(!hs)});T.btnLang.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),Y.setLang(Y.lang==="pt"?"en":"pt"),Yd()});var Rn=vl,si=null,Zd=0,Qc=!1,ih=!1,lh=!1,_n=!1,dl=[],hl=null;function qr(){for(let s of dl)clearTimeout(s);dl=[],hl&&(clearTimeout(hl),hl=null)}function ch(){if(_n){if(_n=!1,qr(),T.introVideo)try{T.introVideo.pause()}catch{}T.overlayIntro&&(T.overlayIntro.classList.add("fade-out"),hl=setTimeout(()=>{T.overlayIntro.classList.add("hidden"),T.overlayIntro.classList.remove("fade-out")},360)),ih&&si&&si.status==="update_available"&&(ih=!1,fl(si))}}function zd(s,t){if(!_n)return;if(!T.introFallback||!T.introFallbackBros||!T.introFallbackUgh){t();return}T.introVideo&&T.introVideo.classList.add("hidden"),T.introFallback.classList.remove("hidden");let e=s.fallbackKey==="bros";T.introFallbackBros.classList.toggle("hidden",!e),T.introFallbackUgh.classList.toggle("hidden",e),T.introStagePill&&(T.introStagePill.textContent=s.label),dl.push(setTimeout(()=>{_n&&t()},s.fallbackMs))}function Jd(){if(!T.overlayIntro)return;qr(),_n=!0,T.overlayIntro.classList.remove("hidden","fade-out"),T.btnIntroSound&&T.btnIntroSound.classList.add("hidden");let s=[{label:"1/2 \xB7 BROS99 STUDIOS",fallbackKey:"bros",fallbackMs:2800,sources:["./bros99-intro.mp4","./public/bros99-intro.mp4","bros99-intro.mp4","public/bros99-intro.mp4"]},{label:"2/2 \xB7 UGH! RESGATE PR\xC9-HIST\xD3RICO",fallbackKey:"ugh",fallbackMs:3200,sources:["./ugh-intro.mp4","./public/ugh-intro.mp4","ugh-intro.mp4","public/ugh-intro.mp4"]}],t=T.introVideo,e=n=>{if(!_n)return;if(qr(),n>=s.length){ch();return}let i=s[n];if(T.introStagePill&&(T.introStagePill.textContent=i.label),!t){zd(i,()=>e(n+1));return}T.introFallback&&T.introFallback.classList.add("hidden"),t.classList.remove("hidden"),t.muted=!0,t.defaultMuted=!0,t.setAttribute("muted",""),t.playsInline=!0,t.setAttribute("playsinline",""),t.setAttribute("webkit-playsinline",""),t.autoplay=!0;let r=!1,a=-1,o=()=>{!_n||r||(r=!0,qr(),e(n+1))},l=()=>{if(!(!_n||r)){r=!0,qr();try{t.pause()}catch{}zd(i,()=>e(n+1))}},c=d=>{if(!_n||r||a===d)return;a=d;let u=t.play();u&&typeof u.catch=="function"&&u.catch(f=>{!_n||r||f&&f.name==="NotAllowedError"&&l()})},h=d=>{if(!(!_n||r)){if(d>=i.sources.length){l();return}t.onloadeddata=()=>c(d),t.oncanplay=()=>c(d),t.onerror=()=>h(d+1),t.src=i.sources[d],t.load()}};t.onended=o,t.ontimeupdate=null,h(0),dl.push(setTimeout(()=>{if(!_n||r)return;(!T.introFallback||T.introFallback.classList.contains("hidden"))&&(t.readyState<2||t.paused&&t.currentTime===0)&&l()},2200))};e(0)}T.btnSkipIntro&&T.btnSkipIntro.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),ch()});T.btnIntroSound&&T.introVideo&&T.btnIntroSound.addEventListener("click",()=>{Mt.unlock(),T.introVideo.muted=!T.introVideo.muted,T.btnIntroSound.textContent=T.introVideo.muted?"\u{1F507} Som":"\u{1F50A} Som"});T.btnReplayIntro&&T.btnReplayIntro.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),Zn=!1,T.overlayMenu.classList.add("hidden"),Jd()});function fl(s){if(!T.overlayUpdate||!s)return;let t=Y.lang==="en";T.uiUpdateTitle&&(T.uiUpdateTitle.textContent=t?"New Update Available!":"Nova Atualiza\xE7\xE3o Dispon\xEDvel!"),T.uiUpdateVersions&&(T.uiUpdateVersions.textContent=`v${Rn} \u2192 v${s.latestVersion}`),T.uiUpdateStatus&&(T.uiUpdateStatus.textContent=t?`Version v${s.latestVersion} is ready to download and install.`:`A vers\xE3o v${s.latestVersion} est\xE1 pronta para descarregar e instalar.`),T.updateProgressWrap&&T.updateProgressWrap.classList.add("hidden"),T.updateProgressFill&&(T.updateProgressFill.style.width="0%"),T.updateProgressPct&&(T.updateProgressPct.textContent="0%"),T.btnUpdateInstall&&(T.btnUpdateInstall.disabled=!1,T.btnUpdateInstall.textContent=t?"Update Now":"Atualizar Agora"),T.btnUpdateLater&&(T.btnUpdateLater.textContent=t?"Later":"Mais Tarde"),T.overlayUpdate.classList.remove("hidden")}function hh(){T.overlayUpdate&&T.overlayUpdate.classList.add("hidden")}T.btnUpdateClose&&T.btnUpdateClose.addEventListener("click",()=>{Mt.playUiClick(),lh=!0,hh()});T.btnUpdateLater&&T.btnUpdateLater.addEventListener("click",()=>{Mt.playUiClick(),lh=!0,hh()});T.btnUpdateInstall&&T.btnUpdateInstall.addEventListener("click",async()=>{if(Mt.unlock(),Mt.playUiClick(),!si||si.status!=="update_available")return;let s=Y.lang==="en";T.btnUpdateInstall.disabled=!0,T.btnUpdateInstall.textContent=s?"Downloading...":"A descarregar...",T.updateProgressWrap&&T.updateProgressWrap.classList.remove("hidden"),T.uiUpdateStatus&&(T.uiUpdateStatus.textContent=s?"Downloading update package...":"A descarregar o pacote de atualiza\xE7\xE3o...");try{let t=await Nd(si,e=>{let n=Math.max(0,Math.min(100,Number(e?.percent)||0));T.updateProgressFill&&(T.updateProgressFill.style.width=`${n}%`),T.updateProgressPct&&(T.updateProgressPct.textContent=`${n}%`)});if(t.status==="permission_required"){T.btnUpdateInstall.disabled=!1,T.btnUpdateInstall.textContent=s?"Try Again":"Tentar Novamente",T.uiUpdateStatus&&(T.uiUpdateStatus.textContent=s?'Allow "Install unknown apps" in Android Settings, then tap Try Again.':'Autoriza "Instalar apps desconhecidas" nas Defini\xE7\xF5es do Android e toca em Tentar Novamente.');return}t.status==="installing"?(T.updateProgressFill&&(T.updateProgressFill.style.width="100%"),T.updateProgressPct&&(T.updateProgressPct.textContent="100%"),T.uiUpdateStatus&&(T.uiUpdateStatus.textContent=s?"Installer opened! Confirm the update on screen.":"Instalador aberto! Confirma a atualiza\xE7\xE3o no ecr\xE3."),T.btnUpdateInstall.disabled=!1,T.btnUpdateInstall.textContent=s?"Reopen Installer":"Reabrir Instalador"):hh()}catch(t){T.btnUpdateInstall.disabled=!1,T.btnUpdateInstall.textContent=s?"Retry Update":"Tentar Novamente",T.uiUpdateStatus&&(T.uiUpdateStatus.textContent=s?`Update failed: ${t?.message||"unknown error"}`:`Falha ao atualizar: ${t?.message||"erro desconhecido"}`)}});async function ul(s=!1){if(!T.btnUpdateCheck||Qc)return;Qc=!0,Zd=Date.now();let t=Y.lang==="en";try{Rn=await Dd(vl),s&&(T.btnUpdateCheck.textContent=t?"Checking...":"A verificar...");let e=await Ld(Rn);si=e,e.status==="update_available"?(T.btnUpdateCheck.textContent=t?`Update APK (v${e.latestVersion})`:`Atualizar APK (v${e.latestVersion})`,T.btnUpdateCheck.classList.add("active-toggle"),s?fl(e):lh||(_n?ih=!0:fl(e))):e.status==="up_to_date"?(T.btnUpdateCheck.textContent=t?`Up to date (v${Rn})`:`Atualizado (v${Rn})`,T.btnUpdateCheck.classList.remove("active-toggle"),s&&$s(t?`You already have the latest version (v${Rn}).`:`J\xE1 tens a vers\xE3o mais recente (v${Rn}).`,4)):e.status==="private_or_not_found"?(T.btnUpdateCheck.textContent=t?`Updates: Repo Private (v${Rn})`:`Atualiza\xE7\xF5es: Repo Privado (v${Rn})`,T.btnUpdateCheck.classList.remove("active-toggle"),s&&$s(t?"GitHub returned HTTP 404 (private repository). Make releases public to enable auto-updates.":"GitHub devolveu HTTP 404 (reposit\xF3rio privado). Torna as releases p\xFAblicas para ativar atualiza\xE7\xF5es.",6.5)):e.status==="rate_limited"||e.status==="error"?(T.btnUpdateCheck.textContent=t?`Updates HTTP ${e.httpStatus} (v${Rn})`:`Atualiza\xE7\xF5es HTTP ${e.httpStatus} (v${Rn})`,s&&$s(t?`Could not check updates (HTTP ${e.httpStatus}).`:`N\xE3o foi poss\xEDvel verificar atualiza\xE7\xF5es (HTTP ${e.httpStatus}).`,5)):T.btnUpdateCheck.textContent=t?`Updates Offline (v${Rn})`:`Atualiza\xE7\xF5es Offline (v${Rn})`}finally{Qc=!1}}T.btnUpdateCheck&&(T.btnUpdateCheck.addEventListener("click",()=>{if(Mt.unlock(),Mt.playUiClick(),si&&si.status==="update_available"){fl(si);return}ul(!0)}),setTimeout(()=>ul(!1),1200),window.addEventListener("online",()=>ul(!1)));T.passwordForm.addEventListener("submit",s=>{s.preventDefault(),Mt.unlock();let t=Dh(T.passwordInput.value);if(!t){T.passwordFeedback.textContent=Y.t("passwordInvalid");return}Y.unlockLevel(t.id),T.passwordFeedback.textContent=Y.t("passwordAccepted"),Mt.playBoard(),Zn=!1,T.overlayMenu.classList.add("hidden"),ah(t.id)});T.btnNextLevel.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),Y.nextLevel();let s=Y.lang==="en"?Y.level.tipEn:Y.level.tipPt;$s(`${Y.t("levelLabel")} ${Y.level.id}: ${s}`,6)});T.btnCompleteReplay.addEventListener("click",()=>{Mt.playUiClick(),Y.restartLevel()});T.btnCompleteMenu.addEventListener("click",()=>{Mt.playUiClick(),Y.startDemo()});T.btnRetry.addEventListener("click",()=>{Mt.unlock(),Mt.playUiClick(),Y.restartLevel()});T.btnGoMenu.addEventListener("click",()=>{Mt.playUiClick(),Y.startDemo()});var $x=()=>Mt.unlock();window.addEventListener("pointerdown",$x,{passive:!0});window.addEventListener("touchstart",()=>{Mt.unlock(),hs||oh(!0)},{passive:!0});window.addEventListener("keydown",s=>{if(Mt.unlock(),_n){(s.code==="Escape"||s.code==="Space"||s.code==="Enter")&&(s.preventDefault(),ch());return}document.activeElement!==T.passwordInput&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&(Y.state==="playing"||Y.state==="paused")&&s.preventDefault(),ke.add(s.code),s.code==="KeyP"||s.code==="Escape"?Zn?xl():gl("options"):s.code==="KeyR"&&(Y.state==="playing"||Y.state==="game_over")&&Y.restartLevel())});window.addEventListener("keyup",s=>{ke.delete(s.code)});var vn={left:new Set,right:new Set,up:new Set,action:new Set},Yi=new Map;function pl(){Nn.left=vn.left.size>0,Nn.right=vn.right.size>0,Nn.up=vn.up.size>0,Nn.action=vn.action.size>0,T.touchLeft.classList.toggle("pressed",Nn.left),T.touchRight.classList.toggle("pressed",Nn.right),T.touchUp.classList.toggle("pressed",Nn.up),T.touchAction.classList.toggle("pressed",Nn.action)}function Kd(){ke.clear(),vn.left.clear(),vn.right.clear(),vn.up.clear(),vn.action.clear(),Yi.clear(),pl()}window.addEventListener("blur",()=>{Kd()});document.addEventListener("visibilitychange",()=>{document.hidden?(Kd(),Y.state==="playing"&&gl("options")):Date.now()-Zd>300*1e3&&ul(!1)});window.addEventListener("resize",()=>{cs==="3d"?us.resize():ml.resize()});function Qd(s,t){let e=i=>{i.preventDefault(),Mt.unlock(),vn[t].add(i.pointerId);try{s.setPointerCapture(i.pointerId)}catch{}pl()},n=i=>{i.preventDefault(),vn[t].delete(i.pointerId),pl()};s.addEventListener("pointerdown",e),s.addEventListener("pointerup",n),s.addEventListener("pointercancel",n),s.addEventListener("lostpointercapture",n)}function Vd(s){let t=T.touchDpad.getBoundingClientRect();return s<t.left+t.width*.5?"left":"right"}function jc(){vn.left.clear(),vn.right.clear();for(let[s,t]of Yi.entries())t==="left"?vn.left.add(s):vn.right.add(s);pl()}if(T.touchDpad){T.touchDpad.addEventListener("pointerdown",t=>{t.preventDefault(),Mt.unlock(),Yi.set(t.pointerId,Vd(t.clientX));try{T.touchDpad.setPointerCapture(t.pointerId)}catch{}jc()}),T.touchDpad.addEventListener("pointermove",t=>{if(!Yi.has(t.pointerId))return;t.preventDefault();let e=Vd(t.clientX);Yi.get(t.pointerId)!==e&&(Yi.set(t.pointerId,e),jc())});let s=t=>{Yi.has(t.pointerId)&&(t.preventDefault(),Yi.delete(t.pointerId),jc())};T.touchDpad.addEventListener("pointerup",s),T.touchDpad.addEventListener("pointercancel",s),T.touchDpad.addEventListener("lostpointercapture",s)}Qd(T.touchUp,"up");Qd(T.touchAction,"action");T.touchControls.addEventListener("contextmenu",s=>s.preventDefault());Zr.addEventListener("contextmenu",s=>s.preventDefault());nh&&nh.addEventListener("contextmenu",s=>s.preventDefault());oh(hs);$d();function Zx(){let s={up:ke.has("ArrowUp")||Nn.up||bi===1&&ke.has("KeyW"),down:ke.has("ArrowDown")||bi===1&&ke.has("KeyS"),left:ke.has("ArrowLeft")||Nn.left||bi===1&&ke.has("KeyA"),right:ke.has("ArrowRight")||Nn.right||bi===1&&ke.has("KeyD"),action:ke.has("Space")||ke.has("Enter")||ke.has("ShiftRight")||Nn.action||bi===1&&ke.has("KeyE")};pn.connected&&pn.role==="guest"&&pn.sendInput(s);let t=pn.connected&&pn.role==="host"?pn.remoteInput:null;return{p1:s,p2:{up:ke.has("KeyW")||!!(t&&t.up),down:ke.has("KeyS")||!!(t&&t.down),left:ke.has("KeyA")||!!(t&&t.left),right:ke.has("KeyD")||!!(t&&t.right),action:ke.has("KeyE")||ke.has("ShiftLeft")||!!(t&&t.action)}}}var Hd=performance.now(),th=0,eh=0;function jd(s){let t=Math.min(.1,(s-Hd)/1e3);for(Hd=s,th+=t,eh+=t,cl>0&&(cl-=t,cl<=0&&T.levelBanner.classList.add("hidden"));th>=jr;)Y.update(jr,Zx()),th-=jr;pn.connected&&pn.role==="host"&&eh>=.05&&(eh=0,pn.sendState(Y)),cs==="3d"?us.render(Y,t):ml.render(Y,t),Y.state==="playing"&&rh(),requestAnimationFrame(jd)}Yd();qd();Jd();requestAnimationFrame(jd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
