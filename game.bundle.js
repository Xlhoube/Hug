(()=>{var wl="1.0.0";var sa=.016666666666666666,Rh=235,Tl=490,El=380,Ph=2.4,Ih=140,nr=225,Al=-230,Cl=320,Qi=145,ji=245,kh=115,Nn=3,ki=100,Lh=8.5,Dh=10,Nh=45,Uh=70,Bh=6.5,Fh=1,ir=46,An=34,hi={dawn:{skyTop:"#ff9e5e",skyMid:"#ffd089",skyBot:"#fff1c9",sunColor:"#fff4b8",sunGlow:"rgba(255, 224, 130, 0.45)",mountFar:"#c87d55",mountMid:"#9f5d42",cliffBg:"#7a4431",rockTop:"#6c8d3f",rockFace:"#8f593c",rockDeep:"#5b3423",waterTop:"rgba(42, 168, 178, 0.72)",waterBot:"rgba(14, 86, 108, 0.90)",foam:"rgba(225, 252, 255, 0.78)",foliage:"#4f7a2c"},jungle:{skyTop:"#4fa8b8",skyMid:"#95d6c5",skyBot:"#dff5d8",sunColor:"#fff7cc",sunGlow:"rgba(255, 245, 180, 0.4)",mountFar:"#5c937c",mountMid:"#3f7359",cliffBg:"#2e5540",rockTop:"#4b8f38",rockFace:"#7a5438",rockDeep:"#4d3320",waterTop:"rgba(34, 166, 152, 0.74)",waterBot:"rgba(13, 79, 82, 0.91)",foam:"rgba(218, 255, 246, 0.78)",foliage:"#2f6d2c"},canyon:{skyTop:"#e07a47",skyMid:"#f2b16e",skyBot:"#fce2b2",sunColor:"#fff2ba",sunGlow:"rgba(255, 200, 110, 0.42)",mountFar:"#b9643d",mountMid:"#96492c",cliffBg:"#733420",rockTop:"#b0783f",rockFace:"#a55233",rockDeep:"#642c1a",waterTop:"rgba(45, 149, 163, 0.72)",waterBot:"rgba(17, 74, 92, 0.90)",foam:"rgba(220, 248, 255, 0.75)",foliage:"#6a7d32"},grotto:{skyTop:"#2c5364",skyMid:"#4f7f8c",skyBot:"#8db8b5",sunColor:"#e7f5e8",sunGlow:"rgba(180, 235, 220, 0.3)",mountFar:"#3a5d66",mountMid:"#2a464e",cliffBg:"#1e333a",rockTop:"#4e7f63",rockFace:"#5d625e",rockDeep:"#393e3c",waterTop:"rgba(46, 169, 184, 0.76)",waterBot:"rgba(13, 72, 92, 0.92)",foam:"rgba(210, 252, 255, 0.8)",foliage:"#3d6f55"},tropical:{skyTop:"#3c98d1",skyMid:"#7ec9e8",skyBot:"#d9f3f5",sunColor:"#fff6be",sunGlow:"rgba(255, 238, 150, 0.45)",mountFar:"#6199a1",mountMid:"#487a77",cliffBg:"#375c55",rockTop:"#649e3a",rockFace:"#9b6b43",rockDeep:"#614026",waterTop:"rgba(28, 178, 194, 0.72)",waterBot:"rgba(11, 88, 114, 0.90)",foam:"rgba(232, 255, 255, 0.85)",foliage:"#44822b"},geyser:{skyTop:"#64857a",skyMid:"#9eb8a8",skyBot:"#d9e3d5",sunColor:"#fff5d4",sunGlow:"rgba(255, 240, 190, 0.35)",mountFar:"#69786e",mountMid:"#505b53",cliffBg:"#3b423c",rockTop:"#768f56",rockFace:"#6f6556",rockDeep:"#473f36",waterTop:"rgba(54, 163, 168, 0.76)",waterBot:"rgba(18, 82, 92, 0.91)",foam:"rgba(235, 252, 252, 0.82)",foliage:"#587442"},storm:{skyTop:"#263849",skyMid:"#455a6e",skyBot:"#778d9c",sunColor:"#d0dce5",sunGlow:"rgba(175, 200, 220, 0.25)",mountFar:"#394b59",mountMid:"#2a3944",cliffBg:"#1e2932",rockTop:"#4c6d56",rockFace:"#5d554d",rockDeep:"#3a3430",waterTop:"rgba(32, 118, 140, 0.78)",waterBot:"rgba(12, 52, 74, 0.93)",foam:"rgba(212, 236, 246, 0.75)",foliage:"#3a5c44"},cavern:{skyTop:"#3e352b",skyMid:"#635141",skyBot:"#94785b",sunColor:"#ffcf88",sunGlow:"rgba(255, 190, 100, 0.3)",mountFar:"#574637",mountMid:"#423328",cliffBg:"#2e221b",rockTop:"#7c6b4d",rockFace:"#7a5d47",rockDeep:"#4c382a",waterTop:"rgba(38, 146, 152, 0.74)",waterBot:"rgba(14, 72, 82, 0.92)",foam:"rgba(210, 245, 248, 0.75)",foliage:"#5b6639"},volcano:{skyTop:"#7c2b21",skyMid:"#c4582e",skyBot:"#f09f56",sunColor:"#ffe082",sunGlow:"rgba(255, 140, 60, 0.45)",mountFar:"#6d3024",mountMid:"#4e2119",cliffBg:"#361611",rockTop:"#7a4834",rockFace:"#5c3c31",rockDeep:"#39221c",waterTop:"rgba(42, 140, 145, 0.75)",waterBot:"rgba(18, 68, 78, 0.92)",foam:"rgba(255, 224, 190, 0.75)",foliage:"#6b4d2a"},deluge:{skyTop:"#1e3e52",skyMid:"#37677e",skyBot:"#73a5b4",sunColor:"#ffe9aa",sunGlow:"rgba(255, 215, 120, 0.35)",mountFar:"#2c5364",mountMid:"#203f4d",cliffBg:"#162d38",rockTop:"#568548",rockFace:"#7a583f",rockDeep:"#4a3425",waterTop:"rgba(29, 152, 174, 0.76)",waterBot:"rgba(10, 68, 92, 0.93)",foam:"rgba(225, 252, 255, 0.85)",foliage:"#3d703b"}},Rl={pt:{gameTitle:"UGH!",subtitle:"Resgate Pr\xE9-Hist\xF3rico",tagline:"Pedala o helic\xF3ptero de bambu, salva os habitantes das cavernas antes que a cheia suba e sobrevive aos dinossauros!",playSolo:"1 Jogador",playCoop:"2 Jogadores Co-op",startGame:"Jogar Agora",continueGame:"Continuar",levelsBtn:"N\xEDveis & Passwords",howToPlayBtn:"Como Jogar",backBtn:"Voltar",closeBtn:"Fechar",resumeBtn:"Retomar",restartBtn:"Reiniciar N\xEDvel",nextLevelBtn:"Pr\xF3ximo N\xEDvel",menuBtn:"Menu Principal",levelLabel:"N\xEDvel",rescuedLabel:"Resgatados",scoreLabel:"Pontos",hullLabel:"Casco",staminaLabel:"F\xF4lego",floodLabel:"Cheia",comboLabel:"Combo",musicOn:"M\xFAsica ON",musicOff:"M\xFAsica OFF",sfxOn:"Efeitos ON",sfxOff:"Efeitos OFF",crtOn:"CRT ON",crtOff:"CRT OFF",touchOn:"Controlos T\xE1teis ON",touchOff:"Controlos T\xE1teis OFF",pauseTitle:"Jogo em Pausa",levelSelectTitle:"Selecionar N\xEDvel",passwordPlaceholder:"INSERIR PASSWORD",passwordGo:"Ir",passwordInvalid:"Password desconhecida!",passwordAccepted:"N\xEDvel desbloqueado!",lockedHint:"Completa os n\xEDveis anteriores ou usa uma password",levelCompleteTitle:"N\xEDvel Conclu\xEDdo!",campaignVictoryTitle:"Salvaste Toda a Tribo!",campaignVictorySub:"Sobreviveste ao Grande Dil\xFAvio e tornaste-te a lenda dos c\xE9us pr\xE9-hist\xF3ricos!",gameOverTitle:"Fim de Jogo",reasonFlood:"A cheia engoliu um sobrevivente antes do resgate!",reasonCrash:"O teu helic\xF3ptero de bambu partiu-se em peda\xE7os!",reasonDrown:"O helic\xF3ptero afundou-se nas \xE1guas da cheia!",reasonExhausted:"Todos os pilotos perderam as for\xE7as!",statRescues:"Resgates & B\xF3nus",statTime:"B\xF3nus de Rapidez",statHull:"B\xF3nus de Casco",statTotal:"Pontua\xE7\xE3o do N\xEDvel",nextPasswordLabel:"Password do Pr\xF3ximo N\xEDvel",controlsTitle:"Controlos & Regras",p1Label:"Jogador 1",p2Label:"Jogador 2",p1Keys:"Setas (Pedalar/Mover) \u2022 Espa\xE7o / Enter (Pedra)",p2Keys:"W A S D (Pedalar/Mover) \u2022 E / Shift Esq. (Pedra)",pauseKeyHint:"P ou Esc para pausar \u2022 R para reiniciar",rule1:"Pedala para ganhar altitude e aterra suavemente (indicador verde) junto aos passageiros.",rule2:"Leva cada passageiro at\xE9 \xE0 plataforma com o n\xFAmero que ele grita no bal\xE3o de fala.",rule3:"Se um passageiro cair \xE0 \xE1gua, paira logo acima dele para o i\xE7ar com a corda de salvamento!",rule4:"Apanha pedras para abanar fruta ou atordoar dinossauros, e recolhe boosts de vida \u2665 e f\xF4lego \u26A1 pelo ar!",padPrefix:"Plat.",shoutHelp:"SOCORRO!",shoutWater:"\xC1GUA!",shoutPad:"PARA",shoutThanks:"OBRIGADO!",shoutHoist:"I\xC7A!",shoutOof:"AI!",shoutStone:"PEDRA!",boostHealth:"+1 VIDA!",boostHealthFull:"CASCO CHEIO +250",boostStamina:"F\xD4LEGO TURBO!",introTapHint:"Toca no ecr\xE3 para avan\xE7ar",chiefTag:"Chefe Pesado",elderTag:"Anci\xE3o",kidTag:"Jovem",touchLeft:"ESQ",touchRight:"DIR",touchUp:"PEDALAR",touchAction:"PEDRA",volumeLabel:"Volume",gfx3dLabel:"3D",gfx2dLabel:"2D",menuTitle:"Menu & Op\xE7\xF5es",menuBtnShort:"Menu",tabOptions:"Op\xE7\xF5es",fullscreenOn:"Ecr\xE3 Inteiro: ON",fullscreenOff:"Ecr\xE3 Inteiro: OFF",gfx3dFull:"Gr\xE1ficos: 3D",gfx2dFull:"Gr\xE1ficos: 2D Pixel",langLabel:"Idioma"},en:{gameTitle:"UGH!",subtitle:"Prehistoric Flood Rescue",tagline:"Pedal your bamboo chopper, rescue cave dwellers from rising floodwaters, and outsmart prehistoric beasts!",playSolo:"1 Player",playCoop:"2 Players Co-op",startGame:"Play Now",continueGame:"Continue",levelsBtn:"Levels & Passwords",howToPlayBtn:"How to Play",backBtn:"Back",closeBtn:"Close",resumeBtn:"Resume",restartBtn:"Restart Level",nextLevelBtn:"Next Level",menuBtn:"Main Menu",levelLabel:"Level",rescuedLabel:"Rescued",scoreLabel:"Score",hullLabel:"Hull",staminaLabel:"Stamina",floodLabel:"Flood",comboLabel:"Combo",musicOn:"Music: ON",musicOff:"Music: OFF",sfxOn:"SFX: ON",sfxOff:"SFX: OFF",crtOn:"CRT Filter: ON",crtOff:"CRT Filter: OFF",touchOn:"Touch Controls: ON",touchOff:"Touch Controls: OFF",pauseTitle:"Game Paused",levelSelectTitle:"Select Level",passwordPlaceholder:"ENTER PASSWORD",passwordGo:"Go",passwordInvalid:"Unknown password!",passwordAccepted:"Level unlocked!",lockedHint:"Clear earlier levels or enter a classic password",levelCompleteTitle:"Level Cleared!",campaignVictoryTitle:"You Saved the Whole Tribe!",campaignVictorySub:"You conquered the Great Deluge and became a legend of the Stone-Age skies!",gameOverTitle:"Game Over",reasonFlood:"The rising flood swallowed a survivor before rescue!",reasonCrash:"Your bamboo helicopter shattered into splinters!",reasonDrown:"Your chopper sank beneath the rising flood!",reasonExhausted:"All pilots ran completely out of stamina!",statRescues:"Rescues & Tips",statTime:"Speed Bonus",statHull:"Hull Bonus",statTotal:"Level Score",nextPasswordLabel:"Next Level Password",controlsTitle:"Controls & Rules",p1Label:"Player 1",p2Label:"Player 2",p1Keys:"Arrow Keys (Pedal/Steer) \u2022 Space / Enter (Stone)",p2Keys:"W A S D (Pedal/Steer) \u2022 E / Left Shift (Stone)",pauseKeyHint:"P or Esc to open menu \u2022 R to quick-restart",rule1:"Pedal up to lift off and touch down gently (green landing bar) beside waiting passengers.",rule2:"Fly each passenger to the numbered platform shown in their speech bubble.",rule3:"If someone falls in the flood, hover just above them to hoist them up with the rescue rope!",rule4:"Grab stones to shake trees or bonk dinosaurs, and collect \u2665 life and \u26A1 stamina boosts in mid-air!",padPrefix:"Pad",shoutHelp:"HELP!",shoutWater:"WATER!",shoutPad:"TO",shoutThanks:"THANKS!",shoutHoist:"PULL UP!",shoutOof:"OOF!",shoutStone:"ROCK!",boostHealth:"+1 HULL!",boostHealthFull:"FULL HULL +250",boostStamina:"STAMINA TURBO!",introTapHint:"Tap anywhere to continue",chiefTag:"Heavy Chief",elderTag:"Elder",kidTag:"Kid",touchLeft:"LEFT",touchRight:"RIGHT",touchUp:"PEDAL",touchAction:"ROCK",volumeLabel:"Volume",gfx3dLabel:"3D",gfx2dLabel:"2D",menuTitle:"Menu & Options",menuBtnShort:"Menu",tabOptions:"Options",fullscreenOn:"Fullscreen: ON",fullscreenOff:"Fullscreen: OFF",gfx3dFull:"Graphics: 3D",gfx2dFull:"Graphics: 2D Pixel",langLabel:"Language"}};function ra(s){return 440*Math.pow(2,(s-69)/12)}var w=0,De=50,Il=52,un=53,gs=55,Un=57,Pl=58;var Fn=60,Ee=62,Kn=64,Ke=65,Oe=67,Re=69,ff=70;var ts=72,pf=74;var aa=43,ui=45,Qn=46,Bn=48,Oh=[Ee,w,w,Ke,Re,w,Oe,w,Ke,w,Ee,w,Fn,w,w,w,Ee,w,w,Ke,Oe,w,Re,w,Oe,w,Kn,w,Ee,w,w,w,Ke,w,w,Re,ts,w,Re,w,Oe,w,Ke,w,Kn,w,Fn,w,Ee,w,Ke,w,Re,w,Oe,w,Kn,w,Fn,w,Ee,w,w,w],mf=[De,w,w,w,Un,w,w,w,Bn,w,w,w,gs,w,w,w,De,w,w,w,Qn,w,w,w,Bn,w,w,w,De,w,w,w,un,w,w,w,Bn,w,w,w,gs,w,w,w,Bn,w,w,w,Qn,w,w,w,aa,w,w,w,ui,w,w,w,De,w,w,w],gf={0:[De,un,Un,Fn],16:[De,un,Un],24:[Qn,De,un,Un],32:[un,Un,Fn],40:[gs,Pl,Ee],48:[Qn,De,un],56:[ui,Bn,Il,gs],60:[De,un,Un]},Gh=[Ee,w,Ke,w,Re,w,w,Oe,Ke,w,Ee,w,w,w,Fn,w,Ee,w,Ke,w,Oe,w,Re,w,Oe,w,w,w,w,w,w,w,Re,w,ts,w,pf,w,ts,w,Re,w,Oe,w,Ke,w,w,w,Oe,w,Re,w,Ke,w,Ee,w,Kn,w,w,Fn,Ee,w,w,w,Ke,w,Re,w,ts,w,w,Re,Oe,w,Kn,w,Fn,w,w,w,Ee,w,Ke,w,ff,w,Re,w,Oe,w,Kn,w,w,w,w,w,Re,w,Oe,w,Ke,w,Kn,w,Ee,w,Ke,w,Oe,w,Re,w,Ke,w,Ee,w,Kn,w,Fn,w,Ee,w,w,w,w,w,w,w],yf=[De,w,w,w,Un,w,w,w,Bn,w,w,w,ui,w,w,w,De,w,w,w,Qn,w,w,w,aa,w,w,w,ui,w,w,w,un,w,w,w,Bn,w,w,w,De,w,w,w,Qn,w,w,w,aa,w,w,w,Qn,w,w,w,ui,w,w,w,De,w,w,w,un,w,w,w,Bn,w,w,w,Il,w,w,w,Bn,w,w,w,De,w,w,w,Qn,w,w,w,Bn,w,w,w,ui,w,w,w,De,w,w,w,un,w,w,w,Qn,w,w,w,aa,w,w,w,De,w,w,w,ui,w,w,w,De,w,w,w,ui,w,w,w],zh=[w,w,w,w,w,w,w,w,w,w,w,w,Re,w,Oe,w,w,w,w,w,w,w,w,w,ts,w,Re,w,Ee,w,w,w,w,w,w,w,w,w,w,w,Ee,w,Ke,w,Re,w,w,w,w,w,w,w,w,w,w,w,Oe,w,Kn,w,Ee,w,w,w,w,w,w,w,w,w,w,w,ts,w,Re,w,Oe,w,w,w,w,w,w,w,w,w,w,w,Ee,w,Oe,w,Kn,w,w,w,w,w,w,w,w,w,w,w,Re,w,ts,w,Re,w,w,w,w,w,w,w,w,w,w,w,Re,w,Oe,w,Ee,w,w,w],xf={0:[De,un,Un],16:[gs,Pl,Ee],32:[un,Un,Fn],48:[gs,Pl,Ee],64:[un,Un,Fn],80:[Qn,De,un],96:[De,un,Un],112:[ui,Bn,Il]},oa=class{constructor(){this.ctx=null,this.master=null,this.makeupGain=null,this.limiter=null,this.musicGain=null,this.musicBus=null,this.musicFilter=null,this.sfxGain=null,this.noiseBuffer=null,this.musicEnabled=!0,this.sfxEnabled=!0,this.masterVolume=1,this.currentTrack=null,this.stepIndex=0,this.nextNoteTime=0,this.schedulerId=null,this.tension=0,this.rotorRunning=!1,this.rotorOsc=null,this.rotorSubOsc=null,this.rotorFilter=null,this.rotorGain=null,this.rotorLfo=null,this.rotorLfoGain=null}_hasAudioSupport(){return typeof window<"u"&&!!(window.AudioContext||window.webkitAudioContext)}_ensureContext(){if(!this._hasAudioSupport())return!1;if(!this.ctx)try{let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t;let e=this.ctx.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=10,e.ratio.value=4,e.attack.value=.004,e.release.value=.14,this.makeupGain=this.ctx.createGain(),this.makeupGain.gain.value=1.55,this.limiter=this.ctx.createDynamicsCompressor(),this.limiter.threshold.value=-1.5,this.limiter.knee.value=2,this.limiter.ratio.value=20,this.limiter.attack.value=.001,this.limiter.release.value=.06,this.master=this.ctx.createGain(),this.master.gain.value=this.masterVolume,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicEnabled?.78:0,typeof this.ctx.createBiquadFilter=="function"?(this.musicFilter=this.ctx.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=1850,this.musicFilter.Q.value=.6,this.musicFilter.connect(this.musicGain),this.musicBus=this.musicFilter):this.musicBus=this.musicGain,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxEnabled?1:0,this.musicGain.connect(e),this.sfxGain.connect(e),e.connect(this.makeupGain),this.makeupGain.connect(this.limiter),this.limiter.connect(this.master),this.master.connect(this.ctx.destination),this.noiseBuffer=this._createNoiseBuffer(1.2)}catch{return this.ctx=null,!1}return!0}_createNoiseBuffer(t){let e=Math.max(1,Math.floor(this.ctx.sampleRate*t)),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return n}unlock(){this._ensureContext()&&(this.nextNoteTime=this.ctx.currentTime+.04,this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.04),this.musicEnabled&&this.currentTrack&&this._startScheduler()}).catch(()=>{}):this.musicEnabled&&this.currentTrack&&this._startScheduler())}setMasterVolume(t){let e=Math.max(0,Math.min(1.5,Number(t)||0));this.masterVolume=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}setMusicEnabled(t){this.musicEnabled=!!t,this.musicGain&&this.ctx&&this.musicGain.gain.setTargetAtTime(this.musicEnabled?.78:0,this.ctx.currentTime,.04),this.musicEnabled?this.currentTrack&&this._startScheduler():this._stopScheduler()}setSfxEnabled(t){this.sfxEnabled=!!t,this.sfxGain&&this.ctx&&this.sfxGain.gain.setTargetAtTime(this.sfxEnabled?1:0,this.ctx.currentTime,.03),this.sfxEnabled||this.stopRotor()}setTension(t){this.tension=Math.max(0,Math.min(1,Number(t)||0))}playMusic(t){this.currentTrack===t&&this.schedulerId||(this.currentTrack=t,this.stepIndex=0,this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.04),this.musicEnabled&&this._ensureContext()&&this._startScheduler())}stopMusic(){this.currentTrack=null,this._stopScheduler()}_startScheduler(){!this.ctx||!this.currentTrack||this.schedulerId||(this.nextNoteTime=this.ctx.currentTime+.04,typeof window<"u"&&(this.schedulerId=window.setInterval(()=>this._schedulerTick(),28)))}_stopScheduler(){this.schedulerId&&typeof window<"u"&&window.clearInterval(this.schedulerId),this.schedulerId=null}_schedulerTick(){if(!this.ctx||!this.musicEnabled||!this.currentTrack||this.ctx.state==="suspended")return;this.nextNoteTime<this.ctx.currentTime-.1&&(this.nextNoteTime=this.ctx.currentTime+.04);let t=.12;for(;this.nextNoteTime<this.ctx.currentTime+t;){this._scheduleStep(this.stepIndex,this.nextNoteTime);let n=60/(this.currentTrack==="title"?94:104+this.tension*12)/4;this.nextNoteTime+=n;let i=this.currentTrack==="title"?Oh.length:Gh.length;this.stepIndex=(this.stepIndex+1)%i}}_scheduleStep(t,e){let n=this.currentTrack==="title",i=n?Oh:Gh,r=n?mf:yf,a=n?gf:xf,o=t%i.length,c=i[o],l=r[t%r.length];if(a[o]&&this._playWarmPad(a[o],e,n?.95:.85,.055),c>0&&this._playMarimba(ra(c),e,.28,.18),l>0&&this._playPrehistoricBass(ra(l),e,.34,.22),!n){let u=zh[t%zh.length];u>0&&this._playPanFlute(ra(u),e,.38,.11)}let d=t%16;(d===0||d===10)&&this._playLogDrum(e,d===0?92:108,d===0?.22:.14),(d===4||d===12)&&this._playBongo(e,168,.11),(d===3||d===7||d===11||d===15)&&this._playShaker(e,.028)}_playWarmPad(t,e,n,i){let r=this.musicBus||this.musicGain,a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(750,e);let o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.11),o.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(o),o.connect(r);for(let c of t){let l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(ra(c),e),l.connect(a),l.start(e),l.stop(e+n+.03)}}_playMarimba(t,e,n,i){let r=this.musicBus||this.musicGain,a=this.ctx.createOscillator(),o=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(t,e),o.type="sine",o.frequency.setValueAtTime(t*2,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.14,e),l.gain.exponentialRampToValueAtTime(.001,e+.035),c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(i,e+.012),c.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(c),o.connect(l),l.connect(c),c.connect(r),a.start(e),o.start(e),a.stop(e+n+.02),o.stop(e+n+.02)}_playPrehistoricBass(t,e,n,i){let r=this.musicBus||this.musicGain,a=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(t,e),o.type="lowpass",o.frequency.setValueAtTime(340,e),o.frequency.exponentialRampToValueAtTime(160,e+n),c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(i,e+.018),c.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(o),o.connect(c),c.connect(r),a.start(e),a.stop(e+n+.02)}_playPanFlute(t,e,n,i){let r=this.musicBus||this.musicGain,a=this.ctx.createOscillator(),o=this.ctx.createOscillator(),c=this.ctx.createGain(),l=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(t,e),o.type="sine",o.frequency.setValueAtTime(4.2,e),c.gain.setValueAtTime(1.8,e),o.connect(c),c.connect(a.frequency),l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i,e+.06),l.gain.exponentialRampToValueAtTime(1e-4,e+n),a.connect(l),l.connect(r),a.start(e),o.start(e),a.stop(e+n+.02),o.stop(e+n+.02)}_playLogDrum(t,e,n){let i=this.musicBus||this.musicGain,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(e,t),r.frequency.exponentialRampToValueAtTime(44,t+.14),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(n,t+.008),a.gain.exponentialRampToValueAtTime(1e-4,t+.16),r.connect(a),a.connect(i),r.start(t),r.stop(t+.17)}_playBongo(t,e,n){let i=this.musicBus||this.musicGain,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(e,t),r.frequency.exponentialRampToValueAtTime(e*.62,t+.09),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(n,t+.008),a.gain.exponentialRampToValueAtTime(1e-4,t+.11),r.connect(a),a.connect(i),r.start(t),r.stop(t+.12)}_playShaker(t,e){if(!this.noiseBuffer)return;let n=this.musicBus||this.musicGain,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(2600,t),r.Q.value=.8;let a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(e,t+.008),a.gain.exponentialRampToValueAtTime(1e-4,t+.055),i.connect(r),r.connect(a),a.connect(n),i.start(t),i.stop(t+.06)}updateRotor(t,e,n){if(!this.ctx||!this.sfxEnabled||!n||this.ctx.state==="suspended"){this.stopRotor();return}let i=Math.max(0,Math.min(1,t));if(i<.06&&!e){this.rotorGain&&this.rotorGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05);return}this.rotorRunning||this._initRotorNodes();let r=this.ctx.currentTime,a=54+i*34+(e?10:0),o=7.5+i*14.5+(e?3.5:0),c=.09+i*.22+(e?.11:0);this.rotorOsc.frequency.setTargetAtTime(a,r,.05),this.rotorSubOsc.frequency.setTargetAtTime(a*2.02,r,.05),this.rotorLfo.frequency.setTargetAtTime(o,r,.05),this.rotorFilter.frequency.setTargetAtTime(340+i*580,r,.05),this.rotorGain.gain.setTargetAtTime(c,r,.05)}_initRotorNodes(){if(!this.ctx||this.rotorRunning)return;let t=this.ctx.currentTime;this.rotorOsc=this.ctx.createOscillator(),this.rotorSubOsc=this.ctx.createOscillator(),this.rotorFilter=this.ctx.createBiquadFilter(),this.rotorGain=this.ctx.createGain(),this.rotorLfo=this.ctx.createOscillator(),this.rotorLfoGain=this.ctx.createGain(),this.rotorOsc.type="triangle",this.rotorOsc.frequency.setValueAtTime(60,t),this.rotorSubOsc.type="sawtooth",this.rotorSubOsc.frequency.setValueAtTime(120,t),this.rotorFilter.type="lowpass",this.rotorFilter.frequency.setValueAtTime(420,t),this.rotorFilter.Q.value=2.2,this.rotorGain.gain.setValueAtTime(1e-4,t),this.rotorLfo.type="sine",this.rotorLfo.frequency.setValueAtTime(12,t),this.rotorLfoGain.gain.setValueAtTime(110,t),this.rotorLfo.connect(this.rotorLfoGain),this.rotorLfoGain.connect(this.rotorFilter.frequency);let e=this.ctx.createGain();e.gain.value=.4,this.rotorOsc.connect(this.rotorFilter),this.rotorSubOsc.connect(e),e.connect(this.rotorFilter),this.rotorFilter.connect(this.rotorGain),this.rotorGain.connect(this.sfxGain),this.rotorOsc.start(t),this.rotorSubOsc.start(t),this.rotorLfo.start(t),this.rotorRunning=!0}stopRotor(){if(this.rotorRunning){try{let t=this.ctx?this.ctx.currentTime:0;this.rotorGain&&this.ctx&&this.rotorGain.gain.setTargetAtTime(1e-4,t,.02),this.rotorOsc&&this.rotorOsc.stop(t+.06),this.rotorSubOsc&&this.rotorSubOsc.stop(t+.06),this.rotorLfo&&this.rotorLfo.stop(t+.06)}catch{}this.rotorRunning=!1,this.rotorOsc=null,this.rotorSubOsc=null,this.rotorFilter=null,this.rotorGain=null,this.rotorLfo=null,this.rotorLfoGain=null}}_canPlaySfx(){return!this.sfxEnabled||!this._ensureContext()?!1:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx.state==="running")}_tone(t,e,n,i="sine",r=.25,a=0){if(!this._canPlaySfx())return;let o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=i,c.frequency.setValueAtTime(Math.max(20,t),o),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(r,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l),l.connect(this.sfxGain),c.start(o),c.stop(o+n+.02)}_noise(t,e,n="bandpass",i=.25,r=0){if(!this._canPlaySfx()||!this.noiseBuffer)return;let a=this.ctx.currentTime+r,o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;let c=this.ctx.createBiquadFilter();c.type=n,c.frequency.setValueAtTime(e,a),c.Q.value=1.4;let l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(i,a+.01),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(c),c.connect(l),l.connect(this.sfxGain),o.start(a),o.stop(a+t+.02)}playUiClick(){this._tone(420,620,.06,"triangle",.34)}playCaveCall(){this._tone(210,155,.12,"sawtooth",.36,0),this._tone(240,310,.14,"triangle",.32,.11)}playBoard(){this._tone(320,660,.09,"triangle",.42,0),this._tone(520,880,.11,"sine",.34,.06)}playDeliver(t=1){let e=523.25*Math.pow(1.06,Math.min(t-1,5));this._tone(e,e,.11,"triangle",.44,0),this._tone(e*1.25,e*1.25,.12,"triangle",.44,.07),this._tone(e*1.5,e*1.5,.18,"sine",.48,.14)}playSoftLand(){this._tone(135,68,.09,"sine",.38,0)}playHardHit(){this._tone(180,55,.16,"sawtooth",.55,0),this._noise(.14,950,"bandpass",.5,0)}playCrash(){this._tone(280,42,.36,"sawtooth",.62,0),this._noise(.35,700,"lowpass",.68,0),this._tone(480,190,.25,"triangle",.38,.12)}playSplash(t=!1){this._noise(t?.36:.2,t?800:1200,"bandpass",t?.56:.4,0),this._tone(280,560,.12,"sine",.28,.05),t&&this._tone(340,680,.14,"sine",.3,.12)}playStonePickup(){this._tone(190,260,.07,"triangle",.38,0)}playStoneDrop(){this._tone(460,170,.22,"sine",.36,0)}playTreeHit(){this._noise(.16,1800,"bandpass",.42,0),this._tone(350,520,.08,"triangle",.36,.04)}playFruitEat(){this._tone(440,660,.09,"sine",.42,0),this._tone(660,880,.09,"sine",.42,.06),this._tone(880,1175,.15,"triangle",.46,.12)}playRopeLatch(){this._tone(340,520,.08,"triangle",.36,0),this._tone(520,680,.09,"sine",.3,.05)}playBoostHealth(){this._tone(523.25,659.25,.1,"sine",.38,0),this._tone(659.25,783.99,.1,"sine",.38,.07),this._tone(783.99,1046.5,.18,"triangle",.42,.14)}playBoostStamina(){this._tone(392,587.33,.08,"triangle",.36,0),this._tone(587.33,783.99,.08,"triangle",.36,.05),this._tone(783.99,1174.66,.16,"sine",.4,.1)}playDinoBonk(){this._tone(260,580,.08,"triangle",.56,0),this._tone(580,180,.18,"sine",.46,.05),this._tone(740,920,.1,"sine",.3,.18)}playPteroScreech(){this._tone(680,960,.1,"triangle",.22,0),this._tone(960,580,.13,"triangle",.2,.09)}playTriceraCharge(){this._tone(130,75,.2,"sawtooth",.44,0),this._noise(.16,480,"lowpass",.4,.02)}playDinoSneeze(){this._tone(220,520,.14,"sine",.3,0),this._noise(.32,1600,"bandpass",.58,.14)}playThunder(){this._noise(.65,220,"lowpass",.62,0)}playVictory(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>{this._tone(e,e,.16,"triangle",.48,n*.11)})}playGameOver(){[392,349.23,311.13,261.63].forEach((e,n)=>{this._tone(e,e*.94,.22,"sawtooth",.38,n*.18)})}};var Cn=[{id:1,password:"AMANHECER",biome:"dawn",namePt:"Vale do Amanhecer",nameEn:"Dawn Valley",tipPt:"Pedala devagar, aterra suavemente nas plataformas e leva cada passageiro ao n\xFAmero certo!",tipEn:"Pedal gently, touch down softly on platforms, and carry each passenger to their requested pad!",initialWaterY:560,maxWaterY:260,waterRiseSpeed:4.2,windBase:0,rain:!1,spawnP1:{x:165,y:444},spawnP2:{x:225,y:444},platforms:[{padId:1,x:90,y:465,w:185,h:32,hasCave:!0},{padId:2,x:405,y:345,w:170,h:30,hasCave:!0},{padId:3,x:685,y:215,w:195,h:32,hasCave:!0}],obstacles:[],trees:[{x:495,y:345,fruits:3}],stonePiles:[{x:120,y:465}],boosts:[{x:335,y:290,type:"stamina"},{x:615,y:270,type:"health"}],enemies:[],geysers:[],passengers:[{fromPad:1,toPad:2,type:"normal",delay:.4},{fromPad:2,toPad:3,type:"elder",delay:3},{fromPad:1,toPad:3,type:"kid",delay:7}]},{id:2,password:"BAMBU",biome:"jungle",namePt:"Desfiladeiro dos Pedais",nameEn:"Pedal Gorge",tipPt:"Apanha pedras na pilha para abanar frutas da \xE1rvore ou atordoar o pterod\xE1ctilo!",tipEn:"Pick up stones to knock fruit from trees or bonk the patrolling pterodactyl!",initialWaterY:560,maxWaterY:235,waterRiseSpeed:4.4,windBase:0,rain:!1,spawnP1:{x:155,y:448},spawnP2:{x:205,y:448},platforms:[{padId:1,x:70,y:470,w:175,h:32,hasCave:!0},{padId:2,x:690,y:420,w:175,h:30,hasCave:!0},{padId:3,x:375,y:295,w:185,h:30,hasCave:!0},{padId:4,x:105,y:170,w:190,h:32,hasCave:!0}],obstacles:[],trees:[{x:468,y:295,fruits:3}],stonePiles:[{x:102,y:470},{x:725,y:420}],boosts:[{x:305,y:370,type:"stamina"},{x:635,y:230,type:"health"}],enemies:[{type:"pterodactyl",x:520,y:210,minX:250,maxX:830,speed:95,amp:20}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:4,type:"elder",delay:2.5},{fromPad:3,toPad:4,type:"normal",delay:6.5},{fromPad:2,toPad:3,type:"kid",delay:11}]},{id:3,password:"TRICERA",biome:"canyon",namePt:"Rochedo do Tricer\xE1topo",nameEn:"Triceratops Crag",tipPt:"Cuidado ao aterrar perto do Tricer\xE1topo! Atira-lhe uma pedra antes de recolher passageiros.",tipEn:"Watch out when landing near the Triceratops! Drop a stone on it to stun it first.",initialWaterY:560,maxWaterY:220,waterRiseSpeed:4.5,windBase:6,rain:!1,spawnP1:{x:145,y:438},spawnP2:{x:195,y:438},platforms:[{padId:1,x:65,y:460,w:175,h:32,hasCave:!0},{padId:2,x:455,y:415,w:230,h:32,hasCave:!0},{padId:3,x:725,y:265,w:175,h:30,hasCave:!0},{padId:4,x:205,y:175,w:195,h:32,hasCave:!0}],obstacles:[],trees:[{x:290,y:175,fruits:3}],stonePiles:[{x:100,y:460},{x:760,y:265}],boosts:[{x:350,y:315,type:"stamina"},{x:565,y:220,type:"health"}],enemies:[{type:"triceratops",padId:2,x:560,y:415,minX:475,maxX:665,speed:58}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:4,type:"heavy",delay:2},{fromPad:2,toPad:3,type:"kid",delay:6.5},{fromPad:3,toPad:4,type:"elder",delay:11.5}]},{id:4,password:"CASCATA",biome:"grotto",namePt:"Cavernas da Cascata",nameEn:"Waterfall Grotto",tipPt:"Cuidado com os arcos de rocha por cima! N\xE3o deixes o rotor tocar no teto.",tipEn:"Watch the overhanging rock arches! Keep your bamboo rotor clear of ceilings.",initialWaterY:560,maxWaterY:210,waterRiseSpeed:4.5,windBase:0,rain:!1,spawnP1:{x:145,y:448},spawnP2:{x:195,y:448},platforms:[{padId:1,x:65,y:470,w:175,h:32,hasCave:!0},{padId:2,x:710,y:445,w:175,h:32,hasCave:!0},{padId:3,x:390,y:315,w:185,h:30,hasCave:!0},{padId:4,x:380,y:155,w:205,h:32,hasCave:!0}],obstacles:[{x:255,y:225,w:85,h:50},{x:625,y:225,w:85,h:50}],trees:[{x:475,y:315,fruits:3}],stonePiles:[{x:95,y:470},{x:745,y:445}],boosts:[{x:295,y:365,type:"stamina"},{x:660,y:155,type:"health"}],enemies:[{type:"pterodactyl",x:480,y:235,minX:110,maxX:850,speed:108,amp:16}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"elder",delay:.4},{fromPad:2,toPad:4,type:"normal",delay:2.2},{fromPad:1,toPad:4,type:"heavy",delay:7},{fromPad:2,toPad:3,type:"kid",delay:11.5}]},{id:5,password:"ESPIRRO",biome:"tropical",namePt:"Sopro do Gigante",nameEn:"Giant\u2019s Sneeze",tipPt:"Quando o Dino inchar as bochechas, prepara-te para a rajada de vento do espirro!",tipEn:"When the wall Dino puffs its cheeks, brace for a mighty sneeze gust!",initialWaterY:560,maxWaterY:205,waterRiseSpeed:4.5,windBase:-8,rain:!1,spawnP1:{x:150,y:448},spawnP2:{x:200,y:448},platforms:[{padId:1,x:70,y:470,w:175,h:32,hasCave:!0},{padId:2,x:690,y:430,w:185,h:32,hasCave:!0},{padId:3,x:110,y:280,w:185,h:30,hasCave:!0},{padId:4,x:635,y:170,w:200,h:32,hasCave:!0}],obstacles:[{x:425,y:260,w:110,h:48}],trees:[{x:200,y:280,fruits:3},{x:740,y:430,fruits:2}],stonePiles:[{x:100,y:470},{x:715,y:430}],boosts:[{x:480,y:375,type:"stamina"},{x:480,y:185,type:"health"}],enemies:[{type:"sneeze",x:40,y:340,dir:1,range:430,cycle:6},{type:"pterodactyl",x:540,y:140,minX:280,maxX:870,speed:105,amp:20}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"heavy",delay:.4},{fromPad:2,toPad:4,type:"normal",delay:2},{fromPad:1,toPad:4,type:"elder",delay:6},{fromPad:3,toPad:4,type:"heavy",delay:10.5},{fromPad:2,toPad:3,type:"kid",delay:14.5}]},{id:6,password:"GEISER",biome:"geyser",namePt:"G\xEAiseres de Vapor",nameEn:"Steam Geysers",tipPt:"Usa os jatos de vapor dos g\xEAiseres para poupar f\xF4lego ao subir para o topo!",tipEn:"Ride the rising steam geysers to save stamina on high climbs!",initialWaterY:560,maxWaterY:195,waterRiseSpeed:4.5,windBase:0,rain:!1,spawnP1:{x:135,y:453},spawnP2:{x:185,y:453},platforms:[{padId:1,x:55,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:455,w:175,h:32,hasCave:!0},{padId:3,x:390,y:365,w:175,h:30,hasCave:!0},{padId:4,x:100,y:215,w:175,h:30,hasCave:!0},{padId:5,x:645,y:155,w:205,h:32,hasCave:!0}],obstacles:[],trees:[{x:475,y:365,fruits:3},{x:188,y:215,fruits:2}],stonePiles:[{x:88,y:475},{x:755,y:455}],boosts:[{x:295,y:265,type:"stamina"},{x:605,y:270,type:"health"}],enemies:[{type:"pterodactyl",x:500,y:235,minX:210,maxX:830,speed:118,amp:24}],geysers:[{x:295,y:555,width:64,height:340,strength:390,period:5,phase:0},{x:605,y:555,width:64,height:360,strength:410,period:5,phase:2.5}],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:5,type:"elder",delay:2},{fromPad:3,toPad:4,type:"kid",delay:5.5},{fromPad:1,toPad:4,type:"heavy",delay:9.5},{fromPad:4,toPad:5,type:"normal",delay:14}]},{id:7,password:"TEMPESTADE",biome:"storm",namePt:"Tempestade Jur\xE1ssica",nameEn:"Jurassic Storm",tipPt:"Vento forte e chuva! Compensa o vento lateral ao aterrar e salva r\xE1pido quem est\xE1 em baixo.",tipEn:"Heavy storm winds! Counteract the crosswind on landing and evacuate lower pads fast.",initialWaterY:555,maxWaterY:190,waterRiseSpeed:4.7,windBase:28,rain:!0,spawnP1:{x:135,y:448},spawnP2:{x:185,y:448},platforms:[{padId:1,x:55,y:470,w:170,h:32,hasCave:!0},{padId:2,x:720,y:440,w:175,h:32,hasCave:!0},{padId:3,x:385,y:340,w:185,h:30,hasCave:!0},{padId:4,x:80,y:200,w:180,h:30,hasCave:!0},{padId:5,x:675,y:150,w:205,h:32,hasCave:!0}],obstacles:[{x:435,y:190,w:90,h:42}],trees:[{x:475,y:340,fruits:3},{x:760,y:440,fruits:2}],stonePiles:[{x:88,y:470},{x:418,y:340}],boosts:[{x:305,y:390,type:"stamina"},{x:615,y:270,type:"health"}],enemies:[{type:"triceratops",padId:3,x:475,y:340,minX:405,maxX:550,speed:64},{type:"pterodactyl",x:320,y:135,minX:230,maxX:700,speed:122,amp:18}],geysers:[],passengers:[{fromPad:1,toPad:4,type:"normal",delay:.4},{fromPad:2,toPad:5,type:"heavy",delay:1.8},{fromPad:1,toPad:3,type:"kid",delay:5.5},{fromPad:3,toPad:5,type:"elder",delay:9.5},{fromPad:4,toPad:5,type:"normal",delay:13.5}]},{id:8,password:"ESTALACTITE",biome:"cavern",namePt:"Labirinto de Estalactites",nameEn:"Stalactite Cavern",tipPt:"Navega entre as estalactites e mant\xE9m pedras prontas para atordoar os monstros!",tipEn:"Thread carefully past stalactites and keep a stone ready for the beasts!",initialWaterY:560,maxWaterY:185,waterRiseSpeed:4.9,windBase:0,rain:!1,spawnP1:{x:140,y:448},spawnP2:{x:190,y:448},platforms:[{padId:1,x:60,y:470,w:170,h:32,hasCave:!0},{padId:2,x:715,y:460,w:185,h:32,hasCave:!0},{padId:3,x:390,y:350,w:185,h:30,hasCave:!0},{padId:4,x:115,y:205,w:180,h:30,hasCave:!0},{padId:5,x:660,y:150,w:205,h:32,hasCave:!0}],obstacles:[{x:270,y:0,w:58,h:118},{x:595,y:0,w:58,h:118},{x:280,y:245,w:72,h:48},{x:610,y:255,w:72,h:48}],trees:[{x:480,y:350,fruits:3},{x:205,y:205,fruits:2}],stonePiles:[{x:92,y:470},{x:750,y:460}],boosts:[{x:475,y:255,type:"stamina"},{x:645,y:345,type:"health"}],enemies:[{type:"triceratops",padId:2,x:800,y:460,minX:735,maxX:880,speed:66},{type:"pterodactyl",x:470,y:180,minX:290,maxX:670,speed:128,amp:20}],geysers:[{x:320,y:555,width:58,height:300,strength:360,period:5.5,phase:0}],passengers:[{fromPad:1,toPad:4,type:"elder",delay:.4},{fromPad:2,toPad:5,type:"normal",delay:2},{fromPad:1,toPad:3,type:"heavy",delay:6},{fromPad:3,toPad:5,type:"kid",delay:10.5},{fromPad:2,toPad:4,type:"normal",delay:14.5}]},{id:9,password:"VULCAO",biome:"volcano",namePt:"Cratera do Vulc\xE3o",nameEn:"Volcano Crater",tipPt:"Dois pterod\xE1ctilos vigiam a cratera! Usa as correntes t\xE9rmicas com intelig\xEAncia.",tipEn:"Two pterodactyls guard the crater! Leverage the thermal updrafts wisely.",initialWaterY:560,maxWaterY:180,waterRiseSpeed:5.2,windBase:-18,rain:!1,spawnP1:{x:135,y:453},spawnP2:{x:185,y:453},platforms:[{padId:1,x:55,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:455,w:175,h:32,hasCave:!0},{padId:3,x:390,y:365,w:185,h:30,hasCave:!0},{padId:4,x:95,y:205,w:185,h:30,hasCave:!0},{padId:5,x:670,y:145,w:205,h:32,hasCave:!0}],obstacles:[{x:430,y:175,w:96,h:48}],trees:[{x:485,y:365,fruits:3},{x:185,y:205,fruits:3}],stonePiles:[{x:88,y:475},{x:758,y:455},{x:422,y:365}],boosts:[{x:295,y:280,type:"stamina"},{x:625,y:270,type:"health"}],enemies:[{type:"pterodactyl",x:350,y:270,minX:140,maxX:840,speed:126,amp:20},{type:"pterodactyl",x:640,y:115,minX:280,maxX:870,speed:134,amp:14},{type:"sneeze",x:920,y:300,dir:-1,range:360,cycle:5.5}],geysers:[{x:265,y:555,width:60,height:340,strength:395,period:4.5,phase:.5},{x:615,y:555,width:60,height:350,strength:405,period:4.5,phase:2.75}],passengers:[{fromPad:1,toPad:4,type:"heavy",delay:.4},{fromPad:2,toPad:5,type:"normal",delay:1.8},{fromPad:1,toPad:3,type:"elder",delay:5},{fromPad:2,toPad:3,type:"kid",delay:8.5},{fromPad:3,toPad:5,type:"heavy",delay:12.5},{fromPad:4,toPad:5,type:"normal",delay:16.5}]},{id:10,password:"DILUVIO",biome:"deluge",namePt:"O Grande Dil\xFAvio",nameEn:"The Great Deluge",tipPt:"Final \xE9pico! Evacua toda a tribo para o santu\xE1rio no cimo antes que o dil\xFAvio cubra tudo!",tipEn:"Epic finale! Evacuate the entire tribe to the summit sanctuary before the deluge hits!",initialWaterY:560,maxWaterY:175,waterRiseSpeed:5.5,windBase:20,rain:!0,spawnP1:{x:130,y:453},spawnP2:{x:180,y:453},platforms:[{padId:1,x:50,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:465,w:180,h:32,hasCave:!0},{padId:3,x:390,y:360,w:195,h:30,hasCave:!0},{padId:4,x:95,y:230,w:175,h:30,hasCave:!0},{padId:5,x:640,y:135,w:235,h:34,hasCave:!0}],obstacles:[{x:320,y:175,w:74,h:46},{x:530,y:0,w:54,h:95}],trees:[{x:490,y:360,fruits:3},{x:180,y:230,fruits:3}],stonePiles:[{x:84,y:475},{x:760,y:465},{x:420,y:360}],boosts:[{x:275,y:280,type:"stamina"},{x:625,y:265,type:"health"}],enemies:[{type:"triceratops",padId:3,x:485,y:360,minX:410,maxX:565,speed:68},{type:"pterodactyl",x:510,y:210,minX:250,maxX:850,speed:138,amp:22},{type:"sneeze",x:38,y:315,dir:1,range:360,cycle:5.8}],geysers:[{x:275,y:555,width:62,height:350,strength:415,period:4.2,phase:0}],passengers:[{fromPad:1,toPad:5,type:"elder",delay:.4},{fromPad:2,toPad:5,type:"heavy",delay:1.8},{fromPad:1,toPad:4,type:"kid",delay:5},{fromPad:2,toPad:3,type:"normal",delay:8.5},{fromPad:3,toPad:5,type:"heavy",delay:12.5},{fromPad:4,toPad:5,type:"normal",delay:16.5}]},{id:11,password:"ALDEIA",isSpecial:!0,worldWidth:2400,biome:"tropical",namePt:"\u2605 Travessia das Aldeias",nameEn:"\u2605 Village Crossing",tipPt:"N\xEDvel Especial! Voa da esquerda para a direita para levar o alde\xE3o da Aldeia Oeste (1) at\xE9 \xE0 Aldeia Leste (3)!",tipEn:"Special Level! Fly left-to-right across the valley to carry the villager from West Village (1) to East Village (3)!",initialWaterY:560,maxWaterY:360,waterRiseSpeed:2.6,windBase:4,rain:!1,spawnP1:{x:150,y:438},spawnP2:{x:205,y:438},platforms:[{padId:1,x:70,y:460,w:210,h:32,hasCave:!0},{padId:2,x:1100,y:375,w:220,h:32,hasCave:!0},{padId:3,x:2110,y:420,w:220,h:32,hasCave:!0}],obstacles:[{x:640,y:195,w:120,h:52},{x:1620,y:215,w:130,h:52}],trees:[{x:1210,y:375,fruits:4},{x:2210,y:420,fruits:3}],stonePiles:[{x:105,y:460},{x:1140,y:375}],boosts:[{x:520,y:320,type:"stamina"},{x:920,y:265,type:"health"},{x:1685,y:325,type:"stamina"}],enemies:[{type:"pterodactyl",x:760,y:290,minX:420,maxX:1040,speed:105,amp:24},{type:"pterodactyl",x:1750,y:270,minX:1400,maxX:2040,speed:115,amp:26}],geysers:[{x:920,y:555,width:64,height:340,strength:390,period:5,phase:0}],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:3,type:"elder",delay:2},{fromPad:1,toPad:2,type:"kid",delay:5.5}]},{id:12,password:"CARAVANA",isSpecial:!0,worldWidth:2800,biome:"volcano",namePt:"\u2605 Rota do Vulc\xE3o",nameEn:"\u2605 Volcano Caravan",tipPt:"Expedi\xE7\xE3o Especial! Cruza o desfiladeiro vulc\xE2nico da esquerda para a direita usando os g\xEAiseres at\xE9 \xE0 Aldeia do Cume (4)!",tipEn:"Special Expedition! Cross the volcanic gorge left-to-right riding steam geysers to Summit Village (4)!",initialWaterY:560,maxWaterY:320,waterRiseSpeed:2.8,windBase:10,rain:!1,spawnP1:{x:150,y:443},spawnP2:{x:205,y:443},platforms:[{padId:1,x:70,y:465,w:200,h:32,hasCave:!0},{padId:2,x:960,y:410,w:230,h:32,hasCave:!0},{padId:3,x:1800,y:315,w:210,h:32,hasCave:!0},{padId:4,x:2510,y:240,w:220,h:34,hasCave:!0}],obstacles:[{x:560,y:215,w:115,h:50},{x:1460,y:185,w:120,h:52},{x:2180,y:140,w:105,h:48}],trees:[{x:1070,y:410,fruits:3},{x:1900,y:315,fruits:4}],stonePiles:[{x:102,y:465},{x:1e3,y:410},{x:1835,y:315}],boosts:[{x:615,y:335,type:"stamina"},{x:1520,y:295,type:"health"},{x:2235,y:245,type:"stamina"}],enemies:[{type:"triceratops",padId:2,x:1075,y:410,minX:985,maxX:1170,speed:62},{type:"pterodactyl",x:1550,y:255,minX:1240,maxX:1760,speed:120,amp:24},{type:"pterodactyl",x:2240,y:220,minX:2030,maxX:2470,speed:125,amp:22}],geysers:[{x:740,y:555,width:64,height:360,strength:410,period:4.8,phase:0},{x:1560,y:555,width:64,height:370,strength:420,period:4.8,phase:2.2},{x:2290,y:555,width:64,height:390,strength:430,period:4.6,phase:1}],passengers:[{fromPad:1,toPad:4,type:"heavy",delay:.4},{fromPad:2,toPad:4,type:"kid",delay:2.5},{fromPad:3,toPad:4,type:"elder",delay:5}]}];function Vh(s){if(!s||typeof s!="string")return null;let t=s.trim().toUpperCase();return Cn.find(e=>e.password===t)||null}var sr={normal:{weight:1,fare:300,color:"#e67e22",hair:"#3d2415",size:1},elder:{weight:.72,fare:400,color:"#9b7b56",hair:"#e8e4dc",size:.94},heavy:{weight:1.48,fare:550,color:"#c0392b",hair:"#2a1810",size:1.24},kid:{weight:.65,fare:350,color:"#27ae60",hair:"#5a3319",size:.8}},rr=class{constructor(t,e,n){this.playerIndex=t,this.x=e,this.y=n,this.vx=0,this.vy=0,this.w=ir,this.h=An,this.tilt=0,this.facing=1,this.rotorAngle=0,this.rotorRpm=.2,this.pedalPhase=0,this.isPedaling=!1,this.hull=Nn,this.stamina=ki,this.invulnTimer=0,this.landed=!1,this.landedPadId=null,this.passenger=null,this.hoistingPassenger=null,this.carryingStone=!1,this.waterDipTimer=0,this.alive=!0,this.rescueRopeLen=0,this.skidCompress=0,this.sweatTimer=0,this.actionCooldown=0,this.staminaBoostTimer=0,this.bodyColor=t===0?"#d88b3a":"#3a9fd8",this.bandanaColor=t===0?"#e64227":"#2ecc71"}getWeightMultiplier(){let t=1;return this.passenger&&(t+=(this.passenger.weight-.55)*.36),this.carryingStone&&(t+=.14),t}updatePhysics(t,e,n=0){if(!this.alive)return;this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-t)),this.actionCooldown>0&&(this.actionCooldown=Math.max(0,this.actionCooldown-t)),this.skidCompress>0&&(this.skidCompress=Math.max(0,this.skidCompress-t*5)),this.staminaBoostTimer>0&&(this.staminaBoostTimer=Math.max(0,this.staminaBoostTimer-t));let i=this.staminaBoostTimer>0,r=!!e.up&&(i||this.stamina>.5),a=!!e.left,o=!!e.right,c=!!e.down;if(this.isPedaling=r,this.landed){this.vx=0,this.vy=0,this.tilt*=.8,this.stamina=Math.min(ki,this.stamina+Dh*t),this.rotorRpm=Math.max(.15,this.rotorRpm-t*.9),this.rotorAngle+=this.rotorRpm*14*t,r?(this.landed=!1,this.landedPadId=null,this.vy=-78,this.y-=2):(a||o)&&(this.facing=o?1:-1);return}let l=this.getWeightMultiplier(),d=Rh*l;if(r){if(d-=i?Tl*1.12:Tl,i)this.stamina=Math.min(ki,this.stamina+14*t);else{let m=Lh*(.85+.25*l);this.stamina=Math.max(0,this.stamina-m*t)}this.pedalPhase+=t*15,this.rotorRpm=Math.min(1,this.rotorRpm+t*3.4)}else this.rotorRpm=Math.max(.28,this.rotorRpm-t*.75),this.stamina=Math.min(ki,this.stamina+(i?14:2.2)*t),c&&(d+=Ih);let u=n,h=i?El*1.15:El;a&&(u-=h,this.facing=-1),o&&(u+=h,this.facing=1),u-=this.vx*Ph,this.vx+=u*t,this.vy+=d*t,this.vx>nr&&(this.vx=nr),this.vx<-nr&&(this.vx=-nr),this.vy<Al&&(this.vy=Al),this.vy>Cl&&(this.vy=Cl),this.x+=this.vx*t,this.y+=this.vy*t;let f=Math.max(-.28,Math.min(.28,this.vx/480));this.tilt+=(f-this.tilt)*Math.min(1,t*10),this.rotorAngle+=(6+this.rotorRpm*24)*t}},la=class{constructor(t,e,n){this.id=t,this.fromPad=e.fromPad,this.toPad=e.toPad,this.type=e.type||"normal",this.delay=e.delay||0;let i=sr[this.type]||sr.normal;this.weight=i.weight,this.fare=i.fare,this.tunicColor=i.color,this.hairColor=i.hair,this.scale=i.size;let r=n.find(a=>a.padId===this.fromPad);this.pad=r,this.x=r?r.x+56+t%3*18:100,this.y=r?r.y:400,this.vx=0,this.vy=0,this.state=this.delay<=.5?"waiting":"spawning",this.spawnTimer=this.delay,this.boardTarget=null,this.hoistCarrier=null,this.panic=!1,this.shoutText="",this.shoutTimer=0,this.bobPhase=t*1.4,this.waterBob=0,this.drownTimer=0,this.waitDuration=0,this.deliverTimer=0,this.exitTargetX=this.x}},ca=class{constructor(t,e,n,i,r){this.x=t,this.y=e,this.vx=n,this.vy=i,this.r=7,this.ownerIndex=r,this.active=!0,this.rotation=0}update(t){this.active&&(this.vy+=460*t,this.x+=this.vx*t,this.y+=this.vy*t,this.rotation+=t*7)}},ha=class{constructor(t,e){this.x=t,this.y=e,this.vx=(Math.random()-.5)*45,this.vy=-40,this.r=9,this.active=!0,this.landed=!1,this.life=18,this.bob=Math.random()*Math.PI*2}},ys=class{constructor(t,e,n="stamina",i=!1){this.x=t,this.y=e,this.baseY=e,this.type=n==="health"?"health":"stamina",this.r=14,this.active=!0,this.bobPhase=Math.random()*Math.PI*2,this.life=28,this.permanent=!!i}},ua=class{constructor(t){this.type=t.type,this.x=t.x,this.y=t.y,this.baseY=t.y,this.minX=t.minX??t.x-80,this.maxX=t.maxX??t.x+80,this.speed=t.speed||90,this.dir=t.dir||1,this.amp=t.amp||18,this.padId=t.padId||null,this.range=t.range||340,this.cycle=t.cycle||6,this.phase=Math.random()*Math.PI*2,this.stunTimer=0,this.agitated=!1,this.sneezeTimer=1.5,this.isSneezing=!1,this.isInhaling=!1,this.wingPhase=0}},da=class{constructor(t){this.x=t.x,this.y=t.y,this.width=t.width||60,this.height=t.height||320,this.strength=t.strength||380,this.period=t.period||5,this.phase=t.phase||0,this.active=!1,this.power=0}update(t){let e=(t+this.phase)%this.period/this.period;if(e>=.25&&e<=.78){this.active=!0;let n=(e-.25)/.53;this.power=Math.sin(n*Math.PI)}else this.active=!1,this.power=0}},Rn=class{constructor(t,e,n,i,r,a,o,c=220){this.x=t,this.y=e,this.vx=n,this.vy=i,this.color=r,this.size=a,this.life=o,this.maxLife=o,this.gravity=c}},On=class{constructor(t,e,n,i="#fff7d6"){this.x=t,this.y=e,this.text=n,this.color=i,this.life=1.35,this.maxLife=1.35}};var Hh="ugh_remake_save_v1";function _f(){try{return typeof window<"u"?window.localStorage:null}catch{return null}}var fa=class{constructor(t={}){this.audio=t.audio||null,this.storage=t.storage!==void 0?t.storage:_f(),this.lang=t.lang||"pt",this.onStateChange=t.onStateChange||null,this.state="title",this.playersCount=1,this.currentLevelIndex=0,this.score=0,this.levelScore=0,this.combo=1,this.comboTimer=0,this.gameOverReason="",this.progress=this._loadProgress(),this.level=Cn[0],this.levelTime=0,this.cameraX=0,this.waterY=560,this.choppers=[],this.passengers=[],this.stones=[],this.fruits=[],this.boosts=[],this._boostSpawnTimer=14,this.trees=[],this.stonePiles=[],this.enemies=[],this.geysers=[],this.particles=[],this.floatingTexts=[],this.rainDrops=[],this.lightningAlpha=0,this.lightningTimer=4,this.lastStats={rescuesScore:0,timeBonus:0,hullBonus:0,totalLevelScore:0,stars:3,nextPassword:""},this.startDemo()}_loadProgress(){let t={unlockedLevel:1,highScore:0,stars:{},bestScores:{}};if(!this.storage)return t;try{let e=this.storage.getItem(Hh);if(!e)return t;let n=JSON.parse(e);return{unlockedLevel:Math.max(1,Math.min(Cn.length,Number(n.unlockedLevel)||1)),highScore:Number(n.highScore)||0,stars:n.stars&&typeof n.stars=="object"?n.stars:{},bestScores:n.bestScores&&typeof n.bestScores=="object"?n.bestScores:{}}}catch{return t}}_saveProgress(){if(this.storage)try{this.storage.setItem(Hh,JSON.stringify(this.progress))}catch{}}unlockLevel(t){t>this.progress.unlockedLevel&&(this.progress.unlockedLevel=Math.min(Cn.length,t),this._saveProgress())}t(t){return(Rl[this.lang]||Rl.pt)[t]||t}setLang(t){this.lang=t==="en"?"en":"pt",this._emitState()}_emitState(){this.onStateChange&&this.onStateChange(this.state)}_setState(t){this.state=t,t!=="playing"&&this.audio?.stopRotor(),this._emitState()}startDemo(){this._setupLevel(0,1,!0),this._setState("title"),this.audio?.setTension(0),this.audio?.playMusic("title")}startGame(t=1,e=1){let n=Math.max(0,Math.min(Cn.length-1,t-1));this.playersCount=e===2?2:1,n===0&&(this.score=0),this._setupLevel(n,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")}restartLevel(){this._setupLevel(this.currentLevelIndex,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")}nextLevel(){this.currentLevelIndex+1<Cn.length?(this._setupLevel(this.currentLevelIndex+1,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")):this._setState("campaign_victory")}togglePause(){this.state==="playing"?this._setState("paused"):this.state==="paused"&&this._setState("playing")}_setupLevel(t,e,n){if(this.currentLevelIndex=t,this.level=Cn[t],this.levelTime=0,this.levelScore=0,this.combo=1,this.comboTimer=0,this.gameOverReason="",this.waterY=this.level.initialWaterY,this.particles=[],this.floatingTexts=[],this.stones=[],this.fruits=[],this.boosts=(this.level.boosts||[]).map(i=>new ys(i.x,i.y,i.type,!0)),this._boostSpawnTimer=14,this.trees=(this.level.trees||[]).map(i=>({x:i.x,y:i.y,fruits:i.fruits??3,maxFruits:i.fruits??3,shakeTimer:0,regrowTimer:0})),this.stonePiles=(this.level.stonePiles||[]).map(i=>({x:i.x,y:i.y})),this.enemies=(this.level.enemies||[]).map(i=>new ua(i)),this.geysers=(this.level.geysers||[]).map(i=>new da(i)),this.choppers=[new rr(0,this.level.spawnP1.x,this.level.spawnP1.y)],!n&&e===2&&this.choppers.push(new rr(1,this.level.spawnP2.x,this.level.spawnP2.y)),this.passengers=(this.level.passengers||[]).map((i,r)=>new la(r+1,i,this.level.platforms)),this.rainDrops=[],this.level.rain)for(let i=0;i<85;i++)this.rainDrops.push({x:Math.random()*960,y:Math.random()*600,speed:380+Math.random()*160,len:10+Math.random()*10});this.lightningAlpha=0,this.lightningTimer=3.5}getDeliveredCount(){return this.passengers.filter(t=>t.state==="delivered").length}getFloodRatio(){let t=Math.max(1,this.level.initialWaterY-this.level.maxWaterY);return Math.max(0,Math.min(1,(this.level.initialWaterY-this.waterY)/t))}update(t,e={}){let n=Math.min(.05,Math.max(.001,t));if(this.state==="title"){this._updateDemo(n);return}if(this.state!=="playing"){this.audio?.stopRotor();return}if(this.levelTime+=n,this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-n),this.comboTimer===0&&(this.combo=1)),this.waterY>this.level.maxWaterY&&(this.waterY=Math.max(this.level.maxWaterY,this.waterY-this.level.waterRiseSpeed*n)),this.audio?.setTension(this.getFloodRatio()),this.level.rain){for(let d of this.rainDrops)d.x+=this.level.windBase*1.4*n,d.y+=d.speed*n,d.y>this.waterY&&(d.y=-10,d.x=Math.random()*960),d.x>960&&(d.x-=960),d.x<0&&(d.x+=960);this.lightningTimer-=n,this.lightningTimer<=0&&(this.lightningAlpha=.65,this.lightningTimer=6+Math.random()*7,this.audio?.playThunder()),this.lightningAlpha>0&&(this.lightningAlpha=Math.max(0,this.lightningAlpha-n*2.2))}for(let d of this.geysers)d.update(this.levelTime);for(let d of this.trees)d.shakeTimer>0&&(d.shakeTimer=Math.max(0,d.shakeTimer-n)),d.fruits<d.maxFruits&&(d.regrowTimer+=n,d.regrowTimer>=14&&(d.fruits+=1,d.regrowTimer=0));this._updateEnemies(n);let i=e.p1||{},r=e.p2||{},a=0,o=!1,c=!1;for(let d of this.choppers){if(!d.alive)continue;let u=d.playerIndex===0?i:r;this._updateChopper(d,n,u),d.landed||(c=!0),d.isPedaling&&(o=!0),d.rotorRpm>a&&(a=d.rotorRpm)}if(this.audio?.updateRotor(a,o,c||o),this._updateStones(n),this._updateFruits(n),this._updateBoosts(n),this._updatePassengers(n),this._updateParticles(n),this.passengers.length>0&&this.getDeliveredCount()===this.passengers.length){this._completeLevel();return}this.choppers.filter(d=>d.alive).length===0&&this._triggerGameOver(this.gameOverReason||"reasonCrash")}_updateDemo(t){this.levelTime+=t;let e=this.choppers[0];if(e){let n=960*.5+Math.sin(this.levelTime*.55)*260,i=230+Math.cos(this.levelTime*.85)*55,r=n-e.x,a=i-e.y;e.vx+=(r*1.4-e.vx)*t*2.2,e.vy+=(a*1.6-e.vy)*t*2.5,e.x+=e.vx*t,e.y+=e.vy*t,e.facing=e.vx>=0?1:-1,e.tilt=Math.max(-.22,Math.min(.22,e.vx/420)),e.rotorRpm=.85,e.rotorAngle+=24*t,e.pedalPhase+=12*t,e.isPedaling=!0}this.audio?.stopRotor()}_computeWindAt(t,e){let n=this.level.windBase?this.level.windBase+Math.sin(this.levelTime*.8)*14:0;for(let i of this.enemies)if(i.type==="sneeze"&&i.isSneezing&&i.stunTimer<=0){let r=Math.abs(e-i.y)<55,a=(t-i.x)*i.dir;r&&a>=0&&a<=i.range&&(n+=i.dir*320)}return n}_updateChopper(t,e,n){let i=this._computeWindAt(t.x,t.y);if(!t.landed)for(let h of this.geysers)h.active&&Math.abs(t.x-h.x)<h.width*.55&&t.y<=h.y&&t.y>=h.y-h.height&&(t.vy-=h.strength*h.power*e,Math.random()<.28&&this.particles.push(new Rn(t.x+(Math.random()-.5)*26,t.y+16,(Math.random()-.5)*30,-90-Math.random()*80,"rgba(240, 250, 255, 0.75)",4+Math.random()*4,.45,-30)));t.staminaBoostTimer>0&&Math.random()<.35?this.particles.push(new Rn(t.x+(Math.random()-.5)*26,t.y+6,-t.vx*.25+(Math.random()-.5)*30,18+Math.random()*25,Math.random()<.5?"#7dff9c":"#ffe478",3.2,.36,-20)):t.stamina<25&&t.isPedaling&&(t.sweatTimer+=e,t.sweatTimer>.25&&(t.sweatTimer=0,this.particles.push(new Rn(t.x+t.facing*8,t.y-8,t.facing*35,-35,"#89d4ff",3,.45,250))));let r=t.y,a=t.x;t.updatePhysics(e,n,i);let o=this.level.worldWidth||960,c=ir*.5,l=An*.5;if(t.x<c+4?(t.x=c+4,t.vx=Math.abs(t.vx)*.35):t.x>o-c-4&&(t.x=o-c-4,t.vx=-Math.abs(t.vx)*.35),t.playerIndex===0)if(o>960){let h=Math.max(0,Math.min(o-960,t.x-960*.42));this.cameraX+=(h-this.cameraX)*Math.min(1,e*6)}else this.cameraX=0;if(t.y<l+8&&(t.y=l+8,t.vy<-160&&t.invulnTimer===0&&this._damageChopper(t,1,"reasonCrash"),t.vy=Math.max(25,Math.abs(t.vy)*.35)),n.action&&t.actionCooldown===0){if(t.carryingStone){let h=new ca(t.x,t.y+16,t.vx*.65+t.facing*75,Math.max(30,t.vy*.3+45),t.playerIndex);this.stones.push(h),t.carryingStone=!1,t.actionCooldown=.35,this.audio?.playStoneDrop()}else for(let h of this.stonePiles)if(Math.abs(t.x-h.x)<46&&Math.abs(t.y+l-h.y)<38){t.carryingStone=!0,t.actionCooldown=.35,this.audio?.playStonePickup(),this.floatingTexts.push(new On(t.x,t.y-26,this.t("shoutStone"),"#f3d285"));break}}let d=[...this.level.platforms.map(h=>({...h,isPad:!0})),...(this.level.obstacles||[]).map(h=>({...h,isPad:!1,padId:null}))];for(let h of d){let f=h.isPad&&h.y>=this.waterY-4;this._resolveBoxCollision(t,a,r,h,f)}if(t.y+l>=this.waterY?(t.landed=!1,t.landedPadId=null,t._inWater||(t._inWater=!0,this.audio?.playSplash(!1),this._spawnSplash(t.x,this.waterY,10)),t.waterDipTimer+=e,t.vx*=Math.pow(.2,e),t.vy-=130*e,t.waterDipTimer>.72&&(t.hull=0,t.alive=!1,this.gameOverReason="reasonDrown",this.audio?.playSplash(!0),this._spawnSplash(t.x,this.waterY,22))):(t._inWater=!1,t.waterDipTimer=Math.max(0,t.waterDipTimer-e*2.5)),t.invulnTimer<=0&&t.alive){for(let h of this.enemies)if(!(h.stunTimer>0)){if(h.type==="pterodactyl"){let f=(t.x-(h.x+h.dir*4))/24,m=(t.y-h.y)/16;if(f*f+m*m<1){this._damageChopper(t,1,"reasonCrash"),t.vx=(t.x<h.x?-1:1)*145,t.vy=-105;break}}else if(h.type==="triceratops"){let f=(t.x-(h.x+h.dir*3))/24,m=(t.y+3-(h.y-12))/18;if(f*f+m*m<1){this._damageChopper(t,1,"reasonCrash"),t.vx=(t.x<h.x?-1:1)*155,t.vy=-135,t.landed=!1,t.landedPadId=null;break}}}}}_resolveBoxCollision(t,e,n,i,r){let a=ir*.5,o=An*.5,c=t.x-a,l=t.x+a,d=t.y-o,u=t.y+o;if(l<=i.x||c>=i.x+i.w||u<=i.y||d>=i.y+i.h)return;let h=n+o,f=n-o;if(h<=i.y+10&&t.vy>=0&&!r){let m=t.vy;t.y=i.y-o;for(let _ of this.passengers)_.state==="waiting"&&_.fromPad===i.padId&&Math.abs(t.x-_.x)<22&&(_.state="swimming",_.y=Math.min(this.waterY,i.y+24),_.x=t.x<i.x+i.w/2?i.x-18:i.x+i.w+18,_.drownTimer=15,_.shoutText=this.t("shoutWater"),_.shoutTimer=3,this.audio?.playSplash(!1),this._spawnSplash(_.x,this.waterY,10));m>ji?(t.vy=-90,t.skidCompress=1,this._damageChopper(t,2,"reasonCrash")):m>Qi?(t.vy=-55,t.skidCompress=1,this._damageChopper(t,1,"reasonCrash")):(!t.landed&&m>30&&(this.audio?.playSoftLand(),this._spawnDust(t.x,i.y,5)),t.vy=0,t.vx=0,t.landed=!0,t.landedPadId=i.padId,t.skidCompress=Math.max(t.skidCompress,Math.min(1,m/Qi)));return}if(f>=i.y+i.h-10&&t.vy<=0){t.y=i.y+i.h+o+1,t.vy=Math.max(65,Math.abs(t.vy)*.45),t.invulnTimer<=0&&this._damageChopper(t,1,"reasonCrash");return}e<i.x+i.w*.5?t.x=i.x-a-1:t.x=i.x+i.w+a+1,Math.abs(t.vx)>kh&&t.invulnTimer<=0&&this._damageChopper(t,1,"reasonCrash"),t.vx=-t.vx*.45}_damageChopper(t,e,n){!t.alive||t.invulnTimer>0||(t.hull=Math.max(0,t.hull-e),t.invulnTimer=1.25,this.combo=1,this._spawnSplinters(t.x,t.y,e>1?14:8),t.hull<=0?(t.alive=!1,this.gameOverReason=n||"reasonCrash",this.audio?.playCrash()):this.audio?.playHardHit())}_updateEnemies(t){for(let e of this.enemies){if(e.stunTimer>0){e.stunTimer=Math.max(0,e.stunTimer-t),e.isSneezing=!1,e.isInhaling=!1;continue}if(e.type==="pterodactyl")e.phase+=t*3.2,e.wingPhase+=t*11,e.x+=e.dir*e.speed*t,e.x<=e.minX?(e.x=e.minX,e.dir=1,Math.random()<.35&&this.audio?.playPteroScreech()):e.x>=e.maxX&&(e.x=e.maxX,e.dir=-1,Math.random()<.35&&this.audio?.playPteroScreech()),e.y=e.baseY+Math.sin(e.phase)*e.amp;else if(e.type==="triceratops"){let n=this.choppers.find(i=>i.alive&&i.landed&&i.landedPadId===e.padId);n?(e.agitated||(e.agitated=!0,this.audio?.playTriceraCharge()),e.dir=n.x>=e.x?1:-1,e.x+=e.dir*e.speed*2.05*t):(e.agitated=!1,e.x+=e.dir*e.speed*t,e.x<=e.minX?(e.x=e.minX,e.dir=1):e.x>=e.maxX&&(e.x=e.maxX,e.dir=-1)),e.x=Math.max(e.minX,Math.min(e.maxX,e.x))}else if(e.type==="sneeze"){e.sneezeTimer=(e.sneezeTimer+t)%e.cycle;let n=e.cycle-2.4,i=e.cycle-1.3,r=e.isSneezing;e.isInhaling=e.sneezeTimer>=n&&e.sneezeTimer<i,e.isSneezing=e.sneezeTimer>=i,e.isSneezing&&!r&&this.audio?.playDinoSneeze()}}}_updateStones(t){for(let e of this.stones){if(!e.active)continue;e.update(t);for(let i of this.trees){let r=i.x,a=i.y-48;if(Math.hypot(e.x-r,e.y-a)<34){e.active=!1,i.shakeTimer=.55,this.audio?.playTreeHit(),this._spawnLeaves(r,a,8),i.fruits>0&&(i.fruits-=1,this.fruits.push(new ha(r+(Math.random()-.5)*24,a+14)));break}}if(!e.active)continue;for(let i of this.enemies)if(i.type==="sneeze"){if(Math.hypot(e.x-i.x,e.y-i.y)<36&&i.stunTimer<=0){i.stunTimer=6.5,e.active=!1,this.score+=250,this.levelScore+=250,this.audio?.playDinoBonk(),this.floatingTexts.push(new On(i.x,i.y-34,"BONK! +250","#ffe57f")),this._maybeDropHealthBoost(i.x,Math.max(115,i.y-24));break}}else{let r=i.type==="triceratops"?i.y-16:i.y;if(Math.hypot(e.x-i.x,e.y-r)<34&&i.stunTimer<=0){i.stunTimer=6,i.agitated=!1,e.active=!1,this.score+=250,this.levelScore+=250,this.audio?.playDinoBonk(),this.floatingTexts.push(new On(i.x,r-28,"BONK! +250","#ffe57f")),this._maybeDropHealthBoost(i.x,Math.max(115,r-24));break}}if(!e.active)continue;let n=[...this.level.platforms,...this.level.obstacles||[]];for(let i of n)if(e.x>i.x&&e.x<i.x+i.w&&e.y+e.r>=i.y&&e.y<i.y+i.h){e.active=!1,this._spawnDust(e.x,i.y,4);break}e.active&&e.y>=this.waterY&&(e.active=!1,this.audio?.playSplash(!1),this._spawnSplash(e.x,this.waterY,7))}this.stones=this.stones.filter(e=>e.active&&e.y<630)}_updateFruits(t){for(let e of this.fruits)if(e.active){if(e.life-=t,e.bob+=t*4,e.life<=0){e.active=!1;continue}if(e.landed)e.y>=this.waterY-4&&(e.y=this.waterY-4);else{e.vy+=290*t,e.x+=e.vx*t,e.y+=e.vy*t;for(let n of this.level.platforms)n.y<this.waterY&&e.x>=n.x&&e.x<=n.x+n.w&&e.y+e.r>=n.y&&e.y-e.r<=n.y+12&&e.vy>0&&(e.y=n.y-e.r,e.vy=-e.vy*.35,e.vx*=.5,Math.abs(e.vy)<35&&(e.vy=0,e.vx=0,e.landed=!0));e.y>=this.waterY-4&&(e.y=this.waterY-4,e.vy=0,e.vx*=.85)}for(let n of this.choppers)if(n.alive&&Math.hypot(n.x-e.x,n.y-e.y)<32){e.active=!1,n.stamina=Math.min(ki,n.stamina+Nh),this.score+=100,this.levelScore+=100,this.audio?.playFruitEat(),this.floatingTexts.push(new On(n.x,n.y-28,"+F\xD4LEGO +100","#a8ff78"));break}}this.fruits=this.fruits.filter(e=>e.active)}_maybeDropHealthBoost(t,e){!this.choppers.some(r=>r.alive&&r.hull<Nn)||this.boosts.filter(r=>r.active&&r.type==="health").length>=2||this.boosts.push(new ys(t,e,"health",!1))}_updateBoosts(t){if(this._boostSpawnTimer-=t,this._boostSpawnTimer<=0&&(this._boostSpawnTimer=16,this.boosts.filter(n=>n.active).length<3)){let i=this.choppers.some(h=>h.alive&&h.hull<Nn)&&Math.random()<.6?"health":"stamina",r=this.level.worldWidth||960,a=this.choppers.find(h=>h.alive)?.x??r*.5,o=Math.max(95,a-280),c=Math.min(r-95,a+280),l=o+Math.random()*Math.max(20,c-o),d=Math.max(135,this.waterY-120),u=Math.max(120,Math.min(d,190+Math.random()*140));this.boosts.push(new ys(l,u,i,!1))}for(let e of this.boosts)if(e.active){if(!e.permanent&&(e.life-=t,e.life<=0)){e.active=!1;continue}e.baseY=Math.min(e.baseY,this.waterY-26),e.y=e.baseY+Math.sin(this.levelTime*3.4+e.bobPhase)*7;for(let n of this.choppers)if(n.alive&&Math.hypot(n.x-e.x,n.y-e.y)<34){if(e.active=!1,e.type==="health"){n.hull<Nn?(n.hull=Math.min(Nn,n.hull+Fh),this.score+=150,this.levelScore+=150,this.floatingTexts.push(new On(n.x,n.y-30,this.t("boostHealth"),"#ff6b81"))):(this.score+=250,this.levelScore+=250,this.floatingTexts.push(new On(n.x,n.y-30,this.t("boostHealthFull"),"#ff99aa"))),this.audio?.playBoostHealth();for(let i=0;i<10;i++)this.particles.push(new Rn(e.x,e.y,(Math.random()-.5)*140,(Math.random()-.5)*140,"#ff6b81",4,.5,40))}else{n.stamina=Math.min(ki,n.stamina+Uh),n.staminaBoostTimer=Math.max(n.staminaBoostTimer,Bh),this.score+=150,this.levelScore+=150,this.audio?.playBoostStamina(),this.floatingTexts.push(new On(n.x,n.y-30,this.t("boostStamina"),"#7dff9c"));for(let i=0;i<10;i++)this.particles.push(new Rn(e.x,e.y,(Math.random()-.5)*140,(Math.random()-.5)*140,"#7dff9c",4,.5,40))}break}}this.boosts=this.boosts.filter(e=>e.active)}_updatePassengers(t){let e=this.level.platforms.filter(i=>i.y<this.waterY-6),n=e.length?e.reduce((i,r)=>r.y<i.y?r:i,e[0]):null;for(let i of this.passengers){if(i.bobPhase+=t*5,i.shoutTimer>0&&(i.shoutTimer=Math.max(0,i.shoutTimer-t)),i.state==="spawning"){i.spawnTimer-=t,i.spawnTimer<=0&&(i.state="waiting",i.shoutText=`${this.t("shoutPad")} ${i.toPad}!`,i.shoutTimer=3.2,this.audio?.playCaveCall());continue}if(i.state==="waiting"){if(i.waitDuration+=t,i.pad&&this.waterY<=i.pad.y+4){i.state="swimming",i.y=this.waterY,i.drownTimer=15,i.panic=!0,i.shoutText=this.t("shoutHelp"),i.shoutTimer=4,this.audio?.playSplash(!1),this._spawnSplash(i.x,this.waterY,10);continue}i.pad&&this.waterY-i.pad.y<60?(i.panic=!0,i.shoutTimer<=0&&(i.shoutText=this.t("shoutWater"),i.shoutTimer=2)):i.shoutTimer<=0&&(i.shoutText=`${i.toPad}!`,i.shoutTimer=2.6);for(let r of this.choppers){if(!r.alive||r.passenger)continue;let a=r.landed&&r.landedPadId===i.fromPad,o=Math.abs(r.x-i.x)<42&&Math.abs(r.y+An*.5-i.y)<18&&Math.abs(r.vy)<45;if(a||o){let c=r.x-i.x;if(Math.abs(c)<28){this._boardPassenger(i,r);break}else i.x+=Math.sign(c)*65*t}}}else if(i.state==="swimming"){if(i.y=this.waterY,i.waterBob+=t*4,i.drownTimer-=t,i.drownTimer<=0){this._triggerGameOver("reasonFlood");return}for(let r of this.choppers){if(!r.alive||r.passenger||r.landed||r.hoistingPassenger)continue;let a=Math.abs(r.x-i.x),o=i.y-r.y;if(a<56&&o>=10&&o<=155){if(o<=31){this._boardPassenger(i,r),r.rescueRopeLen=0;break}i.state="hoisting",i.hoistCarrier=r,r.hoistingPassenger=i,r.rescueRopeLen=Math.max(16,o),i.drownTimer=Math.min(15,i.drownTimer+2),i.shoutText=this.t("shoutHoist"),i.shoutTimer=2.5,this.audio?.playRopeLatch();break}}}else if(i.state==="hoisting"){let r=i.hoistCarrier;if(!r||!r.alive||r.landed||r.passenger||Math.abs(r.x-i.x)>130||i.y-r.y>200){r&&r.hoistingPassenger===i&&(r.hoistingPassenger=null),i.hoistCarrier=null,i.state="swimming",i.y=Math.min(this.waterY,Math.max(i.y,this.waterY-12));continue}i.x+=(r.x-i.x)*Math.min(1,t*8),i.y=Math.min(this.waterY,Math.max(r.y+18,i.y-115*t)),i.drownTimer=Math.min(15,i.drownTimer+t*2),r.rescueRopeLen=Math.max(12,i.y-r.y),i.y-r.y<=31&&(i.hoistCarrier=null,r.hoistingPassenger=null,r.rescueRopeLen=0,this._boardPassenger(i,r))}else if(i.state==="aboard"){let r=this.choppers.find(l=>l.passenger===i);if(!r||!r.alive){i.state="swimming",i.hoistCarrier=null,i.y=Math.min(this.waterY,i.y),i.drownTimer=14;continue}i.x=r.x-r.facing*6,i.y=r.y+4;let a=this.level.platforms.find(l=>l.padId===i.toPad),o=a&&a.y>=this.waterY-4;r.landed&&(r.landedPadId===i.toPad||o&&n&&r.landedPadId===n.padId)&&this._deliverPassenger(i,r)}else i.state==="exiting"&&(i.deliverTimer-=t,i.x+=(i.exitTargetX-i.x)*Math.min(1,t*4.5),i.deliverTimer<=0&&(i.state="delivered"))}for(let i of this.choppers)!i.hoistingPassenger&&i.rescueRopeLen>0&&(i.rescueRopeLen=Math.max(0,i.rescueRopeLen-t*160))}_boardPassenger(t,e){t.hoistCarrier=null,e.hoistingPassenger===t&&(e.hoistingPassenger=null),t.state="aboard",t.panic=!1,t.shoutText=`${t.toPad}!`,t.shoutTimer=2,e.passenger=t,this.audio?.playBoard()}_deliverPassenger(t,e){e.passenger=null,t.state="exiting",t.deliverTimer=.7;let n=this.level.platforms.find(o=>o.padId===e.landedPadId);t.y=n?n.y:e.y+An*.5,t.exitTargetX=n?n.x+28:t.x,t.shoutText=this.t("shoutThanks"),t.shoutTimer=1.4;let i=Math.round(Math.max(0,220-t.waitDuration*5.5)),r=Math.round((t.fare+i)*this.combo);this.score+=r,this.levelScore+=r,this.combo=Math.min(5,this.combo+1),this.comboTimer=24,this.audio?.playDeliver(this.combo-1);let a=this.combo>2?`+${r} (x${this.combo-1})`:`+${r}`;this.floatingTexts.push(new On(e.x,e.y-30,a,"#ffe066"))}_completeLevel(){let e=Math.max(0,Math.round((this.waterY-this.level.maxWaterY)*.8))*4,i=this.choppers.reduce((u,h)=>u+(h.alive?h.hull:0),0)*200;this.score+=e+i,this.levelScore+=e+i;let r=this.choppers.reduce((u,h)=>u+h.hull,0)/(this.choppers.length*Nn),a=1;r>=.66&&this.getFloodRatio()<.88&&(a=2),r>=.99&&this.getFloodRatio()<.75&&(a=3);let o=this.level.id,c=this.progress.stars[o]||0;a>c&&(this.progress.stars[o]=a);let l=this.progress.bestScores[o]||0;this.levelScore>l&&(this.progress.bestScores[o]=this.levelScore),this.score>this.progress.highScore&&(this.progress.highScore=this.score);let d=Cn[this.currentLevelIndex+1]||null;d&&this.unlockLevel(d.id),this._saveProgress(),this.lastStats={rescuesScore:this.levelScore-e-i,timeBonus:e,hullBonus:i,totalLevelScore:this.levelScore,stars:a,nextPassword:d?d.password:""},this.audio?.playVictory(),this.currentLevelIndex+1>=Cn.length?this._setState("campaign_victory"):this._setState("level_complete")}_triggerGameOver(t){this.gameOverReason=t,this.score>this.progress.highScore&&(this.progress.highScore=this.score,this._saveProgress()),this.audio?.playGameOver(),this._setState("game_over")}_updateParticles(t){for(let e of this.particles)e.life-=t,e.vy+=e.gravity*t,e.x+=e.vx*t,e.y+=e.vy*t;this.particles=this.particles.filter(e=>e.life>0);for(let e of this.floatingTexts)e.life-=t,e.y-=28*t;this.floatingTexts=this.floatingTexts.filter(e=>e.life>0)}_spawnSplash(t,e,n){for(let i=0;i<n;i++)this.particles.push(new Rn(t+(Math.random()-.5)*20,e,(Math.random()-.5)*140,-60-Math.random()*140,"#d8fbff",3+Math.random()*3,.45+Math.random()*.25,340))}_spawnDust(t,e,n){for(let i=0;i<n;i++)this.particles.push(new Rn(t+(Math.random()-.5)*24,e-2,(Math.random()-.5)*80,-20-Math.random()*35,"rgba(220, 195, 155, 0.75)",3+Math.random()*3,.35+Math.random()*.2,20))}_spawnSplinters(t,e,n){for(let i=0;i<n;i++)this.particles.push(new Rn(t,e,(Math.random()-.5)*220,-90-Math.random()*140,i%2===0?"#c9893a":"#6f9d3a",3+Math.random()*4,.65+Math.random()*.35,380))}_spawnLeaves(t,e,n){for(let i=0;i<n;i++)this.particles.push(new Rn(t+(Math.random()-.5)*32,e,(Math.random()-.5)*90,-20-Math.random()*60,"#59a335",4+Math.random()*3,.7+Math.random()*.4,120))}};function xs(s,t,e){return s<t?t:s>e?e:s}function Wh(s,t,e,n={left:28,right:34,top:76,bottom:96}){let i=Math.min(n.left??28,t*.4),r=Math.max(i+10,t-(n.right??34)),a=Math.min(n.top??76,e*.4),o=Math.max(a+10,e-(n.bottom??96)),c=Number(s?.x)||0,l=Number(s?.y)||0;if(c>=i&&c<=r&&l>=a&&l<=o)return{offscreen:!1,x:c,y:l,angle:0};let d=(i+r)*.5,u=(a+o)*.5,h=c-d,f=l-u,m=Math.atan2(f,h),_=1/0;return h>1e-6?_=Math.min(_,(r-d)/h):h<-1e-6&&(_=Math.min(_,(i-d)/h)),f>1e-6?_=Math.min(_,(o-u)/f):f<-1e-6&&(_=Math.min(_,(a-u)/f)),!Number.isFinite(_)||_<=0?{offscreen:!0,x:xs(c,i,r),y:xs(l,a,o),angle:m}:{offscreen:!0,x:xs(d+h*_,i,r),y:xs(u+f*_,a,o),angle:m}}function pa(s){if(!s||s.state!=="playing"||!s.level)return[];let t=[],e=s.level.platforms||[],n=s.choppers||[],i=s.passengers||[],r=n.filter(c=>c.alive),a=r.some(c=>!c.passenger),o=new Set;for(let c of i)c.state==="swimming"&&t.push({kind:"sos",x:c.x,y:c.y-16,labelPt:"SOS!",labelEn:"SOS!",panic:!0,priority:0});for(let c of r){if(!c.passenger)continue;let l=c.passenger.toPad;if(o.has(l))continue;let d=e.find(u=>u.padId===l);d&&(o.add(l),t.push({kind:"destination",padId:d.padId,x:d.x+d.w*.5,y:d.y-26,labelPt:`PARA ${d.padId}`,labelEn:`PAD ${d.padId}`,priority:1}))}for(let c of i)c.state!=="waiting"&&c.state!=="entering"||!a&&!c.panic||t.push({kind:"passenger",fromPad:c.fromPad,toPad:c.toPad,x:c.x,y:c.y-24,panic:!!c.panic,labelPt:`P${c.fromPad}\u2192${c.toPad}`,labelEn:`P${c.fromPad}\u2192${c.toPad}`,priority:c.panic?1:2});return t.sort((c,l)=>c.priority-l.priority),t}function Xh(s,t,e,n,i=0){let r=Math.max(1,Number(s)||960),a=Math.max(1,Number(t)||600),o=Math.max(160,Number(e)||960),c=Math.max(160,Number(n)||600),l=Math.round(xs(o*(o<540?.34:.18),106,184)),d=Math.round(l*(a/r)),u=Math.round(xs(d,46,82)),h=i>0?Math.round(i+8):o<540?84:58,f=Math.min(Math.max(h,54),Math.max(54,c-u-92));return{x:Math.max(10,Math.round(o-l-24)),y:f,w:l,h:u,scaleX:l/r,scaleY:u/a}}var Yh=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],_s={" ":["00","00","00","00","00","00","00"],0:["0000","0110","1001","1001","1001","0110","0000"],1:["0000","0100","1100","0100","0100","1110","0000"],2:["0000","1110","0001","0110","1000","1111","0000"],3:["0000","1110","0001","0110","0001","1110","0000"],4:["0000","1010","1010","1111","0010","0010","0000"],5:["0000","1111","1000","1110","0001","1110","0000"],6:["0000","0111","1000","1110","1001","0110","0000"],7:["0000","1111","0001","0010","0100","0100","0000"],8:["0000","0110","1001","0110","1001","0110","0000"],9:["0000","0110","1001","0111","0001","1110","0000"],A:["0000","0110","1001","1111","1001","1001","0000"],B:["0000","1110","1001","1110","1001","1110","0000"],C:["0000","0111","1000","1000","1000","0111","0000"],D:["0000","1110","1001","1001","1001","1110","0000"],E:["0000","1111","1000","1110","1000","1111","0000"],F:["0000","1111","1000","1110","1000","1000","0000"],G:["0000","0111","1000","1011","1001","0110","0000"],H:["0000","1001","1001","1111","1001","1001","0000"],I:["000","111","010","010","010","111","000"],J:["0000","0001","0001","0001","1001","0110","0000"],K:["0000","1001","1010","1100","1010","1001","0000"],L:["0000","1000","1000","1000","1000","1111","0000"],M:["00000","10001","11011","10101","10001","10001","00000"],N:["0000","1001","1101","1011","1001","1001","0000"],O:["0000","0110","1001","1001","1001","0110","0000"],P:["0000","1110","1001","1110","1000","1000","0000"],Q:["0000","0110","1001","1001","1011","0111","0000"],R:["0000","1110","1001","1110","1010","1001","0000"],S:["0000","0111","1000","0110","0001","1110","0000"],T:["00000","11111","00100","00100","00100","00100","00000"],U:["0000","1001","1001","1001","1001","0110","0000"],V:["0000","1001","1001","1001","0110","0110","0000"],W:["00000","10001","10001","10101","11011","10001","00000"],X:["0000","1001","0110","0110","0110","1001","0000"],Y:["00000","10001","01010","00100","00100","00100","00000"],Z:["0000","1111","0010","0100","1000","1111","0000"],\u00C1:["0010","0110","1001","1111","1001","1001","0000"],\u00C0:["0100","0110","1001","1111","1001","1001","0000"],\u00C2:["0110","1001","1111","1001","1001","1001","0000"],\u00C3:["1101","0110","1001","1111","1001","1001","0000"],\u00C9:["0010","1111","1000","1110","1000","1111","0000"],\u00CA:["0110","1111","1000","1110","1000","1111","0000"],\u00CD:["010","111","010","010","010","111","000"],\u00D3:["0010","0110","1001","1001","1001","0110","0000"],\u00D4:["0110","1001","1001","1001","1001","0110","0000"],\u00D5:["1101","0110","1001","1001","1001","0110","0000"],\u00DA:["0010","1001","1001","1001","1001","0110","0000"],\u00C7:["0000","0111","1000","1000","1000","0111","0010"],"!":["00","10","10","10","00","10","00"],"+":["000","000","010","111","010","000","000"],"-":["000","000","000","111","000","000","000"],"/":["000","001","001","010","100","100","000"],":":["00","00","10","00","10","00","00"],".":["00","00","00","00","00","10","00"],"?":["0000","0110","1001","0010","0000","0010","0000"],"(":["00","01","10","10","10","01","00"],")":["00","10","01","01","01","10","00"]};function Ll(s){let t=String(s||"").toUpperCase(),e=0;for(let n=0;n<t.length;n++){let i=_s[t[n]]||_s[" "];e+=i[0].length+(n<t.length-1?1:0)}return e}function vs(s,t,e,n,i,r=null,a="center"){let o=String(t||"").toUpperCase(),c=Ll(o),l=Math.round(e);a==="center"?l=Math.round(e-c*.5):a==="right"&&(l=Math.round(e-c));let d=Math.round(n-3);if(r){s.fillStyle=r;let u=l;for(let h=0;h<o.length;h++){let f=_s[o[h]]||_s[" "];for(let m=0;m<f.length;m++)for(let _=0;_<f[m].length;_++)f[m][_]==="1"&&(s.fillRect(u+_-1,d+m,3,1),s.fillRect(u+_,d+m-1,1,3));u+=f[0].length+1}}s.fillStyle=i;for(let u=0;u<o.length;u++){let h=_s[o[u]]||_s[" "];for(let f=0;f<h.length;f++)for(let m=0;m<h[f].length;m++)h[f][m]==="1"&&s.fillRect(l+m,d+f,1,1);l+=h[0].length+1}}var vf={chopperFrame0:["..............kkk...............",".............kBBBk..............","............kkdddkk.............","...........kbBkkkBbk............","....kk....kBk.khhk..kBk.........","...krrk...kb.krrrrk..kBk........","..krBrrk.kb.krhswsk...kBk.......","..kGGrBkkkBkkhssssSk...kBk......","...kggbbbbbbbbhhssSkk..kdk......","...kBBBBbkkkkdbBbbBkkk.kdk......","..kkbbddk....kbBBbbbBkkBBk......","....kkk......kbbkBBkbbbBbk......",".............kdkssksdkkdk.......",".............kbBBBBbk.kdk.......","............kBkkddkkBkkdk.......","...........kdk......kdk..kk.....","..........kdk........kdkkBBk....","........kkBBBBBBBBBBBBBBBBk.....","........kkkkkkkkkkkkkkkkkk......","................................"],chopperFrame1:["..............kkk...............",".............kBBBk..............","............kkdddkk.............","...........kbBkkkBbk............","....kk....kBk.khhk..kBk.........","...krrk...kb.krrrrk..kBk........","..krBrrk.kb.krhswsk...kBk.......","..kGGrBkkkBkkhssssSk...kBk......","...kggbbbbbbbbhhssSkk..kdk......","...kBBBBbkkkkdBBbbbBkk.kdk......","..kkbbddk....kbBbbBbbkkBBk......","....kkk......kdkbBBkbbBBbk......",".............ksskdksdkkdk.......",".............kbBBBBbk.kdk.......","............kBkkddkkBkkdk.......","...........kdk......kdk..kk.....","..........kdk........kdkkBBk....","........kkBBBBBBBBBBBBBBBBk.....","........kkkkkkkkkkkkkkkkkk......","................................"],passengerNormal0:["....kkkk....","...khhhhk...","..khhssssk..","..khsSskSk..","...kssssk...","..kkTTTTkk..",".kttTkkTttk.",".ksttTTttsk.","..kkttttkk..","...ktTttk...","...kttttk...","...ksSSsk...","...ks..sk...","...kS..Sk...","..kkS..Skk..","..kkk..kkk..","............"],passengerNormal1:[".........kk.","....kkkkksk.","...khhhhssk.","..khhssssk..","..khsSskSk..","...kssssk...","..kkTTTTkk..",".ksttTtkk...","..kttttkk...","...ktTttk...","...kttttk...","...ksSSsk...","...ks..sk...","...kS..Sk...","..kkS..Skk..","..kkk..kkk..","............"],passengerElder0:["....kkkk....","...kwwwwk...","..kwwssssk..","..kwsSskSk..","...kwwwwk...","..kkwwwwkk..",".kttTwwTttk.","kctttwwttsk.","kc.kttttkk..","kc.ktTttk...","kc.kttttk...","kc.ksSSsk...","kc.ks..sk...","kc.kS..Sk...","kckkS..Skk..","kckkk..kkk..","............"],passengerElder1:[".........kk.","....kkkkksk.","...kwwwwssk.","..kwwssssk..","..kwsSskSk..","...kwwwwk...","..kkwwwwkk..","kctttwwtk...","kc.kwwwwk...","kc.ktTttk...","kc.kttttk...","kc.ksSSsk...","kc.ks..sk...","kc.kS..Sk...","kckkS..Skk..","kckkk..kkk..","............"],passengerHeavy0:["...kkkkkk...","..khhhhhhk..",".khhssssssk.",".khsSsksSsk.","..kssssssk..",".kkTTTTTTkk.","kTTTccccTTTk","ksttTTTTttsk","kttttttttttk",".kttttttttk.",".kttTccTttk.","..kssSSssk..","..kss..ssk..","..kSS..SSk..",".kkSS..SSkk.",".kkkk..kkkk.","............"],passengerHeavy1:["..........kk","...kkkkkkssk","..khhhhhhssk",".khhssssssk.",".khsSsksSsk.","..kssssssk..",".kkTTTTTTkk.","kTTTccccTTk.","ksttTTTTttk.",".kttttttttk.",".kttTccTttk.","..kssSSssk..","..kss..ssk..","..kSS..SSk..",".kkSS..SSkk.",".kkkk..kkkk.","............"],passengerKid0:["............","............","....kkkk....","...khhhhk...","..khhssssk..","..khsSskSk..","...kssssk...","...kTTTTk...","..kstTTtsk..","..kttttttk..","...kttttk...","...ks..sk...","...ks..sk...","..kkS..Skk..","..kkk..kkk..","............","............"],passengerKid1:["............",".........kk.","....kkkkksk.","...khhhhssk.","..khhssssk..","..khsSskSk..","...kssssk...","...kTTTTk...","..kstTTtk...","...kttttk...","...kttttk...","...ks..sk...","...ks..sk...","..kkS..Skk..","..kkk..kkk..","............","............"],ptero0:["......kkk...............",".....kPPPk..............","....kPPPPpk.............","....kPPPppk..kkk........",".....kPpppk.kpppk.......","......kpppkkmmpwk.kkk...",".....kmmmmmmmmmmmkYYyk..","..kkkmmmmmmmmmmmmYYYYYk.",".kmmmmmkkkkmmmmmkkkkkk..","..kkkk.....kkkk.........","........................","........................","........................","........................","........................"],ptero1:["........................","........................",".............kkk........","............kpppk.......",".....kkkkkkkmmpwk.kkk...","..kkkPPPPppmmmmmmkYYyk..",".kmmPPPPppmmmmmmmYYYYYk.","..kkkkkppmmmmmmmkkkkkk..","......kkkk.kkkk.........","........................","........................","........................","........................","........................","........................"],ptero2:["........................","........................",".............kkk........","............kpppk.......","...........kmmpwk.kkk...","..kkkkkkkkkmmmmmmkYYyk..",".kmmmmmmmmmmmmmmmYYYYYk.","..kkkkkpppmmmmmmkkkkkk..",".....kPPppk.kkkk........","....kPPPppk.............","....kPPppk..............",".....kPpk...............","......kk................","........................","........................"],tricera0:["................kkkk........","...............kffffk.......","......kkkkkkk.kfGGGGfk...kk.","....kkGGGGGGGkfGGGGGGk..kwwk","..kkGGGGgggggkfGGggGGkkkwwk.",".kGGGGgggggggkkggggggkkwk...","kGGGgggggddddkfggwkggGGk....","kggddddddddddkffgggggggkkkk.","kddggggddddddkffgggggggwwkwk","kddggggggggggkffggggggggkkk.",".kkddddddggggggddddddkkk....","..kdddsk.kdddddk.kdddk......","..kdddk...kdddk...kdddk.....","..kddwk...kddwk...kddwk.....","..kkkkk...kkkkk...kkkkk.....","............................","............................"],tricera1:["................kkkk........","...............kffffk.......","......kkkkkkk.kfGGGGfk...kk.","....kkGGGGGGGkfGGGGGGk..kwwk","..kkGGGGgggggkfGGggGGkkkwwk.",".kGGGGgggggggkkggggggkkwk...","kGGGgggggddddkfggwkggGGk....","kggddddddddddkffgggggggkkkk.","kddggggddddddkffgggggggwwkwk","kddggggggggggkffggggggggkkk.",".kkddddddggggggddddddkkk....","...kdddk..kdddsk..kdddk.....","...kdddk...kdddk...kdddk....","...kddwk...kddwk...kddwk....","...kkkkk...kkkkk...kkkkk....","............................","............................"],sneezeIdle:["....kkkkkk........","..kkGGGGGGkk......",".kGGggggggggk.....","kGGggggwkggggk....","kGgggggkkgggggk...","kggggggggggggggk..","kggggdddgggggggk..","kgggddddrrrrrrrrk.","kgggdddrrrrrrrrrk.","kggggddrrrrrrrrk..",".kggggggggggggk...",".kdddggggggdddk...","..kkddddddddkk....","....kkkkkkkk......","..................",".................."],sneezeInhale:["...kkkkkkkk.......",".kkGGGGGGGGkk.....","kGGGgggggggggk....","kGGggggwkgggggk...","kGgggggkkggggggk..","kgggggggggrrrrrk..","kggggdddgrrrrrrrk.","kgggddddrrrrrrrrk.","kgggddddrrrrrrrrk.","kggggddgrrrrrrrk..","kgggggggggrrrrrk..",".kdddgggggggggk...",".kkdddddddddkk....","...kkkkkkkkk......","..................",".................."],sneezeBlast:["....kkkkkk........","..kkGGGGGGkk......",".kGGggggggggk.....","kGGggggwkggggk....","kGgggggkkgggggk...","kggggggggggggggk..","kggggdddggggwwwwk.","kgggddddrrrrrrrrk.","kgggdddrrrrrrrrrk.","kggggddgggggwwwwk.",".kggggggggggggk...",".kdddggggggdddk...","..kkddddddddkk....","....kkkkkkkk......","..................",".................."],treeCrown:["........kkkkkkkkkk........","......kkGGGGGGGGGGkk......","....kkGGGGGGggggGGGGkk....","...kGGGGggggggggggGGGGk...","..kGGGggggggggggggggGGGk..",".kGGgggggGGGGggggggggggGk.",".kGgggggGGGGGGggggggggggk.","kGGggggggggggggggGGGGggggk","kGggggddddggggggggGGGGgggk","kggggddddddggggggggggggggk","kgggddddddddgggggddddggggk",".kggddddddddddddddddddggk.",".kddddddddddddddddddddddk.","..kkddddddddddddddddddkk..","....kkkkddddddddddkkkk....","........kkkkkkkkkk........","..........................",".........................."],fruit:["...kgg.","..kggk.",".kwoork","koooork","kooorrk",".krrrk.","..kkk.."],boostHealth:[".kk...kk.","krrk.kRRk","rwwrrkRRr","rwrrrrRRr","krrrrrrRk",".krrrrrk.","..krrrk..","...krk...","....k...."],boostStamina:["..kkkkk..",".kGGGGgk.","kGGyyGggk","kGyyGGGGk","kGGGGyygk","kggGyyGgk",".kgggggk.","..kkkkk..","........."],stone:["..kkk..",".kllmk.","klmmmdk","kmmdddk",".kdddk.","..kkk.."],stonePile:[".....kkkk.......","....kllmmk......","....kmmddk......",".kkkkkdddkkkkk..","kllmmkddkllmmmk.","kmmdddkkmmddddk.","kdddddkdddddkkk.",".kkkkk.kkkkk....","................"],torch0:["...y...","..yoy..","..ror..",".kror..","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."],torch1:["..y....","...oy..","..ror..","..rork.","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."],torch2:["....y..","..yo...",".yror..","..rokk.","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."]},kl=new Map;function xn(s,t,e=!1){let n=vf[s];if(!n||typeof document>"u")return null;let i=Object.keys(t).sort().map(d=>`${d}:${t[d]}`).join("|"),r=`${s}|${e?1:0}|${i}`;if(kl.has(r))return kl.get(r);let a=n.length,o=n[0].length,c=document.createElement("canvas");c.width=o,c.height=a;let l=c.getContext("2d");l.imageSmoothingEnabled=!1;for(let d=0;d<a;d++){let u=n[d];for(let h=0;h<o;h++){let f=u[h];if(f===".")continue;let m=t[f];if(!m)continue;l.fillStyle=m;let _=e?o-1-h:h;l.fillRect(_,d,1,1)}}return kl.set(r,c),c}var sn={chopper0:{k:"#1e110a",b:"#c47f35",B:"#f0bb65",d:"#73431a",s:"#ebbd94",S:"#c48a5f",h:"#3b2012",r:"#e64227",g:"#4f8f33",G:"#88cf53",w:"#f6e8c8"},chopper1:{k:"#1e110a",b:"#398ec4",B:"#72c4f5",d:"#1e5378",s:"#ebbd94",S:"#c48a5f",h:"#3b2012",r:"#2ecc71",g:"#4f8f33",G:"#88cf53",w:"#f6e8c8"},normal:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#3d2415",t:"#d86c1e",T:"#f59b42",c:"#8a5226",w:"#f6eedc"},elder:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#d6d0c4",t:"#7f6343",T:"#b39069",c:"#8c5b2e",w:"#f5f1e6"},heavy:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#2a1810",t:"#a82b1e",T:"#e34b39",c:"#f0c965",w:"#f6eedc"},kid:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#5a3319",t:"#239452",T:"#4cd480",c:"#8a5226",w:"#f6eedc"},ptero:{k:"#1e110a",p:"#7d4368",P:"#b56b96",m:"#9e5882",y:"#d98f32",Y:"#ffd066",w:"#ffffff"},triceraCalm:{k:"#1e110a",g:"#5d8a49",G:"#8ec26d",d:"#3f6130",f:"#37542a",w:"#f5eedc",s:"#4f753d"},triceraAngry:{k:"#1e110a",g:"#c94c2c",G:"#f07b51",d:"#872814",f:"#6b1c0b",w:"#fff3cc",s:"#a6351a"},sneeze:{k:"#1e110a",g:"#6f9442",G:"#9ec95f",d:"#476326",r:"#e67367",w:"#ffffff"},fruit:{k:"#1e110a",r:"#d9411e",o:"#ff7833",w:"#fff3c4",g:"#59b336"},boostHealth:{k:"#1e110a",r:"#e63b4e",R:"#a81c2e",w:"#ffd9df"},boostStamina:{k:"#1e110a",g:"#28a84e",G:"#6dff92",y:"#ffe866"},stone:{k:"#1e110a",d:"#595650",m:"#858178",l:"#b8b3a8"},torch:{k:"#1e110a",b:"#9e632b",d:"#593414",r:"#e64a19",o:"#ffa726",y:"#fff59d"}};function fi(s,t){let e=s.replace("#",""),n=parseInt(e,16),i=Math.max(0,Math.min(255,Math.round((n>>16&255)*t))),r=Math.max(0,Math.min(255,Math.round((n>>8&255)*t))),a=Math.max(0,Math.min(255,Math.round((n&255)*t)));return`rgb(${i},${r},${a})`}var ma=class{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.animTime=0,this.backdropCache=new Map,this.resize()}resize(){this.canvas&&(this.canvas.width=480,this.canvas.height=300,this.ctx.imageSmoothingEnabled=!1)}_px(t){return Math.round(t*.5)}_getBackdropCanvas(t,e){let n=`${e.id}_${t}`;if(this.backdropCache.has(n))return this.backdropCache.get(n);let i=hi[t]||hi.dawn,r=document.createElement("canvas");r.width=480,r.height=300;let a=r.getContext("2d");a.imageSmoothingEnabled=!1;let o=165;for(let p=0;p<300;p++){let g=p<o?i.skyTop:i.skyMid,x=p<o?i.skyMid:i.skyBot,S=p<o?p/o:(p-o)/(300-o),M=Yh[p&3];for(let C=0;C<480;C++){let E=(M[C&3]+.5)/16;a.fillStyle=S>E?x:g,a.fillRect(C,p,1,1)}}if(t==="storm"||t==="deluge"||t==="cavern"||t==="grotto")for(let p=0;p<32;p++){let g=(p*73+19)%456+12,x=(p*41+9)%105;a.fillStyle=p%3===0?"#fff5cc":"rgba(255,255,255,0.6)",a.fillRect(g,x,1,1)}let c=380,l=52;for(let p=-34;p<=34;p++)for(let g=-34;g<=34;g++){let x=g*g+p*p,S=c+g,M=l+p;x<=256||x<=625&&(S+M&1)===0?(a.fillStyle=i.sunColor,a.fillRect(S,M,1,1)):x<=1156&&(S&1)===0&&(M&1)===0&&(a.fillStyle=i.sunGlow,a.fillRect(S,M,1,1))}let d=t==="volcano"?[{x0:0,y0:170,px:68,py:112,x1:145,y1:168},{x0:120,y0:168,px:215,py:98,x1:300,y1:165},{x0:265,y0:165,px:345,py:74,x1:480,y1:156,volcano:!0}]:[{x0:0,y0:170,px:68,py:112,x1:145,y1:168},{x0:120,y0:168,px:215,py:98,x1:318,y1:162},{x0:280,y0:162,px:392,py:105,x1:480,y1:152}],u=i.mountFar,h=fi(i.mountFar,.78);for(let p of d){for(let g=p.x0;g<=p.x1;g++){let x;if(p.volcano&&Math.abs(g-p.px)<=14)x=p.py+2;else if(g<=p.px){let S=(g-p.x0)/Math.max(1,p.px-p.x0);x=Math.round(p.y0+(p.py-p.y0)*S)}else{let S=(g-p.px)/Math.max(1,p.x1-p.px);x=Math.round(p.py+(p.y1-p.py)*S)}a.fillStyle=g<=p.px?u:h,a.fillRect(g,x,1,300-x),a.fillStyle="#3b2419",a.fillRect(g,x,1,1)}p.volcano&&(a.fillStyle="#ff6d2e",a.fillRect(p.px-12,p.py+1,24,3),a.fillStyle="#ffe066",a.fillRect(p.px-7,p.py+1,14,2))}let f=fi(i.mountMid,.85),m=[[0,210],[85,180],[175,224],[275,188],[375,218],[480,178]];for(let p=0;p<m.length-1;p++){let[g,x]=m[p],[S,M]=m[p+1],C=M<x;for(let E=g;E<S;E++){let y=(E-g)/(S-g),T=Math.round(x+(M-x)*y);a.fillStyle=C?i.mountMid:f,a.fillRect(E,T,1,300-T),a.fillStyle=fi(i.mountMid,.65),a.fillRect(E,T,1,1)}}let _=fi(i.cliffBg,.72);for(let p=0;p<300;p++){let g=9+(p*7+(p>>3)*3)%4,x=9+(p*5+(p>>2)*3)%4;a.fillStyle=i.cliffBg,a.fillRect(0,p,g,1),a.fillRect(480-x,p,x,1),a.fillStyle=_,a.fillRect(g-1,p,1,1),a.fillRect(480-x,p,1,1),p%28===0&&(a.fillStyle=i.rockTop,a.fillRect(0,p,g+1,2),a.fillRect(480-x-1,p,x+1,2))}return this.backdropCache.set(n,r),r}render(t,e=.016){this.animTime+=e;let n=this.ctx;n.imageSmoothingEnabled=!1;let i=t.level,r=i.biome||"dawn",a=hi[r]||hi.dawn;n.save(),n.drawImage(this._getBackdropCanvas(r,i),0,0),this._drawClouds(n,i),this._drawWaterfall(n,r,t.waterY);let o=this._px(t.cameraX||0);n.save(),n.translate(-o,0),this._drawGeysers(n,t.geysers),this._drawObstacles(n,i.obstacles||[],a),this._drawPlatforms(n,i.platforms,a,t),this._drawStonePiles(n,t.stonePiles),this._drawTrees(n,t.trees,a),this._drawFruits(n,t.fruits),this._drawBoosts(n,t.boosts||[]),this._drawEnemies(n,t.enemies),this._drawPassengers(n,t.passengers,t),this._drawStones(n,t.stones),this._drawChoppers(n,t.choppers,i.platforms),this._drawParticles(n,t.particles,t.floatingTexts),n.restore(),this._drawWater(n,t.waterY,a,t),this._drawWeather(n,t),this._drawFloodIndicator(n,t),this._drawMinimapAndPointers2D(n,t),n.restore()}_drawClouds(t,e){for(let n=0;n<4;n++){let i=Math.round((n*135+this.animTime*(5+n*1.5))%570-45),r=26+n%2*18;t.fillStyle="rgba(255,250,235,0.45)",t.fillRect(i-18,r,36,6),t.fillRect(i-12,r-3,24,3),t.fillRect(i-6,r-5,11,2),t.fillStyle="rgba(220,210,195,0.35)",t.fillRect(i-16,r+5,32,2)}if(e.biome==="volcano")for(let n=0;n<4;n++){let i=(this.animTime*.4+n*.25)%1,r=Math.round(345-i*20),a=Math.round(68-i*44),o=Math.round(6+i*10);t.fillStyle=`rgba(95,78,72,${(1-i)*.55})`,t.fillRect(r-(o>>1),a-(o>>1),o,o)}}_drawWaterfall(t,e,n){if(e!=="dawn"&&e!=="jungle"&&e!=="grotto"&&e!=="tropical"&&e!=="deluge")return;let i=e==="grotto"?112:318,r=186,a=Math.min(300,this._px(n)+2);if(a<=r)return;t.fillStyle="rgba(72, 188, 204, 0.55)",t.fillRect(i,r,10,a-r),t.fillStyle="rgba(218, 250, 255, 0.72)";let o=Math.floor(this.animTime*28)%8;for(let l=r+o;l<a-2;l+=8)t.fillRect(i+2,l,2,4),t.fillRect(i+6,l+3,2,3);let c=Math.floor(this.animTime*8)%2;t.fillStyle="#e8ffff",t.fillRect(i-2-c,a-3,14+c*2,2)}_drawGeysers(t,e){for(let n of e){let i=this._px(n.x),r=this._px(n.y);if(t.fillStyle="#242927",t.fillRect(i-12,r-4,24,4),t.fillStyle="#5c6662",t.fillRect(i-10,r-5,20,2),n.active&&n.power>.05){let a=Math.round(n.height*.5*n.power),o=r-a,c=Math.max(4,Math.round(n.width*.2));for(let l=o;l<r;l+=3){let d=(l-o)/Math.max(1,a),u=Math.round(c*(1.5-d*.7));t.fillStyle=l%6===0?"rgba(245,252,255,0.7)":"rgba(195,235,245,0.45)",t.fillRect(i-u,l,u*2,2)}for(let l=0;l<4;l++){let d=(this.animTime*1.9+l*.25)%1,u=Math.round(r-d*a),h=i+Math.round(Math.sin(this.animTime*6+l)*5);t.fillStyle="rgba(255,255,255,0.65)",t.fillRect(h-3,u-2,6,4)}}}}_drawObstacles(t,e,n){let i=fi(n.rockFace,1.25);for(let r of e){let a=this._px(r.x),o=this._px(r.y),c=Math.max(8,this._px(r.w)),l=Math.max(8,this._px(r.h));t.fillStyle="#1e110a",t.fillRect(a,o,c,l),t.fillStyle=n.rockDeep,t.fillRect(a+1,o+1,c-2,l-2),t.fillStyle=n.rockFace,t.fillRect(a+2,o+2,c-4,Math.max(2,l-6)),t.fillStyle=i,t.fillRect(a+2,o+2,c-4,2),t.fillStyle=n.rockDeep;for(let h=a+6;h<a+c-6;h+=11)t.fillRect(h,o+5,1,4),t.fillRect(h+1,o+8,2,1);let d=Math.max(2,Math.floor(c/10)),u=c/d;for(let h=0;h<d;h++){let f=Math.round(a+h*u+u*.5);t.fillStyle="#1e110a",t.fillRect(f-3,o+l,6,2),t.fillRect(f-2,o+l+2,4,2),t.fillRect(f-1,o+l+4,2,2),t.fillStyle=n.rockDeep,t.fillRect(f-2,o+l,4,2),t.fillRect(f-1,o+l+2,2,2)}}}_drawPlatforms(t,e,n,i){let r=new Set(i.choppers.filter(d=>d.alive&&d.passenger).map(d=>d.passenger.toPad)),a=fi(n.rockFace,1.22),o=fi(n.rockTop,1.28),c=`torch${Math.floor(this.animTime*9)%3}`,l=xn(c,sn.torch);for(let d of e){let u=this._px(d.x),h=this._px(d.y),f=this._px(d.w),m=this._px(d.h);t.fillStyle="#1e110a",t.fillRect(u,h,f,m-2),t.fillRect(u+2,h+m-2,f-4,2),t.fillRect(u+5,h+m,f-10,1),t.fillStyle=n.rockDeep,t.fillRect(u+1,h+1,f-2,m-3),t.fillRect(u+3,h+m-2,f-6,1),t.fillStyle=n.rockFace,t.fillRect(u+2,h+2,f-4,Math.max(4,m-6)),t.fillStyle=a;for(let S=u+5;S<u+f-8;S+=13)t.fillRect(S,h+6,4,1);t.fillStyle=n.rockDeep;for(let S=u+9;S<u+f-6;S+=15)t.fillRect(S,h+9,3,2);t.fillStyle=n.rockTop,t.fillRect(u,h,f,3),t.fillStyle=o,t.fillRect(u+1,h,f-2,1);for(let S=u+2;S<u+f-3;S+=5)t.fillStyle=n.rockTop,t.fillRect(S,h+3,2,S%2+1),S%25===0&&(t.fillStyle=n.foliage,t.fillRect(S,h+4,1,6));let _=u+24,p=f-31;t.fillStyle="#5c3416",t.fillRect(_,h-1,p,3);for(let S=_+1;S<_+p-2;S+=6)t.fillStyle="#d99a52",t.fillRect(S,h-1,5,1),t.fillStyle="#9e622b",t.fillRect(S,h,5,1);if(d.hasCave){let S=u+6;t.fillStyle="#1e110a",t.fillRect(S+3,h-18,12,1),t.fillRect(S+1,h-17,16,2),t.fillRect(S-1,h-15,20,15),t.fillStyle=n.rockFace,t.fillRect(S+3,h-17,12,2),t.fillRect(S+1,h-15,16,15),t.fillStyle=a,t.fillRect(S+4,h-17,4,1),t.fillRect(S+10,h-17,4,1),t.fillStyle="#120a06",t.fillRect(S+4,h-14,10,14),t.fillRect(S+3,h-11,12,11);let M=S+21,C=h-11;for(let E=-6;E<=3;E++)for(let y=-5;y<=5;y++)y*y+E*E<=28&&(M+y+C+E&1)===0&&(t.fillStyle="rgba(255, 175, 55, 0.36)",t.fillRect(M+y,C+2+E,1,1));l&&t.drawImage(l,M-3,C)}let g=u+f-11,x=h-13;if(t.fillStyle="#1e110a",t.fillRect(g-6,x,12,13),t.fillStyle="#7b7467",t.fillRect(g-5,x+1,10,11),t.fillStyle="#a1998a",t.fillRect(g-5,x+1,10,1),t.fillRect(g-5,x+1,1,11),vs(t,String(d.padId),g,x+6,r.has(d.padId)?"#ffe066":"#f7eed8","#1e110a"),r.has(d.padId)){let S=Math.round(Math.sin(this.animTime*6)*2.5),M=u+Math.round(f*.55),C=h-22+S;t.fillStyle="#1e110a",t.fillRect(M-2,C-6,4,6),t.fillRect(M-5,C,10,2),t.fillRect(M-3,C+2,6,2),t.fillRect(M-1,C+4,2,2),t.fillStyle="#ffd54f",t.fillRect(M-1,C-5,2,6),t.fillRect(M-4,C+1,8,1),t.fillRect(M-2,C+2,4,1),t.fillRect(M-1,C+3,2,1)}}}_drawStonePiles(t,e){let n=xn("stonePile",sn.stone);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-8,this._px(i.y)-8)}_drawTrees(t,e,n){let i={k:"#1e110a",d:fi(n.foliage,.72),g:n.foliage,G:fi(n.foliage,1.32)},r=xn("treeCrown",i),a=xn("fruit",sn.fruit),o=[{dx:-6,dy:-21},{dx:5,dy:-20},{dx:-1,dy:-25}];for(let c of e){let l=this._px(c.x),d=this._px(c.y),u=c.shakeTimer>0?Math.round(Math.sin(this.animTime*55)*2):0,h=Math.round(Math.sin(this.animTime*2+c.x*.01))+u;if(t.fillStyle="#1e110a",t.fillRect(l-3,d-23,6,23),t.fillStyle="#6e4222",t.fillRect(l-2,d-23,4,23),t.fillStyle="#9c6236",t.fillRect(l-1,d-22,1,21),r&&t.drawImage(r,l-13+h,d-34),a)for(let f=0;f<c.fruits;f++){let m=o[f%3];t.drawImage(a,l+h+m.dx-3,d+m.dy-3)}}}_drawFruits(t,e){let n=xn("fruit",sn.fruit);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-3,this._px(i.y)-3)}_drawBoosts(t,e){if(!(!e||e.length===0))for(let n of e){if(!n.active)continue;let i=n.type==="health",r=xn(i?"boostHealth":"boostStamina",i?sn.boostHealth:sn.boostStamina),a=this._px(n.x),o=this._px(n.y),c=5+Math.round(Math.sin(this.animTime*6+n.bobPhase));t.fillStyle=i?"rgba(255, 90, 120, 0.25)":"rgba(110, 255, 145, 0.26)",t.fillRect(a-c,o-c,c*2+1,c*2+1),r&&t.drawImage(r,a-4,o-4)}}_drawStones(t,e){let n=xn("stone",sn.stone);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-3,this._px(i.y)-3)}_drawEnemies(t,e){let n=["ptero0","ptero1","ptero2","ptero1"];for(let i of e){let r=this._px(i.x),a=this._px(i.y);if(i.type==="pterodactyl"){let o=i.stunTimer>0?1:Math.floor(i.wingPhase*.45)%4,c=xn(n[o],sn.ptero,i.dir<0);c&&t.drawImage(c,r-12,a-7)}else if(i.type==="triceratops"){let o=i.stunTimer>0||Math.floor(this.animTime*(i.agitated?10:5))%2===0?"tricera0":"tricera1",c=i.agitated?sn.triceraAngry:sn.triceraCalm,l=xn(o,c,i.dir<0);l&&t.drawImage(l,r-14,a-15),i.agitated&&i.stunTimer<=0&&vs(t,"!",r,a-20,"#ff4d40","#1e110a")}else if(i.type==="sneeze"){let o=i.isSneezing&&i.stunTimer<=0?"sneezeBlast":i.isInhaling?"sneezeInhale":"sneezeIdle",c=xn(o,sn.sneeze,i.dir<0);if(c&&t.drawImage(c,r-9,a-8),i.isSneezing&&i.stunTimer<=0){let l=this._px(i.range);for(let d=-1;d<=1;d++){let u=Math.round((this.animTime*210+(d+1)*30)%l),h=i.dir>0?r+10+u:r-22-u;t.fillStyle="#e8fbff",t.fillRect(h,a+d*7,14,2),t.fillStyle="rgba(200,242,255,0.65)",t.fillRect(h+3,a+d*7+2,8,1)}}}if(i.stunTimer>0){let o=i.type==="triceratops"?a-19:a-11;for(let c=0;c<3;c++){let l=this.animTime*6+c*Math.PI*2/3,d=r+Math.round(Math.cos(l)*8),u=o+Math.round(Math.sin(l)*3);t.fillStyle="#ffe14d",t.fillRect(d-1,u-1,2,2)}}}}_drawPassengers(t,e,n){for(let i of e){if(i.state==="spawning"||i.state==="delivered"||i.state==="aboard")continue;let r=i.state==="swimming"?Math.round(Math.sin(i.waterBob)*1.5):0,a=this._px(i.x),o=this._px(i.y)+r,c=i.type==="elder"?"passengerElder":i.type==="heavy"?"passengerHeavy":i.type==="kid"?"passengerKid":"passengerNormal",l=sn[c.replace("passenger","").toLowerCase()]||sn.normal,d=(i.state==="waiting"||i.state==="swimming"||i.state==="hoisting")&&Math.floor(this.animTime*(i.panic?8:4)+i.id)%2===1?"1":"0",u=xn(c+d,l,!1);if(u&&(i.state==="swimming"?(t.drawImage(u,0,0,12,10,a-6,o-9,12,10),t.fillStyle="#e8ffff",t.fillRect(a-6,o+1,12,1)):i.state==="hoisting"?t.drawImage(u,a-6,o-4):t.drawImage(u,a-6,o-16)),i.state==="swimming"){let h=Math.max(0,Math.min(1,i.drownTimer/15));t.fillStyle="#1e110a",t.fillRect(a-9,o-18,18,3),t.fillStyle=h>.4?"#ffbe3d":"#ff4757",t.fillRect(a-8,o-17,Math.round(16*h),1)}if(i.shoutText&&(i.shoutTimer>0||i.state==="waiting"||i.state==="swimming"||i.state==="hoisting")){let h=i.shoutText||`${n.t("shoutPad")} ${i.toPad}!`,f=Math.max(14,Ll(h)+6),m=Math.max((f>>1)+4,Math.min(480-(f>>1)-4,a)),_=i.state==="hoisting"?o-14:o-24;t.fillStyle=i.panic?"#b02318":"#3a2410",t.fillRect(m-(f>>1)-1,_-5,f+2,11),t.fillRect(a-1,_+6,2,2),t.fillStyle=i.panic?"#ffe0d9":"#fff8e7",t.fillRect(m-(f>>1),_-4,f,9),vs(t,h,m,_,i.panic?"#b02318":"#3a2410")}}}_drawChoppers(t,e,n){for(let i of e){if(!i.alive)continue;let r=this._px(i.x),a=this._px(i.y)+Math.round(i.skidCompress*1.5);if(i.rescueRopeLen>4){let f=this._px(i.rescueRopeLen),m=a+this._px(An*.4);for(let _=m;_<a+f;_++)t.fillStyle=_%2===0?"#f0c472":"#7a471b",t.fillRect(r,_,1,1);t.fillStyle="#ffe585",t.fillRect(r-1,a+f,3,2)}if(!i.landed&&i.vy>10&&n.find(m=>i.x>=m.x-10&&i.x<=m.x+m.w+10&&m.y>i.y&&m.y-i.y<140)){let m="#2ecc71";i.vy>ji?m="#e74c3c":i.vy>Qi&&(m="#f39c12");let _=a+this._px(An*.5)+3;t.fillStyle="#1e110a",t.fillRect(r-9,_,18,3),t.fillStyle=m,t.fillRect(r-8,_+1,Math.round(16*Math.min(1,i.vy/(ji+40))),1)}i.invulnTimer>0&&Math.floor(i.invulnTimer*14)%2===0&&(t.globalAlpha=.45);let o=Math.floor(i.pedalPhase*.4)%2===0?"chopperFrame0":"chopperFrame1",c=i.playerIndex===0?sn.chopper0:sn.chopper1,l=xn(o,c,i.facing<0);if(l&&t.drawImage(l,r-16,a-10),i.passenger){let f=i.facing>0?-6:2;t.fillStyle="#1e110a",t.fillRect(r+f-1,a-5,5,6),t.fillStyle=i.passenger.tunicColor,t.fillRect(r+f,a-2,3,3),t.fillStyle="#ebbd94",t.fillRect(r+f,a-4,3,2)}if(i.carryingStone){let f=xn("stone",sn.stone);f&&t.drawImage(f,r-3,a+6)}let d=Math.floor(i.rotorAngle*.7)%3,u=d===0?16:d===1?9:4,h=a-10;t.fillStyle="rgba(245, 225, 165, 0.38)",t.fillRect(r-16,h,32,1),t.fillStyle="#1e110a",t.fillRect(r-u-1,h-1,u*2+2,3),t.fillStyle="#4f8f33",t.fillRect(r-u,h,u*2,1),t.fillStyle="#9be364",t.fillRect(r-Math.max(1,u>>1),h,Math.max(2,u),1),t.globalAlpha=1}}_drawWater(t,e,n,i){let r=this._px(e);if(r>=300)return;let a=n.waterTop,o=n.waterBot;for(let l=0;l<480;l+=2){let d=Math.round(Math.sin(l*.06+this.animTime*3.2)*1.6+Math.cos(l*.11-this.animTime*2.1)*1),u=r+d;t.fillStyle=n.foam,t.fillRect(l,u,2,1),t.fillStyle=a,t.fillRect(l,u+1,2,10),t.fillStyle=o,t.fillRect(l,u+11,2,Math.max(0,300-(u+11))),(l&2)===0&&(t.fillStyle=a,t.fillRect(l,u+11,2,2)),(l+Math.floor(this.animTime*16))%22===0&&(t.fillStyle="rgba(235, 255, 255, 0.55)",t.fillRect(l,u+4,4,1))}let c=300-r;if(c>12){t.fillStyle="rgba(235, 255, 255, 0.45)";for(let l=0;l<8;l++){let d=(l*63+22)%480,u=300-Math.round((this.animTime*19+l*16)%c);t.fillRect(d,u,2,2)}}if(i.getFloodRatio()>.78&&i.state==="playing"){let l=.08+Math.sin(this.animTime*6)*.05;t.fillStyle=`rgba(255, 70, 50, ${l})`,t.fillRect(0,0,480,4)}}_drawParticles(t,e,n){for(let i of e){t.globalAlpha=Math.max(0,i.life/i.maxLife),t.fillStyle=i.color;let r=Math.max(1,Math.round(i.size*.6));t.fillRect(this._px(i.x),this._px(i.y),r,r)}t.globalAlpha=1;for(let i of n)t.globalAlpha=Math.max(0,i.life/i.maxLife),vs(t,i.text,this._px(i.x),this._px(i.y),i.color,"#1e110a");t.globalAlpha=1}_drawWeather(t,e){if(!e.level.rain)return;t.fillStyle="rgba(215, 238, 255, 0.52)";let n=Math.round(e.level.windBase*.04);for(let i of e.rainDrops){let r=this._px(i.x),a=this._px(i.y);t.fillRect(r,a,1,3),t.fillRect(r+Math.sign(n),a+3,1,2)}e.lightningAlpha>0&&(t.fillStyle=`rgba(245, 252, 255, ${e.lightningAlpha})`,t.fillRect(0,0,480,300))}_drawFloodIndicator(t,e){if(e.state!=="playing")return;let n=473,i=this._px(e.level.maxWaterY),r=this._px(e.level.initialWaterY),a=this._px(e.waterY);t.fillStyle="#1e110a",t.fillRect(n-1,i-1,5,r-i+2),t.fillStyle="#38d9e8",t.fillRect(n,a,3,Math.max(0,r-a)),t.fillStyle="#ff6b6b",t.fillRect(n-1,i-1,5,2)}_drawMinimapAndPointers2D(t,e){if(e.state!=="playing")return;let n=e.level.worldWidth||960,i=e.cameraX||0,r=pa(e);for(let m of r){let _=m.x-i;if(_>=0&&_<=960)continue;let p=_>960,g=p?462:10,x=Math.max(24,Math.min(264,this._px(m.y))),S=m.kind==="sos"?"#ff473a":m.kind==="destination"?"#ffe066":"#55f07c";t.fillStyle="#1e110a",t.fillRect(g-1,x-4,9,9),t.fillStyle=S,t.fillRect(g,x-3,7,7),vs(t,p?">":"<",g+2,x-2,"#1e110a",S)}let a=78,o=34,c=480-a-14,l=26,d=a/n,u=o/600;t.fillStyle="rgba(20, 14, 9, 0.78)",t.fillRect(c,l,a,o),t.strokeStyle="#d49546",t.lineWidth=1,t.strokeRect(c+.5,l+.5,a-1,o-1);let h=Math.max(l,Math.min(l+o,l+Math.round(e.waterY*u)));h<l+o&&(t.fillStyle="rgba(42, 186, 204, 0.48)",t.fillRect(c+1,h,a-2,l+o-h-1));let f=new Set;for(let m of e.choppers)m.alive&&m.passenger&&f.add(m.passenger.toPad);for(let m of e.level.platforms){let _=c+Math.round(m.x*d),p=l+Math.round(m.y*u),g=Math.max(3,Math.round(m.w*d));t.fillStyle=f.has(m.padId)?"#ffe066":"#62b846",t.fillRect(_,p,g,2)}if(n>960){let m=c+Math.round(i*d),_=Math.max(4,Math.round(960*d));t.strokeStyle="rgba(255, 255, 255, 0.55)",t.strokeRect(m+.5,l+1.5,_-1,o-3)}for(let m of e.passengers)m.state!=="waiting"&&m.state!=="entering"&&m.state!=="swimming"||(t.fillStyle=m.state==="swimming"||m.panic?"#ff4d3b":"#55f07c",t.fillRect(c+Math.round(m.x*d)-1,l+Math.round(m.y*u)-2,2,2));for(let m of e.choppers)m.alive&&(t.fillStyle="#ffffff",t.fillRect(c+Math.round(m.x*d)-2,l+Math.round(m.y*u)-2,4,4),t.fillStyle=m.playerIndex===0?"#ffae2b":"#34d4ff",t.fillRect(c+Math.round(m.x*d)-1,l+Math.round(m.y*u)-1,2,2))}};var vu=0,uc=1,Su=2;var Dr=1,vo=2,Xs=3,Xi=0,mn=1,gn=2,ls=0,Ys=1,Nr=2,dc=3,fc=4,Mu=5;var cs=100,bu=101,wu=102,Tu=103,Eu=104,Au=200,Cu=201,Ru=202,Pu=203,pc=204,mc=205,Iu=206,ku=207,Lu=208,Du=209,Nu=210,Uu=211,Bu=212,Fu=213,Ou=214,Ga=0,za=1,Va=2,Ns=3,Ha=4,Wa=5,Xa=6,Ya=7,gc=0,Gu=1,zu=2,si=0,yc=1,xc=2,_c=3,Ur=4,vc=5,Sc=6,Mc=7;var bc=300,hs=301,qs=302,So=303,Mo=304,Wn=1e3,ti=1001,qa=1002,$e=1003,Vu=1004;var Br=1005;var dn=1006,bo=1007;var wi=1008;var vn=1009,wc=1010,Tc=1011,$s=1012,wo=1013,qn=1014,$n=1015,Zn=1016,To=1017,Eo=1018,us=1020,Ec=35902,Ac=35899,Cc=1021,Rc=1022,Jn=1023,vi=1026,Ti=1027,Pc=1028,Ao=1029,Yi=1030,Co=1031;var Ro=1033,Fr=33776,Or=33777,Gr=33778,zr=33779,Po=35840,Io=35841,ko=35842,Lo=35843,Do=36196,No=37492,Uo=37496,Bo=37488,Fo=37489,Vr=37490,Oo=37491,Go=37808,zo=37809,Vo=37810,Ho=37811,Wo=37812,Xo=37813,Yo=37814,qo=37815,$o=37816,Zo=37817,Jo=37818,Ko=37819,Qo=37820,jo=37821,tl=36492,el=36494,nl=36495,il=36283,sl=36284,Hr=36285,rl=36286;var dr=2300,$a=2301,Fa=2302,ic=2303,sc=2400,rc=2401,ac=2402;var Hu=3200;var al=0,Wu=1,Ei="",Ge="srgb",fr="srgb-linear",pr="linear",le="srgb";var Oa=7680;var Xu=519,Yu=512,qu=513,$u=514,Ic=515,Zu=516,Ju=517,kc=518,Lc=519,Ku=35044;var Dc="300 es",In=2e3,Us=2001;function Sf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Mf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qu(){let s=mr("canvas");return s.style.display="block",s}var qh={},Bs=null;function Nc(...s){let t="THREE."+s.shift();Bs?Bs("log",t,...s):console.log(t,...s)}function ju(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Nt(...s){s=ju(s);let t="THREE."+s.shift();if(Bs)Bs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ot(...s){s=ju(s);let t="THREE."+s.shift();if(Bs)Bs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ur(...s){let t=s.join(" ");t in qh||(qh[t]=!0,Nt(...s))}function td(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ed={[Ga]:Ga,[Va]:Xa,[Ha]:Ha,[Ns]:Wa,[za]:za,[Xa]:Va,[Ya]:Ya,[Wa]:Ns},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,Za=180/Math.PI;function Wr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function bf(s,t){return(s%t+t)%t}function Nl(s,t,e){return(1-e)*s+e*t}function nd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Uc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(s,t){if(t.constructor===Float32Array)return s;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Tf(s,t){if(t.constructor===Float32Array)return s;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var zc=class zc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zc.prototype.isVector2=!0;var Zt=zc,ni=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],d=n[i+2],u=n[i+3],h=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||c!==h||l!==f||d!==m){let p=c*h+l*f+d*m+u*_;p<0&&(h=-h,f=-f,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,c=c*g+h*o,l=l*g+f*o,d=d*g+m*o,u=u*g+_*o}else{c=c*g+h*o,l=l*g+f*o,d=d*g+m*o,u=u*g+_*o;let x=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=x,l*=x,d*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],d=n[i+3],u=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+d*u+c*f-l*h,t[e+1]=c*m+d*h+l*u-o*f,t[e+2]=l*m+d*f+o*h-c*u,t[e+3]=d*m-o*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(i/2),u=o(r/2),h=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=h*d*u+l*f*m,this._y=l*f*u-h*d*m,this._z=l*d*m+h*f*u,this._w=l*d*u-h*f*m;break;case"YXZ":this._x=h*d*u+l*f*m,this._y=l*f*u-h*d*m,this._z=l*d*m-h*f*u,this._w=l*d*u+h*f*m;break;case"ZXY":this._x=h*d*u-l*f*m,this._y=l*f*u+h*d*m,this._z=l*d*m+h*f*u,this._w=l*d*u-h*f*m;break;case"ZYX":this._x=h*d*u-l*f*m,this._y=l*f*u+h*d*m,this._z=l*d*m-h*f*u,this._w=l*d*u+h*f*m;break;case"YZX":this._x=h*d*u+l*f*m,this._y=l*f*u+h*d*m,this._z=l*d*m-h*f*u,this._w=l*d*u-h*f*m;break;case"XZY":this._x=h*d*u-l*f*m,this._y=l*f*u-h*d*m,this._z=l*d*m+h*f*u,this._w=l*d*u+h*f*m;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],u=e[10],h=n+o+u;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(d-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+a*o+i*l-r*c,this._y=i*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-i*o,this._w=a*d-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vc=class Vc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($h.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),d=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*d,this.y=n+c*d+o*l-r*u,this.z=i+c*u+r*d-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vc.prototype.isVector3=!0;var F=Vc,Ul=new F,$h=new ni,Hc=class Hc{constructor(t,e,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],m=n[8],_=i[0],p=i[3],g=i[6],x=i[1],S=i[4],M=i[7],C=i[2],E=i[5],y=i[8];return r[0]=a*_+o*x+c*C,r[3]=a*p+o*S+c*E,r[6]=a*g+o*M+c*y,r[1]=l*_+d*x+u*C,r[4]=l*p+d*S+u*E,r[7]=l*g+d*M+u*y,r[2]=h*_+f*x+m*C,r[5]=h*p+f*S+m*E,r[8]=h*g+f*M+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*a*d-e*o*l-n*r*d+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],u=d*a-o*l,h=o*c-d*r,f=l*r-a*c,m=e*u+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(i*l-d*n)*_,t[2]=(o*n-i*a)*_,t[3]=h*_,t[4]=(d*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bl.makeScale(t,e)),this}rotate(t){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bl.makeRotation(-t)),this}translate(t,e){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hc.prototype.isMatrix3=!0;var Gt=Hc,Bl=new Gt,Zh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let s={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?pr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[fr]:{primaries:t,whitePoint:n,transfer:pr,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Zh,fromXYZ:Jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}var te=Ef();function _i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ss,Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=mr("canvas")),Ss.width=t.width,Ss.height=t.height;let i=Ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Af=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Fl(i[a].image)):r.push(Fl(i[a]))}else r=Fl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Cf=0,Ol=new F,fn=class s extends ei{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ti,i=ti,r=dn,a=wi,o=Jn,c=vn,l=s.DEFAULT_ANISOTROPY,d=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Wr(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ol).x}get height(){return this.source.getSize(Ol).y}get depth(){return this.source.getSize(Ol).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wn:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wn:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=bc;fn.DEFAULT_ANISOTROPY=1;var Wc=class Wc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],m=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(f+1)/2,C=(g+1)/2,E=(d+h)/4,y=(u+_)/4,T=(m+p)/4;return S>M&&S>C?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=E/n,r=y/n):M>C?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=T/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=y/r,i=T/r),this.set(n,i,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-_)/x,this.z=(h-d)/x,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wc.prototype.isVector4=!0;var be=Wc,Ka=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gr=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _o=class _o{constructor(t,e,n,i,r,a,o,c,l,d,u,h,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,d,u,h,f,m,_,p)}set(t,e,n,i,r,a,o,c,l,d,u,h,f,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=d,g[10]=u,g[14]=h,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*d,f=a*u,m=o*d,_=o*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=h-_*l,e[9]=-o*c,e[2]=_-h*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*d,f=c*u,m=l*d,_=l*u;e[0]=h+_*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*d,e[9]=-o,e[2]=f*o-m,e[6]=_+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*d,f=c*u,m=l*d,_=l*u;e[0]=h-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*d,e[9]=_-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*d,f=a*u,m=o*d,_=o*u;e[0]=c*d,e[4]=m*l-f,e[8]=h*l+_,e[1]=c*u,e[5]=_*l+h,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*d,e[4]=_-h*u,e[8]=m*u+f,e[1]=u,e[5]=a*d,e[9]=-o*d,e[2]=-l*d,e[6]=f*u+m,e[10]=h-_*u}else if(t.order==="XZY"){let h=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=h*u+_,e[5]=a*d,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*d,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rf,t,Pf)}lookAt(t,e,n){let i=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Li.crossVectors(n,Mn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Li.crossVectors(n,Mn)),Li.normalize(),ga.crossVectors(Mn,Li),i[0]=Li.x,i[4]=ga.x,i[8]=Mn.x,i[1]=Li.y,i[5]=ga.y,i[9]=Mn.y,i[2]=Li.z,i[6]=ga.z,i[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],S=n[7],M=n[11],C=n[15],E=i[0],y=i[4],T=i[8],k=i[12],P=i[1],D=i[5],B=i[9],W=i[13],L=i[2],$=i[6],K=i[10],Y=i[14],ct=i[3],Q=i[7],et=i[11],rt=i[15];return r[0]=a*E+o*P+c*L+l*ct,r[4]=a*y+o*D+c*$+l*Q,r[8]=a*T+o*B+c*K+l*et,r[12]=a*k+o*W+c*Y+l*rt,r[1]=d*E+u*P+h*L+f*ct,r[5]=d*y+u*D+h*$+f*Q,r[9]=d*T+u*B+h*K+f*et,r[13]=d*k+u*W+h*Y+f*rt,r[2]=m*E+_*P+p*L+g*ct,r[6]=m*y+_*D+p*$+g*Q,r[10]=m*T+_*B+p*K+g*et,r[14]=m*k+_*W+p*Y+g*rt,r[3]=x*E+S*P+M*L+C*ct,r[7]=x*y+S*D+M*$+C*Q,r[11]=x*T+S*B+M*K+C*et,r[15]=x*k+S*W+M*Y+C*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],d=t[2],u=t[6],h=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],x=c*f-l*h,S=o*f-l*u,M=o*h-c*u,C=a*f-l*d,E=a*h-c*d,y=a*u-o*d;return e*(_*x-p*S+g*M)-n*(m*x-p*C+g*E)+i*(m*S-_*C+g*y)-r*(m*M-_*E+p*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],d=t[10];return e*(a*d-o*l)-n*(r*d-o*c)+i*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],u=t[9],h=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],x=e*o-n*a,S=e*c-i*a,M=e*l-r*a,C=n*c-i*o,E=n*l-r*o,y=i*l-r*c,T=d*_-u*m,k=d*p-h*m,P=d*g-f*m,D=u*p-h*_,B=u*g-f*_,W=h*g-f*p,L=x*W-S*B+M*D+C*P-E*k+y*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/L;return t[0]=(o*W-c*B+l*D)*$,t[1]=(i*B-n*W-r*D)*$,t[2]=(_*y-p*E+g*C)*$,t[3]=(h*E-u*y-f*C)*$,t[4]=(c*P-a*W-l*k)*$,t[5]=(e*W-i*P+r*k)*$,t[6]=(p*M-m*y-g*S)*$,t[7]=(d*y-h*M+f*S)*$,t[8]=(a*B-o*P+l*T)*$,t[9]=(n*P-e*B-r*T)*$,t[10]=(m*E-_*M+g*x)*$,t[11]=(u*M-d*E-f*x)*$,t[12]=(o*k-a*D-c*T)*$,t[13]=(e*D-n*k+i*T)*$,t[14]=(_*S-m*C-p*x)*$,t[15]=(d*C-u*S+h*x)*$,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,d*o+n,d*c-i*a,0,l*c-i*o,d*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,d=a+a,u=o+o,h=r*l,f=r*d,m=r*u,_=a*d,p=a*u,g=o*u,x=c*l,S=c*d,M=c*u,C=n.x,E=n.y,y=n.z;return i[0]=(1-(_+g))*C,i[1]=(f+M)*C,i[2]=(m-S)*C,i[3]=0,i[4]=(f-M)*E,i[5]=(1-(h+g))*E,i[6]=(p+x)*E,i[7]=0,i[8]=(m+S)*y,i[9]=(p-x)*y,i[10]=(1-(h+_))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(i[0],i[1],i[2]).length(),o=Ms.set(i[4],i[5],i[6]).length(),c=Ms.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Gn.copy(this);let l=1/a,d=1/o,u=1/c;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=d,Gn.elements[5]*=d,Gn.elements[6]*=d,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,r,a,o=In,c=!1){let l=this.elements,d=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),m,_;if(c)m=r/(a-r),_=a*r/(a-r);else if(o===In)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Us)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=In,c=!1){let l=this.elements,d=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),m,_;if(c)m=1/(a-r),_=a/(a-r);else if(o===In)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Us)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};_o.prototype.isMatrix4=!0;var ve=_o,Ms=new F,Gn=new ve,Rf=new F(0,0,0),Pf=new F(1,1,1),Li=new F,ga=new F,Mn=new F,Kh=new ve,Qh=new ni,Si=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],d=i[9],u=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},If=0,jh=new F,bs=new ni,pi=new ve,ya=new F,ar=new F,kf=new F,Lf=new ni,tu=new F(1,0,0),eu=new F(0,1,0),nu=new F(0,0,1),iu={type:"added"},Df={type:"removed"},ws={type:"childadded",child:null},Gl={type:"childremoved",child:null},Qe=class s extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new Si,n=new ni,i=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new Gt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return jh.copy(t).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ya.copy(t):ya.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(ar,ya,this.up):pi.lookAt(ya,ar,this.up),this.quaternion.setFromRotationMatrix(pi),i&&(pi.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(pi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),ws.child=t,this.dispatchEvent(ws),ws.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Df),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),d=a(t.images),u=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new F(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nf={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(l,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},xa={h:0,s:0,l:0};function zl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=bf(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zl(a,r,t+1/3),this.g=zl(a,r,t),this.b=zl(a,r,t-1/3)}return te.colorSpaceToWorking(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return te.workingToColorSpace(an.copy(this),t),Math.round(ne(an.r*255,0,255))*65536+Math.round(ne(an.g*255,0,255))*256+Math.round(ne(an.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(an.copy(this),e);let n=an.r,i=an.g,r=an.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ge){te.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,i=an.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(xa);let n=Nl(Di.h,xa.h,e),i=Nl(Di.s,xa.s,e),r=Nl(Di.l,xa.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new zt;zt.NAMES=id;var xr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _r=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new F,mi=new F,Vl=new F,gi=new F,Ts=new F,Es=new F,su=new F,Hl=new F,Wl=new F,Xl=new F,Yl=new be,ql=new be,$l=new be,Fi=class s{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),zn.subVectors(t,e),i.cross(zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){zn.subVectors(i,e),mi.subVectors(n,e),Vl.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(mi),c=zn.dot(Vl),l=mi.dot(mi),d=mi.dot(Vl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,f=(l*c-o*d)*h,m=(a*d-o*c)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(o,gi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Yl.setScalar(0),ql.setScalar(0),$l.setScalar(0),Yl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,n),$l.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Yl,r.x),a.addScaledVector(ql,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(t,e,n,i){return zn.subVectors(n,e),mi.subVectors(t,e),zn.cross(mi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),zn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ts.subVectors(i,n),Es.subVectors(r,n),Hl.subVectors(t,n);let c=Ts.dot(Hl),l=Es.dot(Hl);if(c<=0&&l<=0)return e.copy(n);Wl.subVectors(t,i);let d=Ts.dot(Wl),u=Es.dot(Wl);if(d>=0&&u<=d)return e.copy(i);let h=c*u-d*l;if(h<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(Ts,a);Xl.subVectors(t,r);let f=Ts.dot(Xl),m=Es.dot(Xl);if(m>=0&&f<=m)return e.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Es,o);let p=d*m-f*u;if(p<=0&&u-d>=0&&f-m>=0)return su.subVectors(r,i),o=(u-d)/(u-d+(f-m)),e.copy(i).addScaledVector(su,o);let g=1/(p+_+h);return a=_*g,o=h*g,e.copy(n).addScaledVector(Ts,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),va.subVectors(this.max,or),As.subVectors(t.a,or),Cs.subVectors(t.b,or),Rs.subVectors(t.c,or),Ni.subVectors(Cs,As),Ui.subVectors(Rs,Cs),es.subVectors(As,Rs);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return!Zl(e,As,Cs,Rs,va)||(e=[1,0,0,0,1,0,0,0,1],!Zl(e,As,Cs,Rs,va))?!1:(Sa.crossVectors(Ni,Ui),e=[Sa.x,Sa.y,Sa.z],Zl(e,As,Cs,Rs,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new F,new F,new F,new F,new F,new F,new F,new F],Vn=new F,_a=new Oi,As=new F,Cs=new F,Rs=new F,Ni=new F,Ui=new F,es=new F,or=new F,va=new F,Sa=new F,ns=new F;function Zl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ns.fromArray(s,r);let o=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),d=n.dot(ns);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Ne=new F,Ma=new Zt,Uf=0,kn=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.array)}};var vr=class extends kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sr=class extends kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends kn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bf=new Oi,lr=new F,Jl=new F,rs=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(lr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Jl)),this.expandByPoint(lr.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ff=0,Pn=new ve,Kl=new Qe,Ps=new F,bn=new Oi,cr=new Oi,qe=new F,je=class s extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?Sr:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(bn.min,cr.min),bn.expandByPoint(qe),qe.addVectors(bn.max,cr.max),bn.expandByPoint(qe)):(bn.expandByPoint(cr.min),bn.expandByPoint(cr.max))}bn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)qe.fromBufferAttribute(o,l),c&&(Ps.fromBufferAttribute(t,l),qe.add(Ps)),i=Math.max(i,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new F,c[k]=new F;let d=new F,u=new F,h=new F,f=new Zt,m=new Zt,_=new Zt,p=new F,g=new F;function x(k,P,D){l[k]=l[P]=l[D]=1,d.fromBufferAttribute(n,k),u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,D),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,P),_.fromBufferAttribute(r,D),u.sub(d),h.sub(d),m.sub(f),_.sub(f);let B=1/(m.x*_.y-_.x*m.y);isFinite(B)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(B),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(B),o[k].add(p),o[P].add(p),o[D].add(p),c[k].add(g),c[P].add(g),c[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let k=0,P=S.length;k<P;++k){let D=S[k],B=D.start,W=D.count;for(let L=B,$=B+W;L<$;L+=3)x(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new F,C=new F,E=new F,y=new F;function T(k){E.fromBufferAttribute(i,k),y.copy(E);let P=o[k];M.copy(P),M.sub(E.multiplyScalar(E.dot(P))).normalize(),C.crossVectors(y,P);let B=C.dot(c[k])<0?-1:1;a.setXYZW(k,M.x,M.y,M.z,B)}for(let k=0,P=n.count;k<P;++k)l[k]&&T(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new F,r=new F,a=new F,o=new F,c=new F,l=new F,d=new F,u=new F;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),_=t.getX(h+1),p=t.getX(h+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),o.add(d),c.add(d),l.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),u.subVectors(i,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,c){let l=o.array,d=o.itemSize,u=o.normalized,h=new l.constructor(c.length*d),f=0,m=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*d;for(let g=0;g<d;g++)h[m++]=l[f++]}return new kn(h,d,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){let h=l[d],f=t(h,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){let f=l[u];d.push(f.toJSON(t.data))}d.length>0&&(i[c]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let d=i[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],u=r[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,d=a.length;l<d;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ql=new F,Of=new F,Gf=new Gt,Hn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ql.subVectors(n,e).cross(Of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gf.getNormalMatrix(t),i=this.coplanarPoint(Ql).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zf=0,Mi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Ys,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xi=new F,jl=new F,ba=new F,wa=new F,Mr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){jl.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=wa.dot(this.direction),c=-wa.dot(ba),l=wa.lengthSq(),d=Math.abs(1-a*a),u,h,f,m;if(d>0)if(u=a*c-o,h=a*o-c,m=r*d,u>=0)if(h>=-m)if(h<=m){let _=1/d;u*=_,h*=_,f=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(jl).addScaledVector(ba,h),f}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,u=t.x-a.x,h=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=n.x-a.x,x=n.y-a.y,S=n.z-a.z,M=Math.abs(c),C=Math.abs(l),E=Math.abs(d),y,T,k,P,D,B,W,L,$,K,Y,ct;if(M>=C&&M>=E?(k=c,B=u,$=m,ct=g,c>=0?(y=l,T=d,P=h,D=f,W=_,L=p,K=x,Y=S):(y=d,T=l,P=f,D=h,W=p,L=_,K=S,Y=x)):C>=E?(k=l,B=h,$=_,ct=x,l>=0?(y=d,T=c,P=f,D=u,W=p,L=m,K=S,Y=g):(y=c,T=d,P=u,D=f,W=m,L=p,K=g,Y=S)):(k=d,B=f,$=p,ct=S,d>=0?(y=c,T=l,P=u,D=h,W=m,L=_,K=g,Y=x):(y=l,T=c,P=h,D=u,W=_,L=m,K=x,Y=g)),k===0)return null;let Q=y/k,et=T/k,rt=1/k,it=P-Q*B,yt=D-et*B,V=W-Q*$,st=L-et*$,ht=K-Q*ct,ut=Y-et*ct,at=ht*st-ut*V,Mt=it*ut-yt*ht,Xt=V*yt-st*it;if(i){if(at<0||Mt<0||Xt<0)return null}else if((at<0||Mt<0||Xt<0)&&(at>0||Mt>0||Xt>0))return null;let It=at+Mt+Xt;if(It===0)return null;let Vt=rt*(at*B+Mt*$+Xt*ct);return(It>0?Vt<0:Vt>0)?null:this.at(Vt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ru=new ve,is=new Mr,Ta=new rs,au=new F,Ea=new F,Aa=new F,Ca=new F,tc=new F,Ra=new F,ou=new F,Pa=new F,Z=class extends Qe{constructor(t=new je,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],u=r[c];d!==0&&(tc.fromBufferAttribute(u,t),a?Ra.addScaledVector(tc,d):Ra.addScaledVector(tc.sub(e),d))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Ta.containsPoint(is.origin)===!1&&(is.intersectSphere(Ta,au)===null||is.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ru.copy(r).invert(),is.copy(t.ray).applyMatrix4(ru),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let p=h[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,C=S;M<C;M+=3){let E=o.getX(M),y=o.getX(M+1),T=o.getX(M+2);i=Ia(this,g,t,n,l,d,u,E,y,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let x=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);i=Ia(this,a,t,n,l,d,u,x,S,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let p=h[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,C=S;M<C;M+=3){let E=M,y=M+1,T=M+2;i=Ia(this,g,t,n,l,d,u,E,y,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let x=p,S=p+1,M=p+2;i=Ia(this,a,t,n,l,d,u,x,S,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Vf(s,t,e,n,i,r,a,o){let c;if(t.side===mn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Xi,o),c===null)return null;Pa.copy(o),Pa.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Pa);return l<e.near||l>e.far?null:{distance:l,point:Pa.clone(),object:s}}function Ia(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Ea),s.getVertexPosition(c,Aa),s.getVertexPosition(l,Ca);let d=Vf(s,t,e,n,Ea,Aa,Ca,ou);if(d){let u=new F;Fi.getBarycoord(ou,Ea,Aa,Ca,u),i&&(d.uv=Fi.getInterpolatedAttribute(i,o,c,l,u,new Zt)),r&&(d.uv1=Fi.getInterpolatedAttribute(r,o,c,l,u,new Zt)),a&&(d.normal=Fi.getInterpolatedAttribute(a,o,c,l,u,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new F,materialIndex:0};Fi.getNormal(Ea,Aa,Ca,h.normal),d.face=h,d.barycoord=u}return d}var ja=class extends fn{constructor(t=null,e=1,n=1,i,r,a,o,c,l=$e,d=$e,u,h){super(null,a,o,c,l,d,i,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=new rs,Hf=new Zt(.5,.5),ka=new F,Gi=class{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],h=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],S=r[13],M=r[14],C=r[15];if(i[0].setComponents(l-a,f-d,g-m,C-x).normalize(),i[1].setComponents(l+a,f+d,g+m,C+x).normalize(),i[2].setComponents(l+o,f+u,g+_,C+S).normalize(),i[3].setComponents(l-o,f-u,g-_,C-S).normalize(),n)i[4].setComponents(c,h,p,M).normalize(),i[5].setComponents(l-c,f-h,g-p,C-M).normalize();else if(i[4].setComponents(l-c,f-h,g-p,C-M).normalize(),e===In)i[5].setComponents(l+c,f+h,g+p,C+M).normalize();else if(e===Us)i[5].setComponents(c,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=Hf.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ka.x=i.normal.x>0?t.max.x:t.min.x,ka.y=i.normal.y>0?t.max.y:t.min.y,ka.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lu=new ve,to=class s{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Gi),n[i].setFromProjectionMatrix(lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Gi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Gs=class extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},eo=new F,no=new F,cu=new ve,hr=new Mr,La=new rs,ec=new F,hu=new F,io=class extends Qe{constructor(t=new je,e=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)eo.fromBufferAttribute(e,i-1),no.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=eo.distanceTo(no);t.setAttribute("lineDistance",new re(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;cu.copy(i).invert(),hr.copy(t.ray).applyMatrix4(cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,p=m-1;_<p;_+=l){let g=d.getX(_),x=d.getX(_+1),S=Da(this,t,hr,c,g,x,_);S&&e.push(S)}if(this.isLineLoop){let _=d.getX(m-1),p=d.getX(f),g=Da(this,t,hr,c,_,p,m-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,p=m-1;_<p;_+=l){let g=Da(this,t,hr,c,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Da(this,t,hr,c,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Da(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(eo.fromBufferAttribute(o,i),no.fromBufferAttribute(o,r),e.distanceSqToSegment(eo,no,ec,hu)>n)return;ec.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ec);if(!(l<t.near||l>t.far))return{distance:l,point:hu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var uu=new F,du=new F,br=class extends io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)uu.fromBufferAttribute(e,i),du.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+uu.distanceTo(du);t.setAttribute("lineDistance",new re(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wr=class extends fn{constructor(t=[],e=hs,n,i,r,a,o,c,l,d){super(t,e,n,i,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zi=class extends fn{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends fn{constructor(t,e,n=qn,i,r,a,o=$e,c=$e,l,d=vi,u=1){if(d!==vi&&d!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,i,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends bi{constructor(t,e=qn,n=hs,i,r,a=$e,o=$e,c,l=vi){let d={width:t,height:t,depth:1},u=[d,d,d,d,d,d];super(t,t,e,n,i,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kt=class s extends je{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],u=[],h=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(u,2));function m(_,p,g,x,S,M,C,E,y,T,k){let P=M/y,D=C/T,B=M/2,W=C/2,L=E/2,$=y+1,K=T+1,Y=0,ct=0,Q=new F;for(let et=0;et<K;et++){let rt=et*D-W;for(let it=0;it<$;it++){let yt=it*P-B;Q[_]=yt*x,Q[p]=rt*S,Q[g]=L,l.push(Q.x,Q.y,Q.z),Q[_]=0,Q[p]=0,Q[g]=E>0?1:-1,d.push(Q.x,Q.y,Q.z),u.push(it/y),u.push(1-et/T),Y+=1}}for(let et=0;et<T;et++)for(let rt=0;rt<y;rt++){let it=h+rt+$*et,yt=h+rt+$*(et+1),V=h+(rt+1)+$*(et+1),st=h+(rt+1)+$*et;c.push(it,yt,st),c.push(yt,V,st),ct+=6}o.addGroup(f,ct,k),f+=ct,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xn=class s extends je{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],d=e/2,u=Math.PI/2*t,h=e,f=2*u+h,m=n*2+r,_=i+1,p=new F,g=new F;for(let x=0;x<=m;x++){let S=0,M=0,C=0,E=0;if(x<=n){let k=x/n,P=k*Math.PI/2;M=-d-t*Math.cos(P),C=t*Math.sin(P),E=-t*Math.cos(P),S=k*u}else if(x<=n+r){let k=(x-n)/r;M=-d+k*e,C=t,E=0,S=u+k*h}else{let k=(x-n-r)/n,P=k*Math.PI/2;M=d+t*Math.sin(P),C=t*Math.cos(P),E=t*Math.sin(P),S=u+h+k*u}let y=Math.max(0,Math.min(1,S/f)),T=0;x===0?T=.5/i:x===m&&(T=-.5/i);for(let k=0;k<=i;k++){let P=k/i,D=P*Math.PI*2,B=Math.sin(D),W=Math.cos(D);g.x=-C*W,g.y=M,g.z=C*B,o.push(g.x,g.y,g.z),p.set(-C*W,E,C*B),p.normalize(),c.push(p.x,p.y,p.z),l.push(P+T,y)}if(x>0){let k=(x-1)*_;for(let P=0;P<i;P++){let D=k+P,B=k+P+1,W=x*_+P,L=x*_+P+1;a.push(D,B,W),a.push(B,L,W)}}}this.setIndex(a),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Ft=class s extends je{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let d=[],u=[],h=[],f=[],m=0,_=[],p=n/2,g=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function x(){let M=new F,C=new F,E=0,y=(e-t)/n;for(let T=0;T<=r;T++){let k=[],P=T/r,D=P*(e-t)+t;for(let B=0;B<=i;B++){let W=B/i,L=W*c+o,$=Math.sin(L),K=Math.cos(L);C.x=D*$,C.y=-P*n+p,C.z=D*K,u.push(C.x,C.y,C.z),M.set($,y,K).normalize(),h.push(M.x,M.y,M.z),f.push(W,1-P),k.push(m++)}_.push(k)}for(let T=0;T<i;T++)for(let k=0;k<r;k++){let P=_[k][T],D=_[k+1][T],B=_[k+1][T+1],W=_[k][T+1];(t>0||k!==0)&&(d.push(P,D,W),E+=3),(e>0||k!==r-1)&&(d.push(D,B,W),E+=3)}l.addGroup(g,E,0),g+=E}function S(M){let C=m,E=new Zt,y=new F,T=0,k=M===!0?t:e,P=M===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,p*P,0),h.push(0,P,0),f.push(.5,.5),m++;let D=m;for(let B=0;B<=i;B++){let L=B/i*c+o,$=Math.cos(L),K=Math.sin(L);y.x=k*K,y.y=p*P,y.z=k*$,u.push(y.x,y.y,y.z),h.push(0,P,0),E.x=$*.5+.5,E.y=K*.5*P+.5,f.push(E.x,E.y),m++}for(let B=0;B<i;B++){let W=C+B,L=D+B;M===!0?d.push(L,L+1,W):d.push(L+1,L,W),T+=3}l.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ue=class s extends Ft{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ar=class s extends je{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),l(n),d(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new F,M=new F,C=new F;for(let E=0;E<e.length;E+=3)f(e[E+0],S),f(e[E+1],M),f(e[E+2],C),c(S,M,C,x)}function c(x,S,M,C){let E=C+1,y=[];for(let T=0;T<=E;T++){y[T]=[];let k=x.clone().lerp(M,T/E),P=S.clone().lerp(M,T/E),D=E-T;for(let B=0;B<=D;B++)B===0&&T===E?y[T][B]=k:y[T][B]=k.clone().lerp(P,B/D)}for(let T=0;T<E;T++)for(let k=0;k<2*(E-T)-1;k++){let P=Math.floor(k/2);k%2===0?(h(y[T][P+1]),h(y[T+1][P]),h(y[T][P])):(h(y[T][P+1]),h(y[T+1][P+1]),h(y[T+1][P]))}}function l(x){let S=new F;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(x),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function d(){let x=new F;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let M=p(x)/2/Math.PI+.5,C=g(x)/Math.PI+.5;a.push(M,1-C)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){let S=a[x+0],M=a[x+2],C=a[x+4],E=Math.max(S,M,C),y=Math.min(S,M,C);E>.9&&y<.1&&(S<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),C<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function f(x,S){let M=x*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function m(){let x=new F,S=new F,M=new F,C=new F,E=new Zt,y=new Zt,T=new Zt;for(let k=0,P=0;k<r.length;k+=9,P+=6){x.set(r[k+0],r[k+1],r[k+2]),S.set(r[k+3],r[k+4],r[k+5]),M.set(r[k+6],r[k+7],r[k+8]),E.set(a[P+0],a[P+1]),y.set(a[P+2],a[P+3]),T.set(a[P+4],a[P+5]),C.copy(x).add(S).add(M).divideScalar(3);let D=p(C);_(E,P+0,x,D),_(y,P+2,S,D),_(T,P+4,M,D)}}function _(x,S,M,C){C<0&&x.x===1&&(a[S]=x.x-1),M.x===0&&M.z===0&&(a[S]=C/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Yn=class s extends Ar{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var as=class s extends Ar{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ii=class s extends je{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,d=c+1,u=t/o,h=e/c,f=[],m=[],_=[],p=[];for(let g=0;g<d;g++){let x=g*h-a;for(let S=0;S<l;S++){let M=S*u-r;m.push(M,-x,0),_.push(0,0,1),p.push(S/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let S=x+l*g,M=x+l*(g+1),C=x+1+l*(g+1),E=x+1+l*g;f.push(S,M,E),f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},zs=class s extends je{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],d=[],u=t,h=(e-t)/i,f=new F,m=new Zt;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,d.push(m.x,m.y)}u+=h}for(let _=0;_<i;_++){let p=_*(n+1);for(let g=0;g<n;g++){let x=g+p,S=x,M=x+n+1,C=x+n+2,E=x+1;o.push(S,M,E),o.push(M,C,E)}}this.setIndex(o),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xe=class s extends je{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,d=[],u=new F,h=new F,f=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let x=[],S=g/n,M=a+S*o,C=t*Math.cos(M),E=Math.sqrt(t*t-C*C),y=0;g===0&&a===0?y=.5/e:g===n&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let k=T/e,P=i+k*r;u.x=-E*Math.cos(P),u.y=C,u.z=E*Math.sin(P),m.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),p.push(k+y,1-S),x.push(l++)}d.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let S=d[g][x+1],M=d[g][x],C=d[g+1][x],E=d[g+1][x+1];(g!==0||a>0)&&f.push(S,M,E),(g!==n-1||c<Math.PI)&&f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var os=class s extends je{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],d=[],u=[],h=new F,f=new F,m=new F;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=i;g++){let x=g/i*r;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),m.subVectors(f,h).normalize(),d.push(m.x,m.y,m.z),u.push(g/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=i;p++){let g=(i+1)*_+p-1,x=(i+1)*(_-1)+p-1,S=(i+1)*(_-1)+p,M=(i+1)*_+p;c.push(g,x,M),c.push(x,S,M)}this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(fu(i))i.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(fu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ln(s){let t={};for(let e=0;e<s.length;e++){let n=ds(s[e]);for(let i in n)t[i]=n[i]}return t}function fu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var sd={clone:ds,merge:ln},Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new be().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},so=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ut=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ro=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Na(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Vi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Vi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case rc:r=t,o=2*e-n;break;case ac:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rc:a=t,c=2*n-e;break;case ac:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),_=m*m,p=_*m,g=-h*p+2*h*_-h*m,x=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*m+1,S=(-1-f)*p+(1.5+f)*_+.5*m,M=f*p-f*_;for(let C=0;C!==o;++C)r[C]=g*a[d+C]+x*a[l+C]+S*a[c+C]+M*a[u+C];return r}},lo=class extends Vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=(n-e)/(i-e),u=1-d;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*d;return r}},co=class extends Vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ho=class extends Vi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let m=(n-e)/(i-e),_=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*_+a[c+p]*m;return r}let h=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[l+m],p=a[c+m],g=f*h+m*2,x=u[g],S=u[g+1],M=t*h+m*2,C=d[M],E=d[M+1],y=$f(n,e,x,C,i);r[m]=rd(y,_,S,E,p)}return r}};function rd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function qf(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function $f(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=rd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let c=qf(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Tn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Na(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break;case ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Na(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Na(this.settings)&&(mu(this.settings.inTangents,t),mu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ot("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ot("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Mf(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Ot("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],d=t[o+1];if(l!==d&&(o!==1||l!==t[0]))if(i)c=!0;else{let u=o*n,h=u-n,f=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[h+m]||_!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Na(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function pu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function mu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=$a;var Hi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=dr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};uo.prototype.ValueTypeName="color";var fo=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};fo.prototype.ValueTypeName="number";var po=class extends Vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let d=l+o;l!==d;l+=4)ni.slerpFlat(r,0,a,l-o,a,l,c);return r}},Cr=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=dr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};mo.prototype.ValueTypeName="vector";var go=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){let u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ad=new go,yo=class{constructor(t){this.manager=t!==void 0?t:ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rr=class extends Vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nc=new ve,gu=new F,yu=new F,Pr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ua=new F,Ba=new ni,jn=new F,Ir=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ua,Ba,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Ba,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ua,Ba,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Ba,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new F,xu=new Zt,_u=new Zt,on=class extends Ir{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,xu,_u),e.subVectors(_u,xu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oc=class extends Pr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},kr=class extends Vs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new oc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Lr=class extends Ir{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lc=class extends Pr{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new lc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ks=-90,Ls=1,Ws=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(ks,Ls,t,e);i.layers=this.layers,this.add(i);let r=new on(ks,Ls,t,e);r.layers=this.layers,this.add(r);let a=new on(ks,Ls,t,e);a.layers=this.layers,this.add(a);let o=new on(ks,Ls,t,e);o.layers=this.layers,this.add(o);let c=new on(ks,Ls,t,e);c.layers=this.layers,this.add(c);let l=new on(ks,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xo=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fc="\\[\\]\\.:\\/",Zf=new RegExp("["+Fc+"]","g"),Oc="[^"+Fc+"]",Jf="[^"+Fc.replace("\\.","")+"]",Kf=/((?:WC+[\/:])*)/.source.replace("WC",Oc),Qf=/(WCOD+)?/.source.replace("WCOD",Jf),jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),ep=new RegExp("^"+Kf+Qf+jf+tp+"$"),np=["material","materials","bones","map"],cc=class{constructor(t,e,n){let i=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zf,"")}static parseTrackName(t){let e=ep.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);np.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=cc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var Xc=class Xc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Xc.prototype.isMatrix2=!0;var hc=Xc;function Gc(s,t,e,n){let i=ip(n);switch(e){case Cc:return s*t;case Pc:return s*t/i.components*i.byteLength;case Ao:return s*t/i.components*i.byteLength;case Yi:return s*t*2/i.components*i.byteLength;case Co:return s*t*2/i.components*i.byteLength;case Rc:return s*t*3/i.components*i.byteLength;case Jn:return s*t*4/i.components*i.byteLength;case Ro:return s*t*4/i.components*i.byteLength;case Fr:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gr:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:case Lo:return Math.max(s,16)*Math.max(t,8)/4;case Po:case ko:return Math.max(s,8)*Math.max(t,8)/2;case Do:case No:case Bo:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Vr:case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case tl:case el:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case il:case sl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Hr:case rl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ip(s){switch(s){case vn:case wc:return{byteLength:1,components:1};case $s:case Tc:case Zn:return{byteLength:2,components:1};case To:case Eo:return{byteLength:2,components:4};case qn:case wo:case $n:return{byteLength:4,components:1};case Ec:case Ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function rp(s){let t=new WeakMap;function e(o,c){let l=o.array,d=o.usage,u=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let d=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,d);else{u.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<u.length;f++){let m=u[h],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,u[h]=_)}u.length=h+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];s.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`uniform sampler2D dfgLUT;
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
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
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform float backgroundBlurriness;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,d0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,p0=`#define DISTANCE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,S0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,E0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,C0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,P0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,k0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,B0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:ap,alphahash_pars_fragment:op,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:hp,alphatest_pars_fragment:up,aomap_fragment:dp,aomap_pars_fragment:fp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:yp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:wp,color_fragment:Tp,color_pars_fragment:Ep,color_pars_vertex:Ap,color_vertex:Cp,common:Rp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Ip,displacementmap_vertex:kp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:Bp,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Op,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:Kp,envmap_vertex:zp,fog_vertex:Vp,fog_pars_vertex:Hp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:qp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Zp,lights_pars_begin:Jp,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,lightprobes_pars_fragment:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:um,map_fragment:dm,map_pars_fragment:fm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:ym,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:Sm,morphtarget_vertex:Mm,normal_fragment_begin:bm,normal_fragment_maps:wm,normal_pars_fragment:Tm,normal_pars_vertex:Em,normal_vertex:Am,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:km,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Nm,project_vertex:Um,dithering_fragment:Bm,dithering_pars_fragment:Fm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:Ym,skinning_vertex:qm,skinnormal_vertex:$m,specularmap_fragment:Zm,specularmap_pars_fragment:Jm,tonemapping_fragment:Km,tonemapping_pars_fragment:Qm,transmission_fragment:jm,transmission_pars_fragment:t0,uv_pars_fragment:e0,uv_pars_vertex:n0,uv_vertex:i0,worldpos_vertex:s0,background_vert:r0,background_frag:a0,backgroundCube_vert:o0,backgroundCube_frag:l0,cube_vert:c0,cube_frag:h0,depth_vert:u0,depth_frag:d0,distance_vert:f0,distance_frag:p0,equirect_vert:m0,equirect_frag:g0,linedashed_vert:y0,linedashed_frag:x0,meshbasic_vert:_0,meshbasic_frag:v0,meshlambert_vert:S0,meshlambert_frag:M0,meshmatcap_vert:b0,meshmatcap_frag:w0,meshnormal_vert:T0,meshnormal_frag:E0,meshphong_vert:A0,meshphong_frag:C0,meshphysical_vert:R0,meshphysical_frag:P0,meshtoon_vert:I0,meshtoon_frag:k0,points_vert:L0,points_frag:D0,shadow_vert:N0,shadow_frag:U0,sprite_vert:B0,sprite_frag:F0},Tt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ai={basic:{uniforms:ln([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ln([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ln([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ln([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ln([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ln([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ln([Tt.points,Tt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ln([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ln([Tt.common,Tt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ln([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ln([Tt.sprite,Tt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:ln([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:ln([Tt.lights,Tt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ai.physical={uniforms:ln([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var ol={r:0,b:0,g:0},O0=new ve,Rd=new Gt;Rd.set(-1,0,0,0,1,0,0,0,1);function G0(s,t,e,n,i,r){let a=new zt(0),o=i===!0?0:1,c,l,d=null,u=0,h=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let M=x.backgroundBlurriness>0;S=t.get(S,M)}return S}function m(x){let S=!1,M=f(x);M===null?p(a,o):M&&M.isColor&&(p(M,1),S=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,S){let M=f(S);M&&M.isCubeTexture?(l===void 0&&(l=new Z(new Kt(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ds(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rd),l.material.toneMapped=te.getTransfer(M.colorSpace)!==le,(d!==M||u!==M.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,h=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Z(new ii(2,2),new pn({name:"BackgroundMaterial",uniforms:ds(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=te.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,h=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,S){x.getRGB(ol,Bc(s)),e.buffers.color.setClear(ol.r,ol.g,ol.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:m,addToRenderList:_,dispose:g}}function z0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(D,B,W,L,$){let K=!1,Y=u(D,L,W,B);r!==Y&&(r=Y,l(r.object)),K=f(D,L,W,$),K&&m(D,L,W,$),$!==null&&t.update($,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(D,B,W,L),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function d(D){return s.deleteVertexArray(D)}function u(D,B,W,L){let $=L.wireframe===!0,K=n[B.id];K===void 0&&(K={},n[B.id]=K);let Y=D.isInstancedMesh===!0?D.id:0,ct=K[Y];ct===void 0&&(ct={},K[Y]=ct);let Q=ct[W.id];Q===void 0&&(Q={},ct[W.id]=Q);let et=Q[$];return et===void 0&&(et=h(c()),Q[$]=et),et}function h(D){let B=[],W=[],L=[];for(let $=0;$<e;$++)B[$]=0,W[$]=0,L[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,B,W,L){let $=r.attributes,K=B.attributes,Y=0,ct=W.getAttributes();for(let Q in ct)if(ct[Q].location>=0){let rt=$[Q],it=K[Q];if(it===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(it=D.instanceColor)),rt===void 0||rt.attribute!==it||it&&rt.data!==it.data)return!0;Y++}return r.attributesNum!==Y||r.index!==L}function m(D,B,W,L){let $={},K=B.attributes,Y=0,ct=W.getAttributes();for(let Q in ct)if(ct[Q].location>=0){let rt=K[Q];rt===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor));let it={};it.attribute=rt,rt&&rt.data&&(it.data=rt.data),$[Q]=it,Y++}r.attributes=$,r.attributesNum=Y,r.index=L}function _(){let D=r.newAttributes;for(let B=0,W=D.length;B<W;B++)D[B]=0}function p(D){g(D,0)}function g(D,B){let W=r.newAttributes,L=r.enabledAttributes,$=r.attributeDivisors;W[D]=1,L[D]===0&&(s.enableVertexAttribArray(D),L[D]=1),$[D]!==B&&(s.vertexAttribDivisor(D,B),$[D]=B)}function x(){let D=r.newAttributes,B=r.enabledAttributes;for(let W=0,L=B.length;W<L;W++)B[W]!==D[W]&&(s.disableVertexAttribArray(W),B[W]=0)}function S(D,B,W,L,$,K,Y){Y===!0?s.vertexAttribIPointer(D,B,W,$,K):s.vertexAttribPointer(D,B,W,L,$,K)}function M(D,B,W,L){_();let $=L.attributes,K=W.getAttributes(),Y=B.defaultAttributeValues;for(let ct in K){let Q=K[ct];if(Q.location>=0){let et=$[ct];if(et===void 0&&(ct==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),ct==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let rt=et.normalized,it=et.itemSize,yt=t.get(et);if(yt===void 0)continue;let V=yt.buffer,st=yt.type,ht=yt.bytesPerElement,ut=st===s.INT||st===s.UNSIGNED_INT||et.gpuType===wo;if(et.isInterleavedBufferAttribute){let at=et.data,Mt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Xt=et.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let It=0;It<Q.locationSize;It++)g(Q.location+It,at.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let It=0;It<Q.locationSize;It++)p(Q.location+It);s.bindBuffer(s.ARRAY_BUFFER,V);for(let It=0;It<Q.locationSize;It++)S(Q.location+It,it/Q.locationSize,st,rt,Mt*ht,(Xt+it/Q.locationSize*It)*ht,ut)}else{if(et.isInstancedBufferAttribute){for(let at=0;at<Q.locationSize;at++)g(Q.location+at,et.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let at=0;at<Q.locationSize;at++)p(Q.location+at);s.bindBuffer(s.ARRAY_BUFFER,V);for(let at=0;at<Q.locationSize;at++)S(Q.location+at,it/Q.locationSize,st,rt,it*ht,it/Q.locationSize*at*ht,ut)}}else if(Y!==void 0){let rt=Y[ct];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(Q.location,rt);break;case 3:s.vertexAttrib3fv(Q.location,rt);break;case 4:s.vertexAttrib4fv(Q.location,rt);break;default:s.vertexAttrib1fv(Q.location,rt)}}}}x()}function C(){k();for(let D in n){let B=n[D];for(let W in B){let L=B[W];for(let $ in L){let K=L[$];for(let Y in K)d(K[Y].object),delete K[Y];delete L[$]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let W in B){let L=B[W];for(let $ in L){let K=L[$];for(let Y in K)d(K[Y].object),delete K[Y];delete L[$]}}delete n[D.id]}function y(D){for(let B in n){let W=n[B];for(let L in W){let $=W[L];if($[D.id]===void 0)continue;let K=$[D.id];for(let Y in K)d(K[Y].object),delete K[Y];delete $[D.id]}}}function T(D){for(let B in n){let W=n[B],L=D.isInstancedMesh===!0?D.id:0,$=W[L];if($!==void 0){for(let K in $){let Y=$[K];for(let ct in Y)d(Y[ct].object),delete Y[ct];delete $[K]}delete W[L],Object.keys(W).length===0&&delete n[B]}}}function k(){P(),a=!0,r!==i&&(r=i,l(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:k,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function V0(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,d){d!==0&&(s.drawArraysInstanced(n,c,l,d),e.update(l,n,d))}function o(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let h=0;for(let f=0;f<d;f++)h+=l[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Jn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==vn&&y!==$n&&!T&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(Nt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:C,samples:E}}function W0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Hn,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let f=u.length!==0||h||n!==0||i;return i=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?d(null):l();else{let x=r?0:n,S=x*4,M=g.clippingState||null;c.value=M,M=d(m,h,S,f);for(let C=0;C!==S;++C)M[C]=e[C];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,m!==!0||p===null){let g=f+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,M=f;S!==_;++S,M+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var qr=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Kt(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ls});r.uniforms.tEquirect.value=e;let a=new Z(i,r),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=dn),new Ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},od=256,X0=3,Y0=20,Pd=256,Id=16,q0=3,$0=new F,Z0=new zt,cl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new Z(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=$0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Z0));let p=new Ws(n,i,d);return p.position.copy(o),p.update(c,t),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=m,t.background=_,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(od,nd(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===qs?this._setSize(t.image.length===0?od:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ld(t,!1,!1),n=Math.log2(t)-X0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ld(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===hs||t.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J0(),this._integrationMaterial=K0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Id);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-q0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Pd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q0());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function ld(s,t,e){return new qr(s,{minFilter:wi,generateMipmaps:t,type:Zn,colorSpace:fr,depthBuffer:e})}function $r(s,t,e){return new pn({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:mn,blending:ls,depthTest:!1,depthWrite:!1})}function J0(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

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
	`)}function K0(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function Q0(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y0}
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
	`)}function cd(){return $r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hd(){return $r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===So||f===Mo)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let _=new qr(m.height);return _.fromEquirectangularTexture(s,h),t.set(h,_),h.addEventListener("dispose",l),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===So||f===Mo,_=f===hs||f===qs;if(m||_){let p=e.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new cl(s)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let x=h.image;return m&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new cl(s)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function o(h,f){return f===So?h.mapping=hs:f===Mo&&(h.mapping=qs),h}function c(h){let f=0,m=6;for(let _=0;_<m;_++)h[_]!==void 0&&f++;return f===m}function l(h){let f=h.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(h){let f=h.target;f.removeEventListener("dispose",d);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function tg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ur("WebGLRenderer: "+n+" extension not supported."),i}}}function eg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function d(m){let _=m.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=_!==null?_.array.length:p.array.length/3-1,S=p.count>=65535?Sr:vr,M=new S(Math.ceil(x/3)*6,1),C=M.array;if(_!==null){let y=_.array;g=_.version;for(let T=0,k=0;T<x;T+=3){let P=y[T+0],D=y[T+1],B=y[T+2];C[k++]=P,C[k++]=D,C[k++]=D,C[k++]=B,C[k++]=B,C[k++]=P}}else{g=p.version;for(let y=0,T=0;y<x;y+=3){let k=y+0,P=y+1,D=y+2;C[T++]=k,C[T++]=P,C[T++]=P,C[T++]=D,C[T++]=D,C[T++]=k}}M.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,M)}function h(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in i){let _=i[m].deref();_!==void 0&&c(_)}}return{get:l,update:d,getWireframeAttribute:h,dispose:f}}function ng(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){s.drawElements(n,h,r,u*a),e.update(h,n,1)}function l(u,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,u*a,f),e.update(h,n,f))}function d(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function ig(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function sg(s,t,e){let n=new WeakMap,i=new be;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==u){let k=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",k)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*C*4*u),y=new gr(E,M,C,u);y.type=$n,y.needsUpdate=!0;let T=S*4;for(let P=0;P<u;P++){let D=p[P],B=g[P],W=x[P],L=M*C*4*P;for(let $=0;$<D.count;$++){let K=$*T;f===!0&&(i.fromBufferAttribute(D,$),E[L+K+0]=i.x,E[L+K+1]=i.y,E[L+K+2]=i.z,E[L+K+3]=0),m===!0&&(i.fromBufferAttribute(B,$),E[L+K+4]=i.x,E[L+K+5]=i.y,E[L+K+6]=i.z,E[L+K+7]=0),_===!0&&(i.fromBufferAttribute(W,$),E[L+K+8]=i.x,E[L+K+9]=i.y,E[L+K+10]=i.z,E[L+K+11]=W.itemSize===4?i.w:1)}}h={count:u,texture:y,size:new Zt(M,C)},n.set(o,h),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function rg(s,t,e,n,i){let r=new WeakMap;function a(l){let d=i.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var ag={[yc]:"LINEAR_TONE_MAPPING",[xc]:"REINHARD_TONE_MAPPING",[_c]:"CINEON_TONE_MAPPING",[Ur]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[vc]:"CUSTOM_TONE_MAPPING"};function og(s,t,e,n,i,r){let a=new wn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new je;d.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new re([0,2,0,0,2,0],2));let u=new so({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Z(d,u),f=new Lr(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,x=null,S=[],M=!1;this.setSize=function(C,E){a.setSize(C,E),o!==null&&o.setSize(C,E),c!==null&&c.setSize(C,E);for(let y=0;y<S.length;y++){let T=S[y];T.setSize&&T.setSize(C,E)}},this.setEffects=function(C){S=C,M=S.length>0&&S[0].isRenderPass===!0;let E=a.width,y=a.height;S.length>0&&o===null&&(o=new wn(E,y,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),c=new wn(E,y,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&S.some(k=>k.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new bi(E,y),r===!0&&(l.format=Ti,l.type=us)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let k=0;k<S.length;k++){let P=S[k];P.setSize&&P.setSize(E,y),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(C,E){if(p||C.toneMapping===si&&S.length===0)return!1;if(x=E,E!==null){let y=E.width,T=E.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return M===!1&&C.setRenderTarget(a),g=C.toneMapping,C.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(C,E){C.toneMapping=g,p=!0;let y=a,T=o;for(let k=0;k<S.length;k++){let P=S[k];P.enabled!==!1&&(P.render(C,T,y,E),P.needsSwap!==!1&&(y=T,T=T===o?c:o))}if(m!==C.outputColorSpace||_!==C.toneMapping){m=C.outputColorSpace,_=C.toneMapping,u.defines={},te.getTransfer(m)===le&&(u.defines.SRGB_TRANSFER="");let k=ag[_];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,C.setRenderTarget(x),C.render(h,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}var kd=new fn,Ld=new bi(1,1),Dd=new Tr(1),Nd=new gr,Ud=new Qa,Bd=new wr,ud=[],dd=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function Js(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ud[i];if(r===void 0&&(r=new Float32Array(i),ud[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ve(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ul(s,t){let e=dd[t];e===void 0&&(e=new Int32Array(t),dd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Ve(e,t)}}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Ve(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Ve(e,t)}}function dg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;md.set(n),s.uniformMatrix2fv(this.addr,!1,md),Ve(e,n)}}function fg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;pd.set(n),s.uniformMatrix3fv(this.addr,!1,pd),Ve(e,n)}}function pg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ze(e,n))return;fd.set(n),s.uniformMatrix4fv(this.addr,!1,fd),Ve(e,n)}}function mg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Ve(e,t)}}function yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Ve(e,t)}}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Ve(e,t)}}function _g(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Ve(e,t)}}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Ve(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Ve(e,t)}}function dl(s){return s.version===0&&(s.compareFunction=Lc,s.needsUpdate=!0),s}function bg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=dl(Ld):r=kd,e.setTexture2D(t||r,i)}function wg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ud,i)}function Tg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=dl(Dd):r=Bd,e.setTextureCube(t||r,i)}function Eg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nd,i)}function Ag(s){switch(s){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return yg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return vg;case 36295:return Sg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Cg(s,t){s.uniform1fv(this.addr,t)}function Rg(s,t){let e=Js(t,this.size,2);s.uniform2fv(this.addr,e)}function Pg(s,t){let e=Js(t,this.size,3);s.uniform3fv(this.addr,e)}function Ig(s,t){let e=Js(t,this.size,4);s.uniform4fv(this.addr,e)}function kg(s,t){let e=Js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Lg(s,t){let e=Js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Dg(s,t){let e=Js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ng(s,t){s.uniform1iv(this.addr,t)}function Ug(s,t){s.uniform2iv(this.addr,t)}function Bg(s,t){s.uniform3iv(this.addr,t)}function Fg(s,t){s.uniform4iv(this.addr,t)}function Og(s,t){s.uniform1uiv(this.addr,t)}function Gg(s,t){s.uniform2uiv(this.addr,t)}function zg(s,t){s.uniform3uiv(this.addr,t)}function Vg(s,t){s.uniform4uiv(this.addr,t)}function Hg(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=dl(Ld):a=kd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Wg(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ud,r[a])}function Xg(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=dl(Dd):a=Bd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Yg(s,t,e){let n=this.cache,i=t.length,r=ul(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Nd,r[a])}function qg(s){switch(s){case 5126:return Cg;case 35664:return Rg;case 35665:return Pg;case 35666:return Ig;case 35674:return kg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Bg;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Gg;case 36295:return zg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return Yg}}var $c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ag(e.type)}},Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qg(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function gd(s,t){s.seq.push(t),s.map[t.id]=t}function $g(s,t,e){let n=s.name,i=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),a=Yc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){gd(e,l===void 0?new $c(o,s,t):new Zc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Jc(o),gd(e,u)),e=u}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);$g(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function yd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Zg=37297,Jg=0;function Kg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var xd=new Gt;function Qg(s){te._getMatrix(xd,te.workingColorSpace,s);let t=`mat3( ${xd.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case pr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _d(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Kg(s.getShaderSource(t),o)}else return r}function jg(s,t){let e=Qg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ty={[yc]:"Linear",[xc]:"Reinhard",[_c]:"Cineon",[Ur]:"ACESFilmic",[Sc]:"AgX",[Mc]:"Neutral",[vc]:"Custom"};function ey(s,t){let e=ty[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ll=new F;function ny(){te.getLuminanceCoefficients(ll);let s=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function sy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ry(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Yr(s){return s!==""}function vd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(s){return s.replace(ay,oy)}function oy(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kc(e)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(s){return s.replace(ly,cy)}function cy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var hy={[Dr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function uy(s){return hy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dy={[qs]:"ENVMAP_MODE_REFRACTION"};function fy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":dy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var py={[gc]:"ENVMAP_BLENDING_MULTIPLY",[Gu]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function my(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":py[s.combine]||"ENVMAP_BLENDING_NONE"}function gy(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=uy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=fy(e),u=my(e),h=iy(e),f=sy(r),m=i.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Yr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(_=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Jt.tonemapping_pars_fragment:"",e.toneMapping!==si?ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),a=Kc(a),a=vd(a,e),a=Sd(a,e),o=Kc(o),o=vd(o,e),o=Sd(o,e),a=Md(a),o=Md(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+_+a,S=g+p+o,M=yd(i,i.VERTEX_SHADER,x),C=yd(i,i.FRAGMENT_SHADER,S);i.attachShader(m,M),i.attachShader(m,C),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(P){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(m)||"",B=i.getShaderInfoLog(M)||"",W=i.getShaderInfoLog(C)||"",L=D.trim(),$=B.trim(),K=W.trim(),Y=!0,ct=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,C);else{let Q=_d(i,M,"vertex"),et=_d(i,C,"fragment");Ot("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+Q+`
`+et)}else L!==""?Nt("WebGLProgram: Program Info Log:",L):($===""||K==="")&&(ct=!1);ct&&(P.diagnostics={runnable:Y,programLog:L,vertexShader:{log:$,prefix:_},fragmentShader:{log:K,prefix:p}})}i.deleteShader(M),i.deleteShader(C),y=new Zs(i,m),T=ry(i,m)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(m,Zg)),k},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=C,this}var yy=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jc(t),e.set(t,n)),n}},jc=class{constructor(t){this.id=yy++,this.code=t,this.usedTimes=0}};function xy(s){return s===Yi||s===Vr||s===Hr}function _y(s,t,e,n,i,r){let a=new yr,o=new Qc,c=new Set,l=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,T,k,P,D,B){let W=P.fog,L=D.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=t.get(y.envMap||$,K),ct=h[y.type],Q=n.precision;y.precision!==null&&(Q=n.getMaxPrecision(y.precision),Q!==y.precision&&Nt("WebGLProgram.getParameters:",y.precision,"not supported, using",Q,"instead."));let et=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,rt=et!==void 0?et.length:0,it=0;L.morphAttributes.position!==void 0&&(it=1),L.morphAttributes.normal!==void 0&&(it=2),L.morphAttributes.color!==void 0&&(it=3);let yt,V,st,ht;if(ct){let wt=ai[ct];yt=wt.vertexShader,V=wt.fragmentShader}else{yt=y.vertexShader,V=y.fragmentShader;let wt=o.getVertexShaderStage(y),he=o.getFragmentShaderStage(y);o.update(y,wt,he),st=wt.id,ht=he.id}let ut=s.getRenderTarget(),at=s.state.buffers.depth.getReversed(),Mt=D.isInstancedMesh===!0,Xt=D.isBatchedMesh===!0,It=!!y.map,Vt=!!y.matcap,ie=!!Y,Ht=ie&&Y.isPMREMTexture===!0,Se=!!y.aoMap,me=!!y.lightMap,we=!!y.bumpMap&&y.wireframe===!1,ee=!!y.normalMap,Pe=!!y.displacementMap,ue=!!y.emissiveMap,Me=!!y.metalnessMap,Ce=!!y.roughnessMap,We=y.anisotropy>0,U=y.clearcoat>0,Fe=y.diffuseRoughness>0,oe=y.dispersion>0,ce=y.retroreflectivity>0,ft=y.iridescence>0,ge=y.sheen>0,Lt=y.transmission>0,Bt=We&&!!y.anisotropyMap,R=U&&!!y.clearcoatMap,v=U&&!!y.clearcoatNormalMap,O=U&&!!y.clearcoatRoughnessMap,ot=Fe&&!!y.diffuseRoughnessMap,nt=ft&&!!y.iridescenceMap,pt=ft&&!!y.iridescenceThicknessMap,gt=ge&&!!y.sheenColorMap,z=ge&&!!y.sheenRoughnessMap,H=!!y.specularMap,lt=!!y.specularColorMap,I=!!y.specularIntensityMap,tt=Lt&&!!y.transmissionMap,j=Lt&&!!y.thicknessMap,_t=!!y.gradientMap,mt=!!y.alphaMap,xt=y.alphaTest>0,kt=!!y.alphaHash,$t=!!y.extensions,dt=si;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(dt=s.toneMapping);let Dt=Ht?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,qt={shaderID:ct,shaderType:y.type,shaderName:y.name,vertexShader:yt,fragmentShader:V,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:ht,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Q,batching:Xt,batchingColor:Xt&&D._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&D.instanceColor!==null,instancingMorph:Mt&&D.morphTexture!==null,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:Vt,envMap:ie,envMapMode:ie&&Y.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Dt.length-1:null,envMapSize:Ht?Dt[0].width:null,aoMap:Se,lightMap:me,bumpMap:we,normalMap:ee,displacementMap:Pe,emissiveMap:ue,normalMapObjectSpace:ee&&y.normalMapType===Wu,normalMapTangentSpace:ee&&y.normalMapType===al,packedNormalMap:ee&&y.normalMapType===al&&xy(y.normalMap.format),metalnessMap:Me,roughnessMap:Ce,anisotropy:We,anisotropyMap:Bt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:Fe,diffuseRoughnessMap:ot,dispersion:oe,retroreflection:ce,iridescence:ft,iridescenceMap:nt,iridescenceThicknessMap:pt,sheen:ge,sheenColorMap:gt,sheenRoughnessMap:z,specularMap:H,specularColorMap:lt,specularIntensityMap:I,transmission:Lt,transmissionMap:tt,thicknessMap:j,gradientMap:_t,opaque:y.transparent===!1&&y.blending===Ys&&y.alphaToCoverage===!1,alphaMap:mt,alphaTest:xt,alphaHash:kt,combine:y.combine,mapUv:It&&f(y.map.channel),aoMapUv:Se&&f(y.aoMap.channel),lightMapUv:me&&f(y.lightMap.channel),bumpMapUv:we&&f(y.bumpMap.channel),normalMapUv:ee&&f(y.normalMap.channel),displacementMapUv:Pe&&f(y.displacementMap.channel),emissiveMapUv:ue&&f(y.emissiveMap.channel),metalnessMapUv:Me&&f(y.metalnessMap.channel),roughnessMapUv:Ce&&f(y.roughnessMap.channel),anisotropyMapUv:Bt&&f(y.anisotropyMap.channel),clearcoatMapUv:R&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:z&&f(y.sheenRoughnessMap.channel),specularMapUv:H&&f(y.specularMap.channel),specularColorMapUv:lt&&f(y.specularColorMap.channel),specularIntensityMapUv:I&&f(y.specularIntensityMap.channel),transmissionMapUv:tt&&f(y.transmissionMap.channel),thicknessMapUv:j&&f(y.thicknessMap.channel),alphaMapUv:mt&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ee||We),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(It||mt),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&ee===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:it,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:B.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:ue&&y.emissiveMap.isVideoTexture===!0&&te.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gn,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$t&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&y.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let k in y.defines)T.push(k),T.push(y.defines[k]);return y.isRawShaderMaterial===!1&&(p(T,y),g(T,y),T.push(s.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function p(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function g(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let T=h[y.type],k;if(T){let P=ai[T];k=sd.clone(P.uniforms)}else k=y.uniforms;return k}function S(y,T){let k=d.get(T);return k!==void 0?++k.usedTimes:(k=new gy(s,T,y,i),l.push(k),d.set(T,k)),k}function M(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),d.delete(y.cacheKey),y.destroy()}}function C(y){o.remove(y)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:C,programs:l,dispose:E}}function vy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Sy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function wd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Td(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,_,p,g){let x=s[t];return x===void 0?(x={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:g},s[t]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=m,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=p,x.group=g),t++,x}function c(h,f,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let S=o(h,f,m,_,p,g);m.transmission>0?n.push(S):m.transparent===!0?i.push(S):e.push(S)}function l(h,f,m,_,p,g){let x=o(h,f,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?i.unshift(x):e.unshift(x)}function d(h,f){e.length>1&&e.sort(h||Sy),n.length>1&&n.sort(f||wd),i.length>1&&i.sort(f||wd)}function u(){for(let h=t,f=s.length;h<f;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:d}}function My(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Td,s.set(n,[a])):i>=r.length?(a=new Td,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function by(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new zt};break;case"SpotLight":e={position:new F,direction:new F,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function wy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ty=0;function Ey(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ay(s){let t=new by,e=wy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new ve,a=new ve;function o(l){let d=0,u=0,h=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,x=0,S=0,M=0,C=0,E=0,y=0,T=0,k=0,P=0;l.sort(Ey);for(let B=0,W=l.length;B<W;B++){let L=l[B],$=L.color,K=L.intensity,Y=L.distance,ct=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Yi?ct=L.shadow.map.texture:ct=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=$.r*K,u+=$.g*K,h+=$.b*K;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(L.sh.coefficients[Q],K);P++}else if(L.isSunLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let et=L.shadow,rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[m]=rt,n.sunShadowMap[m]=ct;let it=et.getViewportCount();for(let yt=0;yt<it;yt++)n.sunShadowMatrix[_+yt]=et.getMatrix(yt),n.sunShadowCascade[_+yt]=et._cascadeData[yt];_+=it,m++}n.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let et=L.shadow,rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=ct,n.directionalShadowMatrix[p]=L.shadow.matrix,C++}n.directional[p]=Q,p++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy($).multiplyScalar(K),Q.distance=Y,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[x]=Q;let et=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,et.updateMatrices(L),L.castShadow&&k++),n.spotLightMatrix[x]=et.matrix,L.castShadow){let rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,n.spotShadow[x]=rt,n.spotShadowMap[x]=ct,y++}x++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy($).multiplyScalar(K),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=Q,S++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let et=L.shadow,rt=e.get(L);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,rt.shadowCameraNear=et.camera.near,rt.shadowCameraFar=et.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=ct,n.pointShadowMatrix[g]=L.shadow.matrix,E++}n.point[g]=Q,g++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(K),Q.groundColor.copy(L.groundColor).multiplyScalar(K),n.hemi[M]=Q,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==S||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==C||D.numPointShadows!==E||D.numSpotShadows!==y||D.numSpotMaps!==T||D.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-k,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=P,D.sunLength=f,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=S,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=C,D.numPointShadows=E,D.numSpotShadows=y,D.numSpotMaps=T,D.numLightProbes=P,n.version=Ty++)}function c(l,d){let u=0,h=0,f=0,m=0,_=0,p=0,g=d.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let M=l[x];if(M.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),h++}else if(M.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function Ed(s){let t=new Ay(s),e=[],n=[],i=[];function r(u){d.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),i.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Cy(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Ed(s),t.set(i,[o])):r>=a.length?(o=new Ed(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`,Iy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ky=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ad=new ve,Xr=new F,qc=new F;function Ly(s,t,e){let n=new Gi,i=new Zt,r=new Zt,a=new be,o=new ro,c=new ao,l={},d=e.maxTextureSize,u={[Xi]:mn,[mn]:Xi,[gn]:gn},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Ry,fragmentShader:Py}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new je;m.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Z(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let g=this.type;this.render=function(E,y,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===vo&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let k=s.getRenderTarget(),P=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),B=s.state;B.setBlending(ls),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=g!==this.type;W&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach($=>$.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,$=E.length;L<$;L++){let K=E[L],Y=K.shadow;if(Y===void 0){Nt("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let ct=Y.getFrameExtents();i.multiply(ct),r.copy(Y.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/ct.x),i.x=r.x*ct.x,Y.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/ct.y),i.y=r.y*ct.y,Y.mapSize.y=r.y));let Q=s.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Q,Y.map===null||W===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Xs){if(K.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new wn(i.x,i.y,{format:Yi,type:Zn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new bi(i.x,i.y,$n),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=vi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=$e,Y.map.depthTexture.magFilter=$e}else K.isPointLight?(Y.map=new qr(i.x),Y.map.depthTexture=new Tr(i.x,qn)):(Y.map=new wn(i.x,i.y),Y.map.depthTexture=new bi(i.x,i.y,qn)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=vi,this.type===Dr?(Y.map.depthTexture.compareFunction=Q?kc:Ic,Y.map.depthTexture.minFilter=dn,Y.map.depthTexture.magFilter=dn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=$e,Y.map.depthTexture.magFilter=$e);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==i.x||Y.map.height!==i.y)&&Y.map.setSize(i.x,i.y);let et=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,T);let rt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let it=0;it<et;it++){let yt=Y.getCamera(it);if(K.isPointLight){let V=Y.camera,st=Y.matrix,ht=K.distance||V.far;ht!==V.far&&(V.far=ht,V.updateProjectionMatrix()),Xr.setFromMatrixPosition(K.matrixWorld),V.position.copy(Xr),qc.copy(V.position),qc.add(Iy[it]),V.up.copy(ky[it]),V.lookAt(qc),V.updateMatrixWorld(),st.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Ad.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Ad,V.coordinateSystem,V.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)s.setRenderTarget(Y.map,it),s.clear();else{it===0&&(s.setRenderTarget(Y.map),s.clear());let V=Y.getViewport(it);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),B.viewport(a)}n=Y.getFrustum(it),M(y,T,yt,K,rt,this.type)}Y.isPointLightShadow!==!0&&this.type===Xs&&x(Y,T),Y.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(k,P,D)};function x(E,y){let T=t.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new wn(i.x,i.y,{format:Yi,type:Zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(y,null,T,h,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(y,null,T,f,_,null)}function S(E,y,T,k){let P=null,D=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)P=D;else if(P=T.isPointLight===!0?c:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=P.uuid,W=y.uuid,L=l[B];L===void 0&&(L={},l[B]=L);let $=L[W];$===void 0&&($=P.clone(),L[W]=$,y.addEventListener("dispose",C)),P=$}if(P.visible=y.visible,P.wireframe=y.wireframe,k===Xs?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:u[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=s.properties.get(P);B.light=T}return P}function M(E,y,T,k,P,D){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Xs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let L=t.update(E),$=E.material;if(Array.isArray($)){let K=L.groups;for(let Y=0,ct=K.length;Y<ct;Y++){let Q=K[Y],et=$[Q.materialIndex];if(et&&et.visible){let rt=S(E,et,k,D);E.onBeforeShadow(s,E,y,T,L,rt,Q),s.renderBufferDirect(T,null,L,rt,E,Q),E.onAfterShadow(s,E,y,T,L,rt,Q)}}}else if($.visible){let K=S(E,$,k,D);E.onBeforeShadow(s,E,y,T,L,K,null),s.renderBufferDirect(T,null,L,K,E,null),E.onAfterShadow(s,E,y,T,L,K,null)}}let W=E.children;for(let L=0,$=W.length;L<$;L++)M(W[L],y,T,k,P,D)}function C(E){E.target.removeEventListener("dispose",C);for(let T in l){let k=l[T],P=E.target.uuid;P in k&&(k[P].dispose(),delete k[P])}}}function Dy(s,t){function e(){let I=!1,tt=new be,j=null,_t=new be(0,0,0,0);return{setMask:function(mt){j!==mt&&!I&&(s.colorMask(mt,mt,mt,mt),j=mt)},setLocked:function(mt){I=mt},setClear:function(mt,xt,kt,$t,dt){dt===!0&&(mt*=$t,xt*=$t,kt*=$t),tt.set(mt,xt,kt,$t),_t.equals(tt)===!1&&(s.clearColor(mt,xt,kt,$t),_t.copy(tt))},reset:function(){I=!1,j=null,_t.set(-1,0,0,0)}}}function n(){let I=!1,tt=!1,j=null,_t=null,mt=null;return{setReversed:function(xt){if(tt!==xt){let kt=t.get("EXT_clip_control");xt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),tt=xt;let $t=mt;mt=null,this.setClear($t)}},getReversed:function(){return tt},setTest:function(xt){xt?at(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(xt){j!==xt&&!I&&(s.depthMask(xt),j=xt)},setFunc:function(xt){if(tt&&(xt=ed[xt]),_t!==xt){switch(xt){case Ga:s.depthFunc(s.NEVER);break;case za:s.depthFunc(s.ALWAYS);break;case Va:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case Ha:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case Xa:s.depthFunc(s.GREATER);break;case Ya:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=xt}},setLocked:function(xt){I=xt},setClear:function(xt){mt!==xt&&(mt=xt,tt&&(xt=1-xt),s.clearDepth(xt))},reset:function(){I=!1,j=null,_t=null,mt=null,tt=!1}}}function i(){let I=!1,tt=null,j=null,_t=null,mt=null,xt=null,kt=null,$t=null,dt=null;return{setTest:function(Dt){I||(Dt?at(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(Dt){tt!==Dt&&!I&&(s.stencilMask(Dt),tt=Dt)},setFunc:function(Dt,qt,wt){(j!==Dt||_t!==qt||mt!==wt)&&(s.stencilFunc(Dt,qt,wt),j=Dt,_t=qt,mt=wt)},setOp:function(Dt,qt,wt){(xt!==Dt||kt!==qt||$t!==wt)&&(s.stencilOp(Dt,qt,wt),xt=Dt,kt=qt,$t=wt)},setLocked:function(Dt){I=Dt},setClear:function(Dt){dt!==Dt&&(s.clearStencil(Dt),dt=Dt)},reset:function(){I=!1,tt=null,j=null,_t=null,mt=null,xt=null,kt=null,$t=null,dt=null}}}let r=new e,a=new n,o=new i,c={},l=new WeakMap,d={},u={},h={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,S=null,M=null,C=null,E=null,y=null,T=new zt(0,0,0),k=0,P=!1,D=null,B=null,W=null,L=null,$=null,K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ct=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=ct>=1):Q.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=ct>=2);let et=null,rt={},it=s.getParameter(s.SCISSOR_BOX),yt=s.getParameter(s.VIEWPORT),V=new be().fromArray(it),st=new be().fromArray(yt);function ht(I,tt,j,_t){let mt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(I,xt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<j;kt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(tt+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return xt}let ut={};ut[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(Ns),we(!1),ee(uc),at(s.CULL_FACE),Se(ls);function at(I){d[I]!==!0&&(s.enable(I),d[I]=!0)}function Mt(I){d[I]!==!1&&(s.disable(I),d[I]=!1)}function Xt(I,tt){return h[I]!==tt?(s.bindFramebuffer(I,tt),h[I]=tt,I===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=tt),I===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function It(I,tt){let j=m,_t=!1;if(I){j=f.get(tt),j===void 0&&(j=[],f.set(tt,j));let mt=I.textures;if(j.length!==mt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,kt=mt.length;xt<kt;xt++)j[xt]=s.COLOR_ATTACHMENT0+xt;j.length=mt.length,_t=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,_t=!0);_t&&s.drawBuffers(j)}function Vt(I){return _!==I?(s.useProgram(I),_=I,!0):!1}let ie={[cs]:s.FUNC_ADD,[bu]:s.FUNC_SUBTRACT,[wu]:s.FUNC_REVERSE_SUBTRACT};ie[Tu]=s.MIN,ie[Eu]=s.MAX;let Ht={[Au]:s.ZERO,[Cu]:s.ONE,[Ru]:s.SRC_COLOR,[pc]:s.SRC_ALPHA,[Nu]:s.SRC_ALPHA_SATURATE,[Lu]:s.DST_COLOR,[Iu]:s.DST_ALPHA,[Pu]:s.ONE_MINUS_SRC_COLOR,[mc]:s.ONE_MINUS_SRC_ALPHA,[Du]:s.ONE_MINUS_DST_COLOR,[ku]:s.ONE_MINUS_DST_ALPHA,[Uu]:s.CONSTANT_COLOR,[Bu]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[Ou]:s.ONE_MINUS_CONSTANT_ALPHA};function Se(I,tt,j,_t,mt,xt,kt,$t,dt,Dt){if(I===ls){p===!0&&(Mt(s.BLEND),p=!1);return}if(p===!1&&(at(s.BLEND),p=!0),I!==Mu){if(I!==g||Dt!==P){if((x!==cs||C!==cs)&&(s.blendEquation(s.FUNC_ADD),x=cs,C=cs),Dt)switch(I){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nr:s.blendFunc(s.ONE,s.ONE);break;case dc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ot("WebGLState: Invalid blending: ",I);break}else switch(I){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case dc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",I);break}S=null,M=null,E=null,y=null,T.set(0,0,0),k=0,g=I,P=Dt}return}mt=mt||tt,xt=xt||j,kt=kt||_t,(tt!==x||mt!==C)&&(s.blendEquationSeparate(ie[tt],ie[mt]),x=tt,C=mt),(j!==S||_t!==M||xt!==E||kt!==y)&&(s.blendFuncSeparate(Ht[j],Ht[_t],Ht[xt],Ht[kt]),S=j,M=_t,E=xt,y=kt),($t.equals(T)===!1||dt!==k)&&(s.blendColor($t.r,$t.g,$t.b,dt),T.copy($t),k=dt),g=I,P=!1}function me(I,tt){I.side===gn?Mt(s.CULL_FACE):at(s.CULL_FACE);let j=I.side===mn;tt&&(j=!j),we(j),I.blending===Ys&&I.transparent===!1?Se(ls):Se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let _t=I.stencilWrite;o.setTest(_t),_t&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ue(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function we(I){D!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),D=I)}function ee(I){I!==vu?(at(s.CULL_FACE),I!==B&&(I===uc?s.cullFace(s.BACK):I===Su?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),B=I}function Pe(I){I!==W&&(Y&&s.lineWidth(I),W=I)}function ue(I,tt,j){I?(at(s.POLYGON_OFFSET_FILL),(L!==tt||$!==j)&&(L=tt,$=j,a.getReversed()&&(tt=-tt,j=-j),s.polygonOffset(tt,j))):Mt(s.POLYGON_OFFSET_FILL)}function Me(I){I?at(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function Ce(I){I===void 0&&(I=s.TEXTURE0+K-1),et!==I&&(s.activeTexture(I),et=I)}function We(I,tt,j){j===void 0&&(et===null?j=s.TEXTURE0+K-1:j=et);let _t=rt[j];_t===void 0&&(_t={type:void 0,texture:void 0},rt[j]=_t),(_t.type!==I||_t.texture!==tt)&&(et!==j&&(s.activeTexture(j),et=j),s.bindTexture(I,tt||ut[I]),_t.type=I,_t.texture=tt)}function U(){let I=rt[et];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Fe(){try{s.compressedTexImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function oe(){try{s.compressedTexImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function ce(){try{s.texSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function ft(){try{s.texSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function ge(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Bt(){try{s.texStorage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function R(){try{s.texStorage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function v(){try{s.texImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function O(){try{s.texImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function ot(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function nt(I,tt){u[I]!==tt&&(s.pixelStorei(I,tt),u[I]=tt)}function pt(I){V.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),V.copy(I))}function gt(I){st.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),st.copy(I))}function z(I,tt){let j=l.get(tt);j===void 0&&(j=new WeakMap,l.set(tt,j));let _t=j.get(I);_t===void 0&&(_t=s.getUniformBlockIndex(tt,I.name),s.uniformBlockBinding(tt,_t,_t),j.set(I,_t))}function H(I,tt,j){let mt=l.get(tt).get(I);c[mt]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,j),c[mt]=j)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},u={},et=null,rt={},h={},c={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,S=null,M=null,C=null,E=null,y=null,T=new zt(0,0,0),k=0,P=!1,D=null,B=null,W=null,L=null,$=null,V.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Mt,bindFramebuffer:Xt,drawBuffers:It,useProgram:Vt,setBlending:Se,setMaterial:me,setFlipSided:we,setCullFace:ee,setLineWidth:Pe,setPolygonOffset:ue,setScissorTest:Me,activeTexture:Ce,bindTexture:We,unbindTexture:U,compressedTexImage2D:Fe,compressedTexImage3D:oe,texImage2D:v,texImage3D:O,pixelStorei:nt,getParameter:ot,updateUBOMapping:z,uniformBlockBinding:H,texStorage2D:Bt,texStorage3D:R,texSubImage2D:ce,texSubImage3D:ft,compressedTexSubImage2D:ge,compressedTexSubImage3D:Lt,scissor:pt,viewport:gt,reset:lt}}function Ny(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Zt,d=new WeakMap,u=new Set,h,f=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return p?new OffscreenCanvas(R,v):mr("canvas")}function x(R,v,O){let ot=1,nt=Bt(R);if((nt.width>O||nt.height>O)&&(ot=O/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let pt=Math.floor(ot*nt.width),gt=Math.floor(ot*nt.height);h===void 0&&(h=g(pt,gt));let z=v?g(pt,gt):h;return z.width=pt,z.height=gt,z.getContext("2d").drawImage(R,0,0,pt,gt),Nt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+pt+"x"+gt+")."),z}else return"data"in R&&Nt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function S(R){return R.generateMipmaps}function M(R){s.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,v,O,ot,nt,pt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=v;if(v===s.RED&&(O===s.FLOAT&&(z=s.R32F),O===s.HALF_FLOAT&&(z=s.R16F),O===s.UNSIGNED_BYTE&&(z=s.R8),O===s.UNSIGNED_SHORT&&gt&&(z=gt.R16_EXT),O===s.SHORT&&gt&&(z=gt.R16_SNORM_EXT)),v===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(z=s.R8UI),O===s.UNSIGNED_SHORT&&(z=s.R16UI),O===s.UNSIGNED_INT&&(z=s.R32UI),O===s.BYTE&&(z=s.R8I),O===s.SHORT&&(z=s.R16I),O===s.INT&&(z=s.R32I)),v===s.RG&&(O===s.FLOAT&&(z=s.RG32F),O===s.HALF_FLOAT&&(z=s.RG16F),O===s.UNSIGNED_BYTE&&(z=s.RG8),O===s.UNSIGNED_SHORT&&gt&&(z=gt.RG16_EXT),O===s.SHORT&&gt&&(z=gt.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(z=s.RG8UI),O===s.UNSIGNED_SHORT&&(z=s.RG16UI),O===s.UNSIGNED_INT&&(z=s.RG32UI),O===s.BYTE&&(z=s.RG8I),O===s.SHORT&&(z=s.RG16I),O===s.INT&&(z=s.RG32I)),v===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(z=s.RGB8UI),O===s.UNSIGNED_SHORT&&(z=s.RGB16UI),O===s.UNSIGNED_INT&&(z=s.RGB32UI),O===s.BYTE&&(z=s.RGB8I),O===s.SHORT&&(z=s.RGB16I),O===s.INT&&(z=s.RGB32I)),v===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(z=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(z=s.RGBA16UI),O===s.UNSIGNED_INT&&(z=s.RGBA32UI),O===s.BYTE&&(z=s.RGBA8I),O===s.SHORT&&(z=s.RGBA16I),O===s.INT&&(z=s.RGBA32I)),v===s.RGB&&(O===s.UNSIGNED_SHORT&&gt&&(z=gt.RGB16_EXT),O===s.SHORT&&gt&&(z=gt.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(z=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(z=s.R11F_G11F_B10F)),v===s.RGBA){let H=pt?pr:te.getTransfer(nt);O===s.FLOAT&&(z=s.RGBA32F),O===s.HALF_FLOAT&&(z=s.RGBA16F),O===s.UNSIGNED_BYTE&&(z=H===le?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&gt&&(z=gt.RGBA16_EXT),O===s.SHORT&&gt&&(z=gt.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(z=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(z=s.RGB5_A1)}return(z===s.R16F||z===s.R32F||z===s.RG16F||z===s.RG32F||z===s.RGBA16F||z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function y(R,v){let O;return R?v===null||v===qn||v===us?O=s.DEPTH24_STENCIL8:v===$n?O=s.DEPTH32F_STENCIL8:v===$s&&(O=s.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===qn||v===us?O=s.DEPTH_COMPONENT24:v===$n?O=s.DEPTH_COMPONENT32F:v===$s&&(O=s.DEPTH_COMPONENT16),O}function T(R,v){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==dn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function k(R){let v=new WeakRef(R);n.get(R).__ref=v,m.add(v),_.register(R,v,v)}function P(R){let v=n.get(R).__ref;v!==void 0&&(m.delete(v),_.unregister(v))}function D(R){W(R.target)}function B(R){L(R.target)}function W(R){R.removeEventListener("dispose",D),P(R),K(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",B),P(R),ct(R)}function $(){for(let R of m){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):W(v))}m.clear(),u.clear()}function K(R){let v=n.get(R);if(v.__webglInit===void 0)return;let O=R.source,ot=f.get(O);if(ot){let nt=ot[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&Y(R),Object.keys(ot).length===0&&f.delete(O)}n.remove(R)}function Y(R){let v=n.get(R);s.deleteTexture(v.__webglTexture);let O=R.source,ot=f.get(O);delete ot[v.__cacheKey],a.memory.textures--}function ct(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=R.depthTexture;if(O&&O.renderTarget===R&&W(O),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let pt=0;pt<v.__webglFramebuffer[nt].length;pt++)s.deleteFramebuffer(v.__webglFramebuffer[nt][pt]);else s.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)s.deleteFramebuffer(v.__webglFramebuffer[nt]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ot=R.textures;for(let nt=0,pt=ot.length;nt<pt;nt++){let gt=n.get(ot[nt]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(ot[nt])}n.remove(R)}let Q=0;function et(){Q=0}function rt(){return Q}function it(R){Q=R}function yt(){let R=Q;return R>=i.maxTextures&&Nt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),Q+=1,R}function V(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function st(R,v){let O=n.get(R);if(R.isVideoTexture&&ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let ot=R.image;if(ot===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{me(O,R,v);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+v)}function ht(R,v){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){me(O,R,v);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+v)}function ut(R,v){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){me(O,R,v);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+v)}function at(R,v){let O=n.get(R);if(R.version>0&&O.__version!==R.version){we(O,R,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+v)}let Mt={[Wn]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[qa]:s.MIRRORED_REPEAT},Xt={[$e]:s.NEAREST,[Vu]:s.NEAREST_MIPMAP_NEAREST,[Br]:s.NEAREST_MIPMAP_LINEAR,[dn]:s.LINEAR,[bo]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},It={[Yu]:s.NEVER,[Lc]:s.ALWAYS,[qu]:s.LESS,[Ic]:s.LEQUAL,[$u]:s.EQUAL,[kc]:s.GEQUAL,[Zu]:s.GREATER,[Ju]:s.NOTEQUAL};function Vt(R,v){if(v.type===$n&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===dn||v.magFilter===bo||v.magFilter===Br||v.magFilter===wi||v.minFilter===dn||v.minFilter===bo||v.minFilter===Br||v.minFilter===wi)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Mt[v.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Mt[v.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Mt[v.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Xt[v.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Xt[v.minFilter]),v.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,It[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$e||v.minFilter!==Br&&v.minFilter!==wi||v.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ie(R,v){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",D),k(v));let ot=v.source,nt=f.get(ot);nt===void 0&&(nt={},f.set(ot,nt));let pt=V(v);if(pt!==R.__cacheKey){nt[pt]===void 0&&(nt[pt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),nt[pt].usedTimes++;let gt=nt[R.__cacheKey];gt!==void 0&&(nt[R.__cacheKey].usedTimes--,gt.usedTimes===0&&Y(v)),R.__cacheKey=pt,R.__webglTexture=nt[pt].texture}return O}function Ht(R,v,O){return Math.floor(Math.floor(R/O)/v)}function Se(R,v,O,ot){let pt=R.updateRanges;if(pt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,O,ot,v.data);else{pt.sort((I,tt)=>I.start-tt.start);let gt=0;for(let I=1;I<pt.length;I++){let tt=pt[gt],j=pt[I],_t=tt.start+tt.count,mt=Ht(j.start,v.width,4),xt=Ht(tt.start,v.width,4);j.start<=_t+1&&mt===xt&&Ht(j.start+j.count-1,v.width,4)===mt?tt.count=Math.max(tt.count,j.start+j.count-tt.start):(++gt,pt[gt]=j)}pt.length=gt+1;let z=e.getParameter(s.UNPACK_ROW_LENGTH),H=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let I=0,tt=pt.length;I<tt;I++){let j=pt[I],_t=Math.floor(j.start/4),mt=Math.ceil(j.count/4),xt=_t%v.width,kt=Math.floor(_t/v.width),$t=mt,dt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(s.TEXTURE_2D,0,xt,kt,$t,dt,O,ot,v.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,H),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function me(R,v,O){let ot=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ot=s.TEXTURE_3D);let nt=ie(R,v),pt=v.source;e.bindTexture(ot,R.__webglTexture,s.TEXTURE0+O);let gt=n.get(pt);if(pt.version!==gt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let dt=te.getPrimaries(te.workingColorSpace),Dt=v.colorSpace===Ei?null:te.getPrimaries(v.colorSpace),qt=v.colorSpace===Ei||dt===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let H=x(v.image,!1,i.maxTextureSize);H=Lt(v,H);let lt=r.convert(v.format,v.colorSpace),I=r.convert(v.type),tt=E(v.internalFormat,lt,I,v.normalized,v.colorSpace,v.isVideoTexture);Vt(ot,v);let j,_t=v.mipmaps,mt=v.isVideoTexture!==!0,xt=gt.__version===void 0||nt===!0,kt=pt.dataReady,$t=T(v,H);if(v.isDepthTexture)tt=y(v.format===Ti,v.type),xt&&(mt?e.texStorage2D(s.TEXTURE_2D,1,tt,H.width,H.height):e.texImage2D(s.TEXTURE_2D,0,tt,H.width,H.height,0,lt,I,null));else if(v.isDataTexture)if(_t.length>0){mt&&xt&&e.texStorage2D(s.TEXTURE_2D,$t,tt,_t[0].width,_t[0].height);for(let dt=0,Dt=_t.length;dt<Dt;dt++)j=_t[dt],mt?kt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,j.width,j.height,lt,I,j.data):e.texImage2D(s.TEXTURE_2D,dt,tt,j.width,j.height,0,lt,I,j.data);v.generateMipmaps=!1}else mt?(xt&&e.texStorage2D(s.TEXTURE_2D,$t,tt,H.width,H.height),kt&&Se(v,H,lt,I)):e.texImage2D(s.TEXTURE_2D,0,tt,H.width,H.height,0,lt,I,H.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){mt&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,tt,_t[0].width,_t[0].height,H.depth);for(let dt=0,Dt=_t.length;dt<Dt;dt++)if(j=_t[dt],v.format!==Jn)if(lt!==null)if(mt){if(kt)if(v.layerUpdates.size>0){let qt=Gc(j.width,j.height,v.format,v.type);for(let wt of v.layerUpdates){let he=j.data.subarray(wt*qt/j.data.BYTES_PER_ELEMENT,(wt+1)*qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,wt,j.width,j.height,1,lt,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,H.depth,lt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,dt,tt,j.width,j.height,H.depth,0,j.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?kt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,H.depth,lt,I,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,dt,tt,j.width,j.height,H.depth,0,lt,I,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{mt&&xt&&e.texStorage2D(s.TEXTURE_2D,$t,tt,_t[0].width,_t[0].height);for(let dt=0,Dt=_t.length;dt<Dt;dt++)j=_t[dt],v.format!==Jn?lt!==null?mt?kt&&e.compressedTexSubImage2D(s.TEXTURE_2D,dt,0,0,j.width,j.height,lt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,dt,tt,j.width,j.height,0,j.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?kt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,j.width,j.height,lt,I,j.data):e.texImage2D(s.TEXTURE_2D,dt,tt,j.width,j.height,0,lt,I,j.data)}else if(v.isDataArrayTexture)if(mt){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,tt,H.width,H.height,H.depth),kt)if(v.layerUpdates.size>0){let dt=Gc(H.width,H.height,v.format,v.type);for(let Dt of v.layerUpdates){let qt=H.data.subarray(Dt*dt/H.data.BYTES_PER_ELEMENT,(Dt+1)*dt/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Dt,H.width,H.height,1,lt,I,qt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,lt,I,H.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,H.width,H.height,H.depth,0,lt,I,H.data);else if(v.isData3DTexture)mt?(xt&&e.texStorage3D(s.TEXTURE_3D,$t,tt,H.width,H.height,H.depth),kt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,lt,I,H.data)):e.texImage3D(s.TEXTURE_3D,0,tt,H.width,H.height,H.depth,0,lt,I,H.data);else if(v.isFramebufferTexture){if(xt)if(mt)e.texStorage2D(s.TEXTURE_2D,$t,tt,H.width,H.height);else{let dt=H.width,Dt=H.height;for(let qt=0;qt<$t;qt++)e.texImage2D(s.TEXTURE_2D,qt,tt,dt,Dt,0,lt,I,null),dt>>=1,Dt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in s){let dt=s.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),H.parentNode!==dt){dt.appendChild(H),u.add(v),dt.onpaint=Dt=>{let qt=Dt.changedElements;for(let wt of u)qt.includes(wt.image)&&(wt.needsUpdate=!0)},dt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,H);else{let qt=s.RGBA,wt=s.RGBA,he=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,qt,wt,he,H)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(mt&&xt){let dt=Bt(_t[0]);e.texStorage2D(s.TEXTURE_2D,$t,tt,dt.width,dt.height)}for(let dt=0,Dt=_t.length;dt<Dt;dt++)j=_t[dt],mt?kt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,lt,I,j):e.texImage2D(s.TEXTURE_2D,dt,tt,lt,I,j);v.generateMipmaps=!1}else if(mt){if(xt){let dt=Bt(H);e.texStorage2D(s.TEXTURE_2D,$t,tt,dt.width,dt.height)}kt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,I,H)}else e.texImage2D(s.TEXTURE_2D,0,tt,lt,I,H);S(v)&&v.mipmapsAutoUpdate===!0&&M(ot),gt.__version=pt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function we(R,v,O){if(v.image.length!==6)return;let ot=ie(R,v),nt=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+O);let pt=n.get(nt);if(nt.version!==pt.__version||ot===!0){e.activeTexture(s.TEXTURE0+O);let gt=te.getPrimaries(te.workingColorSpace),z=v.colorSpace===Ei?null:te.getPrimaries(v.colorSpace),H=v.colorSpace===Ei||gt===z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let lt=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,tt=[];for(let wt=0;wt<6;wt++)!lt&&!I?tt[wt]=x(v.image[wt],!0,i.maxCubemapSize):tt[wt]=I?v.image[wt].image:v.image[wt],tt[wt]=Lt(v,tt[wt]);let j=tt[0],_t=r.convert(v.format,v.colorSpace),mt=r.convert(v.type),xt=E(v.internalFormat,_t,mt,v.normalized,v.colorSpace),kt=v.isVideoTexture!==!0,$t=pt.__version===void 0||ot===!0,dt=nt.dataReady,Dt=T(v,j);Vt(s.TEXTURE_CUBE_MAP,v);let qt;if(v.isDepthTexture){if(xt=y(v.format===Ti,v.type),$t)if(kt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,xt,j.width,j.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xt,j.width,j.height,0,_t,mt,null)}else if(lt){kt&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,xt,j.width,j.height);for(let wt=0;wt<6;wt++){qt=tt[wt].mipmaps;for(let he=0;he<qt.length;he++){let Xe=qt[he];v.format!==Jn?_t!==null?kt?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,0,0,Xe.width,Xe.height,_t,Xe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,xt,Xe.width,Xe.height,0,Xe.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,0,0,Xe.width,Xe.height,_t,mt,Xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he,xt,Xe.width,Xe.height,0,_t,mt,Xe.data)}}}else{if(qt=v.mipmaps,kt&&$t){qt.length>0&&Dt++;let wt=Bt(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,xt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(I){kt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,tt[wt].width,tt[wt].height,_t,mt,tt[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xt,tt[wt].width,tt[wt].height,0,_t,mt,tt[wt].data);for(let he=0;he<qt.length;he++){let Pi=qt[he].image[wt].image;kt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,0,0,Pi.width,Pi.height,_t,mt,Pi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,xt,Pi.width,Pi.height,0,_t,mt,Pi.data)}}else{kt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,_t,mt,tt[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xt,_t,mt,tt[wt]);for(let he=0;he<qt.length;he++){let Xe=qt[he];kt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,0,0,_t,mt,Xe.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,he+1,xt,_t,mt,Xe.image[wt])}}}S(v)&&v.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),pt.__version=nt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ee(R,v,O,ot,nt,pt){let gt=r.convert(O.format,O.colorSpace),z=r.convert(O.type),H=E(O.internalFormat,gt,z,O.normalized,O.colorSpace),lt=n.get(v),I=n.get(O);if(I.__renderTarget=v,!lt.__hasExternalTextures){let tt=Math.max(1,v.width>>pt),j=Math.max(1,v.height>>pt);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,pt,H,tt,j,v.depth,0,gt,z,null):e.texImage2D(nt,pt,H,tt,j,0,gt,z,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ft(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,nt,I.__webglTexture,0,ce(v)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,nt,I.__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(R,v,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),v.depthBuffer){let ot=v.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,pt=y(v.stencilBuffer,nt),gt=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce(v),pt,v.width,v.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce(v),pt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,pt,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,R)}else{let ot=v.textures;for(let nt=0;nt<ot.length;nt++){let pt=ot[nt],gt=r.convert(pt.format,pt.colorSpace),z=r.convert(pt.type),H=E(pt.internalFormat,gt,z,pt.normalized,pt.colorSpace);ft(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce(v),H,v.width,v.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce(v),H,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,H,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(R,v,O){let ot=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(v.depthTexture);nt.__renderTarget=v;let pt=ot?v.depthTexture.image[0]:v.depthTexture.image;(!nt.__webglTexture||pt.width!==v.width||pt.height!==v.height)&&(pt.width=v.width,pt.height=v.height,v.depthTexture.needsUpdate=!0),ot?at(v.depthTexture,0):st(v.depthTexture,0);let gt=nt.__webglTexture,z=ce(v),H=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,lt=v.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===vi)ft(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,H,gt,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,H,gt,0);else if(v.depthTexture.format===Ti)ft(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,H,gt,0,z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,H,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(R){let v=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ot){let nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=ot}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let ot=0;ot<6;ot++)ue(v.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?ue(v.__webglFramebuffer[0],R,0):ue(v.__webglFramebuffer,R,0);else if(O){v.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[ot]),v.__webglDepthbuffer[ot]===void 0)v.__webglDepthbuffer[ot]=s.createRenderbuffer(),Pe(v.__webglDepthbuffer[ot],R,!1);else{let nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=v.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,pt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Pe(v.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,pt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(R,v,O){let ot=n.get(R);v!==void 0&&ee(ot.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Me(R)}function We(R){let v=R.texture,O=n.get(R),ot=n.get(v);R.addEventListener("dispose",B),k(R);let nt=R.textures,pt=R.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=v.version,a.memory.textures++),pt){O.__webglFramebuffer=[];for(let z=0;z<6;z++)if(v.mipmaps.length>0){O.__webglFramebuffer[z]=[];for(let H=0;H<v.mipmaps.length;H++)O.__webglFramebuffer[z][H]=s.createFramebuffer()}else O.__webglFramebuffer[z]=s.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let z=0;z<v.mipmaps.length;z++)O.__webglFramebuffer[z]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(gt)for(let z=0,H=nt.length;z<H;z++){let lt=n.get(nt[z]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let z=0;z<nt.length;z++){let H=nt[z];O.__webglColorRenderbuffer[z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[z]);let lt=r.convert(H.format,H.colorSpace),I=r.convert(H.type),tt=E(H.internalFormat,lt,I,H.normalized,H.colorSpace,R.isXRRenderTarget===!0),j=ce(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,tt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+z,s.RENDERBUFFER,O.__webglColorRenderbuffer[z])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Pe(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pt){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,v);for(let z=0;z<6;z++)if(v.mipmaps.length>0)for(let H=0;H<v.mipmaps.length;H++)ee(O.__webglFramebuffer[z][H],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+z,H);else ee(O.__webglFramebuffer[z],R,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);S(v)?M(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let z=0,H=nt.length;z<H;z++){let lt=nt[z],I=n.get(lt),tt=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,I.__webglTexture),Vt(tt,lt),ee(O.__webglFramebuffer,R,lt,s.COLOR_ATTACHMENT0+z,tt,0),S(lt)&&M(tt)}e.unbindTexture()}else{let z=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(z=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(z,ot.__webglTexture),Vt(z,v),v.mipmaps.length>0)for(let H=0;H<v.mipmaps.length;H++)ee(O.__webglFramebuffer[H],R,v,s.COLOR_ATTACHMENT0,z,H);else ee(O.__webglFramebuffer,R,v,s.COLOR_ATTACHMENT0,z,0);S(v)?M(z):v.mipmaps.length>0&&s.texParameteri(z,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Me(R)}function U(R){let v=R.textures;for(let O=0,ot=v.length;O<ot;O++){let nt=v[O];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let pt=C(R),gt=n.get(nt).__webglTexture;e.bindTexture(pt,gt),M(pt),e.unbindTexture()}}}let Fe=[];function oe(R){if(R.samples>0){if(ft(R)===!1){let v=R.textures,O=R.width,ot=R.height,nt=s.COLOR_BUFFER_BIT,pt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=n.get(R),z=v.length>1;if(z)for(let lt=0;lt<v.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let lt=0;lt<v.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[lt]);let I=n.get(v[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,O,ot,0,0,O,ot,nt,s.NEAREST),c===!0&&(Fe.length=0,Fe.push(s.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Fe.push(pt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),z)for(let lt=0;lt<v.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[lt]);let I=n.get(v[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let v=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function ce(R){return Math.min(i.maxSamples,R.samples)}function ft(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ge(R){let v=a.render.frame;d.get(R)!==v&&(d.set(R,v),R.update())}function Lt(R,v){let O=R.colorSpace,ot=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==fr&&O!==Ei&&(te.getTransfer(O)===le?(ot!==Jn||nt!==vn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",O)),v}function Bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=yt,this.resetTextureUnits=et,this.getTextureUnits=rt,this.setTextureUnits=it,this.setTexture2D=st,this.setTexture2DArray=ht,this.setTexture3D=ut,this.setTextureCube=at,this.rebindTextures=Ce,this.setupRenderTarget=We,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ft,this.dispose=$}function Uy(s,t){function e(n,i=Ei){let r,a=te.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===To)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return s.BYTE;if(n===Tc)return s.SHORT;if(n===$s)return s.UNSIGNED_SHORT;if(n===wo)return s.INT;if(n===qn)return s.UNSIGNED_INT;if(n===$n)return s.FLOAT;if(n===Zn)return s.HALF_FLOAT;if(n===Cc)return s.ALPHA;if(n===Rc)return s.RGB;if(n===Jn)return s.RGBA;if(n===vi)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===Pc)return s.RED;if(n===Ao)return s.RED_INTEGER;if(n===Yi)return s.RG;if(n===Co)return s.RG_INTEGER;if(n===Ro)return s.RGBA_INTEGER;if(n===Fr||n===Or||n===Gr||n===zr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Io||n===ko||n===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===No||n===Uo||n===Bo||n===Fo||n===Vr||n===Oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===No)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bo)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Go||n===zo||n===Vo||n===Ho||n===Wo||n===Xo||n===Yo||n===qo||n===$o||n===Zo||n===Jo||n===Ko||n===Qo||n===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===el||n===nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===Hr||n===rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fy=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:By,fragmentShader:Fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Z(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends ei{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new th,g={},x=e.getContextAttributes(),S=null,M=null,C=[],E=[],y=new Zt,T=null,k=null,P=new on;P.viewport=new be;let D=new on;D.viewport=new be;let B=[P,D],W=new xo,L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=C[V];return st===void 0&&(st=new Os,C[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=C[V];return st===void 0&&(st=new Os,C[V]=st),st.getGripSpace()},this.getHand=function(V){let st=C[V];return st===void 0&&(st=new Os,C[V]=st),st.getHandSpace()};function K(V){let st=E.indexOf(V.inputSource);if(st===-1)return;let ht=C[st];ht!==void 0&&(ht.update(V.inputSource,V.frame,l||a),ht.dispatchEvent({type:V.type,data:V.inputSource}))}function Y(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",ct);for(let V=0;V<C.length;V++){let st=E[V];st!==null&&(E[V]=null,C[V].disconnect(st))}L=null,$=null,p.reset();for(let V in g)delete g[V];if(t.setRenderTarget(S),f=null,h=null,u=null,i=null,M=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),k!==null){let V=k.camera;V.fov=k.fov,V.zoom=k.zoom,V.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",ct),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,ut=null,at=null;x.depth&&(at=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?Ti:vi,ut=x.stencil?us:qn);let Mt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Mt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new wn(h.textureWidth,h.textureHeight,{format:Jn,type:vn,depthTexture:new bi(h.textureWidth,h.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new wn(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),yt.setContext(i),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ct(V){for(let st=0;st<V.removed.length;st++){let ht=V.removed[st],ut=E.indexOf(ht);ut>=0&&(E[ut]=null,C[ut].disconnect(ht))}for(let st=0;st<V.added.length;st++){let ht=V.added[st],ut=E.indexOf(ht);if(ut===-1){for(let Mt=0;Mt<C.length;Mt++)if(Mt>=E.length){E.push(ht),ut=Mt;break}else if(E[Mt]===null){E[Mt]=ht,ut=Mt;break}if(ut===-1)break}let at=C[ut];at&&at.connect(ht)}}function Q(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let st=V.near,ht=V.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),W.near=D.near=P.near=st,W.far=D.far=P.far=ht,(L!==W.near||$!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,$=W.far),W.layers.mask=V.layers.mask|6,P.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let ut=V.parent,at=W.cameras;Q(W,ut);for(let Mt=0;Mt<at.length;Mt++)Q(at[Mt],ut);W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),k===null&&V.isPerspectiveCamera&&(k={camera:V,fov:V.fov,zoom:V.zoom}),et(V,W,ut)};function et(V,st,ht){ht===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(ht.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Za*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(V){c=V,h!==null&&(h.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(V){return g[V]};let rt=null;function it(V,st){if(d=st.getViewerPose(l||a),m=st,d!==null){let ht=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ut=!1;ht.length!==W.cameras.length&&(W.cameras.length=0,ut=!0);for(let It=0;It<ht.length;It++){let Vt=ht[It],ie=null;if(f!==null)ie=f.getViewport(Vt);else{let Se=u.getViewSubImage(h,Vt);ie=Se.viewport,It===0&&(t.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(M))}let Ht=B[It];Ht===void 0&&(Ht=new on,Ht.layers.enable(It),Ht.viewport=new be,B[It]=Ht),Ht.matrix.fromArray(Vt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Vt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ie.x,ie.y,ie.width,ie.height),It===0&&(W.matrix.copy(Ht.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ut===!0&&W.cameras.push(Ht)}let at=i.enabledFeatures;if(at&&at.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let It=u.getDepthInformation(ht[0]);It&&It.isValid&&It.texture&&p.init(It,i.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let It=0;It<ht.length;It++){let Vt=ht[It].camera;if(Vt){let ie=g[Vt];ie||(ie=new Er,g[Vt]=ie);let Ht=u.getCameraImage(Vt);ie.sourceTexture=Ht}}}}for(let ht=0;ht<C.length;ht++){let ut=E[ht],at=C[ht];ut!==null&&at!==void 0&&at.update(ut,st,l||a)}rt&&rt(V,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}let yt=new Cd;yt.setAnimationLoop(it),this.setAnimationLoop=function(V){rt=V},this.dispose=function(){}}},Oy=new ve,Fd=new Gt;Fd.set(-1,0,0,0,1,0,0,0,1);function Gy(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Bc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,x,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,x,S):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===mn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===mn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),S=x.envMap,M=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Fd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,x,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zy(s,t,e,n){let i={},r={};function a(x,S){let M=S.program;n.uniformBlockBinding(x,M,i[x.id])}function o(x,S){let M=i[x.id];M===void 0&&(m(x),M=c(x),i[x.id]=M,x.addEventListener("dispose",p));let C=S.program;n.updateUBOMapping(x,C);let E=t.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){let S=s.createBuffer(),M=x.__size,C=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,C),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function l(x){let S=i[x.id],M=x.uniforms,C=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,y=M.length;E<y;E++){let T=M[E];if(Array.isArray(T))for(let k=0,P=T.length;k<P;k++)d(T[k],E,k,C);else d(T,E,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,S,M,C){if(h(x,S,M,C)===!0){let E=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let k=0;k<y.length;k++){let P=y[k],D=_(P,!0);u(P,x.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,x.__data)}}function u(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function h(x,S,M,C){let E=x.value,y=S+"_"+M;if(Array.isArray(E)){C[y]===void 0&&(C[y]=[]);let T=C[y],k=!1;for(let P=0;P<E.length;P++)f(E[P],T,P)===!0&&(k=!0);return k}return f(E,C,y)}function f(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let C=S[M];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function m(x){let S=x.uniforms,M=0,C=16;for(let y=0,T=S.length;y<T;y++){let k=Array.isArray(S[y])?S[y]:[S[y]];for(let P=0,D=k.length;P<D;P++){let B=k[P],W=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(S[y])||Array.isArray(B.value),$=M;for(let Y=0,ct=W.length;Y<ct;Y++){let Q=W[Y],et=_(Q,L),rt=M%C,it=rt%et.boundary,yt=rt+it;M+=it,yt!==0&&C-yt<et.storage&&(M+=C-yt),Y===0&&($=M),M+=et.storage}let K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((M-$)/Float32Array.BYTES_PER_ELEMENT),B.__offset=$}}let E=M%C;return E>0&&(M+=C-E),x.__size=M,x.__cache={},this}function _(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){let S=x.target;S.removeEventListener("dispose",p),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function g(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:g}}var Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Hy(){return ri===null&&(ri=new ja(Vy,16,16,Yi,Zn),ri.name="DFG_LUT",ri.minFilter=dn,ri.magFilter=dn,ri.wrapS=ti,ri.wrapT=ti,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var hl=class{constructor(t={}){let{canvas:e=Qu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,p=new Set([Ro,Co,Ao]),g=new Set([vn,qn,$s,us,To,Eo]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},C=null,E=null,y=[],T=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,B=null,W=null,L=null,$=null;this._outputColorSpace=Ge;let K=0,Y=0,ct=null,Q=-1,et=null,rt=new be,it=new be,yt=null,V=new zt(0),st=0,ht=e.width,ut=e.height,at=1,Mt=null,Xt=null,It=new be(0,0,ht,ut),Vt=new be(0,0,ht,ut),ie=!1,Ht=new Gi,Se=new to,me=!1,we=!1,ee=new ve,Pe=new F,ue=new be,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function We(){return ct===null?at:1}let U=n;function Fe(b,N){return e.getContext(b,N)}let oe,ce,ft,ge,Lt,Bt,R,v,O,ot,nt,pt,gt,z,H,lt,I,tt,j,_t,mt,xt,kt;try{let b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),U===null){let N="webgl2";if(U=Fe(N,b),U===null)throw Fe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(b){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ot("WebGLRenderer: "+b.message),b}function $t(){oe=new tg(U),oe.init(),mt=new Uy(U,oe),ce=new H0(U,oe,t,mt),ft=new Dy(U,oe),ce.reversedDepthBuffer&&h&&ft.buffers.depth.setReversed(!0),W=U.createFramebuffer(),L=U.createFramebuffer(),$=U.createFramebuffer(),ge=new ig(U),Lt=new vy,Bt=new Ny(U,oe,ft,Lt,ce,mt,ge),R=new j0(P),v=new rp(U),xt=new z0(U,v),O=new eg(U,v,ge,xt),ot=new rg(U,O,v,xt,ge),tt=new sg(U,ce,Bt),H=new W0(Lt),nt=new _y(P,R,oe,ce,xt,H),pt=new Gy(P,Lt),gt=new My,z=new Cy(oe),I=new G0(P,R,ft,ot,m,c),lt=new Ly(P,ot,ce),kt=new zy(U,ge,ce,ft),j=new V0(U,oe,ge),_t=new ng(U,oe,ge),ge.programs=nt.programs,P.capabilities=ce,P.extensions=oe,P.properties=Lt,P.renderLists=gt,P.shadowMap=lt,P.state=ft,P.info=ge}_!==vn&&(k=new og(_,e.width,e.height,o,i,r));let dt=new eh(P,U);this.xr=dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(b){b!==void 0&&(at=b,this.setSize(ht,ut,!1))},this.getSize=function(b){return b.set(ht,ut)},this.setSize=function(b,N,J=!0){if(dt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=b,ut=N,e.width=Math.floor(b*at),e.height=Math.floor(N*at),J===!0&&(e.style.width=b+"px",e.style.height=N+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(ht*at,ut*at).floor()},this.setDrawingBufferSize=function(b,N,J){ht=b,ut=N,at=J,e.width=Math.floor(b*J),e.height=Math.floor(N*J),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(_===vn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(rt)},this.getViewport=function(b){return b.copy(It)},this.setViewport=function(b,N,J,G){b.isVector4?It.set(b.x,b.y,b.z,b.w):It.set(b,N,J,G),ft.viewport(rt.copy(It).multiplyScalar(We()).round())},this.getScissor=function(b){return b.copy(Vt)},this.setScissor=function(b,N,J,G){b.isVector4?Vt.set(b.x,b.y,b.z,b.w):Vt.set(b,N,J,G),ft.scissor(it.copy(Vt).multiplyScalar(We()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(b){ft.setScissorTest(ie=b)},this.setOpaqueSort=function(b){Mt=b},this.setTransparentSort=function(b){Xt=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,J=!0){let G=0;if(b){let X=!1;if(ct!==null){let St=ct.texture.format;X=p.has(St)}if(X){let St=ct.texture.type,At=g.has(St),vt=I.getClearColor(),Et=I.getClearAlpha(),Pt=vt.r,Wt=vt.g,Qt=vt.b;At?(x[0]=Pt,x[1]=Wt,x[2]=Qt,x[3]=Et,U.clearBufferuiv(U.COLOR,0,x)):(S[0]=Pt,S[1]=Wt,S[2]=Qt,S[3]=Et,U.clearBufferiv(U.COLOR,0,S))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),B=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I.dispose(),gt.dispose(),z.dispose(),Bt.dispose(),Lt.dispose(),R.dispose(),ot.dispose(),O.dispose(),xt.dispose(),kt.dispose(),nt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",_h),dt.removeEventListener("sessionend",vh),Zi.stop()};function Dt(b){b.preventDefault(),Nc("WebGLRenderer: Context Lost."),D=!0}function qt(){Nc("WebGLRenderer: Context Restored."),D=!1;let b=ge.autoReset,N=lt.enabled,J=lt.autoUpdate,G=lt.needsUpdate,X=lt.type;$t(),ge.autoReset=b,lt.enabled=N,lt.autoUpdate=J,lt.needsUpdate=G,lt.type=X}function wt(b){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function he(b){let N=b.target;N.removeEventListener("dispose",he),Xe(N)}function Xe(b){Pi(b),Lt.remove(b)}function Pi(b){let N=Lt.get(b).programs;N!==void 0&&(N.forEach(function(J){nt.releaseProgram(J)}),b.isShaderMaterial&&nt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,J,G,X,St){N===null&&(N=Me);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=hf(b,N,J,G,X);ft.setMaterial(G,At);let Et=J.index,Pt=1;if(G.wireframe===!0){if(Et=O.getWireframeAttribute(J),Et===void 0)return;Pt=2}let Wt=J.drawRange,Qt=J.attributes.position,Ct=Wt.start*Pt,jt=(Wt.start+Wt.count)*Pt;St!==null&&(Ct=Math.max(Ct,St.start*Pt),jt=Math.min(jt,(St.start+St.count)*Pt)),Et!==null?(Ct=Math.max(Ct,0),jt=Math.min(jt,Et.count)):Qt!=null&&(Ct=Math.max(Ct,0),jt=Math.min(jt,Qt.count));let Le=jt-Ct;if(Le<0||Le===1/0)return;xt.setup(X,G,vt,J,Et);let ye,fe=j;if(Et!==null&&(ye=v.get(Et),fe=_t,fe.setIndex(ye)),X.isMesh)G.wireframe===!0?(ft.setLineWidth(G.wireframeLinewidth*We()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(X.isLine){let tn=G.linewidth;tn===void 0&&(tn=1),ft.setLineWidth(tn*We()),X.isLineSegments?fe.setMode(U.LINES):X.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else X.isPoints?fe.setMode(U.POINTS):X.isSprite&&fe.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))fe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let tn=X._multiDrawStarts,Rt=X._multiDrawCounts,hn=X._multiDrawCount,ae=Et?v.get(Et).bytesPerElement:1,Ji=Lt.get(G).currentProgram.getUniforms();for(let en=0;en<hn;en++)Ji.setValue(U,"_gl_DrawID",en),fe.render(tn[en]/ae,Rt[en])}else if(X.isInstancedMesh)fe.renderInstances(Ct,Le,X.count);else if(J.isInstancedBufferGeometry){let tn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Rt=Math.min(J.instanceCount,tn);fe.renderInstances(Ct,Le,Rt)}else fe.render(Ct,Le)};function xh(b,N,J,G){B!==null&&b.isNodeMaterial&&B.setObject(G,b),me===!0&&H.setState(b,J,!1),b.transparent===!0&&b.side===gn&&b.forceSinglePass===!1?(b.side=mn,b.needsUpdate=!0,er(b,N,G),b.side=Xi,b.needsUpdate=!0,er(b,N,G),b.side=gn):er(b,N,G)}this.compile=function(b,N,J=null){J===null&&(J=b),B!==null&&B.renderStart(b,N,J),E=z.get(J),E.init(N),T.push(E),J.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),b!==J&&b.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),we=this.localClippingEnabled,me=H.init(this.clippingPlanes,we),me===!0&&H.setGlobalState(this.clippingPlanes,N),B!==null&&lt.render(E.state.shadowsArray,J,N);let G=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let St=X.material;if(St)if(Array.isArray(St))for(let At=0;At<St.length;At++){let vt=St[At];xh(vt,J,N,X),G.add(vt)}else xh(St,J,N,X),G.add(St)}),E=T.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(b,N,J=null){let G=this.compile(b,N,J);return new Promise(X=>{function St(){if(G.forEach(function(At){let Et=Lt.get(At).currentProgram;(Et===void 0||Et.isReady())&&G.delete(At)}),G.size===0){X(b);return}setTimeout(St,10)}oe.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Ml=null;function lf(b){Ml&&Ml(b)}function _h(){Zi.stop()}function vh(){Zi.start()}let Zi=new Cd;Zi.setAnimationLoop(lf),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(b){Ml=b,dt.setAnimationLoop(b),b===null?Zi.stop():Zi.start()},dt.addEventListener("sessionstart",_h),dt.addEventListener("sessionend",vh),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(b,N);let J=dt.enabled===!0&&dt.isPresenting===!0,G=k!==null&&(ct===null||J)&&k.begin(P,ct);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(N),N=dt.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,N,ct),E=z.get(b,T.length),E.init(N),E.state.textureUnits=Bt.getTextureUnits(),T.push(E),ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Se.setFromArrayCamera(N):Ht.setFromProjectionMatrix(ee,In,N.reversedDepth),we=this.localClippingEnabled,me=H.init(this.clippingPlanes,we),C=gt.get(b,y.length),C.init(),y.push(C),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let At=P.xr.getDepthSensingMesh();At!==null&&bl(At,N,-1/0,P.sortObjects)}bl(b,N,0,P.sortObjects),C.finish(),B!==null&&B.updateLights(E.state.lightsArray),P.sortObjects===!0&&C.sort(Mt,Xt),Ce=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ce&&I.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),me===!0&&H.beginShadows();let X=E.state.shadowsArray;if(lt.render(X,b,N),me===!0&&H.endShadows(),(G&&k.hasRenderPass())===!1){let At=C.opaque,vt=C.transmissive;if(E.setupLights(),N.isArrayCamera){let Et=N.cameras;if(vt.length>0)for(let Pt=0,Wt=Et.length;Pt<Wt;Pt++){let Qt=Et[Pt];Mh(At,vt,b,Qt)}Ce&&I.render(b);for(let Pt=0,Wt=Et.length;Pt<Wt;Pt++){let Qt=Et[Pt];Sh(C,b,Qt,Qt.viewport)}}else vt.length>0&&Mh(At,vt,b,N),Ce&&I.render(b),Sh(C,b,N)}ct!==null&&Y===0&&(Bt.updateMultisampleRenderTarget(ct),Bt.updateRenderTargetMipmap(ct)),G&&k.end(P),b.isScene===!0&&b.onAfterRender(P,b,N),xt.resetDefaultState(),Q=-1,et=null,T.pop(),T.length>0?(E=T[T.length-1],Bt.setTextureUnits(E.state.textureUnits),me===!0&&H.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?C=y[y.length-1]:C=null,B!==null&&B.renderEnd()};function bl(b,N,J,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let At=N.isArrayCamera?Se:Ht;if(!b.frustumCulled||b.intersectsFrustum(At)){G&&ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ee);let vt=ot.update(b),Et=b.material;Et.visible&&C.push(b,vt,Et,J,ue.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let At=N.isArrayCamera?Se:Ht;if(!b.frustumCulled||b.intersectsFrustum(At)){let vt=ot.update(b),Et=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ue.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ue.copy(vt.boundingSphere.center)),ue.applyMatrix4(b.matrixWorld).applyMatrix4(ee)),Array.isArray(Et)){let Pt=vt.groups;for(let Wt=0,Qt=Pt.length;Wt<Qt;Wt++){let Ct=Pt[Wt],jt=Et[Ct.materialIndex];jt&&jt.visible&&C.push(b,vt,jt,J,ue.z,Ct,N)}}else Et.visible&&C.push(b,vt,Et,J,ue.z,null,N)}}}let St=b.children;for(let At=0,vt=St.length;At<vt;At++)bl(St[At],N,J,G)}function Sh(b,N,J,G){let{opaque:X,transmissive:St,transparent:At}=b;E.setupLightsView(J),me===!0&&H.setGlobalState(P.clippingPlanes,J),G&&ft.viewport(rt.copy(G)),X.length>0&&na(X,N,J),St.length>0&&na(St,N,J),At.length>0&&na(At,N,J),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Mh(b,N,J,G){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Ct=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new wn(1,1,{generateMipmaps:!0,type:Ct?Zn:vn,minFilter:wi,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let St=E.state.transmissionRenderTarget[G.id],At=G.viewport||rt;St.setSize(At.z*P.transmissionResolutionScale,At.w*P.transmissionResolutionScale);let vt=P.getRenderTarget(),Et=P.getActiveCubeFace(),Pt=P.getActiveMipmapLevel();P.setRenderTarget(St),P.getClearColor(V),st=P.getClearAlpha(),st<1&&P.setClearColor(16777215,.5),P.clear(),Ce&&I.render(J);let Wt=P.toneMapping;P.toneMapping=si;let Qt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),me===!0&&H.setGlobalState(P.clippingPlanes,G),na(b,J,G),Bt.updateMultisampleRenderTarget(St),Bt.updateRenderTargetMipmap(St),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let jt=0,Le=N.length;jt<Le;jt++){let ye=N[jt],{object:fe,geometry:tn,material:Rt,group:hn}=ye;if(Rt.side===gn&&fe.layers.test(G.layers)){let ae=Rt.side;Rt.side=mn,Rt.needsUpdate=!0,bh(fe,J,G,tn,Rt,hn),Rt.side=ae,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Bt.updateMultisampleRenderTarget(St),Bt.updateRenderTargetMipmap(St))}P.setRenderTarget(vt,Et,Pt),P.setClearColor(V,st),Qt!==void 0&&(G.viewport=Qt),P.toneMapping=Wt}function na(b,N,J){let G=N.isScene===!0?N.overrideMaterial:null;for(let X=0,St=b.length;X<St;X++){let At=b[X],{object:vt,geometry:Et,group:Pt}=At,Wt=At.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),vt.layers.test(J.layers)&&bh(vt,N,J,Et,Wt,Pt)}}function bh(b,N,J,G,X,St){B!==null&&X.isNodeMaterial&&B.setObject(b,X),b.onBeforeRender(P,N,J,G,X,St),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(P,N,J,G,b,St),X.transparent===!0&&X.side===gn&&X.forceSinglePass===!1?(X.side=mn,X.needsUpdate=!0,P.renderBufferDirect(J,N,G,X,b,St),X.side=Xi,X.needsUpdate=!0,P.renderBufferDirect(J,N,G,X,b,St),X.side=gn):P.renderBufferDirect(J,N,G,X,b,St),b.onAfterRender(P,N,J,G,X,St)}function wh(b){let N=0;for(let J of b)J.texture!==null&&N++;return N}function er(b,N,J){N.isScene!==!0&&(N=Me);let G=Lt.get(b),X=E.state.lights,St=E.state.shadowsArray,At=X.state.version,vt=nt.getParameters(b,X.state,St,N,J,E.state.lightProbeGridArray),Et=nt.getProgramCacheKey(vt),Pt=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Wt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=R.get(b.envMap||G.environment,Wt),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Pt===void 0&&(b.addEventListener("dispose",he),Pt=new Map,G.programs=Pt,G.programVariants=new Map);let Qt=Pt.get(Et);if(Qt!==void 0){if(G.currentProgram===Qt&&G.lightsStateVersion===At)return Eh(b,vt),Qt}else vt.uniforms=nt.getUniforms(b),B!==null&&b.isNodeMaterial&&B.build(b,J,vt),b.onBeforeCompile(vt,P),Qt=nt.acquireProgram(vt,Et),Pt.set(Et,Qt),G.uniforms=vt.uniforms;let Ct=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ct.clippingPlanes=H.uniform),Eh(b,vt),G.needsLights=df(b),G.lightsStateVersion=At,G.needsLights&&(Ct.ambientLightColor.value=X.state.ambient,Ct.lightProbe.value=X.state.probe,Ct.sunLights.value=X.state.sun,Ct.sunLightShadows.value=X.state.sunShadow,Ct.directionalLights.value=X.state.directional,Ct.directionalLightShadows.value=X.state.directionalShadow,Ct.spotLights.value=X.state.spot,Ct.spotLightShadows.value=X.state.spotShadow,Ct.rectAreaLights.value=X.state.rectArea,Ct.ltc_1.value=X.state.rectAreaLTC1,Ct.ltc_2.value=X.state.rectAreaLTC2,Ct.pointLights.value=X.state.point,Ct.pointLightShadows.value=X.state.pointShadow,Ct.hemisphereLights.value=X.state.hemi,Ct.sunShadowMatrix.value=X.state.sunShadowMatrix,Ct.sunShadowCascade.value=X.state.sunShadowCascade,Ct.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ct.spotLightMatrix.value=X.state.spotLightMatrix,Ct.spotLightMap.value=X.state.spotLightMap,Ct.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=wh(E.state.lightProbeGridArray),G.currentProgram=Qt,G.uniformsList=null,Qt}function cf(b,N,J,G,X){let St=Lt.get(b),At=St.currentProgram.id+","+G+","+X,vt=St.programVariants.get(At);return vt===void 0?(vt=er(b,N,J),St.programVariants.set(At,vt)):(St.currentProgram=vt,St.uniformsList=null,St.outputColorSpace=G,St.toneMapping=X),vt}function Th(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Zs.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Eh(b,N){let J=Lt.get(b);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function hf(b,N,J,G,X){N.isScene!==!0&&(N=Me),Bt.resetTextureUnits();let St=N.fog,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,vt=ct===null?P.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:te.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pt=R.get(G.envMap||At,Et),Wt=G.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qt=!!J.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!J.morphAttributes.position,jt=!!J.morphAttributes.normal,Le=!!J.morphAttributes.color,ye=si;G.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ye=P.toneMapping);let fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,tn=fe!==void 0?fe.length:0,Rt=Lt.get(G),hn=E.state.lights;if(me===!0&&(we===!0||b!==et)){let Te=b===et&&G.id===Q;H.setState(G,b,Te)}let ae=!1,Ji=!1;G.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==hn.state.version||X.isBatchedMesh&&Rt.batching===!1||!X.isBatchedMesh&&Rt.batching===!0||X.isBatchedMesh&&Rt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Rt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Rt.instancing===!1||!X.isInstancedMesh&&Rt.instancing===!0||X.isSkinnedMesh&&Rt.skinning===!1||!X.isSkinnedMesh&&Rt.skinning===!0||X.isInstancedMesh&&Rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Rt.instancingMorph===!1&&X.morphTexture!==null||Rt.envMap!==Pt||G.fog===!0&&Rt.fog!==St||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==H.numPlanes||Rt.numIntersection!==H.numIntersection)||Rt.vertexAlphas!==Wt||Rt.vertexTangents!==Qt||Rt.morphTargets!==Ct||Rt.morphNormals!==jt||Rt.morphColors!==Le||Rt.morphTargetsCount!==tn||Rt.numLightProbeGrids!==wh(E.state.lightProbeGridArray)?ae=!0:(Rt.outputColorSpace!==vt||Rt.toneMapping!==ye)&&(Ji=!0):(ae=!0,Rt.__version=G.version);let en=Rt.currentProgram;(ae===!0||Ji===!0)&&(en=Ji===!0?cf(G,N,X,vt,ye):er(G,N,X),B&&G.isNodeMaterial&&B.onUpdateProgram(G,en,Rt));let ia=!1,Ii=!1,Ki=!1,se=en.getUniforms(),Je=Rt.uniforms;if(ft.useProgram(en.program)&&(ia=!0,Ii=!0,Ki=!0),G.id!==Q&&(Q=G.id,Ii=!0),ia||et!==b){ft.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),se.setValue(U,"projectionMatrix",b.projectionMatrix),se.setValue(U,"viewMatrix",b.matrixWorldInverse);let Ye=se.map.cameraPosition;Ye!==void 0&&Ye.setValue(U,Pe.setFromMatrixPosition(b.matrixWorld)),ce.logarithmicDepthBuffer&&se.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&se.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),et!==b&&(et=b,Ii=!0,Ki=!0)}if(Rt.needsLights&&(hn.state.sunShadowMap.length>0&&se.setValue(U,"sunShadowMap",hn.state.sunShadowMap,Bt),hn.state.directionalShadowMap.length>0&&se.setValue(U,"directionalShadowMap",hn.state.directionalShadowMap,Bt),hn.state.spotShadowMap.length>0&&se.setValue(U,"spotShadowMap",hn.state.spotShadowMap,Bt),hn.state.pointShadowMap.length>0&&se.setValue(U,"pointShadowMap",hn.state.pointShadowMap,Bt)),X.isSkinnedMesh){se.setOptional(U,X,"bindMatrix"),se.setOptional(U,X,"bindMatrixInverse");let Te=X.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),se.setValue(U,"boneTexture",Te.boneTexture,Bt))}X.isBatchedMesh&&(se.setOptional(U,X,"batchingTexture"),se.setValue(U,"batchingTexture",X._matricesTexture,Bt),se.setOptional(U,X,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",X._indirectTexture,Bt),se.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&se.setValue(U,"batchingColorTexture",X._colorsTexture,Bt));let Dn=J.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&tt.update(X,J,en),(Ii||Rt.receiveShadow!==X.receiveShadow)&&(Rt.receiveShadow=X.receiveShadow,se.setValue(U,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Je.envMapIntensity.value=N.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Hy()),Ii){if(se.setValue(U,"toneMappingExposure",P.toneMappingExposure),Rt.needsLights&&uf(Je,Ki),St&&G.fog===!0&&pt.refreshFogUniforms(Je,St),pt.refreshMaterialUniforms(Je,G,at,ut,E.state.transmissionRenderTarget[b.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Te=M,Ye=0;for(let ci of E.state.lightProbeGridArray)ci.texture!==null&&(Te.textures[Ye]=ci.texture,Te.min[Ye]=ci.boundingBox.min,Te.max[Ye]=ci.boundingBox.max,Te.resolution[Ye]=ci.resolution,Ye++);for(let ci in Te)Te[ci].length=Ye;Je.probesSH.value=Te.textures,Je.probesMin.value=Te.min,Je.probesMax.value=Te.max,Je.probesResolution.value=Te.resolution}Zs.upload(U,Th(Rt),Je,Bt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Zs.upload(U,Th(Rt),Je,Bt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&se.setValue(U,"center",X.center),se.setValue(U,"modelViewMatrix",X.modelViewMatrix),se.setValue(U,"normalMatrix",X.normalMatrix),se.setValue(U,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Te=G.uniformsGroups;for(let Ye=0,ci=Te.length;Ye<ci;Ye++){let Ch=Te[Ye];kt.update(Ch,en),kt.bind(Ch,en)}}return en}function uf(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function df(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(b,N,J){let G=Lt.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Lt.get(b.texture).__webglTexture=N,Lt.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:J,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let J=Lt.get(b);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,J=0){ct=b,K=N,Y=J;let G=null,X=!1,St=!1;if(b){let vt=Lt.get(b);if(vt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(U.FRAMEBUFFER,vt.__webglFramebuffer),rt.copy(b.viewport),it.copy(b.scissor),yt=b.scissorTest,ft.viewport(rt),ft.scissor(it),ft.setScissorTest(yt),Q=-1;return}else if(vt.__webglFramebuffer===void 0)Bt.setupRenderTarget(b);else if(vt.__hasExternalTextures)Bt.rebindTextures(b,Lt.get(b.texture).__webglTexture,Lt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Wt=b.depthTexture;if(vt.__boundDepthTexture!==Wt){if(Wt!==null&&Lt.has(Wt)&&(b.width!==Wt.image.width||b.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(b)}}let Et=b.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(St=!0);let Pt=Lt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pt[N])?G=Pt[N][J]:G=Pt[N],X=!0):b.samples>0&&Bt.useMultisampledRTT(b)===!1?G=Lt.get(b).__webglMultisampledFramebuffer:Array.isArray(Pt)?G=Pt[J]:G=Pt,rt.copy(b.viewport),it.copy(b.scissor),yt=b.scissorTest}else rt.copy(It).multiplyScalar(at).floor(),it.copy(Vt).multiplyScalar(at).floor(),yt=ie;if(J!==0&&(G=W),ft.bindFramebuffer(U.FRAMEBUFFER,G)&&ft.drawBuffers(b,G),ft.viewport(rt),ft.scissor(it),ft.setScissorTest(yt),X){let vt=Lt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,J)}else if(St){let vt=N;for(let Et=0;Et<b.textures.length;Et++){let Pt=Lt.get(b.textures[Et]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Et,Pt.__webglTexture,J,vt)}}else if(b!==null&&J!==0){let vt=Lt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,J)}Q=-1};function Ah(b){let N=Lt.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=ce.textureFormatReadable(b.format),N.__typeReadable=ce.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,J,G,X,St,At,vt=0){if(!(b&&b.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et){ft.bindFramebuffer(U.FRAMEBUFFER,Et);try{let Pt=b.textures[vt],Wt=Pt.format,Qt=Pt.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let Ct=Ah(Pt);if(Ct.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&J>=0&&J<=b.height-X&&U.readPixels(N,J,G,X,mt.convert(Wt),mt.convert(Qt),St)}finally{let Pt=ct!==null?Lt.get(ct).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(b,N,J,G,X,St,At,vt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et)if(N>=0&&N<=b.width-G&&J>=0&&J<=b.height-X){ft.bindFramebuffer(U.FRAMEBUFFER,Et);let Pt=b.textures[vt],Wt=Pt.format,Qt=Pt.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let Ct=Ah(Pt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.bufferData(U.PIXEL_PACK_BUFFER,St.byteLength,U.STREAM_READ),U.readPixels(N,J,G,X,mt.convert(Wt),mt.convert(Qt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Le=ct!==null?Lt.get(ct).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,Le);let ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await td(U,ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,St),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(jt),U.deleteSync(ye),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,J=0){let G=Math.pow(2,-J),X=Math.floor(b.image.width*G),St=Math.floor(b.image.height*G),At=N!==null?N.x:0,vt=N!==null?N.y:0;Bt.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,At,vt,X,St),ft.unbindTexture()},this.copyTextureToTexture=function(b,N,J=null,G=null,X=0,St=0){let At,vt,Et,Pt,Wt,Qt,Ct,jt,Le,ye=b.isCompressedTexture?b.mipmaps[St]:b.image;if(J!==null)At=J.max.x-J.min.x,vt=J.max.y-J.min.y,Et=J.isBox3?J.max.z-J.min.z:1,Pt=J.min.x,Wt=J.min.y,Qt=J.isBox3?J.min.z:0;else{let se=Math.pow(2,-X);At=Math.floor(ye.width*se),vt=Math.floor(ye.height*se),b.isDataArrayTexture?Et=ye.depth:b.isData3DTexture?Et=Math.floor(ye.depth*se):Et=1,Pt=0,Wt=0,Qt=0}G!==null?(Ct=G.x,jt=G.y,Le=G.z):(Ct=0,jt=0,Le=0);let fe=mt.convert(N.format),tn=mt.convert(N.type),Rt;N.isData3DTexture?(Bt.setTexture3D(N,0),Rt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Bt.setTexture2DArray(N,0),Rt=U.TEXTURE_2D_ARRAY):(Bt.setTexture2D(N,0),Rt=U.TEXTURE_2D),ft.activeTexture(U.TEXTURE0),ft.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ft.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ft.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let hn=ft.getParameter(U.UNPACK_ROW_LENGTH),ae=ft.getParameter(U.UNPACK_IMAGE_HEIGHT),Ji=ft.getParameter(U.UNPACK_SKIP_PIXELS),en=ft.getParameter(U.UNPACK_SKIP_ROWS),ia=ft.getParameter(U.UNPACK_SKIP_IMAGES);ft.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Pt),ft.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt);let Ii=b.isDataArrayTexture||b.isData3DTexture,Ki=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let se=Lt.get(b),Je=Lt.get(N),Dn=Lt.get(se.__renderTarget),Te=Lt.get(Je.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,Dn.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ye=0;Ye<Et;Ye++)Ii&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(b).__webglTexture,X,Qt+Ye),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,St,Le+Ye)),U.blitFramebuffer(Pt,Wt,Pt+At,Wt+vt,Ct,jt,Ct+At,jt+vt,U.DEPTH_BUFFER_BIT,U.NEAREST);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Lt.has(b)){let se=Lt.get(b),Je=Lt.get(N);ft.bindFramebuffer(U.READ_FRAMEBUFFER,L),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,$);for(let Dn=0;Dn<Et;Dn++)Ii?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.__webglTexture,X,Qt+Dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,se.__webglTexture,X),Ki?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.__webglTexture,St,Le+Dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Je.__webglTexture,St),X!==0?U.blitFramebuffer(Pt,Wt,Pt+At,Wt+vt,Ct,jt,Ct+At,jt+vt,U.COLOR_BUFFER_BIT,U.NEAREST):Ki?U.copyTexSubImage3D(Rt,St,Ct,jt,Le+Dn,Pt,Wt,At,vt):U.copyTexSubImage2D(Rt,St,Ct,jt,Pt,Wt,At,vt);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ki?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Rt,St,Ct,jt,Le,At,vt,Et,fe,tn,ye.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Rt,St,Ct,jt,Le,At,vt,Et,fe,ye.data):U.texSubImage3D(Rt,St,Ct,jt,Le,At,vt,Et,fe,tn,ye):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,St,Ct,jt,At,vt,fe,tn,ye.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,St,Ct,jt,ye.width,ye.height,fe,ye.data):U.texSubImage2D(U.TEXTURE_2D,St,Ct,jt,At,vt,fe,tn,ye);ft.pixelStorei(U.UNPACK_ROW_LENGTH,hn),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Ji),ft.pixelStorei(U.UNPACK_SKIP_ROWS,en),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,ia),St===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Rt),ft.unbindTexture()},this.initRenderTarget=function(b){Lt.get(b).__webglFramebuffer===void 0&&Bt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Bt.setTextureCube(b,0):b.isData3DTexture?Bt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Bt.setTexture2DArray(b,0):Bt.setTexture2D(b,0),ft.unbindTexture()},this.resetState=function(){K=0,Y=0,ct=null,ft.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var He=.1,nh=960*.5,ih=600*.5;function de(s){return(s-nh)*He}function Ie(s){return(ih-s)*He}function Ze(s,t,e){return s<t?t:s>e?e:s}function qi(s){if(!s)return new zt("#1b6e84");let t=String(s).match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);return t?new zt(Number(t[1])/255,Number(t[2])/255,Number(t[3])/255):new zt(s)}function Zr(s,t,e,n,i,r){let a=Math.min(r,n*.5,i*.5);s.beginPath(),s.moveTo(t+a,e),s.lineTo(t+n-a,e),s.quadraticCurveTo(t+n,e,t+n,e+a),s.lineTo(t+n,e+i-a),s.quadraticCurveTo(t+n,e+i,t+n-a,e+i),s.lineTo(t+a,e+i),s.quadraticCurveTo(t,e+i,t,e+i-a),s.lineTo(t,e+a),s.quadraticCurveTo(t,e,t+a,e),s.closePath()}var fl=class{constructor(t,e){if(this.canvas3d=t,this.overlayCanvas=e,this.ctx2d=e?e.getContext("2d"):null,this.supported=!1,this.animTime=0,!(!t||typeof window>"u")){try{this.renderer=new hl({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch{this.supported=!1;return}this.supported=!0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vo,this.renderer.toneMapping=Ur,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=Ge,t.addEventListener("webglcontextlost",n=>{n.preventDefault()}),this.scene=new _r,this.camera=new on(36,960/600,1,1e3),this.camera.position.set(0,0,108),this.camera.lookAt(0,0,0),this.camX=0,this.camY=0,this.textures={rock:this._createNoiseTexture("#b5aba0","#6d6259",128,3),bamboo:this._createBambooTexture(),grass:this._createNoiseTexture("#86ba5c","#4d782d",128,2),leopardP1:this._createLeopardTexture("#f29b2e","#5a2b0d"),leopardP2:this._createLeopardTexture("#30b9e8","#145073"),pads:new Map},this.sharedGeo={box1:new Kt(1,1,1),sphere1:new xe(1,14,12),sphereLow:new Yn(1,0),cyl1:new Ft(1,1,1,10),cone6:new Ue(1,1,6),capsule:new Xn(.32,.55,4,8),star:new as(.28,0),particle:new Yn(.25,0)},this.sharedMat={stoneDark:new Ut({color:"#47433e",roughness:.9,flatShading:!0}),stoneMid:new Ut({color:"#78726a",roughness:.85,flatShading:!0}),stoneLight:new Ut({color:"#a59f94",roughness:.8,flatShading:!0}),fruit:new Ut({color:"#e64227",emissive:"#5a1004",emissiveIntensity:.45,roughness:.25,metalness:.1}),leafFruit:new Ut({color:"#5bb83b",roughness:.65}),wood:new Ut({color:"#784824",roughness:.85}),rope:new Ut({color:"#e8d090",roughness:.7}),star:new Ae({color:"#ffe566"})},this.levelGroup=new Yt,this.entityGroup=new Yt,this.scene.add(this.levelGroup),this.scene.add(this.entityGroup),this.currentLevelKey="",this.biome=hi.dawn,this.sunDir=null,this.cloudMinX=-62,this.cloudMaxX=62,this.skyMat=null,this.waterSurfaceMat=null,this.waterFrontMat=null,this.waterFrontCrest=null,this.waterGroup=null,this.waterfallMat=null,this.waterfallGroup=null,this.waterfallMist=null,this.clouds=[],this.torchLights=[],this.torchFlames=[],this.padSignMeshes=new Map,this.treeFruitGroups=[],this.geyserGroups=[],this.chopperMap=new Map,this.passengerMap=new Map,this.enemyMap=new Map,this.stoneMap=new Map,this.fruitMap=new Map,this.boostMap=new Map,this.particlePool=[],this.rainLines=null,this.rainPositions=null,this._projVec=new F,this.resize()}}_createNoiseTexture(t,e,n=128,i=3){let r=document.createElement("canvas");r.width=n,r.height=n;let a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,n,n);let o=new zt(e),c=new zt(t),l=i;for(let u=0;u<n;u+=l)for(let h=0;h<n;h+=l){let f=Math.abs(Math.sin(h*12.9898+u*78.233)*43758.5453)%1,m=o.clone().lerp(c,f);a.fillStyle=`#${m.getHexString()}`,a.fillRect(h,u,l,l)}let d=new zi(r);return d.wrapS=Wn,d.wrapT=Wn,d.colorSpace=Ge,d}_createBambooTexture(){let t=document.createElement("canvas");t.width=128,t.height=64;let e=t.getContext("2d");e.fillStyle="#c58f48",e.fillRect(0,0,128,64);for(let i=0;i<128;i+=16)e.fillStyle="#8e5a23",e.fillRect(i,0,2,64),e.fillStyle="#e5b76d",e.fillRect(i+3,0,3,64);e.fillStyle="#6c4016",e.fillRect(0,30,128,3);let n=new zi(t);return n.wrapS=Wn,n.wrapT=Wn,n.colorSpace=Ge,n}_createLeopardTexture(t,e){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,128,128),i.fillStyle=e;let r=[[18,22,8,6],[52,16,7,9],[96,26,9,7],[34,52,10,7],[78,48,8,10],[112,62,7,8],[16,84,9,8],[58,88,10,7],[94,92,8,9],[32,114,7,6],[76,118,9,6],[114,110,7,7]];for(let[o,c,l,d]of r)i.beginPath(),i.ellipse(o,c,l,d,(o+c)*.05,0,Math.PI*2),i.fill();let a=new zi(n);return a.wrapS=Wn,a.wrapT=Wn,a.colorSpace=Ge,a}_getPadTexture(t){if(this.textures.pads.has(t))return this.textures.pads.get(t);let e=document.createElement("canvas");e.width=128,e.height=128;let n=e.getContext("2d");n.fillStyle="#6b665d",n.fillRect(0,0,128,128),n.strokeStyle="#332e29",n.lineWidth=10,n.strokeRect(5,5,118,118),n.fillStyle="#25190d",n.fillRect(18,18,92,92),n.fillStyle="#ffe585",n.font='bold 74px "Trebuchet MS", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(String(t),64,68);let i=new zi(e);return i.colorSpace=Ge,this.textures.pads.set(t,i),i}resize(){if(!this.supported||!this.canvas3d)return;let t=this.canvas3d.parentElement,e=t&&t.clientWidth>0?t.clientWidth:window.innerWidth||960,n=t&&t.clientHeight>0?t.clientHeight:window.innerHeight||600;this._lastW=e,this._lastH=n;let i=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(i),this.renderer.setSize(e,n,!1);let r=e/Math.max(1,n),a=18*Math.PI/180,o=Math.tan(a);if(r<1)this.camZ=Ze(27.5/o,74,88);else{let c=47.5/(o*Math.max(.5,r)),l=28.5/o;this.camZ=Ze(Math.min(l,c),68,92)}this.visibleHalfH=this.camZ*o,this.visibleHalfW=this.visibleHalfH*r,this.camera&&(this.camera.aspect=r,this.camera.updateProjectionMatrix()),this.overlayWidth=Math.max(1,Math.round(e)),this.overlayHeight=Math.max(1,Math.round(n)),this.overlayCanvas&&(this.overlayCanvas.width!==this.overlayWidth||this.overlayCanvas.height!==this.overlayHeight)&&(this.overlayCanvas.width=this.overlayWidth,this.overlayCanvas.height=this.overlayHeight)}_disposeGroup(t){t.traverse(e=>{if(e.geometry&&!e.userData.sharedGeo&&e.geometry.dispose(),e.material){let n=Array.isArray(e.material)?e.material:[e.material];for(let i of n)i&&!i.userData?.sharedMat&&i.dispose()}}),t.clear()}_rebuildLevel(t){this._disposeGroup(this.levelGroup),this.clouds=[],this.torchLights=[],this.torchFlames=[],this.padSignMeshes.clear(),this.treeFruitGroups=[],this.geyserGroups=[];let e=hi[t.biome]||hi.dawn;this.biome=e,this.currentLevelKey=`${t.id}:${t.biome}`;let n=t.worldWidth||960,i=n*He,r=de(n*.5),a=Math.max(220,i+160),o=qi(e.skyBot);this.scene.background=o,this.scene.fog=new xr(o.getHex(),55e-5);let c=new Rr(e.skyMid,e.cliffBg,1.05);this.levelGroup.add(c);let l=new Hs(e.sunColor,1.85);l.position.set(28,36,42),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.camera.left=-56,l.shadow.camera.right=56,l.shadow.camera.top=36,l.shadow.camera.bottom=-36,l.shadow.camera.near=5,l.shadow.camera.far=140,l.shadow.bias=-8e-4,this.sunDir=l,this.levelGroup.add(l),this.levelGroup.add(l.target);let d=new Hs("#6ee7f5",.45);d.position.set(-22,-26,28),this.levelGroup.add(d),this.skyMat=new pn({uniforms:{uTop:{value:qi(e.skyTop)},uMid:{value:qi(e.skyMid)},uBot:{value:qi(e.skyBot)},uSun:{value:qi(e.sunColor)},uFlash:{value:0}},vertexShader:`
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
      `,depthWrite:!1});let u=new Z(new ii(Math.max(820,i+600),640),this.skyMat);u.position.set(r,0,-110),this.levelGroup.add(u);let h=new Yt;h.position.set(34,24,-68);let f=new Z(new xe(5.8,18,14),new Ae({color:e.sunColor,fog:!1})),m=new Z(new zs(5.9,10.5,24),new Ae({color:e.sunColor,transparent:!0,opacity:.28,blending:Nr,depthWrite:!1,fog:!1}));h.add(f,m),this.levelGroup.add(h);let _=new Ut({color:"#fff8ea",emissive:e.skyMid,emissiveIntensity:.25,roughness:.9,transparent:!0,opacity:.86});this.cloudMinX=de(0)-20,this.cloudMaxX=de(n)+20;let p=this.cloudMaxX-this.cloudMinX,g=Math.max(6,Math.round(i/16));for(let it=0;it<g;it++){let yt=new Yt,V=.75+it%3*.28,st=[[0,0,0,2.2],[-2,-.35,.3,1.55],[2.1,-.25,-.2,1.65],[.8,.75,.1,1.45]];for(let[ht,ut,at,Mt]of st){let Xt=new Z(new Yn(Mt*V,1),_);Xt.position.set(ht*V,ut*V,at*V),yt.add(Xt)}yt.position.set(this.cloudMinX+it/g*p,14+it%3*4.5,-24-it%3*6),yt.userData.speed=.65+it%4*.22,yt.userData.baseY=yt.position.y,this.clouds.push(yt),this.levelGroup.add(yt)}let x=new Ut({color:e.mountFar,roughness:.95,flatShading:!0}),S=new Ut({color:e.mountMid,roughness:.92,flatShading:!0}),M=[[-42,-2,22,34,6],[-20,4,24,40,7],[4,2,26,44,6],[27,-1,21,36,5],[44,1,20,34,6]],C=[[-36,-6,17,26,6],[-10,-4,19,30,6],[15,-5,18,28,7],[38,-7,17,25,5]];for(let it=0;it<i;it+=96){for(let[yt,V,st,ht,ut]of M){let at=new Z(new Ue(st,ht,ut),x);at.position.set(yt+it,V-10,-56),this.levelGroup.add(at)}for(let[yt,V,st,ht,ut]of C){let at=new Z(new Ue(st,ht,ut),S);at.position.set(yt+it,V-12,-32),at.receiveShadow=!0,this.levelGroup.add(at)}}if(t.biome==="volcano"||t.biome==="deluge"){let it=new Z(new Ue(12,22,7,1,!0),new Ut({color:e.cliffBg,roughness:.92,flatShading:!0}));it.position.set(22,-7,-38);let yt=new Z(new Ft(3.4,2.2,1.2,10),new Ae({color:"#ff6d1f"}));yt.position.set(22,3.8,-38),this.levelGroup.add(it,yt)}let E=new Ut({color:e.cliffBg,map:this.textures.rock,roughness:.92,flatShading:!0}),y=de(0)-2.2,T=de(n)+2.2;for(let[it,yt]of[[-1,y],[1,T]]){for(let V=0;V<6;V++){let st=-25+V*10.5,ht=4.2+V*7%3*.65,ut=new Z(new Yn(ht,0),E);ut.scale.set(.95,1.9,1.8),ut.position.set(yt,st,-1.5+V%2*1.2),ut.rotation.set(V*.3,V*.6,it*.15),ut.receiveShadow=!0,this.levelGroup.add(ut)}for(let V=-24;V<=18;V+=7){let st=new Z(new Kt(1.4,.38,4.6),E);st.position.set(yt-it*2.1,V,2.2),st.receiveShadow=!0,this.levelGroup.add(st)}}let k=new Yt;k.position.set(17,2,-20),this.waterfallMat=new pn({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      `});let P=new Z(new ii(3.8,48),this.waterfallMat);k.add(P),this.waterfallMist=new Z(new Ft(3.2,4.4,1.2,12),new Ae({color:"#e6fcff",transparent:!0,opacity:.42,depthWrite:!1})),k.add(this.waterfallMist),this.waterfallGroup=k,this.levelGroup.add(k);let D=new Ut({color:e.rockTop,map:this.textures.grass,roughness:.82}),B=new Ut({color:e.rockFace,map:this.textures.rock,roughness:.9,flatShading:!0}),W=new Ut({color:e.rockDeep,roughness:.94,flatShading:!0}),L=new Ut({color:"#d89d54",map:this.textures.bamboo,roughness:.72});for(let it of t.platforms){let yt=de(it.x+it.w*.5),V=Ie(it.y),st=it.w*He,ht=it.h*He,ut=new Yt;ut.position.set(yt,V,0);let at=new Z(new Kt(st+.3,.52,6.4),D);at.position.set(0,-.26,0),at.castShadow=!0,at.receiveShadow=!0,ut.add(at);let Mt=new Z(new Kt(st,ht,5.8),B);Mt.position.set(0,-.52-ht*.5,0),Mt.castShadow=!0,Mt.receiveShadow=!0,ut.add(Mt);let Xt=Math.max(2,Math.floor(st/4.5));for(let ee=0;ee<Xt;ee++){let Pe=-st*.34+(Xt>1?ee/(Xt-1)*st*.68:0),ue=1.6+ee%2*.4,Me=new Z(new Ue(ue,2.2,5),W);Me.rotation.x=Math.PI,Me.position.set(Pe,-ht-1.3,(ee%2-.5)*1.2),ut.add(Me)}let It=Math.max(4,st-7.5),Vt=new Z(new Kt(It,.14,3.6),L);if(Vt.position.set(.5,.05,0),Vt.receiveShadow=!0,ut.add(Vt),it.hasCave){let ee=de(it.x+36)-yt,Pe=new Yt;Pe.position.set(ee,0,-1.35);let ue=new Z(new Kt(3.4,3.3,2.6),this.sharedMat.stoneDark);ue.position.set(0,1.65,0),ue.castShadow=!0;let Me=new Z(new Yn(2.15,0),this.sharedMat.stoneMid);Me.scale.set(1,.72,.85),Me.position.set(0,3.2,0),Me.castShadow=!0;let Ce=new Z(new Kt(2.1,2.55,.35),new Ae({color:"#100a06"}));Ce.position.set(0,1.28,1.22);let We=new Z(new xe(.45,8,8),new Ae({color:"#ff6e24"}));We.position.set(0,.4,1.05),Pe.add(ue,Me,Ce,We),ut.add(Pe);let U=new Yt;U.position.set(ee+2.45,0,-.35);let Fe=new Z(new Ft(.11,.14,1.65,6),this.sharedMat.wood);Fe.position.y=.82;let oe=new Z(new Ft(.24,.14,.25,6),this.sharedMat.stoneDark);oe.position.y=1.68;let ce=new Ae({color:"#ffaa2b"}),ft=new Z(new Ue(.28,.72,6),ce);if(ft.position.y=2.08,ft.userData.phase=it.padId*1.9,U.add(Fe,oe,ft),this.torchFlames.push(ft),this.torchLights.length<4){let ge=new kr("#ff9a36",4.8,18,1.6);ge.position.set(0,2.25,.8),ge.userData.phase=it.padId*1.9,U.add(ge),this.torchLights.push(ge)}ut.add(U)}let ie=de(it.x+it.w-28)-yt,Ht=new Yt;Ht.position.set(ie,0,-.75);let Se=new Z(new Kt(.28,1.4,.28),this.sharedMat.wood);Se.position.y=.7;let me=new Ut({map:this._getPadTexture(it.padId),roughness:.65,emissive:new zt("#f0b143"),emissiveIntensity:0}),we=new Z(new Kt(1.8,1.8,.34),me);we.position.y=2.15,we.castShadow=!0,Ht.add(Se,we),this.padSignMeshes.set(it.padId,we),ut.add(Ht),this.levelGroup.add(ut)}for(let it of t.obstacles||[]){let yt=de(it.x+it.w*.5),V=Ie(it.y+it.h*.5),st=it.w*He,ht=it.h*He,ut=new Yt;ut.position.set(yt,V,0);let at=new Z(new Kt(st*.92,ht*.88,5.2),B);at.castShadow=!0,at.receiveShadow=!0;let Mt=new Z(new Kt(st+.25,.45,5.6),D);Mt.position.y=ht*.46;let Xt=new Z(new Ue(st*.34,1.8,5),W);Xt.rotation.x=Math.PI,Xt.position.y=-ht*.55,ut.add(at,Mt,Xt),this.levelGroup.add(ut)}let $=new Ut({color:e.foliage,roughness:.8,flatShading:!0});for(let it of t.trees||[]){let yt=new Yt;yt.position.set(de(it.x),Ie(it.y),-.9);let V=new Z(new Ft(.32,.52,5.8,7),this.sharedMat.wood);V.position.y=2.9,V.castShadow=!0,yt.add(V);let st=[[0,6.2,0,2.25],[-1.6,5.5,.4,1.55],[1.65,5.6,-.25,1.6],[.15,7.1,.2,1.45]];for(let[at,Mt,Xt,It]of st){let Vt=new Z(new Yn(It,1),$);Vt.position.set(at,Mt,Xt),Vt.castShadow=!0,yt.add(Vt)}let ht=[],ut=[[-1.1,4.9,1.35],[1.05,5.1,1.3],[0,4.5,1.65],[.45,5.6,1.5]];for(let at=0;at<4;at++){let Mt=new Z(this.sharedGeo.sphere1,this.sharedMat.fruit);Mt.userData.sharedGeo=!0,Mt.userData.sharedMat=!0,Mt.scale.setScalar(.38),Mt.position.set(ut[at][0],ut[at][1],ut[at][2]),yt.add(Mt),ht.push(Mt)}this.treeFruitGroups.push({tree:it,fruitMeshes:ht}),this.levelGroup.add(yt)}for(let it of t.stonePiles||[]){let yt=new Yt;yt.position.set(de(it.x),Ie(it.y),.7);let V=[[-.55,.38,.2,.55],[.45,.35,-.1,.5],[0,.82,.05,.48],[.95,.25,.25,.38]];for(let[st,ht,ut,at]of V){let Mt=new Z(this.sharedGeo.sphereLow,this.sharedMat.stoneMid);Mt.userData.sharedGeo=!0,Mt.userData.sharedMat=!0,Mt.scale.setScalar(at),Mt.position.set(st,ht,ut),Mt.castShadow=!0,yt.add(Mt)}this.levelGroup.add(yt)}for(let it of t.geysers||[]){let yt=de(it.x),V=Ie(it.y),st=new Yt;st.position.set(yt,V,-.2);let ht=new Z(new Ft(1.4,2.2,1,10),this.sharedMat.stoneDark);ht.position.y=.5,st.add(ht);let ut=new Ae({color:"#ebfcff",transparent:!0,opacity:0,depthWrite:!1}),at=new Z(new Ft(it.width*He*.42,.9,it.height*He,12,1,!0),ut);at.position.y=it.height*He*.5,st.add(at);let Mt=[];for(let Xt=0;Xt<6;Xt++){let It=new Ae({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),Vt=new Z(this.sharedGeo.sphereLow,It);Vt.userData.sharedGeo=!0,Wy(st,Vt),Mt.push(Vt)}this.geyserGroups.push({source:it,group:st,column:at,columnMat:ut,puffs:Mt,maxH:it.height*He}),this.levelGroup.add(st)}let K=new Yt,Y=qi(e.waterTop),ct=qi(e.waterBot),Q=qi(e.foam);this.waterSurfaceMat=new pn({uniforms:{uTime:{value:0},uWaterTop:{value:Y},uWaterBot:{value:ct},uFoam:{value:Q}},transparent:!0,depthWrite:!1,fog:!1,side:gn,vertexShader:`
        uniform float uTime;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float w1 = sin(pos.x * 0.38 + uTime * 2.4) * 0.28;
          float w2 = cos(pos.x * 0.72 - uTime * 3.1 + pos.y * 0.25) * 0.16;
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
          float crest = smoothstep(0.16, 0.44, vWave);
          float frontFoam = smoothstep(0.08, 0.0, vUv.y);
          vec3 col = mix(base, uFoam, max(crest * 0.48, frontFoam * 0.92));
          gl_FragColor = vec4(col, 0.84);
        }
      `});let et=new Z(new ii(a,24,Math.max(56,Math.round(a*.3)),10),this.waterSurfaceMat);et.rotation.x=-Math.PI*.5,et.position.set(0,0,-8.65),this.waterFrontMat=new pn({uniforms:{uTime:{value:0},uWaterTop:{value:Y},uWaterBot:{value:ct},uFoam:{value:Q}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uWaterTop;
        uniform vec3 uWaterBot;
        uniform vec3 uFoam;
        varying vec2 vUv;
        void main() {
          float topBand = smoothstep(0.90, 1.0, vUv.y);
          vec3 base = mix(uWaterBot, uWaterTop, pow(vUv.y, 1.65));
          float caustic = sin(vUv.x * 95.0 + uTime * 3.1 + sin(vUv.y * 42.0)) *
                          cos(vUv.y * 160.0 - uTime * 2.4);
          float bubbles = smoothstep(0.45, 0.92, caustic) * smoothstep(0.70, 1.0, vUv.y);
          float foamLip = smoothstep(0.992, 0.999, vUv.y);
          vec3 col = mix(base, uFoam, max(bubbles * 0.48, foamLip * 0.88));
          float alpha = mix(0.68, 0.54, topBand);
          gl_FragColor = vec4(col, alpha);
        }
      `});let rt=new Z(new ii(a,130,1,1),this.waterFrontMat);rt.position.set(0,-65,3.35),this.waterFrontCrest=new Z(new Kt(a,.42,.42),new Ae({color:Q,transparent:!0,opacity:.96,fog:!1})),this.waterFrontCrest.position.set(0,.06,3.42),K.add(et,rt,this.waterFrontCrest),K.position.set(r,Ie(t.initialWaterY),0),this.waterGroup=K,this.levelGroup.add(K)}_buildChopperMesh(t){let e=new Yt,n=new Yt;n.scale.setScalar(1.16),e.add(n);let i=t===0?"#e63928":"#24d16c",r=new Ut({color:"#dfa960",map:this.textures.bamboo,roughness:.62}),a=new Ut({color:"#a86a2e",roughness:.78}),o=new Ut({color:"#4e2c14",roughness:.88}),c=new Ut({color:"#2b180a",roughness:.95}),l=new Ut({color:"#ebb962",roughness:.55}),d=new Ut({map:t===0?this.textures.leopardP1:this.textures.leopardP2,roughness:.76}),u=new Ut({color:"#ebb78a",roughness:.72}),h=new Ut({color:"#361c0e",roughness:.9}),f=new Ut({color:i,roughness:.55}),m=new Ut({color:"#f5c542",roughness:.45}),_=new Ut({color:"#5cc43e",roughness:.55}),p=new Ut({color:"#9ae854",roughness:.5}),g=new Ut({color:"#ffffff",roughness:.35}),x=new Ut({color:"#140b05",roughness:.5}),S=new Yt;for(let z of[-.88,.88]){let H=new Z(new Ft(.11,.11,3.25,8),a);H.rotation.z=Math.PI*.5,H.position.set(.05,-1.33,z),H.castShadow=!0;let lt=new Z(new Ft(.08,.11,.78,8),a);lt.rotation.z=-.95,lt.position.set(1.88,-1.11,z),lt.castShadow=!0;let I=new Z(new Ft(.08,.11,.45,8),a);I.rotation.z=1.05,I.position.set(-1.68,-1.22,z);let tt=new Z(new Ft(.07,.08,.75,6),o);tt.position.set(.82,-1.04,z*.9),tt.rotation.z=-.32,tt.rotation.x=z>0?.22:-.22;let j=new Z(new Ft(.07,.08,.75,6),o);j.position.set(-.78,-1.04,z*.9),j.rotation.z=.28,j.rotation.x=z>0?.22:-.22,S.add(H,lt,I,tt,j)}for(let z of[-.78,.82]){let H=new Z(new Ft(.06,.06,1.82,6),o);H.rotation.x=Math.PI*.5,H.position.set(z,-1.32,0),S.add(H)}n.add(S);let M=new Z(new Kt(2.35,.15,1.46),r);M.position.set(.05,-.8,0),M.castShadow=!0;for(let z of[-.75,.75]){let H=new Z(new Ft(.11,.11,2.55,8),r);H.rotation.z=Math.PI*.5,H.position.set(.08,-.78,z),H.castShadow=!0;let lt=new Z(new Ft(.075,.085,1.15,8),r);lt.position.set(1.26,-.26,z*.82),lt.rotation.z=-.18;let I=new Z(new Ft(.07,.08,1.56,8),r);I.position.set(.62,.8,z*.68),I.rotation.z=.76;let tt=new Z(new Ft(.105,.105,.16,8),c);tt.position.set(1.18,.28,z*.8),n.add(H,lt,I,tt)}let C=new Z(new Ft(.1,.1,1.56,8),o);C.rotation.x=Math.PI*.5,C.position.set(1.36,-.78,0);let E=new Z(new Ft(.065,.065,1.18,8),o);E.rotation.x=Math.PI*.5,E.position.set(.95,.02,0);let y=new Z(new Ft(.065,.08,.82,6),r);y.position.set(1.06,-.38,0),y.rotation.z=.25;let T=new Z(new Kt(.86,.18,1.24),a);T.position.set(-.74,-.6,0);let k=new Z(new Ft(.065,.065,1.28,8),r);k.rotation.x=Math.PI*.5,k.position.set(-1.12,-.18,0),n.add(M,C,E,y,T,k);let P=new Z(new Ft(.14,.19,2.32,8),r);P.position.set(0,.36,0),P.castShadow=!0;let D=new Z(new Ft(.19,.19,.18,8),c);D.position.set(0,-.58,0);let B=new Z(new Ft(.32,.24,.34,10),o);B.position.set(0,1.38,0);let W=new Z(new Ft(.045,.045,2.08,6),c);W.position.set(.41,.42,.26),W.rotation.z=-.38,n.add(P,D,B,W);let L=new Yt;L.position.set(.76,-.54,0);let $=new Z(new os(.38,.065,6,14),l),K=new Z(new Ft(.09,.09,1.06,8),o);K.rotation.x=Math.PI*.5,L.add($,K);for(let z=0;z<4;z++){let H=new Z(new Kt(.7,.07,.07),a);H.rotation.z=z*Math.PI/4,L.add(H)}for(let[z,H]of[[.52,1],[-.52,-1]]){let lt=new Z(new Kt(.38,.08,.08),o);lt.position.set(H*.18,0,z);let I=new Z(new Kt(.24,.08,.18),l);I.position.set(H*.36,0,z+H*.04),L.add(lt,I)}n.add(L);let Y=new Z(new Ft(.07,.1,2.38,8),r);Y.rotation.z=Math.PI*.5-.16,Y.position.set(-1.95,.02,0),Y.castShadow=!0;let ct=new Z(new Ft(.065,.095,2.36,8),r);ct.rotation.z=Math.PI*.5+.14,ct.position.set(-1.95,-.4,0);for(let[z,H]of[[-1.35,.72],[-2.05,.46],[-2.68,.28]]){let lt=new Z(new Ft(.045,.045,H,6),o);lt.position.set(z,-.19,0),n.add(lt)}let Q=new Z(new Kt(.78,1.02,.14),f);Q.position.set(-3.04,.28,0),Q.rotation.z=.26;let et=new Z(new Kt(.62,.22,.16),m);et.position.set(-3.16,.78,0),et.rotation.z=.26;let rt=new Yt;rt.position.set(-3.08,.18,.26);let it=new Z(new Ft(.11,.11,.16,8),o);it.rotation.x=Math.PI*.5;let yt=new Z(new Kt(.16,1.05,.06),p),V=new Z(new Kt(1.05,.16,.06),p);rt.add(it,yt,V),n.add(Y,ct,Q,et,rt);let st=new Yt;st.position.set(.24,-.22,0);let ht=new Z(new Ft(.38,.45,.86,10),d);ht.position.set(0,.06,0),ht.castShadow=!0;let ut=new Yt;ut.position.set(.06,.74,0);let at=new Z(new xe(.44,14,12),u);at.castShadow=!0;let Mt=new Z(new xe(.16,10,8),u);Mt.scale.set(1.25,.95,.9),Mt.position.set(.43,-.02,0);let Xt=new Z(new xe(.34,10,8),h);Xt.scale.set(.95,.72,.95),Xt.position.set(.12,-.22,0);for(let z of[-.18,.18]){let H=new Z(new xe(.11,8,8),g);H.position.set(.34,.14,z);let lt=new Z(new xe(.055,6,6),x);lt.position.set(.43,.14,z),ut.add(H,lt)}let It=new Z(new xe(.45,10,8,0,Math.PI*2,0,Math.PI*.54),h);It.position.set(-.05,.06,0);for(let[z,H,lt,I,tt]of[[-.36,.36,0,0,.95],[-.22,.46,.18,.3,.5],[-.22,.46,-.18,-.3,.5]]){let j=new Z(new Ue(.16,.42,5),h);j.position.set(z,H,lt),j.rotation.set(I,0,tt),ut.add(j)}let Vt=new Z(new Ft(.455,.455,.17,14),f);Vt.position.set(0,.18,0);let ie=new Yt;ie.position.set(-.42,.18,0);let Ht=new Z(new Kt(.55,.12,.08),f);Ht.position.set(-.26,.05,.06),Ht.rotation.z=.22;let Se=new Z(new Kt(.48,.1,.08),f);Se.position.set(-.22,-.06,-.06),Se.rotation.z=-.18,ie.add(Ht,Se),ut.add(at,Mt,Xt,It,Vt,ie);for(let z of[-.46,.46]){let H=new Z(new Xn(.095,.48,4,6),u);H.position.set(.36,.2,z),H.rotation.z=-1.18,st.add(H)}let me=new Yt;me.position.set(.28,-.28,.34);let we=new Z(new Xn(.11,.38,4,6),u);we.position.set(.14,-.14,0),we.rotation.z=.65;let ee=new Z(new Kt(.26,.12,.18),u);ee.position.set(.32,-.28,0),me.add(we,ee);let Pe=new Yt;Pe.position.set(.28,-.28,-.34);let ue=new Z(new Xn(.11,.38,4,6),u);ue.position.set(.14,-.14,0),ue.rotation.z=.65;let Me=new Z(new Kt(.26,.12,.18),u);Me.position.set(.32,-.28,0),Pe.add(ue,Me),st.add(ht,ut,me,Pe),n.add(st);let Ce=new Yt;Ce.position.set(-.76,-.2,0);let We=new Ut({color:"#e67e22",roughness:.72}),U=new Ut({color:"#3d2415",roughness:.88}),Fe=new Z(new Ft(.32,.38,.72,8),We);Fe.position.y=.08,Fe.castShadow=!0;let oe=new Z(new xe(.36,10,8),u);oe.position.y=.66;let ce=new Z(new xe(.37,10,8,0,Math.PI*2,0,Math.PI*.56),U);ce.position.set(-.04,.71,0);for(let z of[-.42,.42]){let H=new Z(new Xn(.08,.36,4,6),u);H.position.set(0,.35,z),H.rotation.x=z>0?2.4:-2.4,Ce.add(H)}Ce.add(Fe,oe,ce),Ce.visible=!1,n.add(Ce);let ft=new Yt;ft.position.set(0,1.62,0);let ge=new Z(new Ft(.26,.3,.28,8),m),Lt=new Z(new Ft(.07,.07,6.2,6),o);Lt.rotation.z=Math.PI*.5;let Bt=new Z(new Kt(5.9,.08,.62),_);Bt.rotation.x=.22,Bt.castShadow=!0;let R=new Z(new Kt(.62,.08,5.9),p);R.rotation.z=-.22,R.castShadow=!0;let v=new Ae({color:"#dcf5b8",transparent:!0,opacity:.18,side:gn,depthWrite:!1}),O=new Z(new zs(.45,3.05,28),v);O.rotation.x=-Math.PI*.5,ft.add(ge,Lt,Bt,R,O),n.add(ft);let ot=new Z(this.sharedGeo.sphereLow,this.sharedMat.stoneMid);ot.userData.sharedGeo=!0,ot.userData.sharedMat=!0,ot.scale.setScalar(.66),ot.position.set(.1,-1.78,0),ot.visible=!1,n.add(ot);let nt=new Yt;nt.position.set(0,-1.45,0);let pt=new Z(new Ft(.06,.06,1,6),this.sharedMat.rope);pt.position.y=-.5;let gt=new Z(new os(.24,.07,6,12),this.sharedMat.wood);return gt.position.y=-1,nt.add(pt,gt),nt.visible=!1,e.add(nt),this.entityGroup.add(e),{root:e,yawPivot:n,yawAngle:.16,skidGroup:S,crankGroup:L,tailRotorHub:rt,bandanaTail:ie,rotorHub:ft,blurMat:v,legL:me,legR:Pe,seatSlot:Ce,seatMat:We,seatHairMat:U,stoneMesh:ot,ropeGroup:nt,ropeLine:pt,ropeHook:gt}}_buildPassengerMesh(t){let e=sr[t]||sr.normal,n=new Yt,i=e.size||1;n.scale.setScalar(i);let r=new Ut({color:e.color,roughness:.72}),a=new Ut({color:e.hair,roughness:.88}),o=new Ut({color:"#ebbd94",roughness:.75}),c=t==="heavy"?.56:.42,l=new Z(new Ft(c*.85,c,1.15,8),r);l.position.y=.85,l.castShadow=!0;let d=new Z(new xe(.45,10,8),o);d.position.y=1.72,d.castShadow=!0;let u=new Z(new xe(.47,10,8,0,Math.PI*2,0,Math.PI*.58),a);u.position.set(-.04,1.78,0);let h=new Z(new Xn(.1,.52,4,6),o);h.position.set(-c-.14,1.15,0);let f=new Z(new Xn(.1,.52,4,6),o);if(f.position.set(c+.14,1.15,0),n.add(l,d,u,h,f),t==="elder"){let m=new Z(new Ft(.06,.06,1.85,6),this.sharedMat.wood);m.position.set(.58,.92,.22),n.add(m)}else if(t==="heavy"){let m=new Z(new Ft(c*.97,c*.97,.2,8),new Ut({color:"#f0c965",roughness:.4}));m.position.y=.75,n.add(m)}return this.entityGroup.add(n),{root:n,armL:h,armR:f}}_buildEnemyMesh(t){let e=new Yt,n=[],i=new Yt;for(let S=0;S<3;S++){let M=new Z(this.sharedGeo.star,this.sharedMat.star);M.userData.sharedGeo=!0,M.userData.sharedMat=!0,i.add(M),n.push(M)}if(i.visible=!1,t.type==="pterodactyl"){let S=new Ut({color:"#8c4c74",roughness:.72,flatShading:!0}),M=new Ut({color:"#b56b96",roughness:.7,side:gn}),C=new Ut({color:"#f0b143",roughness:.5}),E=new Z(new Ue(.65,2.6,6),S);E.rotation.z=-Math.PI*.5,E.castShadow=!0;let y=new Z(new xe(.55,8,8),S);y.position.set(1.35,.35,0);let T=new Z(new Ue(.32,1.5,5),S);T.rotation.z=1.15,T.position.set(.85,.85,0);let k=new Z(new Ue(.32,1.65,5),C);k.rotation.z=-Math.PI*.5,k.position.set(2.35,.22,0);let P=new Yt;P.position.set(0,.25,.45);let D=new Z(new Kt(1.7,.12,2.7),M);D.position.set(-.2,0,1.35),D.castShadow=!0,P.add(D);let B=new Yt;B.position.set(0,.25,-.45);let W=new Z(new Kt(1.7,.12,2.7),M);return W.position.set(-.2,0,-1.35),W.castShadow=!0,B.add(W),i.position.set(0,1.7,0),e.add(E,y,T,k,P,B,i),this.entityGroup.add(e),{root:e,kind:"pterodactyl",wingL:P,wingR:B,stunGroup:i,stunStars:n}}if(t.type==="triceratops"){let S=new Ut({color:"#5d8a49",roughness:.8,flatShading:!0}),M=new Ut({color:"#f5eedc",roughness:.45}),C=new Z(new Ft(.95,1,2.6,8),S);C.rotation.z=Math.PI*.5,C.position.set(-.1,1.2,0),C.castShadow=!0;let E=new Yt;E.position.set(1.45,1.28,0);let y=new Z(new Kt(1.25,.95,1.1),S);y.position.set(.35,-.1,0),y.castShadow=!0;let T=new Z(new Ft(1.1,1,.28,7),S);T.rotation.z=Math.PI*.38,T.position.set(-.22,.42,0),T.castShadow=!0;let k=new Z(new Ue(.14,1.05,6),M);k.rotation.z=-1.25,k.position.set(.9,.35,.34);let P=new Z(new Ue(.14,1.05,6),M);P.rotation.z=-1.25,P.position.set(.9,.35,-.34);let D=new Z(new Ue(.12,.55,6),M);D.rotation.z=-.7,D.position.set(1.05,-.05,0),E.add(y,T,k,P,D);let B=[];for(let[L,$]of[[-.85,.62],[-.85,-.62],[.75,.62],[.75,-.62]]){let K=new Z(new Ft(.24,.22,.95,6),S);K.position.set(L,.48,$),e.add(K),B.push(K)}let W=new Z(new Ue(.45,1.4,6),S);return W.rotation.z=1.25,W.position.set(-1.8,1.05,0),i.position.set(0,2.7,0),e.add(C,E,W,i),this.entityGroup.add(e),{root:e,kind:"triceratops",bodyMat:S,headGroup:E,legs:B,stunGroup:i,stunStars:n}}let r=new Ut({color:"#6f9442",roughness:.75,flatShading:!0}),a=new Ut({color:"#8cb852",roughness:.65}),o=new Ae({color:"#ffffff"}),c=new Ae({color:"#1b110a"}),l=new Z(new Yn(1.9,1),r);l.scale.set(1.3,1.05,1),l.castShadow=!0;let d=new Z(new xe(.85,10,8),a);d.position.set(.6,-.35,1.15);let u=new Z(new xe(.85,10,8),a);u.position.set(.6,-.35,-1.15);let h=new Z(new xe(.36,8,8),o);h.position.set(.55,1.05,.72);let f=new Z(new xe(.18,6,6),c);f.position.set(.82,1.05,.78);let m=new Z(new xe(.36,8,8),o);m.position.set(.55,1.05,-.72);let _=new Z(new xe(.18,6,6),c);_.position.set(.82,1.05,-.78);let p=new Yt,g=new Ae({color:"#ccf7ff",transparent:!0,opacity:.42,side:gn,depthWrite:!1}),x=new Z(new Ft(.7,3.6,Math.max(10,t.range*He),12,1,!0),g);return x.rotation.z=-Math.PI*.5,x.position.set(Math.max(10,t.range*He)*.5+1.8,0,0),p.add(x),p.visible=!1,e.add(l,d,u,h,f,m,_,p),this.entityGroup.add(e),{root:e,kind:"sneeze",cheekL:d,cheekR:u,cheekMat:a,blastGroup:p,blastMat:g}}_buildBoostMesh(t){let e=new Yt,n=t==="health",i=new Ae({color:n?"#ff8fa3":"#ffe866",transparent:!0,opacity:.82}),r=new Z(new os(1.05,.08,8,24),i);if(e.add(r),n){let a=new Ut({color:"#ff3358",emissive:"#b80c2e",emissiveIntensity:.72,roughness:.22,metalness:.12}),o=new Z(new xe(.45,10,8),a);o.position.set(-.31,.24,0);let c=new Z(new xe(.45,10,8),a);c.position.set(.31,.24,0);let l=new Z(new Ue(.68,.92,10),a);l.rotation.z=Math.PI,l.position.set(0,-.22,0),e.add(o,c,l)}else{let a=new Ut({color:"#4dff88",emissive:"#14b848",emissiveIntensity:.78,roughness:.18,metalness:.22}),o=new Z(new as(.68,0),a);o.scale.set(.84,1.24,.84);let c=new Ae({color:"#fff3a8"}),l=new Z(new as(.32,0),c);l.position.set(0,.85,0),e.add(o,l)}return this.entityGroup.add(e),{root:e,halo:r}}_syncChopper(t,e){let n=this.chopperMap.get(t);if(n||(n=this._buildChopperMesh(t.playerIndex),this.chopperMap.set(t,n)),!t.alive){n.root.visible=!1;return}let i=t.invulnTimer>0&&Math.floor(t.invulnTimer*16)%2===0;n.root.visible=!i,n.root.position.set(de(t.x),Ie(t.y),0);let a=(t.facing>=0?-.16:Math.PI+.16)-n.yawAngle;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;n.yawAngle+=a*Math.min(1,e*14),n.yawPivot.rotation.y=n.yawAngle,n.root.rotation.z=-t.tilt,n.rotorHub.rotation.y=t.rotorAngle,n.blurMat.opacity=Ze((t.rotorRpm-.35)*.48,.04,.32),n.tailRotorHub.rotation.z+=(12+t.rotorRpm*28)*e,n.crankGroup.rotation.z=-t.pedalPhase,n.bandanaTail.rotation.z=Math.sin(this.animTime*16+t.rotorAngle)*.25*(.4+t.rotorRpm),n.skidGroup.position.y=t.skidCompress*.14;let o=Math.sin(t.pedalPhase)*.48;if(n.legL.rotation.z=o,n.legR.rotation.z=-o,t.passenger?(n.seatSlot.visible=!0,n.seatMat.color.set(t.passenger.tunicColor||"#e67e22"),n.seatHairMat.color.set(t.passenger.hairColor||"#3d2415")):n.seatSlot.visible=!1,n.stoneMesh.visible=!!t.carryingStone,t.rescueRopeLen>0){let c=Math.max(.45,t.rescueRopeLen*He-1.35);n.ropeGroup.visible=!0,n.ropeGroup.rotation.z=t.tilt,n.ropeLine.scale.y=c,n.ropeLine.position.y=-c*.5,n.ropeHook.position.y=-c}else n.ropeGroup.visible=!1}_syncDynamicEntities(t,e){let n=new Set(t.choppers);for(let[u,h]of this.chopperMap.entries())n.has(u)||(this._disposeGroup(h.root),this.entityGroup.remove(h.root),this.chopperMap.delete(u));for(let u of t.choppers)this._syncChopper(u,e);let i=new Set(t.passengers);for(let[u,h]of this.passengerMap.entries())i.has(u)||(this._disposeGroup(h.root),this.entityGroup.remove(h.root),this.passengerMap.delete(u));for(let u of t.passengers){let h=this.passengerMap.get(u);h||(h=this._buildPassengerMesh(u.type),this.passengerMap.set(u,h));let f=u.state==="aboard"||u.state==="delivered"||u.state==="spawning";if(h.root.visible=!f,!f)if(u.state==="hoisting"){let m=Math.sin(this.animTime*9+u.bobPhase)*.12;h.root.position.set(de(u.x),Ie(u.y)-1.45,.45),h.root.rotation.z=m,h.armL.rotation.z=3,h.armR.rotation.z=-3}else{h.root.rotation.z=0;let m=u.state==="swimming"?Math.sin(this.animTime*5+u.bobPhase)*.25:Math.abs(Math.sin(this.animTime*4.5+u.bobPhase))*.22,_=u.panic?Math.sin(this.animTime*28)*.14:0;h.root.position.set(de(u.x)+_,Ie(u.y)+m,.55);let p=Math.sin(this.animTime*(u.panic?14:6)+u.bobPhase)*.65;h.armL.rotation.z=2.4+p,h.armR.rotation.z=-2.4-p}}let r=new Set(t.enemies);for(let[u,h]of this.enemyMap.entries())r.has(u)||(this._disposeGroup(h.root),this.entityGroup.remove(h.root),this.enemyMap.delete(u));for(let u of t.enemies){let h=this.enemyMap.get(u);if(h||(h=this._buildEnemyMesh(u),this.enemyMap.set(u,h)),h.root.position.set(de(u.x),Ie(u.y),u.type==="sneeze"?-.4:.2),h.kind==="pterodactyl"){h.root.rotation.y=u.dir>=0?0:Math.PI;let f=u.stunTimer>0?.25:Math.sin(u.wingPhase)*.62;h.wingL.rotation.x=f,h.wingR.rotation.x=-f,h.root.rotation.z=u.stunTimer>0?Math.sin(this.animTime*16)*.18:0}else if(h.kind==="triceratops"){h.root.rotation.y=u.dir>=0?0:Math.PI,u.agitated?(h.bodyMat.color.set("#d44d2a"),h.bodyMat.emissive.set("#661100"),h.bodyMat.emissiveIntensity=.4,h.headGroup.rotation.z=-.22):(h.bodyMat.color.set("#5d8a49"),h.bodyMat.emissiveIntensity=0,h.headGroup.rotation.z=0);let f=u.stunTimer>0?0:Math.sin(this.animTime*(u.agitated?18:10))*.45;h.legs[0].rotation.z=f,h.legs[1].rotation.z=-f,h.legs[2].rotation.z=-f,h.legs[3].rotation.z=f}else h.kind==="sneeze"&&(h.root.rotation.y=u.dir>=0?0:Math.PI,u.isInhaling?(h.cheekL.scale.setScalar(1.52),h.cheekR.scale.setScalar(1.52),h.cheekMat.color.set("#e67367")):(h.cheekL.scale.setScalar(1),h.cheekR.scale.setScalar(1),h.cheekMat.color.set("#8cb852")),h.blastGroup.visible=!!u.isSneezing,u.isSneezing&&(h.blastGroup.rotation.x+=e*10,h.blastMat.opacity=.32+Math.sin(this.animTime*24)*.14));if(h.stunGroup&&(h.stunGroup.visible=u.stunTimer>0,u.stunTimer>0))for(let f=0;f<h.stunStars.length;f++){let m=this.animTime*6+f*Math.PI*2/h.stunStars.length;h.stunStars[f].position.set(Math.cos(m)*1.1,0,Math.sin(m)*.8),h.stunStars[f].rotation.y=m}}let a=new Set(t.stones.filter(u=>u.active));for(let[u,h]of this.stoneMap.entries())a.has(u)||(this.entityGroup.remove(h),this.stoneMap.delete(u));for(let u of a){let h=this.stoneMap.get(u);h||(h=new Z(this.sharedGeo.sphereLow,this.sharedMat.stoneMid),h.scale.setScalar(.68),h.castShadow=!0,this.entityGroup.add(h),this.stoneMap.set(u,h)),h.position.set(de(u.x),Ie(u.y),.3),h.rotation.set(u.rotation,u.rotation*.6,0)}let o=new Set(t.fruits.filter(u=>u.active));for(let[u,h]of this.fruitMap.entries())o.has(u)||(this.entityGroup.remove(h),this.fruitMap.delete(u));for(let u of o){let h=this.fruitMap.get(u);h||(h=new Z(this.sharedGeo.sphere1,this.sharedMat.fruit),h.scale.setScalar(.55),h.castShadow=!0,this.entityGroup.add(h),this.fruitMap.set(u,h));let f=u.landed?Math.sin(this.animTime*5+u.bob)*.16:0;h.position.set(de(u.x),Ie(u.y)+f,.45)}let c=new Set((t.boosts||[]).filter(u=>u.active));for(let[u,h]of this.boostMap.entries())c.has(u)||(this._disposeGroup(h.root),this.entityGroup.remove(h.root),this.boostMap.delete(u));for(let u of c){let h=this.boostMap.get(u);h||(h=this._buildBoostMesh(u.type),this.boostMap.set(u,h)),h.root.position.set(de(u.x),Ie(u.y),.65),h.root.rotation.y=this.animTime*2.2+(u.bobPhase||0),h.halo.rotation.x=Math.sin(this.animTime*2.8)*.45,h.halo.rotation.y=this.animTime*1.9;let f=1+Math.sin(this.animTime*6.5+(u.bobPhase||0))*.12;h.root.scale.setScalar(f)}for(let u of this.treeFruitGroups){let h=u.tree.fruits||0;for(let f=0;f<u.fruitMeshes.length;f++)u.fruitMeshes[f].visible=f<h}let l=Math.min(t.particles.length,120);for(;this.particlePool.length<l;){let u=new Ae({color:"#ffffff",transparent:!0,opacity:1}),h=new Z(this.sharedGeo.particle,u);h.userData.sharedGeo=!0,this.entityGroup.add(h),this.particlePool.push(h)}for(let u=0;u<this.particlePool.length;u++){let h=this.particlePool[u];if(u<l){let f=t.particles[u];h.visible=!0,h.position.set(de(f.x),Ie(f.y),.7),h.scale.setScalar(Math.max(.25,f.size*.08)),h.material.color.set(f.color||"#ffffff"),h.material.opacity=Ze(f.life/(f.maxLife||1),0,1)}else h.visible=!1}let d=t.rainDrops||[];if(d.length>0){if(!this.rainLines||this.rainPositions.length!==d.length*6){this.rainLines&&(this.rainLines.geometry.dispose(),this.entityGroup.remove(this.rainLines)),this.rainPositions=new Float32Array(d.length*6);let u=new je;u.setAttribute("position",new kn(this.rainPositions,3)),this.rainLines=new br(u,new Gs({color:"#bfe6ff",transparent:!0,opacity:.55})),this.entityGroup.add(this.rainLines)}this.rainLines.visible=!0;for(let u=0;u<d.length;u++){let h=d[u],f=u*6,m=de(h.x),_=Ie(h.y);this.rainPositions[f]=m,this.rainPositions[f+1]=_,this.rainPositions[f+2]=2,this.rainPositions[f+3]=m-.35,this.rainPositions[f+4]=_-(h.len||12)*He,this.rainPositions[f+5]=2}this.rainLines.geometry.attributes.position.needsUpdate=!0}else this.rainLines&&(this.rainLines.visible=!1)}_updateEnvironment(t,e){if(this.skyMat&&(this.skyMat.uniforms.uFlash.value=t.lightningAlpha||0),this.waterSurfaceMat&&(this.waterSurfaceMat.uniforms.uTime.value=this.animTime),this.waterFrontMat&&(this.waterFrontMat.uniforms.uTime.value=this.animTime),this.waterGroup&&(this.waterGroup.position.y=Ie(t.waterY)),this.waterFrontCrest&&(this.waterFrontCrest.position.y=.06+Math.sin(this.animTime*3.5)*.12),this.waterfallMat&&this.waterfallMist){this.waterfallMat.uniforms.uTime.value=this.animTime;let i=Ie(t.waterY)-this.waterfallGroup.position.y;this.waterfallMist.position.y=i,this.waterfallMist.scale.setScalar(.92+Math.sin(this.animTime*8)*.12)}for(let i of this.clouds)i.position.x+=i.userData.speed*e,i.position.x>this.cloudMaxX&&(i.position.x=this.cloudMinX),i.position.y=i.userData.baseY+Math.sin(this.animTime*.7+i.position.x*.1)*.45;for(let i of this.torchFlames){let r=.85+Math.sin(this.animTime*16+i.userData.phase)*.25;i.scale.set(.9+r*.15,r,.9+r*.15)}for(let i of this.torchLights)i.intensity=4.2+Math.sin(this.animTime*19+i.userData.phase)*1.1;let n=new Set;for(let i of t.choppers)i.alive&&i.passenger&&n.add(i.passenger.toPad);for(let[i,r]of this.padSignMeshes.entries()){let a=n.has(i);r.material.emissiveIntensity=a?.55+Math.sin(this.animTime*8)*.35:0}for(let i of this.geyserGroups){let r=i.source.power||0;i.columnMat.opacity=r*.36,i.column.scale.set(.6+r*.5,.2+r*.8,.6+r*.5);for(let a=0;a<i.puffs.length;a++){let o=i.puffs[a];if(r<=.04){o.material.opacity=0;continue}let c=(this.animTime*1.4+a/i.puffs.length)%1;o.position.set(Math.sin(c*9+a)*.85,c*i.maxH*r,Math.cos(c*7+a)*.55),o.scale.setScalar(.55+c*1.1),o.material.opacity=(1-c)*r*.55}}}_getHudBottomPx(){try{let t=typeof document<"u"?document.querySelector(".hud-bar"):null;if(!t)return 0;let e=t.getBoundingClientRect();return e&&Number.isFinite(e.bottom)?e.bottom:0}catch{return 0}}_drawMinimap(t,e,n,i,r){let a=e.level.worldWidth||960,o=Xh(a,600,n,i,r),c=new Set;for(let x of e.choppers)x.alive&&x.passenger&&c.add(x.passenger.toPad);t.save(),t.fillStyle="rgba(20, 14, 9, 0.74)",t.strokeStyle="#d49546",t.lineWidth=1.5,Zr(t,o.x,o.y,o.w,o.h,6),t.fill(),t.stroke(),t.beginPath(),Zr(t,o.x+1,o.y+1,o.w-2,o.h-2,5),t.clip();let l=Ze(o.y+e.waterY*o.scaleY,o.y,o.y+o.h);l<o.y+o.h&&(t.fillStyle="rgba(42, 186, 204, 0.45)",t.fillRect(o.x,l,o.w,o.y+o.h-l),t.fillStyle="#b8f8ff",t.fillRect(o.x,l,o.w,1.5));let d=.65+.35*Math.sin(this.animTime*8);t.font='900 9px "Trebuchet MS", sans-serif',t.textAlign="center",t.textBaseline="bottom";for(let x of e.level.platforms){let S=o.x+x.x*o.scaleX,M=o.y+x.y*o.scaleY,C=Math.max(4,x.w*o.scaleX),E=Math.max(2.5,x.h*o.scaleY),y=c.has(x.padId);t.fillStyle=y?`rgba(255, 224, 102, ${d})`:"#8f6a40",t.fillRect(S,M,C,E),t.fillStyle=y?"#fff7c2":"#62b846",t.fillRect(S,M,C,1.5),y&&(t.fillStyle="#ffe066",t.fillText(String(x.padId),S+C*.5,Math.max(o.y+9,M-1)))}let u=this.visibleHalfW||52,h=this.visibleHalfH||30,f=o.x+((this.camX-u)/He+nh)*o.scaleX,m=o.x+((this.camX+u)/He+nh)*o.scaleX,_=o.y+(ih-(this.camY+h)/He)*o.scaleY,p=o.y+(ih-(this.camY-h)/He)*o.scaleY;t.strokeStyle="rgba(255, 255, 255, 0.45)",t.lineWidth=1,t.strokeRect(f,_,Math.max(4,m-f),Math.max(4,p-_)),t.fillStyle="#c870ff";for(let x of e.enemies)t.beginPath(),t.arc(o.x+x.x*o.scaleX,o.y+x.y*o.scaleY,1.8,0,Math.PI*2),t.fill();let g=2.4+Math.sin(this.animTime*7)*.45;for(let x of e.passengers){if(x.state!=="waiting"&&x.state!=="entering"&&x.state!=="swimming")continue;let S=x.state==="swimming"||x.panic;t.fillStyle=S?"#ff4d3b":"#55f07c",t.beginPath(),t.arc(o.x+x.x*o.scaleX,o.y+(x.y-8)*o.scaleY,S?g+.5:g,0,Math.PI*2),t.fill()}for(let x of e.choppers){if(!x.alive)continue;let S=o.x+x.x*o.scaleX,M=o.y+x.y*o.scaleY;t.fillStyle="#ffffff",t.beginPath(),t.arc(S,M,3.8,0,Math.PI*2),t.fill(),t.fillStyle=x.playerIndex===0?"#ffae2b":"#34d4ff",t.beginPath(),t.arc(S,M,2.6,0,Math.PI*2),t.fill()}t.restore()}_projectTo2D(t,e,n=0){let i=this.overlayWidth||960,r=this.overlayHeight||600;return this._projVec.set(de(t),Ie(e),n),this._projVec.project(this.camera),{x:(this._projVec.x*.5+.5)*i,y:(-this._projVec.y*.5+.5)*r}}_renderOverlay2D(t){let e=this.ctx2d;if(!e)return;let n=this.overlayWidth||960,i=this.overlayHeight||600;if(e.clearRect(0,0,n,i),t.state==="playing"){let h=this._getHudBottomPx(),f=Math.max(h+18,76),m=Math.max(96,i*.14),_={left:34,right:42,top:f,bottom:m},p=pa(t),g=(t.choppers||[]).find(S=>S.alive)||(t.choppers||[])[0],x=[];e.font='800 11px "Trebuchet MS", sans-serif',e.textAlign="center",e.textBaseline="middle";for(let S of p){let M=S.kind==="destination"?S.y-20+Math.sin(this.animTime*6)*5:S.y,C=this._projectTo2D(S.x,M,.5),E=Wh(C,n,i,_);if(!E.offscreen){S.kind==="destination"&&(e.save(),e.translate(C.x,C.y),e.fillStyle="#ffe066",e.strokeStyle="#3b1e08",e.lineWidth=2.5,e.beginPath(),e.moveTo(0,12),e.lineTo(-10,-2),e.lineTo(-4,-2),e.lineTo(-4,-12),e.lineTo(4,-12),e.lineTo(4,-2),e.lineTo(10,-2),e.closePath(),e.fill(),e.stroke(),e.restore());continue}let y=E.x,T=E.y,k=-Math.sin(E.angle),P=Math.cos(E.angle);for(let ht=0;ht<4&&x.some(Xt=>Math.hypot(Xt.x-y,Xt.y-T)<32);ht++){let at=ht%2===0?1:-1,Mt=(Math.floor(ht/2)+1)*32;y=Ze(E.x+k*Mt*at,_.left,n-_.right),T=Ze(E.y+P*Mt*at,_.top,i-_.bottom)}x.push({x:y,y:T});let D=g?Math.max(1,Math.round(Math.hypot(S.x-g.x,S.y-g.y)/18)):0,B=t.lang==="en"?S.labelEn:S.labelPt,W=S.kind==="destination"?`\u2605 ${B}${D?` \xB7 ${D}m`:""}`:S.kind==="sos"?`${B}${D?` ${D}m`:""}`:`\u25CF ${B}${D?` \xB7 ${D}m`:""}`,L=.86+.14*Math.sin(this.animTime*9),$="#4ad970",K="#0f2614",Y="#16381d";S.kind==="sos"?($="#ff473a",K="#fff5e6",Y="#4f0c07"):S.kind==="destination"?($="#ffd447",K="#291504",Y="#4f2c08"):S.panic&&($="#ff6e40",K="#fff8e6",Y="#4d1909");let ct=y+Math.cos(E.angle)*14,Q=T+Math.sin(E.angle)*14;e.save(),e.globalAlpha=S.kind==="passenger"&&!S.panic?.94:L,e.translate(ct,Q),e.rotate(E.angle),e.fillStyle=$,e.strokeStyle=Y,e.lineWidth=2,e.beginPath(),e.moveTo(8,0),e.lineTo(-5,-6),e.lineTo(-5,6),e.closePath(),e.fill(),e.stroke(),e.restore();let et=Math.ceil(e.measureText(W).width+14),rt=20,it=y-Math.cos(E.angle)*16,yt=T-Math.sin(E.angle)*10,V=Ze(it-et*.5,6,Math.max(6,n-et-6)),st=Ze(yt-rt*.5,Math.max(8,f-10),Math.max(8,i-rt-8));e.save(),e.globalAlpha=S.kind==="passenger"&&!S.panic?.94:L,e.fillStyle=$,e.strokeStyle=Y,e.lineWidth=1.8,Zr(e,V,st,et,rt,10),e.fill(),e.stroke(),e.fillStyle=K,e.fillText(W,V+et*.5,st+rt*.5+.5),e.restore()}this._drawMinimap(e,t,n,i,h)}e.font='800 13px "Trebuchet MS", sans-serif',e.textAlign="center",e.textBaseline="middle";for(let h of t.passengers){if(h.state==="aboard"||h.state==="delivered"||h.state==="spawning")continue;let f=h.state==="swimming"?"SOS!":h.state==="hoisting"?h.shoutText||t.t("shoutHoist"):h.shoutText||`${t.lang==="en"?"PAD":"PARA"} ${h.toPad}!`,m=this._projectTo2D(h.x,h.y-46,.6),_=e.measureText(f).width+18;if(m.x<-_||m.x>n+_)continue;let p=Ze(m.x-_*.5,8,Math.max(8,n-_-22)),g=Ze(m.y-14,56,Math.max(56,i-90));e.save(),e.fillStyle=h.panic?"#ffe4df":"#fff8e6",e.strokeStyle=h.panic?"#d93829":"#3d2410",e.lineWidth=2,Zr(e,p,g,_,24,8),e.fill(),e.stroke(),e.fillStyle=h.panic?"#b31d12":"#2b1808",e.fillText(f,p+_*.5,g+12.5),e.restore()}for(let h of t.choppers){if(!h.alive)continue;if(h.staminaBoostTimer>0){let m=this._projectTo2D(h.x,h.y-36,.6);e.save(),e.fillStyle="#7dff9c",e.strokeStyle="#14331a",e.lineWidth=3,e.font='900 11px "Trebuchet MS", sans-serif',e.strokeText("TURBO",m.x,m.y),e.fillText("TURBO",m.x,m.y),e.restore()}if(h.landed)continue;let f=this._projectTo2D(h.x,h.y+An*.5+14,.5);if(h.vy>35){let m="#55e070";h.vy>ji?m="#ff4d3b":h.vy>Qi&&(m="#ffc845"),e.save(),e.fillStyle=m,e.strokeStyle="#1f1208",e.lineWidth=1.5,e.beginPath(),e.moveTo(f.x,f.y+8),e.lineTo(f.x-8,f.y-1),e.lineTo(f.x+8,f.y-1),e.closePath(),e.fill(),e.stroke(),e.restore()}if(h.stamina<25){let m=this._projectTo2D(h.x,h.y-34,.5);e.save(),e.fillStyle=Math.floor(this.animTime*8)%2===0?"#ff5242":"#ffd54f",e.font='800 12px "Trebuchet MS", sans-serif',e.fillText(t.lang==="en"?"LOW STAMINA!":"SEM F\xD4LEGO!",m.x,m.y),e.restore()}}for(let h of t.floatingTexts){let f=Ze(h.life/(h.maxLife||1),0,1),m=this._projectTo2D(h.x,h.y,1);e.save(),e.globalAlpha=f,e.font='900 16px "Trebuchet MS", sans-serif',e.strokeStyle="#1c0f06",e.lineWidth=4,e.strokeText(h.text,m.x,m.y),e.fillStyle=h.color||"#fff7d6",e.fillText(h.text,m.x,m.y),e.restore()}let r=n-14,a=64,o=Math.max(a+40,i-84),c=o-a,l=Ze((t.level.initialWaterY-t.waterY)/Math.max(1,t.level.initialWaterY-t.level.maxWaterY),0,1);e.save(),e.fillStyle="rgba(18, 12, 8, 0.62)",e.strokeStyle="#a68256",e.lineWidth=1.5,Zr(e,r,a,7,c,3),e.fill(),e.stroke();let d=Math.max(6,c*l);e.fillStyle=l>.72?"#ff6248":"#34e0f2",e.fillRect(r+1.5,o-d,4,d);let u=o-d;e.fillStyle="#e8ffff",e.beginPath(),e.moveTo(r-5,u),e.lineTo(r,u-4),e.lineTo(r,u+4),e.closePath(),e.fill(),e.restore()}render(t,e=1/60){if(!this.supported)return;let n=this.canvas3d&&this.canvas3d.parentElement;n&&(n.clientWidth!==this._lastW||n.clientHeight!==this._lastH)&&this.resize(),this.animTime+=e,`${t.level.id}:${t.level.biome}`!==this.currentLevelKey&&this._rebuildLevel(t.level);let r=t.choppers.filter(k=>k.alive),a,o,c=0;if(r.length>=2)a=de((r[0].x+r[1].x)*.5),o=Ie((r[0].y+r[1].y)*.5),c=(r[0].vx+r[1].vx)*.5;else if(r.length===1)a=de(r[0].x),o=Ie(r[0].y),c=r[0].vx;else{let k=t.choppers[0];a=de(k?k.x:(t.cameraX||0)+960*.5),o=k?Ie(k.y):0}let l=t.level.worldWidth||960,d=de(0)-1.5,u=de(l)+1.5,h=(u-d)*.5,f=(d+u)*.5,m=this.visibleHalfW||52,_=this.visibleHalfH||30,p=m<h-.5,g=Ze(c*.015,-3,3),x=p?Ze(a+g,d+m,u-m):f+Ze((a-f)*.04,-1.5,1.5),S=-30.2,M=30.2,E=_<30.2-.5,y=E?Ze(o,S+_,M-_):Ze(o*.05,-1.2,1.2),T=Math.min(1,e*(p||E?7:5));this.camX+=(x-this.camX)*T,this.camY+=(y-this.camY)*T,this.camera.position.set(this.camX,this.camY,this.camZ||82),this.camera.lookAt(this.camX,this.camY,0),this.camera.updateMatrixWorld(),this.sunDir&&(this.sunDir.position.x=this.camX+28,this.sunDir.target.position.x=this.camX,this.sunDir.target.updateMatrixWorld()),this._updateEnvironment(t,e),this._syncDynamicEntities(t,e),this.renderer.render(this.scene,this.camera),this._renderOverlay2D(t)}dispose(){this.supported&&(this._disposeGroup(this.levelGroup),this._disposeGroup(this.entityGroup),this.renderer.dispose())}};function Wy(s,t){s.add(t)}var Gd="Xlhoube/Hug",Xy=`https://api.github.com/repos/${Gd}/releases/latest`,Yy=`https://github.com/${Gd}/releases/latest`,qy=new Set(["github.com","objects.githubusercontent.com","release-assets.githubusercontent.com"]);function Od(s){let e=String(s||"").trim().replace(/^v/i,"").split(".").map(n=>parseInt(n,10));return[e[0]||0,e[1]||0,e[2]||0]}function $y(s,t){let e=Od(s),n=Od(t);for(let i=0;i<3;i++){if(e[i]>n[i])return!0;if(e[i]<n[i])return!1}return!1}function sh(s){if(!s||typeof s!="string")return!1;try{let t=new URL(s);if(t.protocol!=="https:")return!1;let e=t.hostname.toLowerCase();return qy.has(e)||e.endsWith(".githubusercontent.com")}catch{return!1}}function Zy(s){if(typeof s!="string")return"";let t=s.trim().toLowerCase();return t.startsWith("sha256:")?t.slice(7):/^[0-9a-f]{64}$/.test(t)?t:""}async function zd(s,t=typeof fetch=="function"?fetch:null){if(!t)return{status:"unavailable",currentVersion:s};try{let e=await t(Xy,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});if(!e.ok)return e.status===404?{status:"private_or_not_found",currentVersion:s,httpStatus:404}:e.status===403?{status:"rate_limited",currentVersion:s,httpStatus:403}:{status:"error",currentVersion:s,httpStatus:e.status};let n=await e.json(),i=n.tag_name||"",r=Array.isArray(n.assets)?n.assets.find(u=>typeof u.name=="string"&&u.name.toLowerCase().endsWith(".apk")):null,a=r&&sh(r.browser_download_url)?r.browser_download_url:null,o=sh(n.html_url)?n.html_url:Yy,c=a||o,l=r?Zy(r.digest):"";return{status:$y(i,s)?"update_available":"up_to_date",currentVersion:s,latestVersion:i.replace(/^v/i,""),downloadUrl:c,isDirectApk:!!a,releaseUrl:o,sha256:l,releaseNotes:typeof n.body=="string"?n.body:""}}catch{return{status:"offline",currentVersion:s}}}function Vd(){return typeof window>"u"?null:window.Capacitor?.Plugins?.AppUpdater||null}async function Hd(s){let t=Vd();if(!t||typeof t.getInstalledVersion!="function")return s;try{let e=await t.getInstalledVersion();if(e&&typeof e.versionName=="string"&&e.versionName.trim())return e.versionName.trim()}catch{}return s}async function Wd(s,t){if(!s||!sh(s.downloadUrl))throw new Error("Untrusted download URL");let e=Vd();if(e&&typeof e.downloadAndInstall=="function"&&s.isDirectApk!==!1){let n=null;typeof t=="function"&&typeof e.addListener=="function"&&(n=await e.addListener("downloadProgress",i=>{t(i)}));try{return await e.downloadAndInstall({url:s.downloadUrl,sha256:s.sha256||""})}finally{if(n&&typeof n.remove=="function")try{await n.remove()}catch{}}}return typeof window<"u"&&typeof window.open=="function"?(window.open(s.downloadUrl,"_blank","noopener,noreferrer"),{status:"opened_browser"}):{status:"unavailable"}}var Xd="0000ffe0-0000-1000-8000-00805f9b34fb",Jy="0000ffe1-0000-1000-8000-00805f9b34fb";function Ky(s){let t=0;return s&&s.up&&(t|=1),s&&s.down&&(t|=2),s&&s.left&&(t|=4),s&&s.right&&(t|=8),s&&s.action&&(t|=16),t}function Ks(s){let t=Number(s)||0;return{up:!!(t&1),down:!!(t&2),left:!!(t&4),right:!!(t&8),action:!!(t&16)}}function Qy(s){if(typeof TextEncoder<"u"&&typeof btoa=="function"){let t=new TextEncoder().encode(s),e="";for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e)}return Buffer.from(s,"utf8").toString("base64")}function jy(s){if(typeof TextDecoder<"u"&&typeof atob=="function"){let t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new TextDecoder().decode(e)}return Buffer.from(s,"base64").toString("utf8")}function Yd(s){if(!s||s.type!=="offer"&&s.type!=="answer"||typeof s.sdp!="string")throw new Error("Invalid signal descriptor");if(s.sdp.length>65536)throw new Error("Signal payload too large");return Qy(JSON.stringify({t:s.type,s:s.sdp}))}function qd(s){let t=String(s||"").trim();if(!t)throw new Error("Empty signal code");if(t.length>98304)throw new Error("Signal code too large");let e=jy(t),n=JSON.parse(e);if(!n||n.t!=="offer"&&n.t!=="answer"||typeof n.s!="string"||n.s.length===0||n.s.length>65536)throw new Error("Invalid signal payload");return{type:n.t,sdp:n.s}}function tx(s){return{type:"state",levelId:s.level.id,state:s.state,waterY:Math.round(s.waterY*10)/10,score:s.score,combo:s.combo,cameraX:Math.round((s.cameraX||0)*10)/10,choppers:s.choppers.map(t=>({x:Math.round(t.x*10)/10,y:Math.round(t.y*10)/10,vx:Math.round(t.vx),vy:Math.round(t.vy),f:t.facing,t:Math.round(t.tilt*100)/100,r:Math.round(t.rotorAngle*10)/10,rpm:Math.round(t.rotorRpm*100)/100,p:Math.round(t.pedalPhase*10)/10,h:t.hull,st:Math.round(t.stamina),a:t.alive?1:0,l:t.landed?1:0,cs:t.carryingStone?1:0,rp:Math.round(t.rescueRopeLen),sb:t.staminaBoostTimer>0?1:0})),passengers:s.passengers.map(t=>({x:Math.round(t.x),y:Math.round(t.y),s:t.state,pn:t.panic?1:0})),boosts:(s.boosts||[]).filter(t=>t.active).map(t=>({x:Math.round(t.x),y:Math.round(t.y),t:t.type}))}}function $d(s,t){if(!(!t||t.type!=="state")){if(s.level.id!==t.levelId&&t.state==="playing"&&s.startGame(t.levelId,2),s.waterY=t.waterY,s.score=t.score,s.combo=t.combo,s.cameraX=t.cameraX||0,Array.isArray(t.choppers))for(let e=0;e<t.choppers.length&&e<s.choppers.length;e++){let n=t.choppers[e],i=s.choppers[e];i.x=n.x,i.y=n.y,i.vx=n.vx,i.vy=n.vy,i.facing=n.f,i.tilt=n.t,i.rotorAngle=n.r,i.rotorRpm=n.rpm,i.pedalPhase=n.p,i.hull=n.h,i.stamina=n.st,i.alive=!!n.a,i.landed=!!n.l,i.carryingStone=!!n.cs,i.rescueRopeLen=n.rp,n.sb!==void 0&&(i.staminaBoostTimer=n.sb?1:0)}if(Array.isArray(t.passengers))for(let e=0;e<t.passengers.length&&e<s.passengers.length;e++){let n=t.passengers[e],i=s.passengers[e];i.x=n.x,i.y=n.y,i.state=n.s,i.panic=!!n.pn}Array.isArray(t.boosts)&&Array.isArray(s.boosts)&&(s.boosts=t.boosts.map(e=>({x:e.x,y:e.y,baseY:e.y,type:e.t,r:14,active:!0,bobPhase:0,life:28,permanent:!0})))}}var pl=class{constructor(t={}){this.onStatus=t.onStatus||(()=>{}),this.onRemoteInput=t.onRemoteInput||(()=>{}),this.onStateSnapshot=t.onStateSnapshot||(()=>{}),this.role="none",this.transport="none",this.connected=!1,this.remoteInput=Ks(0),this.pc=null,this.dc=null,this.btDevice=null,this.btChar=null}_setStatus(t){this.onStatus(t,this.connected,this.role,this.transport)}_waitIceGathering(t,e=2500){return new Promise(n=>{if(t.iceGatheringState==="complete"){n();return}let i=setTimeout(n,e),r=()=>{t.iceGatheringState==="complete"&&(clearTimeout(i),t.removeEventListener("icegatheringstatechange",r),n())};t.addEventListener("icegatheringstatechange",r)})}_wireDataChannel(t){this.dc=t,t.onopen=()=>{this.connected=!0,this._setStatus(this.role==="host"?"Ligado (Anfitri\xE3o J1)":"Ligado (Convidado J2)")},t.onclose=()=>{this.connected=!1,this.remoteInput=Ks(0),this._setStatus("Desligado")},t.onmessage=e=>{try{let n=JSON.parse(e.data);n.type==="input"?(this.remoteInput=Ks(n.m),this.onRemoteInput(this.remoteInput)):n.type==="state"&&this.onStateSnapshot(n)}catch{}}}async createLanHostOffer(){if(typeof RTCPeerConnection>"u")throw new Error("WebRTC n\xE3o suportado neste navegador.");this.disconnect(),this.role="host",this.transport="lan",this.pc=new RTCPeerConnection({iceServers:[]});let t=this.pc.createDataChannel("ugh-coop",{ordered:!1,maxRetransmits:0});this._wireDataChannel(t);let e=await this.pc.createOffer();return await this.pc.setLocalDescription(e),await this._waitIceGathering(this.pc),this._setStatus("A aguardar resposta do Jogador 2..."),Yd(this.pc.localDescription)}async acceptLanHostAnswer(t){if(!this.pc||this.role!=="host")throw new Error("Cria primeiro uma sala como Anfitri\xE3o.");let e=qd(t);await this.pc.setRemoteDescription(e)}async joinLanAsGuest(t){if(typeof RTCPeerConnection>"u")throw new Error("WebRTC n\xE3o suportado neste navegador.");this.disconnect(),this.role="guest",this.transport="lan",this.pc=new RTCPeerConnection({iceServers:[]}),this.pc.ondatachannel=i=>this._wireDataChannel(i.channel);let e=qd(t);await this.pc.setRemoteDescription(e);let n=await this.pc.createAnswer();return await this.pc.setLocalDescription(n),await this._waitIceGathering(this.pc),this._setStatus("Envia o c\xF3digo de resposta ao Anfitri\xE3o..."),Yd(this.pc.localDescription)}async connectBluetooth(t="guest"){if(typeof navigator>"u"||!navigator.bluetooth)throw new Error("Bluetooth Web n\xE3o dispon\xEDvel neste dispositivo. Usa a liga\xE7\xE3o na Mesma Rede (Wi-Fi).");this.disconnect(),this.role=t,this.transport="bluetooth",this._setStatus("A procurar dispositivos Bluetooth...");let e=await navigator.bluetooth.requestDevice({acceptAllDevices:!0,optionalServices:[Xd]});this.btDevice=e,e.addEventListener("gattserverdisconnected",()=>{this.connected=!1,this.remoteInput=Ks(0),this._setStatus("Bluetooth desligado")});let r=await(await(await e.gatt.connect()).getPrimaryService(Xd)).getCharacteristic(Jy);this.btChar=r,r.properties.notify&&(await r.startNotifications(),r.addEventListener("characteristicvaluechanged",a=>{let o=a.target.value;o&&o.byteLength>=1&&(this.remoteInput=Ks(o.getUint8(0)),this.onRemoteInput(this.remoteInput))})),this.connected=!0,this._setStatus(`Bluetooth ligado (${e.name||"UGH! Peer"})`)}sendInput(t){if(!this.connected)return;let e=Ky(t);if(this.transport==="lan"&&this.dc&&this.dc.readyState==="open")try{this.dc.send(JSON.stringify({type:"input",m:e}))}catch{}else if(this.transport==="bluetooth"&&this.btChar)try{let n=new Uint8Array([e]);this.btChar.writeValueWithoutResponse?this.btChar.writeValueWithoutResponse(n).catch(()=>{}):this.btChar.writeValue&&this.btChar.writeValue(n).catch(()=>{})}catch{}}sendState(t){if(!(!this.connected||this.role!=="host")&&this.transport==="lan"&&this.dc&&this.dc.readyState==="open")try{this.dc.send(JSON.stringify(tx(t)))}catch{}}disconnect(){if(this.connected=!1,this.role="none",this.transport="none",this.remoteInput=Ks(0),this.dc){try{this.dc.close()}catch{}this.dc=null}if(this.pc){try{this.pc.close()}catch{}this.pc=null}if(this.btDevice&&this.btDevice.gatt&&this.btDevice.gatt.connected)try{this.btDevice.gatt.disconnect()}catch{}this.btDevice=null,this.btChar=null,this._setStatus("Desligado")}};var ch=document.getElementById("game-canvas-3d"),Qr=document.getElementById("game-canvas"),Zd=Qr?Qr.parentElement:null,ms=new fl(ch,Qr),_l=new ma(Qr),bt=new oa,A={hudBar:document.querySelector(".hud-bar"),hudLevelLabel:document.getElementById("hud-level-label"),hudLevelVal:document.getElementById("hud-level-val"),hudRescuedLabel:document.getElementById("hud-rescued-label"),hudRescuedVal:document.getElementById("hud-rescued-val"),hudScoreLabel:document.getElementById("hud-score-label"),hudScoreVal:document.getElementById("hud-score-val"),hudComboBadge:document.getElementById("hud-combo-badge"),hudHullLabel:document.getElementById("hud-hull-label"),hudHullHearts:document.getElementById("hud-hull-hearts"),hudStaminaLabel:document.getElementById("hud-stamina-label"),hudStaminaFill:document.getElementById("hud-stamina-fill"),hudFloodLabel:document.getElementById("hud-flood-label"),hudFloodFill:document.getElementById("hud-flood-fill"),uiHudMenuLbl:document.getElementById("ui-hud-menu-lbl"),btnPause:document.getElementById("btn-pause"),crtOverlay:document.getElementById("crt-overlay"),levelBanner:document.getElementById("level-banner"),overlayTitle:document.getElementById("overlay-title"),overlayMenu:document.getElementById("overlay-menu"),overlayComplete:document.getElementById("overlay-complete"),overlayGameover:document.getElementById("overlay-gameover"),uiGameTitle:document.getElementById("ui-game-title"),uiSubtitle:document.getElementById("ui-subtitle"),uiTagline:document.getElementById("ui-tagline"),btnPlay:document.getElementById("btn-play"),btnOpenMenu:document.getElementById("btn-open-menu"),uiMenuTitle:document.getElementById("ui-menu-title"),btnMenuClose:document.getElementById("btn-menu-close"),tabBtnOptions:document.getElementById("tab-btn-options"),tabBtnLevels:document.getElementById("tab-btn-levels"),tabBtnCoop:document.getElementById("tab-btn-coop"),tabBtnHelp:document.getElementById("tab-btn-help"),tabPanelOptions:document.getElementById("tab-panel-options"),tabPanelLevels:document.getElementById("tab-panel-levels"),tabPanelCoop:document.getElementById("tab-panel-coop"),tabPanelHelp:document.getElementById("tab-panel-help"),coopStatusBadge:document.getElementById("coop-status-badge"),btnLanHost:document.getElementById("btn-lan-host"),btnLanJoin:document.getElementById("btn-lan-join"),btnLanAccept:document.getElementById("btn-lan-accept"),btnCoopCopy:document.getElementById("btn-coop-copy"),coopSignalOut:document.getElementById("coop-signal-out"),coopSignalIn:document.getElementById("coop-signal-in"),btnBtConnect:document.getElementById("btn-bt-connect"),btnCoopDisconnect:document.getElementById("btn-coop-disconnect"),menuGameActions:document.getElementById("menu-game-actions"),btnResume:document.getElementById("btn-resume"),btnPauseRestart:document.getElementById("btn-pause-restart"),btnPauseMenu:document.getElementById("btn-pause-menu"),btnMode1p:document.getElementById("btn-mode-1p"),btnMode2p:document.getElementById("btn-mode-2p"),uiVolumeLabel:document.getElementById("ui-volume-label"),volumeSlider:document.getElementById("volume-slider"),volumeVal:document.getElementById("volume-val"),btnMusic:document.getElementById("btn-music"),btnSfx:document.getElementById("btn-sfx"),btnGfx:document.getElementById("btn-gfx"),btnFullscreen:document.getElementById("btn-fullscreen"),btnCrt:document.getElementById("btn-crt"),btnTouchToggle:document.getElementById("btn-touch-toggle"),btnLang:document.getElementById("btn-lang"),btnReplayIntro:document.getElementById("btn-replay-intro"),btnUpdateCheck:document.getElementById("btn-update-check"),overlayIntro:document.getElementById("overlay-intro"),introVideo:document.getElementById("intro-video"),introFallback:document.getElementById("intro-fallback"),introFallbackBros:document.getElementById("intro-fallback-bros"),introFallbackUgh:document.getElementById("intro-fallback-ugh"),introStagePill:document.getElementById("intro-stage-pill"),uiIntroTapHint:document.getElementById("ui-intro-tap-hint"),overlayUpdate:document.getElementById("overlay-update"),btnUpdateClose:document.getElementById("btn-update-close"),uiUpdateTitle:document.getElementById("ui-update-title"),uiUpdateVersions:document.getElementById("ui-update-versions"),uiUpdateStatus:document.getElementById("ui-update-status"),updateProgressWrap:document.getElementById("update-progress-wrap"),updateProgressFill:document.getElementById("update-progress-fill"),updateProgressPct:document.getElementById("update-progress-pct"),btnUpdateInstall:document.getElementById("btn-update-install"),btnUpdateLater:document.getElementById("btn-update-later"),uiLockedHint:document.getElementById("ui-locked-hint"),levelsGrid:document.getElementById("levels-grid"),passwordForm:document.getElementById("password-form"),passwordInput:document.getElementById("password-input"),btnPasswordGo:document.getElementById("btn-password-go"),passwordFeedback:document.getElementById("password-feedback"),uiP1Label:document.getElementById("ui-p1-label"),uiP1Keys:document.getElementById("ui-p1-keys"),uiP2Label:document.getElementById("ui-p2-label"),uiP2Keys:document.getElementById("ui-p2-keys"),uiPauseHint:document.getElementById("ui-pause-hint"),uiRule1:document.getElementById("ui-rule-1"),uiRule2:document.getElementById("ui-rule-2"),uiRule3:document.getElementById("ui-rule-3"),uiRule4:document.getElementById("ui-rule-4"),uiCompleteTitle:document.getElementById("ui-complete-title"),uiCompleteSub:document.getElementById("ui-complete-sub"),uiStarsDisplay:document.getElementById("ui-stars-display"),statRescuesLbl:document.getElementById("stat-rescues-lbl"),statRescuesVal:document.getElementById("stat-rescues-val"),statTimeLbl:document.getElementById("stat-time-lbl"),statTimeVal:document.getElementById("stat-time-val"),statHullLbl:document.getElementById("stat-hull-lbl"),statHullVal:document.getElementById("stat-hull-val"),statTotalLbl:document.getElementById("stat-total-lbl"),statTotalVal:document.getElementById("stat-total-val"),nextPasswordBox:document.getElementById("next-password-box"),uiNextPwdLbl:document.getElementById("ui-next-pwd-lbl"),uiNextPwdVal:document.getElementById("ui-next-pwd-val"),btnNextLevel:document.getElementById("btn-next-level"),btnCompleteReplay:document.getElementById("btn-complete-replay"),btnCompleteMenu:document.getElementById("btn-complete-menu"),uiGameoverTitle:document.getElementById("ui-gameover-title"),uiGameoverReason:document.getElementById("ui-gameover-reason"),uiGoScoreLbl:document.getElementById("ui-go-score-lbl"),uiGoScoreVal:document.getElementById("ui-go-score-val"),btnRetry:document.getElementById("btn-retry"),btnGoMenu:document.getElementById("btn-go-menu"),touchControls:document.getElementById("touch-controls"),touchDpad:document.getElementById("touch-dpad"),touchLeft:document.getElementById("touch-left"),touchRight:document.getElementById("touch-right"),touchUp:document.getElementById("touch-up"),touchAction:document.getElementById("touch-action")},Ai=1,Jr=!1,fs=ms.supported?"3d":"2d",Ln=!1,Be=!1,ex="options",ps="ontouchstart"in window||navigator.maxTouchPoints>0||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),Kr=0,ke=new Set,cn={left:!1,right:!1,up:!1,action:!1},q=null;q=new fa({audio:bt,lang:"pt",onStateChange:()=>{q&&ef()}});function js(s,t=5.5){A.levelBanner.textContent=s,A.levelBanner.classList.remove("hidden"),Kr=t}function Qd(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function Ci(){A.btnMusic.textContent=bt.musicEnabled?q.t("musicOn"):q.t("musicOff"),A.btnMusic.classList.toggle("active-toggle",bt.musicEnabled),A.btnMusic.classList.toggle("muted",!bt.musicEnabled),A.btnSfx.textContent=bt.sfxEnabled?q.t("sfxOn"):q.t("sfxOff"),A.btnSfx.classList.toggle("active-toggle",bt.sfxEnabled),A.btnSfx.classList.toggle("muted",!bt.sfxEnabled);let s=fs==="2d";A.btnGfx.textContent=s?q.t("gfx2dFull"):q.t("gfx3dFull"),A.btnGfx.classList.toggle("active-toggle",!s),A.btnGfx.disabled=!ms.supported;let t=Qd();A.btnFullscreen.textContent=t?q.t("fullscreenOn"):q.t("fullscreenOff"),A.btnFullscreen.classList.toggle("active-toggle",t),A.btnCrt.textContent=Jr?q.t("crtOn"):q.t("crtOff"),A.btnCrt.classList.toggle("active-toggle",Jr),A.btnTouchToggle.textContent=ps?q.t("touchOn"):q.t("touchOff"),A.btnTouchToggle.classList.toggle("active-toggle",ps),A.btnLang.textContent=`${q.t("langLabel")}: ${q.lang.toUpperCase()}`}function ea(s){ex=s;let t=s==="options",e=s==="levels",n=s==="coop",i=s==="help";A.tabBtnOptions.classList.toggle("active",t),A.tabBtnLevels.classList.toggle("active",e),A.tabBtnCoop&&A.tabBtnCoop.classList.toggle("active",n),A.tabBtnHelp.classList.toggle("active",i),A.tabBtnOptions.setAttribute("aria-selected",String(t)),A.tabBtnLevels.setAttribute("aria-selected",String(e)),A.tabBtnCoop&&A.tabBtnCoop.setAttribute("aria-selected",String(n)),A.tabBtnHelp.setAttribute("aria-selected",String(i)),A.tabPanelOptions.classList.toggle("hidden",!t),A.tabPanelLevels.classList.toggle("hidden",!e),A.tabPanelCoop&&A.tabPanelCoop.classList.toggle("hidden",!n),A.tabPanelHelp.classList.toggle("hidden",!i),e&&uh()}function vl(s="options"){q.state==="playing"&&q.togglePause(),Ln=!0,ea(s),A.passwordFeedback.textContent="",A.overlayMenu.classList.remove("hidden"),jd(),Ci(),Ri()}function Sl(){Ln=!1,A.overlayMenu.classList.add("hidden"),q.state==="paused"&&q.togglePause(),Ri()}function jd(){let s=q.state==="paused"||q.state==="playing";A.menuGameActions.classList.toggle("hidden",!s)}function tf(){A.hudLevelLabel.textContent=q.t("levelLabel"),A.hudRescuedLabel.textContent=q.t("rescuedLabel"),A.hudScoreLabel.textContent=q.t("scoreLabel"),A.hudHullLabel.textContent=q.t("hullLabel"),A.hudStaminaLabel.textContent=q.t("staminaLabel"),A.hudFloodLabel.textContent=q.t("floodLabel"),A.uiHudMenuLbl.textContent=q.t("menuBtnShort"),A.uiGameTitle.textContent=q.t("gameTitle"),A.uiSubtitle.textContent=q.t("subtitle"),A.uiTagline.textContent=q.t("tagline"),A.uiIntroTapHint&&(A.uiIntroTapHint.textContent=q.t("introTapHint")),A.btnPlay.textContent=q.t("startGame"),A.btnOpenMenu.textContent=q.t("menuTitle"),A.uiMenuTitle.textContent=q.t("menuTitle"),A.tabBtnOptions.textContent=q.t("tabOptions"),A.tabBtnLevels.textContent=q.t("levelsBtn"),A.tabBtnHelp.textContent=q.t("howToPlayBtn"),A.btnMode1p.textContent=q.t("playSolo"),A.btnMode2p.textContent=q.t("playCoop"),A.uiVolumeLabel.textContent=q.t("volumeLabel"),A.btnResume.textContent=q.t("resumeBtn"),A.btnPauseRestart.textContent=q.t("restartBtn"),A.btnPauseMenu.textContent=q.t("menuBtn"),A.uiLockedHint.textContent=q.t("lockedHint"),A.passwordInput.placeholder=q.t("passwordPlaceholder"),A.btnPasswordGo.textContent=q.t("passwordGo"),A.uiP1Label.textContent=q.t("p1Label"),A.uiP1Keys.textContent=q.t("p1Keys"),A.uiP2Label.textContent=q.t("p2Label"),A.uiP2Keys.textContent=q.t("p2Keys"),A.uiPauseHint.textContent=q.t("pauseKeyHint"),A.uiRule1.textContent=q.t("rule1"),A.uiRule2.textContent=q.t("rule2"),A.uiRule3.textContent=q.t("rule3"),A.uiRule4.textContent=q.t("rule4"),A.statRescuesLbl.textContent=q.t("statRescues"),A.statTimeLbl.textContent=q.t("statTime"),A.statHullLbl.textContent=q.t("statHull"),A.statTotalLbl.textContent=q.t("statTotal"),A.uiNextPwdLbl.textContent=q.t("nextPasswordLabel"),A.btnNextLevel.textContent=q.t("nextLevelBtn"),A.btnCompleteReplay.textContent=q.t("restartBtn"),A.btnCompleteMenu.textContent=q.t("menuBtn"),A.uiGameoverTitle.textContent=q.t("gameOverTitle"),A.uiGoScoreLbl.textContent=q.t("scoreLabel"),A.btnRetry.textContent=q.t("restartBtn"),A.btnGoMenu.textContent=q.t("menuBtn"),document.documentElement.lang=q.lang,document.querySelector('[data-touch="left"]').textContent=q.t("touchLeft"),document.querySelector('[data-touch="right"]').textContent=q.t("touchRight"),document.querySelector('[data-touch="up"]').textContent=q.t("touchUp"),document.querySelector('[data-touch="action"]').textContent=q.t("touchAction"),Ci(),uh(),dh(),Ri()}function uh(){A.levelsGrid.innerHTML="";for(let s of Cn){let t=!!s.isSpecial||s.id<=q.progress.unlockedLevel,e=q.progress.stars[s.id]||0,n=document.createElement("button");n.type="button",n.className="level-card",n.disabled=!t;let i=q.lang==="en"?s.nameEn:s.namePt,r=t?"\u2605".repeat(e)+"\u2606".repeat(3-e):"\u{1F512}",a=document.createElement("span");a.className="level-card-num",a.textContent=`${q.t("levelLabel")} ${s.id}`;let o=document.createElement("span");o.className="level-card-name",o.textContent=i;let c=document.createElement("span");c.className="level-card-stars",c.textContent=r,n.append(a,o,c),n.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),Ln=!1,A.overlayMenu.classList.add("hidden"),fh(s.id)}),A.levelsGrid.appendChild(n)}}function Ri(){let s=!!(A.overlayUpdate&&!A.overlayUpdate.classList.contains("hidden")),t=!!(ps&&q&&q.state==="playing"&&!Be&&!Ln&&!s);A.touchControls&&A.touchControls.classList.toggle("hidden",!t),!t&&(cn.left||cn.right||cn.up||cn.action)&&yh(),A.hudBar&&A.hudBar.classList.toggle("hidden",!!Be)}function ef(){A.overlayTitle.classList.toggle("hidden",q.state!=="title"),A.overlayGameover.classList.toggle("hidden",q.state!=="game_over");let s=q.state==="level_complete"||q.state==="campaign_victory";if(A.overlayComplete.classList.toggle("hidden",!s),q.state==="paused"?(Ln=!0,A.overlayMenu.classList.remove("hidden")):Ln||A.overlayMenu.classList.add("hidden"),jd(),s){let t=q.lastStats,e=q.state==="campaign_victory";A.uiCompleteTitle.textContent=e?q.t("campaignVictoryTitle"):q.t("levelCompleteTitle"),A.uiCompleteSub.textContent=q.t("campaignVictorySub"),A.uiCompleteSub.classList.toggle("hidden",!e),A.uiStarsDisplay.textContent="\u2605".repeat(t.stars)+"\u2606".repeat(3-t.stars),A.statRescuesVal.textContent=String(t.rescuesScore),A.statTimeVal.textContent=String(t.timeBonus),A.statHullVal.textContent=String(t.hullBonus),A.statTotalVal.textContent=String(t.totalLevelScore),A.nextPasswordBox.classList.toggle("hidden",!t.nextPassword),A.uiNextPwdVal.textContent=t.nextPassword,A.btnNextLevel.classList.toggle("hidden",e)}q.state==="game_over"&&(A.uiGameoverReason.textContent=q.t(q.gameOverReason||"reasonCrash"),A.uiGoScoreVal.textContent=String(q.score)),q.state!=="playing"&&(A.levelBanner.classList.add("hidden"),A.touchUp.classList.remove("hint-pulse")),uh(),dh(),Ri()}function dh(){let s=q.level,t=q.lang==="en"?s.nameEn:s.namePt;A.hudLevelVal.textContent=`${s.id} \u2014 ${t}`;let e=q.passengers.length,n=q.getDeliveredCount();A.hudRescuedVal.textContent=`${n} / ${e}`,A.hudScoreVal.textContent=String(q.score),q.combo>1?(A.hudComboBadge.textContent=`x${q.combo}`,A.hudComboBadge.classList.remove("hidden")):A.hudComboBadge.classList.add("hidden");let i=q.choppers[0],r=q.choppers[1];if(i){let c="\u2665".repeat(i.hull)+"\u2661".repeat(Math.max(0,Nn-i.hull));if(r){let u="\u2665".repeat(r.hull)+"\u2661".repeat(Math.max(0,Nn-r.hull));A.hudHullHearts.textContent=`${c} | ${u}`}else A.hudHullHearts.textContent=c;let l=r&&r.alive?Math.min(i.stamina,r.stamina):i.stamina,d=i&&i.staminaBoostTimer>0||r&&r.alive&&r.staminaBoostTimer>0;A.hudStaminaFill.style.width=`${Math.max(0,Math.min(100,l))}%`,A.hudStaminaFill.classList.toggle("turbo",!!d)}let a=Math.max(0,Math.min(100,q.getFloodRatio()*100));A.hudFloodFill.style.width=`${a.toFixed(1)}%`;let o=q.state==="playing"&&q.levelTime<6&&!!(i&&i.landed);A.touchUp.classList.toggle("hint-pulse",o)}function fh(s){q.startGame(s,Ai);let t=q.lang==="en"?q.level.tipEn:q.level.tipPt;js(`${q.t("levelLabel")} ${q.level.id}: ${t}`,6)}function nf(){let s=fs==="2d";Zd&&Zd.classList.toggle("pixel-mode",s),Ci(),s?_l.resize():ms.resize()}function ph(s){ps=!!s,Ri(),Ci()}A.btnPlay.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),fh(1)});A.btnOpenMenu.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),vl("options")});A.btnPause.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),Ln?Sl():vl("options")});A.btnMenuClose.addEventListener("click",()=>{bt.playUiClick(),Sl()});A.tabBtnOptions.addEventListener("click",()=>{bt.playUiClick(),ea("options")});A.tabBtnLevels.addEventListener("click",()=>{bt.playUiClick(),ea("levels")});A.tabBtnHelp.addEventListener("click",()=>{bt.playUiClick(),ea("help")});A.tabBtnCoop&&A.tabBtnCoop.addEventListener("click",()=>{bt.playUiClick(),ea("coop")});var yn=new pl({onStatus:(s,t,e)=>{A.coopStatusBadge&&(A.coopStatusBadge.textContent=`Estado: ${s}`),t&&(Ai=2,A.btnMode2p.classList.add("active"),A.btnMode1p.classList.remove("active"),e==="host"&&q.state==="playing"&&q.playersCount<2&&q.startGame(q.level.id,2))},onStateSnapshot:s=>{yn.role==="guest"&&$d(q,s)}});A.btnLanHost&&A.btnLanHost.addEventListener("click",async()=>{bt.unlock(),bt.playUiClick();try{let s=await yn.createLanHostOffer();A.coopSignalOut&&(A.coopSignalOut.value=s)}catch(s){A.coopStatusBadge&&(A.coopStatusBadge.textContent=`Erro: ${s.message}`)}});A.btnLanJoin&&A.btnLanJoin.addEventListener("click",async()=>{bt.unlock(),bt.playUiClick();try{let s=A.coopSignalIn?A.coopSignalIn.value:"",t=await yn.joinLanAsGuest(s);A.coopSignalOut&&(A.coopSignalOut.value=t)}catch(s){A.coopStatusBadge&&(A.coopStatusBadge.textContent=`Erro: ${s.message}`)}});A.btnLanAccept&&A.btnLanAccept.addEventListener("click",async()=>{bt.unlock(),bt.playUiClick();try{let s=A.coopSignalIn?A.coopSignalIn.value:"";await yn.acceptLanHostAnswer(s)}catch(s){A.coopStatusBadge&&(A.coopStatusBadge.textContent=`Erro: ${s.message}`)}});A.btnCoopCopy&&A.btnCoopCopy.addEventListener("click",async()=>{bt.playUiClick();let s=A.coopSignalOut?A.coopSignalOut.value:"";if(s)try{navigator.clipboard&&navigator.clipboard.writeText?await navigator.clipboard.writeText(s):A.coopSignalOut&&(A.coopSignalOut.select(),document.execCommand("copy")),A.coopStatusBadge&&(A.coopStatusBadge.textContent="Estado: C\xF3digo copiado!")}catch{}});A.btnBtConnect&&A.btnBtConnect.addEventListener("click",async()=>{bt.unlock(),bt.playUiClick();try{await yn.connectBluetooth("guest")}catch(s){A.coopStatusBadge&&(A.coopStatusBadge.textContent=`Estado: ${s.message}`)}});A.btnCoopDisconnect&&A.btnCoopDisconnect.addEventListener("click",()=>{bt.playUiClick(),yn.disconnect()});A.btnResume.addEventListener("click",()=>{bt.playUiClick(),Sl()});A.btnPauseRestart.addEventListener("click",()=>{bt.playUiClick(),Ln=!1,A.overlayMenu.classList.add("hidden"),q.restartLevel();let s=q.lang==="en"?q.level.tipEn:q.level.tipPt;js(s,4.5)});A.btnPauseMenu.addEventListener("click",()=>{bt.playUiClick(),Ln=!1,A.overlayMenu.classList.add("hidden"),q.startDemo()});A.btnMode1p.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),Ai=1,A.btnMode1p.classList.add("active"),A.btnMode2p.classList.remove("active")});A.btnMode2p.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),Ai=2,A.btnMode2p.classList.add("active"),A.btnMode1p.classList.remove("active")});A.volumeSlider.addEventListener("input",()=>{bt.unlock();let s=Math.max(0,Math.min(150,Number(A.volumeSlider.value)||0));bt.setMasterVolume(s/100),A.volumeVal.textContent=`${s}%`});A.btnMusic.addEventListener("click",()=>{bt.unlock(),bt.setMusicEnabled(!bt.musicEnabled),Ci()});A.btnSfx.addEventListener("click",()=>{bt.unlock(),bt.setSfxEnabled(!bt.sfxEnabled),Ci()});A.btnGfx.addEventListener("click",()=>{ms.supported&&(bt.unlock(),bt.playUiClick(),fs=fs==="3d"?"2d":"3d",nf())});A.btnFullscreen.addEventListener("click",()=>{bt.unlock(),bt.playUiClick();try{if(Qd()){let s=document.exitFullscreen||document.webkitExitFullscreen;s&&s.call(document)}else{let s=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;s&&s.call(document.documentElement)}}catch{}Ci()});document.addEventListener("fullscreenchange",()=>{Ci(),fs==="3d"?ms.resize():_l.resize()});A.btnCrt.addEventListener("click",()=>{Jr=!Jr,A.crtOverlay.classList.toggle("hidden",!Jr),Ci()});A.btnTouchToggle.addEventListener("click",()=>{bt.unlock(),ph(!ps)});A.btnLang.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),q.setLang(q.lang==="pt"?"en":"pt"),tf()});var En=wl,li=null,sf=0,rh=!1,hh=!1,mh=!1,jr=[],ml=null,oi=null,ta=0;function Qs(){for(let s of jr)clearTimeout(s);jr=[],ml&&(clearTimeout(ml),ml=null)}function tr(){if(Be){if(Be=!1,oi=null,Qs(),A.introVideo){A.introVideo.classList.remove("is-playing");try{A.introVideo.pause()}catch{}}A.overlayIntro&&(A.overlayIntro.classList.add("fade-out"),ml=setTimeout(()=>{A.overlayIntro.classList.add("hidden"),A.overlayIntro.classList.remove("fade-out")},360)),hh&&li&&li.status==="update_available"&&(hh=!1,yl(li)),Ri()}}function nx(s,t){if(!Be)return;if(!A.introFallback||!A.introFallbackBros||!A.introFallbackUgh){t();return}A.introVideo&&A.introVideo.classList.add("hidden"),A.introFallback.classList.remove("hidden");let e=s.fallbackKey==="bros";A.introFallbackBros.classList.toggle("hidden",!e),A.introFallbackUgh.classList.toggle("hidden",e),A.introStagePill&&(A.introStagePill.textContent=s.label),jr.push(setTimeout(()=>{Be&&t()},s.fallbackMs))}function rf(){if(!A.overlayIntro)return;Qs(),Be=!0,oi=null,ta=typeof performance<"u"?performance.now():Date.now(),Ri(),A.overlayIntro.classList.remove("hidden","fade-out");let s=[{label:"1/2 \xB7 BROS99 STUDIOS",fallbackKey:"bros",fallbackMs:5e3,sources:["./bros99-intro.mp4","./public/bros99-intro.mp4","bros99-intro.mp4","public/bros99-intro.mp4"]},{label:"2/2 \xB7 UGH! RESGATE PR\xC9-HIST\xD3RICO",fallbackKey:"ugh",fallbackMs:6e3,sources:["./ugh-intro.mp4","./public/ugh-intro.mp4","ugh-intro.mp4","public/ugh-intro.mp4"]}],t=A.introVideo,e=n=>{if(!Be)return;if(Qs(),n>=s.length){tr();return}let i=s[n];A.introStagePill&&(A.introStagePill.textContent=i.label);let r=()=>{let h=!1,f=()=>{!Be||h||(h=!0,oi=null,Qs(),n+1>=s.length?tr():e(n+1))};oi=f,nx(i,f)};if(!t){r();return}A.introFallback&&A.introFallback.classList.add("hidden"),t.classList.remove("hidden","is-playing"),t.muted=!0,t.defaultMuted=!0,t.setAttribute("muted",""),t.playsInline=!0,t.setAttribute("playsinline",""),t.setAttribute("webkit-playsinline",""),t.autoplay=!0;let a=!1,o=-1,c=(h=!1)=>{if(!(!Be||a)){a=!0,oi=null,Qs(),t.classList.remove("is-playing");try{t.pause()}catch{}if(n+1>=s.length){tr();return}if(h){e(n+1);return}jr.push(setTimeout(()=>{Be&&e(n+1)},140))}};oi=()=>c(!0);let l=()=>{if(!(!Be||a)){a=!0,Qs(),t.classList.remove("is-playing");try{t.pause()}catch{}r()}},d=h=>{if(!Be||a||o===h)return;o=h;let f=t.play();f&&typeof f.catch=="function"&&f.catch(m=>{!Be||a||m&&m.name==="NotAllowedError"&&l()})},u=h=>{if(!(!Be||a)){if(h>=i.sources.length){l();return}t.onloadeddata=()=>d(h),t.oncanplay=()=>d(h),t.onerror=()=>u(h+1),t.src=i.sources[h],t.load()}};t.onended=()=>c(!1),t.ontimeupdate=()=>{!Be||a||t.currentTime>.04&&t.classList.add("is-playing")},u(0),jr.push(setTimeout(()=>{if(!Be||a)return;(!A.introFallback||A.introFallback.classList.contains("hidden"))&&(t.readyState<2||t.paused&&t.currentTime===0)&&l()},2200))};e(0)}A.overlayIntro&&A.overlayIntro.addEventListener("pointerdown",s=>{if(!Be)return;s.preventDefault();let t=typeof performance<"u"?performance.now():Date.now();t-ta<180||(ta=t,bt.unlock(),bt.playUiClick(),typeof oi=="function"?oi():tr())});A.btnReplayIntro&&A.btnReplayIntro.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),Ln=!1,A.overlayMenu.classList.add("hidden"),rf()});function yl(s){if(!A.overlayUpdate||!s)return;let t=q.lang==="en";A.uiUpdateTitle&&(A.uiUpdateTitle.textContent=t?"New Update Available!":"Nova Atualiza\xE7\xE3o Dispon\xEDvel!"),A.uiUpdateVersions&&(A.uiUpdateVersions.textContent=`v${En} \u2192 v${s.latestVersion}`),A.uiUpdateStatus&&(A.uiUpdateStatus.textContent=t?`Version v${s.latestVersion} is ready to download and install.`:`A vers\xE3o v${s.latestVersion} est\xE1 pronta para descarregar e instalar.`),A.updateProgressWrap&&A.updateProgressWrap.classList.add("hidden"),A.updateProgressFill&&(A.updateProgressFill.style.width="0%"),A.updateProgressPct&&(A.updateProgressPct.textContent="0%"),A.btnUpdateInstall&&(A.btnUpdateInstall.disabled=!1,A.btnUpdateInstall.textContent=t?"Update Now":"Atualizar Agora"),A.btnUpdateLater&&(A.btnUpdateLater.textContent=t?"Later":"Mais Tarde"),A.overlayUpdate.classList.remove("hidden"),Ri()}function gh(){A.overlayUpdate&&(A.overlayUpdate.classList.add("hidden"),Ri())}A.btnUpdateClose&&A.btnUpdateClose.addEventListener("click",()=>{bt.playUiClick(),mh=!0,gh()});A.btnUpdateLater&&A.btnUpdateLater.addEventListener("click",()=>{bt.playUiClick(),mh=!0,gh()});A.btnUpdateInstall&&A.btnUpdateInstall.addEventListener("click",async()=>{if(bt.unlock(),bt.playUiClick(),!li||li.status!=="update_available")return;let s=q.lang==="en";A.btnUpdateInstall.disabled=!0,A.btnUpdateInstall.textContent=s?"Downloading...":"A descarregar...",A.updateProgressWrap&&A.updateProgressWrap.classList.remove("hidden"),A.uiUpdateStatus&&(A.uiUpdateStatus.textContent=s?"Downloading update package...":"A descarregar o pacote de atualiza\xE7\xE3o...");try{let t=await Wd(li,e=>{let n=Math.max(0,Math.min(100,Number(e?.percent)||0));A.updateProgressFill&&(A.updateProgressFill.style.width=`${n}%`),A.updateProgressPct&&(A.updateProgressPct.textContent=`${n}%`)});if(t.status==="permission_required"){A.btnUpdateInstall.disabled=!1,A.btnUpdateInstall.textContent=s?"Try Again":"Tentar Novamente",A.uiUpdateStatus&&(A.uiUpdateStatus.textContent=s?'Allow "Install unknown apps" in Android Settings, then tap Try Again.':'Autoriza "Instalar apps desconhecidas" nas Defini\xE7\xF5es do Android e toca em Tentar Novamente.');return}t.status==="installing"?(A.updateProgressFill&&(A.updateProgressFill.style.width="100%"),A.updateProgressPct&&(A.updateProgressPct.textContent="100%"),A.uiUpdateStatus&&(A.uiUpdateStatus.textContent=s?"Installer opened! Confirm the update on screen.":"Instalador aberto! Confirma a atualiza\xE7\xE3o no ecr\xE3."),A.btnUpdateInstall.disabled=!1,A.btnUpdateInstall.textContent=s?"Reopen Installer":"Reabrir Instalador"):gh()}catch(t){A.btnUpdateInstall.disabled=!1,A.btnUpdateInstall.textContent=s?"Retry Update":"Tentar Novamente",A.uiUpdateStatus&&(A.uiUpdateStatus.textContent=s?`Update failed: ${t?.message||"unknown error"}`:`Falha ao atualizar: ${t?.message||"erro desconhecido"}`)}});async function gl(s=!1){if(!A.btnUpdateCheck||rh)return;rh=!0,sf=Date.now();let t=q.lang==="en";try{En=await Hd(wl),s&&(A.btnUpdateCheck.textContent=t?"Checking...":"A verificar...");let e=await zd(En);li=e,e.status==="update_available"?(A.btnUpdateCheck.textContent=t?`Update APK (v${e.latestVersion})`:`Atualizar APK (v${e.latestVersion})`,A.btnUpdateCheck.classList.add("active-toggle"),s?yl(e):mh||(Be?hh=!0:yl(e))):e.status==="up_to_date"?(A.btnUpdateCheck.textContent=t?`Up to date (v${En})`:`Atualizado (v${En})`,A.btnUpdateCheck.classList.remove("active-toggle"),s&&js(t?`You already have the latest version (v${En}).`:`J\xE1 tens a vers\xE3o mais recente (v${En}).`,4)):e.status==="private_or_not_found"?(A.btnUpdateCheck.textContent=t?`Updates: Repo Private (v${En})`:`Atualiza\xE7\xF5es: Repo Privado (v${En})`,A.btnUpdateCheck.classList.remove("active-toggle"),s&&js(t?"GitHub returned HTTP 404 (private repository). Make releases public to enable auto-updates.":"GitHub devolveu HTTP 404 (reposit\xF3rio privado). Torna as releases p\xFAblicas para ativar atualiza\xE7\xF5es.",6.5)):e.status==="rate_limited"||e.status==="error"?(A.btnUpdateCheck.textContent=t?`Updates HTTP ${e.httpStatus} (v${En})`:`Atualiza\xE7\xF5es HTTP ${e.httpStatus} (v${En})`,s&&js(t?`Could not check updates (HTTP ${e.httpStatus}).`:`N\xE3o foi poss\xEDvel verificar atualiza\xE7\xF5es (HTTP ${e.httpStatus}).`,5)):A.btnUpdateCheck.textContent=t?`Updates Offline (v${En})`:`Atualiza\xE7\xF5es Offline (v${En})`}finally{rh=!1}}A.btnUpdateCheck&&(A.btnUpdateCheck.addEventListener("click",()=>{if(bt.unlock(),bt.playUiClick(),li&&li.status==="update_available"){yl(li);return}gl(!0)}),setTimeout(()=>gl(!1),1200),window.addEventListener("online",()=>gl(!1)));A.passwordForm.addEventListener("submit",s=>{s.preventDefault(),bt.unlock();let t=Vh(A.passwordInput.value);if(!t){A.passwordFeedback.textContent=q.t("passwordInvalid");return}q.unlockLevel(t.id),A.passwordFeedback.textContent=q.t("passwordAccepted"),bt.playBoard(),Ln=!1,A.overlayMenu.classList.add("hidden"),fh(t.id)});A.btnNextLevel.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),q.nextLevel();let s=q.lang==="en"?q.level.tipEn:q.level.tipPt;js(`${q.t("levelLabel")} ${q.level.id}: ${s}`,6)});A.btnCompleteReplay.addEventListener("click",()=>{bt.playUiClick(),q.restartLevel()});A.btnCompleteMenu.addEventListener("click",()=>{bt.playUiClick(),q.startDemo()});A.btnRetry.addEventListener("click",()=>{bt.unlock(),bt.playUiClick(),q.restartLevel()});A.btnGoMenu.addEventListener("click",()=>{bt.playUiClick(),q.startDemo()});A.levelBanner&&A.levelBanner.addEventListener("click",()=>{Kr=0,A.levelBanner.classList.add("hidden")});var ix=()=>bt.unlock();window.addEventListener("pointerdown",ix,{passive:!0});window.addEventListener("touchstart",()=>{bt.unlock(),ps||ph(!0)},{passive:!0});window.addEventListener("keydown",s=>{if(bt.unlock(),Be){if(s.preventDefault(),s.code==="Escape"){tr();return}let t=typeof performance<"u"?performance.now():Date.now();if(t-ta<180)return;ta=t,typeof oi=="function"?oi():tr();return}document.activeElement!==A.passwordInput&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&(q.state==="playing"||q.state==="paused")&&s.preventDefault(),ke.add(s.code),s.code==="KeyP"||s.code==="Escape"?Ln?Sl():vl("options"):s.code==="KeyR"&&(q.state==="playing"||q.state==="game_over")&&q.restartLevel())});window.addEventListener("keyup",s=>{ke.delete(s.code)});var Sn={left:new Set,right:new Set,up:new Set,action:new Set},$i=new Map;function xl(){cn.left=Sn.left.size>0,cn.right=Sn.right.size>0,cn.up=Sn.up.size>0,cn.action=Sn.action.size>0,A.touchLeft.classList.toggle("pressed",cn.left),A.touchRight.classList.toggle("pressed",cn.right),A.touchUp.classList.toggle("pressed",cn.up),A.touchAction.classList.toggle("pressed",cn.action)}function yh(){ke.clear(),Sn.left.clear(),Sn.right.clear(),Sn.up.clear(),Sn.action.clear(),$i.clear(),xl()}window.addEventListener("blur",()=>{yh()});document.addEventListener("visibilitychange",()=>{document.hidden?(yh(),q.state==="playing"&&vl("options")):Date.now()-sf>300*1e3&&gl(!1)});window.addEventListener("resize",()=>{fs==="3d"?ms.resize():_l.resize()});function af(s,t){let e=i=>{i.preventDefault(),bt.unlock(),Sn[t].add(i.pointerId);try{s.setPointerCapture(i.pointerId)}catch{}xl()},n=i=>{i.preventDefault(),Sn[t].delete(i.pointerId),xl()};s.addEventListener("pointerdown",e),s.addEventListener("pointerup",n),s.addEventListener("pointercancel",n),s.addEventListener("lostpointercapture",n)}function Jd(s){let t=A.touchDpad.getBoundingClientRect();return s<t.left+t.width*.5?"left":"right"}function ah(){Sn.left.clear(),Sn.right.clear();for(let[s,t]of $i.entries())t==="left"?Sn.left.add(s):Sn.right.add(s);xl()}if(A.touchDpad){A.touchDpad.addEventListener("pointerdown",t=>{t.preventDefault(),bt.unlock(),$i.set(t.pointerId,Jd(t.clientX));try{A.touchDpad.setPointerCapture(t.pointerId)}catch{}ah()}),A.touchDpad.addEventListener("pointermove",t=>{if(!$i.has(t.pointerId))return;t.preventDefault();let e=Jd(t.clientX);$i.get(t.pointerId)!==e&&($i.set(t.pointerId,e),ah())});let s=t=>{$i.has(t.pointerId)&&(t.preventDefault(),$i.delete(t.pointerId),ah())};A.touchDpad.addEventListener("pointerup",s),A.touchDpad.addEventListener("pointercancel",s),A.touchDpad.addEventListener("lostpointercapture",s)}af(A.touchUp,"up");af(A.touchAction,"action");A.touchControls.addEventListener("contextmenu",s=>s.preventDefault());Qr.addEventListener("contextmenu",s=>s.preventDefault());ch&&ch.addEventListener("contextmenu",s=>s.preventDefault());ph(ps);nf();function sx(){let s={up:ke.has("ArrowUp")||cn.up||Ai===1&&ke.has("KeyW"),down:ke.has("ArrowDown")||Ai===1&&ke.has("KeyS"),left:ke.has("ArrowLeft")||cn.left||Ai===1&&ke.has("KeyA"),right:ke.has("ArrowRight")||cn.right||Ai===1&&ke.has("KeyD"),action:ke.has("Space")||ke.has("Enter")||ke.has("ShiftRight")||cn.action||Ai===1&&ke.has("KeyE")};yn.connected&&yn.role==="guest"&&yn.sendInput(s);let t=yn.connected&&yn.role==="host"?yn.remoteInput:null;return{p1:s,p2:{up:ke.has("KeyW")||!!(t&&t.up),down:ke.has("KeyS")||!!(t&&t.down),left:ke.has("KeyA")||!!(t&&t.left),right:ke.has("KeyD")||!!(t&&t.right),action:ke.has("KeyE")||ke.has("ShiftLeft")||!!(t&&t.action)}}}var Kd=performance.now(),oh=0,lh=0;function of(s){let t=Math.min(.1,(s-Kd)/1e3);for(Kd=s,oh+=t,lh+=t,Kr>0&&(Kr-=t,Kr<=0&&A.levelBanner.classList.add("hidden"));oh>=sa;)q.update(sa,sx()),oh-=sa;yn.connected&&yn.role==="host"&&lh>=.05&&(lh=0,yn.sendState(q)),fs==="3d"?ms.render(q,t):_l.render(q,t),q.state==="playing"&&dh(),requestAnimationFrame(of)}tf();ef();rf();requestAnimationFrame(of);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
