(()=>{var ls="1.0.0";var qr=.016666666666666666,rh=235,ah=490,ul=380,oh=2.4,lh=140,Xs=225,dl=-230,fl=320,Yi=145,qi=245,ch=115,Zi=3,cs=100,hh=8.5,uh=10,dh=45,Ys=46,En=34,ni={dawn:{skyTop:"#ff9e5e",skyMid:"#ffd089",skyBot:"#fff1c9",sunColor:"#fff4b8",sunGlow:"rgba(255, 224, 130, 0.45)",mountFar:"#c87d55",mountMid:"#9f5d42",cliffBg:"#7a4431",rockTop:"#6c8d3f",rockFace:"#8f593c",rockDeep:"#5b3423",waterTop:"rgba(42, 168, 178, 0.72)",waterBot:"rgba(14, 86, 108, 0.90)",foam:"rgba(225, 252, 255, 0.78)",foliage:"#4f7a2c"},jungle:{skyTop:"#4fa8b8",skyMid:"#95d6c5",skyBot:"#dff5d8",sunColor:"#fff7cc",sunGlow:"rgba(255, 245, 180, 0.4)",mountFar:"#5c937c",mountMid:"#3f7359",cliffBg:"#2e5540",rockTop:"#4b8f38",rockFace:"#7a5438",rockDeep:"#4d3320",waterTop:"rgba(34, 166, 152, 0.74)",waterBot:"rgba(13, 79, 82, 0.91)",foam:"rgba(218, 255, 246, 0.78)",foliage:"#2f6d2c"},canyon:{skyTop:"#e07a47",skyMid:"#f2b16e",skyBot:"#fce2b2",sunColor:"#fff2ba",sunGlow:"rgba(255, 200, 110, 0.42)",mountFar:"#b9643d",mountMid:"#96492c",cliffBg:"#733420",rockTop:"#b0783f",rockFace:"#a55233",rockDeep:"#642c1a",waterTop:"rgba(45, 149, 163, 0.72)",waterBot:"rgba(17, 74, 92, 0.90)",foam:"rgba(220, 248, 255, 0.75)",foliage:"#6a7d32"},grotto:{skyTop:"#2c5364",skyMid:"#4f7f8c",skyBot:"#8db8b5",sunColor:"#e7f5e8",sunGlow:"rgba(180, 235, 220, 0.3)",mountFar:"#3a5d66",mountMid:"#2a464e",cliffBg:"#1e333a",rockTop:"#4e7f63",rockFace:"#5d625e",rockDeep:"#393e3c",waterTop:"rgba(46, 169, 184, 0.76)",waterBot:"rgba(13, 72, 92, 0.92)",foam:"rgba(210, 252, 255, 0.8)",foliage:"#3d6f55"},tropical:{skyTop:"#3c98d1",skyMid:"#7ec9e8",skyBot:"#d9f3f5",sunColor:"#fff6be",sunGlow:"rgba(255, 238, 150, 0.45)",mountFar:"#6199a1",mountMid:"#487a77",cliffBg:"#375c55",rockTop:"#649e3a",rockFace:"#9b6b43",rockDeep:"#614026",waterTop:"rgba(28, 178, 194, 0.72)",waterBot:"rgba(11, 88, 114, 0.90)",foam:"rgba(232, 255, 255, 0.85)",foliage:"#44822b"},geyser:{skyTop:"#64857a",skyMid:"#9eb8a8",skyBot:"#d9e3d5",sunColor:"#fff5d4",sunGlow:"rgba(255, 240, 190, 0.35)",mountFar:"#69786e",mountMid:"#505b53",cliffBg:"#3b423c",rockTop:"#768f56",rockFace:"#6f6556",rockDeep:"#473f36",waterTop:"rgba(54, 163, 168, 0.76)",waterBot:"rgba(18, 82, 92, 0.91)",foam:"rgba(235, 252, 252, 0.82)",foliage:"#587442"},storm:{skyTop:"#263849",skyMid:"#455a6e",skyBot:"#778d9c",sunColor:"#d0dce5",sunGlow:"rgba(175, 200, 220, 0.25)",mountFar:"#394b59",mountMid:"#2a3944",cliffBg:"#1e2932",rockTop:"#4c6d56",rockFace:"#5d554d",rockDeep:"#3a3430",waterTop:"rgba(32, 118, 140, 0.78)",waterBot:"rgba(12, 52, 74, 0.93)",foam:"rgba(212, 236, 246, 0.75)",foliage:"#3a5c44"},cavern:{skyTop:"#3e352b",skyMid:"#635141",skyBot:"#94785b",sunColor:"#ffcf88",sunGlow:"rgba(255, 190, 100, 0.3)",mountFar:"#574637",mountMid:"#423328",cliffBg:"#2e221b",rockTop:"#7c6b4d",rockFace:"#7a5d47",rockDeep:"#4c382a",waterTop:"rgba(38, 146, 152, 0.74)",waterBot:"rgba(14, 72, 82, 0.92)",foam:"rgba(210, 245, 248, 0.75)",foliage:"#5b6639"},volcano:{skyTop:"#7c2b21",skyMid:"#c4582e",skyBot:"#f09f56",sunColor:"#ffe082",sunGlow:"rgba(255, 140, 60, 0.45)",mountFar:"#6d3024",mountMid:"#4e2119",cliffBg:"#361611",rockTop:"#7a4834",rockFace:"#5c3c31",rockDeep:"#39221c",waterTop:"rgba(42, 140, 145, 0.75)",waterBot:"rgba(18, 68, 78, 0.92)",foam:"rgba(255, 224, 190, 0.75)",foliage:"#6b4d2a"},deluge:{skyTop:"#1e3e52",skyMid:"#37677e",skyBot:"#73a5b4",sunColor:"#ffe9aa",sunGlow:"rgba(255, 215, 120, 0.35)",mountFar:"#2c5364",mountMid:"#203f4d",cliffBg:"#162d38",rockTop:"#568548",rockFace:"#7a583f",rockDeep:"#4a3425",waterTop:"rgba(29, 152, 174, 0.76)",waterBot:"rgba(10, 68, 92, 0.93)",foam:"rgba(225, 252, 255, 0.85)",foliage:"#3d703b"}},pl={pt:{gameTitle:"UGH!",subtitle:"Resgate Pr\xE9-Hist\xF3rico",tagline:"Pedala o helic\xF3ptero de bambu, salva os habitantes das cavernas antes que a cheia suba e sobrevive aos dinossauros!",playSolo:"1 Jogador",playCoop:"2 Jogadores Co-op",startGame:"Jogar Agora",continueGame:"Continuar",levelsBtn:"N\xEDveis & Passwords",howToPlayBtn:"Como Jogar",backBtn:"Voltar",closeBtn:"Fechar",resumeBtn:"Retomar",restartBtn:"Reiniciar N\xEDvel",nextLevelBtn:"Pr\xF3ximo N\xEDvel",menuBtn:"Menu Principal",levelLabel:"N\xEDvel",rescuedLabel:"Resgatados",scoreLabel:"Pontos",hullLabel:"Casco",staminaLabel:"F\xF4lego",floodLabel:"Cheia",comboLabel:"Combo",musicOn:"M\xFAsica ON",musicOff:"M\xFAsica OFF",sfxOn:"Efeitos ON",sfxOff:"Efeitos OFF",crtOn:"CRT ON",crtOff:"CRT OFF",touchOn:"Controlos T\xE1teis ON",touchOff:"Controlos T\xE1teis OFF",pauseTitle:"Jogo em Pausa",levelSelectTitle:"Selecionar N\xEDvel",passwordPlaceholder:"INSERIR PASSWORD",passwordGo:"Ir",passwordInvalid:"Password desconhecida!",passwordAccepted:"N\xEDvel desbloqueado!",lockedHint:"Completa os n\xEDveis anteriores ou usa uma password",levelCompleteTitle:"N\xEDvel Conclu\xEDdo!",campaignVictoryTitle:"Salvaste Toda a Tribo!",campaignVictorySub:"Sobreviveste ao Grande Dil\xFAvio e tornaste-te a lenda dos c\xE9us pr\xE9-hist\xF3ricos!",gameOverTitle:"Fim de Jogo",reasonFlood:"A cheia engoliu um sobrevivente antes do resgate!",reasonCrash:"O teu helic\xF3ptero de bambu partiu-se em peda\xE7os!",reasonDrown:"O helic\xF3ptero afundou-se nas \xE1guas da cheia!",reasonExhausted:"Todos os pilotos perderam as for\xE7as!",statRescues:"Resgates & B\xF3nus",statTime:"B\xF3nus de Rapidez",statHull:"B\xF3nus de Casco",statTotal:"Pontua\xE7\xE3o do N\xEDvel",nextPasswordLabel:"Password do Pr\xF3ximo N\xEDvel",controlsTitle:"Controlos & Regras",p1Label:"Jogador 1",p2Label:"Jogador 2",p1Keys:"Setas (Pedalar/Mover) \u2022 Espa\xE7o / Enter (Pedra)",p2Keys:"W A S D (Pedalar/Mover) \u2022 E / Shift Esq. (Pedra)",pauseKeyHint:"P ou Esc para pausar \u2022 R para reiniciar",rule1:"Pedala para ganhar altitude e aterra suavemente (indicador verde) junto aos passageiros.",rule2:"Leva cada passageiro at\xE9 \xE0 plataforma com o n\xFAmero que ele grita no bal\xE3o de fala.",rule3:"Se um passageiro cair \xE0 \xE1gua, paira logo acima dele para o i\xE7ar com a corda de salvamento!",rule4:"Apanha pedras e larga-as nas \xE1rvores para fazer cair fruta (recupera f\xF4lego) ou atordoar dinossauros!",padPrefix:"Plat.",shoutHelp:"SOCORRO!",shoutWater:"\xC1GUA!",shoutPad:"PARA",shoutThanks:"OBRIGADO!",shoutOof:"AI!",shoutStone:"PEDRA!",chiefTag:"Chefe Pesado",elderTag:"Anci\xE3o",kidTag:"Jovem",touchLeft:"ESQ",touchRight:"DIR",touchUp:"PEDALAR",touchAction:"PEDRA",volumeLabel:"Volume",gfx3dLabel:"3D",gfx2dLabel:"2D",menuTitle:"Menu & Op\xE7\xF5es",menuBtnShort:"Menu",tabOptions:"Op\xE7\xF5es",fullscreenOn:"Ecr\xE3 Inteiro: ON",fullscreenOff:"Ecr\xE3 Inteiro: OFF",gfx3dFull:"Gr\xE1ficos: 3D",gfx2dFull:"Gr\xE1ficos: 2D Pixel",langLabel:"Idioma"},en:{gameTitle:"UGH!",subtitle:"Prehistoric Flood Rescue",tagline:"Pedal your bamboo chopper, rescue cave dwellers from rising floodwaters, and outsmart prehistoric beasts!",playSolo:"1 Player",playCoop:"2 Players Co-op",startGame:"Play Now",continueGame:"Continue",levelsBtn:"Levels & Passwords",howToPlayBtn:"How to Play",backBtn:"Back",closeBtn:"Close",resumeBtn:"Resume",restartBtn:"Restart Level",nextLevelBtn:"Next Level",menuBtn:"Main Menu",levelLabel:"Level",rescuedLabel:"Rescued",scoreLabel:"Score",hullLabel:"Hull",staminaLabel:"Stamina",floodLabel:"Flood",comboLabel:"Combo",musicOn:"Music: ON",musicOff:"Music: OFF",sfxOn:"SFX: ON",sfxOff:"SFX: OFF",crtOn:"CRT Filter: ON",crtOff:"CRT Filter: OFF",touchOn:"Touch Controls: ON",touchOff:"Touch Controls: OFF",pauseTitle:"Game Paused",levelSelectTitle:"Select Level",passwordPlaceholder:"ENTER PASSWORD",passwordGo:"Go",passwordInvalid:"Unknown password!",passwordAccepted:"Level unlocked!",lockedHint:"Clear earlier levels or enter a classic password",levelCompleteTitle:"Level Cleared!",campaignVictoryTitle:"You Saved the Whole Tribe!",campaignVictorySub:"You conquered the Great Deluge and became a legend of the Stone-Age skies!",gameOverTitle:"Game Over",reasonFlood:"The rising flood swallowed a survivor before rescue!",reasonCrash:"Your bamboo helicopter shattered into splinters!",reasonDrown:"Your chopper sank beneath the rising flood!",reasonExhausted:"All pilots ran completely out of stamina!",statRescues:"Rescues & Tips",statTime:"Speed Bonus",statHull:"Hull Bonus",statTotal:"Level Score",nextPasswordLabel:"Next Level Password",controlsTitle:"Controls & Rules",p1Label:"Player 1",p2Label:"Player 2",p1Keys:"Arrow Keys (Pedal/Steer) \u2022 Space / Enter (Stone)",p2Keys:"W A S D (Pedal/Steer) \u2022 E / Left Shift (Stone)",pauseKeyHint:"P or Esc to open menu \u2022 R to quick-restart",rule1:"Pedal up to lift off and touch down gently (green landing bar) beside waiting passengers.",rule2:"Fly each passenger to the numbered platform shown in their speech bubble.",rule3:"If someone falls in the flood, hover just above them to hoist them up with the rescue rope!",rule4:"Grab stones and drop them on trees for stamina fruit, or bonk dinosaurs to stun them!",padPrefix:"Pad",shoutHelp:"HELP!",shoutWater:"WATER!",shoutPad:"TO",shoutThanks:"THANKS!",shoutOof:"OOF!",shoutStone:"ROCK!",chiefTag:"Heavy Chief",elderTag:"Elder",kidTag:"Kid",touchLeft:"LEFT",touchRight:"RIGHT",touchUp:"PEDAL",touchAction:"ROCK",volumeLabel:"Volume",gfx3dLabel:"3D",gfx2dLabel:"2D",menuTitle:"Menu & Options",menuBtnShort:"Menu",tabOptions:"Options",fullscreenOn:"Fullscreen: ON",fullscreenOff:"Fullscreen: OFF",gfx3dFull:"Graphics: 3D",gfx2dFull:"Graphics: 2D Pixel",langLabel:"Language"}};function ml(s){return 440*Math.pow(2,(s-69)/12)}var L=0,Ke=50;var Zr=53,gl=55,qs=57,$r=58;var us=60;var Dd=64,fh=65,kn=67,he=69,Zs=70;var ue=72,Wt=74,ke=76,be=77,yn=79,hs=81,_e=38,bi=41,ii=43,Ne=45,wi=46,xn=48,ph=[Wt,L,he,Wt,be,L,Wt,ue,he,L,kn,he,ue,L,he,L,Wt,L,he,Wt,be,L,yn,be,ke,L,ue,he,Wt,L,L,L,be,L,Wt,ue,Wt,L,he,kn,he,L,ue,Wt,ke,L,ue,L,yn,L,be,ke,Wt,L,ue,he,kn,L,he,ue,Wt,L,L,L],Nd=[_e,L,Ke,L,_e,L,Ke,L,xn,L,us,L,Ne,L,qs,L,_e,L,Ke,L,wi,L,$r,L,xn,L,Ne,L,_e,L,Ne,L,bi,L,Zr,L,_e,L,Ke,L,Ne,L,qs,L,xn,L,us,L,ii,L,gl,L,wi,L,Ne,L,ii,L,Ne,L,_e,L,Ke,L],mh=[Wt,L,be,L,Wt,ue,he,L,kn,he,ue,L,he,L,kn,L,Wt,L,be,yn,hs,L,yn,be,ke,L,ue,ke,Wt,L,L,L,Wt,L,be,L,Wt,ue,he,kn,fh,kn,he,ue,Wt,L,he,L,Zs,L,Wt,ue,he,L,kn,fh,Dd,kn,he,ue,Wt,L,L,L,be,L,be,ke,Wt,L,ue,Wt,ke,L,yn,ke,ue,L,he,L,yn,L,be,ke,Wt,L,ue,he,Zs,L,Wt,be,ke,L,ue,L,he,ue,Wt,ke,be,L,Wt,be,yn,L,ke,ue,Wt,L,he,L,Zs,Wt,be,L,yn,be,ke,ue,he,L,kn,he,Wt,L,L,L],Ud=[_e,L,Ke,_e,L,Ke,_e,L,xn,L,us,xn,L,Ne,ii,L,_e,L,Ke,_e,L,Ke,bi,ii,Ne,L,xn,Ne,_e,L,Ne,L,_e,L,Ke,_e,L,Ke,_e,L,bi,L,Zr,bi,_e,L,Ne,L,wi,L,$r,wi,ii,L,gl,ii,Ne,L,qs,xn,_e,L,Ke,Ne,bi,L,Zr,bi,_e,L,Ke,_e,xn,L,us,xn,Ne,L,qs,Ne,ii,L,gl,ii,_e,L,Ke,_e,wi,L,$r,wi,xn,L,Ne,L,_e,L,Ke,_e,bi,L,Zr,bi,xn,L,us,xn,_e,L,Ne,L,wi,L,$r,wi,ii,L,xn,us,Ne,L,qs,Ne,_e,L,Ke,L],gh=[L,L,L,L,L,L,L,L,he,L,L,L,Wt,L,L,L,L,L,L,L,be,L,L,L,ue,L,L,L,he,L,L,L,L,L,L,L,he,L,L,L,ue,L,L,L,Wt,L,L,L,Wt,L,L,L,ue,L,L,L,he,L,L,L,Wt,L,L,L,hs,L,yn,be,hs,L,be,Wt,yn,L,ke,ue,ke,L,L,L,Zs,L,hs,yn,be,L,Wt,L,Wt,L,be,yn,ke,L,L,L,Wt,L,be,hs,Wt,L,hs,L,ke,L,yn,ke,be,L,Wt,L,Wt,L,Zs,Wt,ke,L,ue,kn,he,L,ue,ke,Wt,L,L,L],Jr=class{constructor(){this.ctx=null,this.master=null,this.makeupGain=null,this.limiter=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.musicEnabled=!0,this.sfxEnabled=!0,this.masterVolume=1,this.currentTrack=null,this.stepIndex=0,this.nextNoteTime=0,this.schedulerId=null,this.tension=0,this.rotorRunning=!1,this.rotorOsc=null,this.rotorSubOsc=null,this.rotorFilter=null,this.rotorGain=null,this.rotorLfo=null,this.rotorLfoGain=null}_hasAudioSupport(){return typeof window<"u"&&!!(window.AudioContext||window.webkitAudioContext)}_ensureContext(){if(!this._hasAudioSupport())return!1;if(!this.ctx)try{let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t;let e=this.ctx.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=10,e.ratio.value=4,e.attack.value=.004,e.release.value=.14,this.makeupGain=this.ctx.createGain(),this.makeupGain.gain.value=1.65,this.limiter=this.ctx.createDynamicsCompressor(),this.limiter.threshold.value=-1.5,this.limiter.knee.value=2,this.limiter.ratio.value=20,this.limiter.attack.value=.001,this.limiter.release.value=.06,this.master=this.ctx.createGain(),this.master.gain.value=this.masterVolume,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicEnabled?.85:0,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxEnabled?1:0,this.musicGain.connect(e),this.sfxGain.connect(e),e.connect(this.makeupGain),this.makeupGain.connect(this.limiter),this.limiter.connect(this.master),this.master.connect(this.ctx.destination),this.noiseBuffer=this._createNoiseBuffer(1.2)}catch{return this.ctx=null,!1}return!0}_createNoiseBuffer(t){let e=Math.max(1,Math.floor(this.ctx.sampleRate*t)),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return n}unlock(){this._ensureContext()&&(this.nextNoteTime=this.ctx.currentTime+.04,this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.04),this.musicEnabled&&this.currentTrack&&this._startScheduler()}).catch(()=>{}):this.musicEnabled&&this.currentTrack&&this._startScheduler())}setMasterVolume(t){let e=Math.max(0,Math.min(1.5,Number(t)||0));this.masterVolume=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}setMusicEnabled(t){this.musicEnabled=!!t,this.musicGain&&this.ctx&&this.musicGain.gain.setTargetAtTime(this.musicEnabled?.85:0,this.ctx.currentTime,.04),this.musicEnabled?this.currentTrack&&this._startScheduler():this._stopScheduler()}setSfxEnabled(t){this.sfxEnabled=!!t,this.sfxGain&&this.ctx&&this.sfxGain.gain.setTargetAtTime(this.sfxEnabled?1:0,this.ctx.currentTime,.03),this.sfxEnabled||this.stopRotor()}setTension(t){this.tension=Math.max(0,Math.min(1,Number(t)||0))}playMusic(t){this.currentTrack===t&&this.schedulerId||(this.currentTrack=t,this.stepIndex=0,this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.04),this.musicEnabled&&this._ensureContext()&&this._startScheduler())}stopMusic(){this.currentTrack=null,this._stopScheduler()}_startScheduler(){!this.ctx||!this.currentTrack||this.schedulerId||(this.nextNoteTime=this.ctx.currentTime+.04,typeof window<"u"&&(this.schedulerId=window.setInterval(()=>this._schedulerTick(),28)))}_stopScheduler(){this.schedulerId&&typeof window<"u"&&window.clearInterval(this.schedulerId),this.schedulerId=null}_schedulerTick(){if(!this.ctx||!this.musicEnabled||!this.currentTrack||this.ctx.state==="suspended")return;this.nextNoteTime<this.ctx.currentTime-.1&&(this.nextNoteTime=this.ctx.currentTime+.04);let t=.12;for(;this.nextNoteTime<this.ctx.currentTime+t;){this._scheduleStep(this.stepIndex,this.nextNoteTime);let n=60/(this.currentTrack==="title"?124:132+this.tension*26)/4;this.nextNoteTime+=n;let i=this.currentTrack==="title"?ph.length:mh.length;this.stepIndex=(this.stepIndex+1)%i}}_scheduleStep(t,e){let n=this.currentTrack==="title",i=n?ph:mh,r=n?Nd:Ud,a=i[t%i.length],o=r[t%r.length];if(a>0&&this._playMarimba(ml(a),e,.16,.44),o>0&&this._playPrehistoricBass(ml(o),e,.18,.48),!n){let h=gh[t%gh.length];h>0&&this._playPanFlute(ml(h),e,.26,.28)}let l=t%16;(l===0||l===6||l===10)&&this._playLogDrum(e,l===0?115:148,l===0?.52:.36),(l===4||l===12)&&this._playBongo(e,240,.34),(l===7||l===14||this.tension>.55&&l%4===2)&&this._playBongo(e,310,.24),l%2===1&&this._playShaker(e,l===3||l===11?.16:.1),!n&&this.tension>.65&&(l===15||l===8)&&this._playWoodblock(e,.24)}_playMarimba(t,e,n,i){let r=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(t,e),a.type="sine",a.frequency.setValueAtTime(t*4,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.34,e),l.gain.exponentialRampToValueAtTime(.001,e+.045),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o),a.connect(l),l.connect(o),o.connect(this.musicGain),r.start(e),a.start(e),r.stop(e+n+.02),a.stop(e+n+.02)}_playPrehistoricBass(t,e,n,i){let r=this.ctx.createOscillator(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(t,e),a.type="lowpass",a.frequency.setValueAtTime(620,e),a.frequency.exponentialRampToValueAtTime(220,e+n),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.01),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(a),a.connect(o),o.connect(this.musicGain),r.start(e),r.stop(e+n+.02)}_playPanFlute(t,e,n,i){let r=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createGain(),l=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t,e),a.type="sine",a.frequency.setValueAtTime(5.5,e),o.gain.setValueAtTime(4.5,e),a.connect(o),o.connect(r.frequency),l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i,e+.035),l.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(l),l.connect(this.musicGain),r.start(e),a.start(e),r.stop(e+n+.02),a.stop(e+n+.02)}_playLogDrum(t,e,n){let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e,t),i.frequency.exponentialRampToValueAtTime(44,t+.13),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.15),i.connect(r),r.connect(this.musicGain),i.start(t),i.stop(t+.16)}_playBongo(t,e,n){let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(e,t),i.frequency.exponentialRampToValueAtTime(e*.56,t+.09),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.1),i.connect(r),r.connect(this.musicGain),i.start(t),i.stop(t+.11)}_playWoodblock(t,e){let n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(920,t),n.frequency.exponentialRampToValueAtTime(760,t+.05),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(e,t+.002),i.gain.exponentialRampToValueAtTime(1e-4,t+.06),n.connect(i),i.connect(this.musicGain),n.start(t),n.stop(t+.07)}_playShaker(t,e){if(!this.noiseBuffer)return;let n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.setValueAtTime(5200,t);let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(e,t+.003),r.gain.exponentialRampToValueAtTime(1e-4,t+.045),n.connect(i),i.connect(r),r.connect(this.musicGain),n.start(t),n.stop(t+.05)}updateRotor(t,e,n){if(!this.ctx||!this.sfxEnabled||!n||this.ctx.state==="suspended"){this.stopRotor();return}let i=Math.max(0,Math.min(1,t));if(i<.06&&!e){this.rotorGain&&this.rotorGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05);return}this.rotorRunning||this._initRotorNodes();let r=this.ctx.currentTime,a=54+i*34+(e?10:0),o=7.5+i*14.5+(e?3.5:0),l=.09+i*.22+(e?.11:0);this.rotorOsc.frequency.setTargetAtTime(a,r,.05),this.rotorSubOsc.frequency.setTargetAtTime(a*2.02,r,.05),this.rotorLfo.frequency.setTargetAtTime(o,r,.05),this.rotorFilter.frequency.setTargetAtTime(340+i*580,r,.05),this.rotorGain.gain.setTargetAtTime(l,r,.05)}_initRotorNodes(){if(!this.ctx||this.rotorRunning)return;let t=this.ctx.currentTime;this.rotorOsc=this.ctx.createOscillator(),this.rotorSubOsc=this.ctx.createOscillator(),this.rotorFilter=this.ctx.createBiquadFilter(),this.rotorGain=this.ctx.createGain(),this.rotorLfo=this.ctx.createOscillator(),this.rotorLfoGain=this.ctx.createGain(),this.rotorOsc.type="triangle",this.rotorOsc.frequency.setValueAtTime(60,t),this.rotorSubOsc.type="sawtooth",this.rotorSubOsc.frequency.setValueAtTime(120,t),this.rotorFilter.type="lowpass",this.rotorFilter.frequency.setValueAtTime(420,t),this.rotorFilter.Q.value=2.2,this.rotorGain.gain.setValueAtTime(1e-4,t),this.rotorLfo.type="sine",this.rotorLfo.frequency.setValueAtTime(12,t),this.rotorLfoGain.gain.setValueAtTime(110,t),this.rotorLfo.connect(this.rotorLfoGain),this.rotorLfoGain.connect(this.rotorFilter.frequency);let e=this.ctx.createGain();e.gain.value=.4,this.rotorOsc.connect(this.rotorFilter),this.rotorSubOsc.connect(e),e.connect(this.rotorFilter),this.rotorFilter.connect(this.rotorGain),this.rotorGain.connect(this.sfxGain),this.rotorOsc.start(t),this.rotorSubOsc.start(t),this.rotorLfo.start(t),this.rotorRunning=!0}stopRotor(){if(this.rotorRunning){try{let t=this.ctx?this.ctx.currentTime:0;this.rotorGain&&this.ctx&&this.rotorGain.gain.setTargetAtTime(1e-4,t,.02),this.rotorOsc&&this.rotorOsc.stop(t+.06),this.rotorSubOsc&&this.rotorSubOsc.stop(t+.06),this.rotorLfo&&this.rotorLfo.stop(t+.06)}catch{}this.rotorRunning=!1,this.rotorOsc=null,this.rotorSubOsc=null,this.rotorFilter=null,this.rotorGain=null,this.rotorLfo=null,this.rotorLfoGain=null}}_canPlaySfx(){return!this.sfxEnabled||!this._ensureContext()?!1:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx.state==="running")}_tone(t,e,n,i="sine",r=.25,a=0){if(!this._canPlaySfx())return;let o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),h=this.ctx.createGain();l.type=i,l.frequency.setValueAtTime(Math.max(20,t),o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n),h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(r,o+.008),h.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(h),h.connect(this.sfxGain),l.start(o),l.stop(o+n+.02)}_noise(t,e,n="bandpass",i=.25,r=0){if(!this._canPlaySfx()||!this.noiseBuffer)return;let a=this.ctx.currentTime+r,o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;let l=this.ctx.createBiquadFilter();l.type=n,l.frequency.setValueAtTime(e,a),l.Q.value=1.4;let h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(i,a+.01),h.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(h),h.connect(this.sfxGain),o.start(a),o.stop(a+t+.02)}playUiClick(){this._tone(420,620,.06,"triangle",.34)}playCaveCall(){this._tone(210,155,.12,"sawtooth",.36,0),this._tone(240,310,.14,"triangle",.32,.11)}playBoard(){this._tone(320,660,.09,"triangle",.42,0),this._tone(520,880,.11,"sine",.34,.06)}playDeliver(t=1){let e=523.25*Math.pow(1.06,Math.min(t-1,5));this._tone(e,e,.11,"triangle",.44,0),this._tone(e*1.25,e*1.25,.12,"triangle",.44,.07),this._tone(e*1.5,e*1.5,.18,"sine",.48,.14)}playSoftLand(){this._tone(135,68,.09,"sine",.38,0)}playHardHit(){this._tone(180,55,.16,"sawtooth",.55,0),this._noise(.14,950,"bandpass",.5,0)}playCrash(){this._tone(280,42,.36,"sawtooth",.62,0),this._noise(.35,700,"lowpass",.68,0),this._tone(480,190,.25,"triangle",.38,.12)}playSplash(t=!1){this._noise(t?.36:.2,t?800:1200,"bandpass",t?.56:.4,0),this._tone(280,560,.12,"sine",.28,.05),t&&this._tone(340,680,.14,"sine",.3,.12)}playStonePickup(){this._tone(190,260,.07,"triangle",.38,0)}playStoneDrop(){this._tone(460,170,.22,"sine",.36,0)}playTreeHit(){this._noise(.16,1800,"bandpass",.42,0),this._tone(350,520,.08,"triangle",.36,.04)}playFruitEat(){this._tone(440,660,.09,"sine",.42,0),this._tone(660,880,.09,"sine",.42,.06),this._tone(880,1175,.15,"triangle",.46,.12)}playDinoBonk(){this._tone(260,580,.08,"triangle",.56,0),this._tone(580,180,.18,"sine",.46,.05),this._tone(740,920,.1,"sine",.3,.18)}playPteroScreech(){this._tone(980,1480,.1,"sawtooth",.34,0),this._tone(1480,820,.14,"sawtooth",.3,.09)}playTriceraCharge(){this._tone(130,75,.2,"sawtooth",.44,0),this._noise(.16,480,"lowpass",.4,.02)}playDinoSneeze(){this._tone(220,520,.14,"sine",.3,0),this._noise(.32,1600,"bandpass",.58,.14)}playThunder(){this._noise(.65,220,"lowpass",.62,0)}playVictory(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>{this._tone(e,e,.16,"triangle",.48,n*.11)})}playGameOver(){[392,349.23,311.13,261.63].forEach((e,n)=>{this._tone(e,e*.94,.22,"sawtooth",.38,n*.18)})}};var An=[{id:1,password:"AMANHECER",biome:"dawn",namePt:"Vale do Amanhecer",nameEn:"Dawn Valley",tipPt:"Pedala devagar, aterra suavemente nas plataformas e leva cada passageiro ao n\xFAmero certo!",tipEn:"Pedal gently, touch down softly on platforms, and carry each passenger to their requested pad!",initialWaterY:560,maxWaterY:260,waterRiseSpeed:2.5,windBase:0,rain:!1,spawnP1:{x:165,y:444},spawnP2:{x:225,y:444},platforms:[{padId:1,x:90,y:465,w:185,h:32,hasCave:!0},{padId:2,x:405,y:345,w:170,h:30,hasCave:!0},{padId:3,x:685,y:215,w:195,h:32,hasCave:!0}],obstacles:[],trees:[{x:495,y:345,fruits:3}],stonePiles:[{x:120,y:465}],enemies:[],geysers:[],passengers:[{fromPad:1,toPad:2,type:"normal",delay:.4},{fromPad:2,toPad:3,type:"elder",delay:3},{fromPad:1,toPad:3,type:"kid",delay:7}]},{id:2,password:"BAMBU",biome:"jungle",namePt:"Desfiladeiro dos Pedais",nameEn:"Pedal Gorge",tipPt:"Apanha pedras na pilha para abanar frutas da \xE1rvore ou atordoar o pterod\xE1ctilo!",tipEn:"Pick up stones to knock fruit from trees or bonk the patrolling pterodactyl!",initialWaterY:560,maxWaterY:235,waterRiseSpeed:3,windBase:0,rain:!1,spawnP1:{x:155,y:448},spawnP2:{x:205,y:448},platforms:[{padId:1,x:70,y:470,w:175,h:32,hasCave:!0},{padId:2,x:690,y:420,w:175,h:30,hasCave:!0},{padId:3,x:375,y:295,w:185,h:30,hasCave:!0},{padId:4,x:105,y:170,w:190,h:32,hasCave:!0}],obstacles:[],trees:[{x:468,y:295,fruits:3}],stonePiles:[{x:102,y:470},{x:725,y:420}],enemies:[{type:"pterodactyl",x:520,y:210,minX:250,maxX:830,speed:95,amp:20}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:4,type:"elder",delay:2.5},{fromPad:3,toPad:4,type:"normal",delay:6.5},{fromPad:2,toPad:3,type:"kid",delay:11}]},{id:3,password:"TRICERA",biome:"canyon",namePt:"Rochedo do Tricer\xE1topo",nameEn:"Triceratops Crag",tipPt:"Cuidado ao aterrar perto do Tricer\xE1topo! Atira-lhe uma pedra antes de recolher passageiros.",tipEn:"Watch out when landing near the Triceratops! Drop a stone on it to stun it first.",initialWaterY:560,maxWaterY:220,waterRiseSpeed:3.4,windBase:6,rain:!1,spawnP1:{x:145,y:438},spawnP2:{x:195,y:438},platforms:[{padId:1,x:65,y:460,w:175,h:32,hasCave:!0},{padId:2,x:455,y:415,w:230,h:32,hasCave:!0},{padId:3,x:725,y:265,w:175,h:30,hasCave:!0},{padId:4,x:205,y:175,w:195,h:32,hasCave:!0}],obstacles:[],trees:[{x:290,y:175,fruits:3}],stonePiles:[{x:100,y:460},{x:760,y:265}],enemies:[{type:"triceratops",padId:2,x:560,y:415,minX:475,maxX:665,speed:58}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:4,type:"heavy",delay:2},{fromPad:2,toPad:3,type:"kid",delay:6.5},{fromPad:3,toPad:4,type:"elder",delay:11.5}]},{id:4,password:"CASCATA",biome:"grotto",namePt:"Cavernas da Cascata",nameEn:"Waterfall Grotto",tipPt:"Cuidado com os arcos de rocha por cima! N\xE3o deixes o rotor tocar no teto.",tipEn:"Watch the overhanging rock arches! Keep your bamboo rotor clear of ceilings.",initialWaterY:560,maxWaterY:210,waterRiseSpeed:3.8,windBase:0,rain:!1,spawnP1:{x:145,y:448},spawnP2:{x:195,y:448},platforms:[{padId:1,x:65,y:470,w:175,h:32,hasCave:!0},{padId:2,x:710,y:445,w:175,h:32,hasCave:!0},{padId:3,x:390,y:315,w:185,h:30,hasCave:!0},{padId:4,x:380,y:155,w:205,h:32,hasCave:!0}],obstacles:[{x:255,y:225,w:85,h:50},{x:625,y:225,w:85,h:50}],trees:[{x:475,y:315,fruits:3}],stonePiles:[{x:95,y:470},{x:745,y:445}],enemies:[{type:"pterodactyl",x:480,y:235,minX:110,maxX:850,speed:108,amp:16}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"elder",delay:.4},{fromPad:2,toPad:4,type:"normal",delay:2.2},{fromPad:1,toPad:4,type:"heavy",delay:7},{fromPad:2,toPad:3,type:"kid",delay:11.5}]},{id:5,password:"ESPIRRO",biome:"tropical",namePt:"Sopro do Gigante",nameEn:"Giant\u2019s Sneeze",tipPt:"Quando o Dino inchar as bochechas, prepara-te para a rajada de vento do espirro!",tipEn:"When the wall Dino puffs its cheeks, brace for a mighty sneeze gust!",initialWaterY:560,maxWaterY:205,waterRiseSpeed:4,windBase:-8,rain:!1,spawnP1:{x:150,y:448},spawnP2:{x:200,y:448},platforms:[{padId:1,x:70,y:470,w:175,h:32,hasCave:!0},{padId:2,x:690,y:430,w:185,h:32,hasCave:!0},{padId:3,x:110,y:280,w:185,h:30,hasCave:!0},{padId:4,x:635,y:170,w:200,h:32,hasCave:!0}],obstacles:[{x:425,y:260,w:110,h:48}],trees:[{x:200,y:280,fruits:3},{x:740,y:430,fruits:2}],stonePiles:[{x:100,y:470},{x:715,y:430}],enemies:[{type:"sneeze",x:40,y:340,dir:1,range:430,cycle:6},{type:"pterodactyl",x:540,y:140,minX:280,maxX:870,speed:105,amp:20}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"heavy",delay:.4},{fromPad:2,toPad:4,type:"normal",delay:2},{fromPad:1,toPad:4,type:"elder",delay:6},{fromPad:3,toPad:4,type:"heavy",delay:10.5},{fromPad:2,toPad:3,type:"kid",delay:14.5}]},{id:6,password:"GEISER",biome:"geyser",namePt:"G\xEAiseres de Vapor",nameEn:"Steam Geysers",tipPt:"Usa os jatos de vapor dos g\xEAiseres para poupar f\xF4lego ao subir para o topo!",tipEn:"Ride the rising steam geysers to save stamina on high climbs!",initialWaterY:560,maxWaterY:195,waterRiseSpeed:4.3,windBase:0,rain:!1,spawnP1:{x:135,y:453},spawnP2:{x:185,y:453},platforms:[{padId:1,x:55,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:455,w:175,h:32,hasCave:!0},{padId:3,x:390,y:365,w:175,h:30,hasCave:!0},{padId:4,x:100,y:215,w:175,h:30,hasCave:!0},{padId:5,x:645,y:155,w:205,h:32,hasCave:!0}],obstacles:[],trees:[{x:475,y:365,fruits:3},{x:188,y:215,fruits:2}],stonePiles:[{x:88,y:475},{x:755,y:455}],enemies:[{type:"pterodactyl",x:500,y:235,minX:210,maxX:830,speed:118,amp:24}],geysers:[{x:295,y:555,width:64,height:340,strength:390,period:5,phase:0},{x:605,y:555,width:64,height:360,strength:410,period:5,phase:2.5}],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:5,type:"elder",delay:2},{fromPad:3,toPad:4,type:"kid",delay:5.5},{fromPad:1,toPad:4,type:"heavy",delay:9.5},{fromPad:4,toPad:5,type:"normal",delay:14}]},{id:7,password:"TEMPESTADE",biome:"storm",namePt:"Tempestade Jur\xE1ssica",nameEn:"Jurassic Storm",tipPt:"Vento forte e chuva! Compensa o vento lateral ao aterrar e salva r\xE1pido quem est\xE1 em baixo.",tipEn:"Heavy storm winds! Counteract the crosswind on landing and evacuate lower pads fast.",initialWaterY:555,maxWaterY:190,waterRiseSpeed:4.7,windBase:28,rain:!0,spawnP1:{x:135,y:448},spawnP2:{x:185,y:448},platforms:[{padId:1,x:55,y:470,w:170,h:32,hasCave:!0},{padId:2,x:720,y:440,w:175,h:32,hasCave:!0},{padId:3,x:385,y:340,w:185,h:30,hasCave:!0},{padId:4,x:80,y:200,w:180,h:30,hasCave:!0},{padId:5,x:675,y:150,w:205,h:32,hasCave:!0}],obstacles:[{x:435,y:190,w:90,h:42}],trees:[{x:475,y:340,fruits:3},{x:760,y:440,fruits:2}],stonePiles:[{x:88,y:470},{x:418,y:340}],enemies:[{type:"triceratops",padId:3,x:475,y:340,minX:405,maxX:550,speed:64},{type:"pterodactyl",x:320,y:135,minX:230,maxX:700,speed:122,amp:18}],geysers:[],passengers:[{fromPad:1,toPad:4,type:"normal",delay:.4},{fromPad:2,toPad:5,type:"heavy",delay:1.8},{fromPad:1,toPad:3,type:"kid",delay:5.5},{fromPad:3,toPad:5,type:"elder",delay:9.5},{fromPad:4,toPad:5,type:"normal",delay:13.5}]},{id:8,password:"ESTALACTITE",biome:"cavern",namePt:"Labirinto de Estalactites",nameEn:"Stalactite Cavern",tipPt:"Navega entre as estalactites e mant\xE9m pedras prontas para atordoar os monstros!",tipEn:"Thread carefully past stalactites and keep a stone ready for the beasts!",initialWaterY:560,maxWaterY:185,waterRiseSpeed:4.9,windBase:0,rain:!1,spawnP1:{x:140,y:448},spawnP2:{x:190,y:448},platforms:[{padId:1,x:60,y:470,w:170,h:32,hasCave:!0},{padId:2,x:715,y:460,w:185,h:32,hasCave:!0},{padId:3,x:390,y:350,w:185,h:30,hasCave:!0},{padId:4,x:115,y:205,w:180,h:30,hasCave:!0},{padId:5,x:660,y:150,w:205,h:32,hasCave:!0}],obstacles:[{x:270,y:0,w:58,h:118},{x:595,y:0,w:58,h:118},{x:280,y:245,w:72,h:48},{x:610,y:255,w:72,h:48}],trees:[{x:480,y:350,fruits:3},{x:205,y:205,fruits:2}],stonePiles:[{x:92,y:470},{x:750,y:460}],enemies:[{type:"triceratops",padId:2,x:800,y:460,minX:735,maxX:880,speed:66},{type:"pterodactyl",x:470,y:180,minX:290,maxX:670,speed:128,amp:20}],geysers:[{x:320,y:555,width:58,height:300,strength:360,period:5.5,phase:0}],passengers:[{fromPad:1,toPad:4,type:"elder",delay:.4},{fromPad:2,toPad:5,type:"normal",delay:2},{fromPad:1,toPad:3,type:"heavy",delay:6},{fromPad:3,toPad:5,type:"kid",delay:10.5},{fromPad:2,toPad:4,type:"normal",delay:14.5}]},{id:9,password:"VULCAO",biome:"volcano",namePt:"Cratera do Vulc\xE3o",nameEn:"Volcano Crater",tipPt:"Dois pterod\xE1ctilos vigiam a cratera! Usa as correntes t\xE9rmicas com intelig\xEAncia.",tipEn:"Two pterodactyls guard the crater! Leverage the thermal updrafts wisely.",initialWaterY:560,maxWaterY:180,waterRiseSpeed:5.2,windBase:-18,rain:!1,spawnP1:{x:135,y:453},spawnP2:{x:185,y:453},platforms:[{padId:1,x:55,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:455,w:175,h:32,hasCave:!0},{padId:3,x:390,y:365,w:185,h:30,hasCave:!0},{padId:4,x:95,y:205,w:185,h:30,hasCave:!0},{padId:5,x:670,y:145,w:205,h:32,hasCave:!0}],obstacles:[{x:430,y:175,w:96,h:48}],trees:[{x:485,y:365,fruits:3},{x:185,y:205,fruits:3}],stonePiles:[{x:88,y:475},{x:758,y:455},{x:422,y:365}],enemies:[{type:"pterodactyl",x:350,y:270,minX:140,maxX:840,speed:126,amp:20},{type:"pterodactyl",x:640,y:115,minX:280,maxX:870,speed:134,amp:14},{type:"sneeze",x:920,y:300,dir:-1,range:360,cycle:5.5}],geysers:[{x:265,y:555,width:60,height:340,strength:395,period:4.5,phase:.5},{x:615,y:555,width:60,height:350,strength:405,period:4.5,phase:2.75}],passengers:[{fromPad:1,toPad:4,type:"heavy",delay:.4},{fromPad:2,toPad:5,type:"normal",delay:1.8},{fromPad:1,toPad:3,type:"elder",delay:5},{fromPad:2,toPad:3,type:"kid",delay:8.5},{fromPad:3,toPad:5,type:"heavy",delay:12.5},{fromPad:4,toPad:5,type:"normal",delay:16.5}]},{id:10,password:"DILUVIO",biome:"deluge",namePt:"O Grande Dil\xFAvio",nameEn:"The Great Deluge",tipPt:"Final \xE9pico! Evacua toda a tribo para o santu\xE1rio no cimo antes que o dil\xFAvio cubra tudo!",tipEn:"Epic finale! Evacuate the entire tribe to the summit sanctuary before the deluge hits!",initialWaterY:560,maxWaterY:175,waterRiseSpeed:5.5,windBase:20,rain:!0,spawnP1:{x:130,y:453},spawnP2:{x:180,y:453},platforms:[{padId:1,x:50,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:465,w:180,h:32,hasCave:!0},{padId:3,x:390,y:360,w:195,h:30,hasCave:!0},{padId:4,x:95,y:230,w:175,h:30,hasCave:!0},{padId:5,x:640,y:135,w:235,h:34,hasCave:!0}],obstacles:[{x:320,y:175,w:74,h:46},{x:530,y:0,w:54,h:95}],trees:[{x:490,y:360,fruits:3},{x:180,y:230,fruits:3}],stonePiles:[{x:84,y:475},{x:760,y:465},{x:420,y:360}],enemies:[{type:"triceratops",padId:3,x:485,y:360,minX:410,maxX:565,speed:68},{type:"pterodactyl",x:510,y:210,minX:250,maxX:850,speed:138,amp:22},{type:"sneeze",x:38,y:315,dir:1,range:360,cycle:5.8}],geysers:[{x:275,y:555,width:62,height:350,strength:415,period:4.2,phase:0}],passengers:[{fromPad:1,toPad:5,type:"elder",delay:.4},{fromPad:2,toPad:5,type:"heavy",delay:1.8},{fromPad:1,toPad:4,type:"kid",delay:5},{fromPad:2,toPad:3,type:"normal",delay:8.5},{fromPad:3,toPad:5,type:"heavy",delay:12.5},{fromPad:4,toPad:5,type:"normal",delay:16.5}]}];function _h(s){if(!s||typeof s!="string")return null;let t=s.trim().toUpperCase();return An.find(e=>e.password===t)||null}var $s={normal:{weight:1,fare:300,color:"#e67e22",hair:"#3d2415",size:1},elder:{weight:.72,fare:400,color:"#9b7b56",hair:"#e8e4dc",size:.94},heavy:{weight:1.48,fare:550,color:"#c0392b",hair:"#2a1810",size:1.24},kid:{weight:.65,fare:350,color:"#27ae60",hair:"#5a3319",size:.8}},Js=class{constructor(t,e,n){this.playerIndex=t,this.x=e,this.y=n,this.vx=0,this.vy=0,this.w=Ys,this.h=En,this.tilt=0,this.facing=1,this.rotorAngle=0,this.rotorRpm=.2,this.pedalPhase=0,this.isPedaling=!1,this.hull=Zi,this.stamina=cs,this.invulnTimer=0,this.landed=!1,this.landedPadId=null,this.passenger=null,this.carryingStone=!1,this.waterDipTimer=0,this.alive=!0,this.rescueRopeLen=0,this.skidCompress=0,this.sweatTimer=0,this.actionCooldown=0,this.bodyColor=t===0?"#d88b3a":"#3a9fd8",this.bandanaColor=t===0?"#e64227":"#2ecc71"}getWeightMultiplier(){let t=1;return this.passenger&&(t+=(this.passenger.weight-.55)*.36),this.carryingStone&&(t+=.14),t}updatePhysics(t,e,n=0){if(!this.alive)return;this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-t)),this.actionCooldown>0&&(this.actionCooldown=Math.max(0,this.actionCooldown-t)),this.skidCompress>0&&(this.skidCompress=Math.max(0,this.skidCompress-t*5));let i=!!e.up&&this.stamina>.5,r=!!e.left,a=!!e.right,o=!!e.down;if(this.isPedaling=i,this.landed){this.vx=0,this.vy=0,this.tilt*=.8,this.stamina=Math.min(cs,this.stamina+uh*t),this.rotorRpm=Math.max(.15,this.rotorRpm-t*.9),this.rotorAngle+=this.rotorRpm*14*t,i?(this.landed=!1,this.landedPadId=null,this.vy=-78,this.y-=2):(r||a)&&(this.facing=a?1:-1);return}let l=this.getWeightMultiplier(),h=rh*l;if(i){h-=ah;let d=hh*(.85+.25*l);this.stamina=Math.max(0,this.stamina-d*t),this.pedalPhase+=t*15,this.rotorRpm=Math.min(1,this.rotorRpm+t*3.4)}else this.rotorRpm=Math.max(.28,this.rotorRpm-t*.75),this.stamina=Math.min(cs,this.stamina+2.2*t),o&&(h+=lh);let c=n;r&&(c-=ul,this.facing=-1),a&&(c+=ul,this.facing=1),c-=this.vx*oh,this.vx+=c*t,this.vy+=h*t,this.vx>Xs&&(this.vx=Xs),this.vx<-Xs&&(this.vx=-Xs),this.vy<dl&&(this.vy=dl),this.vy>fl&&(this.vy=fl),this.x+=this.vx*t,this.y+=this.vy*t;let u=Math.max(-.28,Math.min(.28,this.vx/480));this.tilt+=(u-this.tilt)*Math.min(1,t*10),this.rotorAngle+=(6+this.rotorRpm*24)*t}},Kr=class{constructor(t,e,n){this.id=t,this.fromPad=e.fromPad,this.toPad=e.toPad,this.type=e.type||"normal",this.delay=e.delay||0;let i=$s[this.type]||$s.normal;this.weight=i.weight,this.fare=i.fare,this.tunicColor=i.color,this.hairColor=i.hair,this.scale=i.size;let r=n.find(a=>a.padId===this.fromPad);this.pad=r,this.x=r?r.x+56+t%3*18:100,this.y=r?r.y:400,this.vx=0,this.vy=0,this.state=this.delay<=.5?"waiting":"spawning",this.spawnTimer=this.delay,this.boardTarget=null,this.panic=!1,this.shoutText="",this.shoutTimer=0,this.bobPhase=t*1.4,this.waterBob=0,this.drownTimer=0,this.waitDuration=0,this.deliverTimer=0,this.exitTargetX=this.x}},Qr=class{constructor(t,e,n,i,r){this.x=t,this.y=e,this.vx=n,this.vy=i,this.r=7,this.ownerIndex=r,this.active=!0,this.rotation=0}update(t){this.active&&(this.vy+=460*t,this.x+=this.vx*t,this.y+=this.vy*t,this.rotation+=t*7)}},jr=class{constructor(t,e){this.x=t,this.y=e,this.vx=(Math.random()-.5)*45,this.vy=-40,this.r=9,this.active=!0,this.landed=!1,this.life=18,this.bob=Math.random()*Math.PI*2}},ta=class{constructor(t){this.type=t.type,this.x=t.x,this.y=t.y,this.baseY=t.y,this.minX=t.minX??t.x-80,this.maxX=t.maxX??t.x+80,this.speed=t.speed||90,this.dir=t.dir||1,this.amp=t.amp||18,this.padId=t.padId||null,this.range=t.range||340,this.cycle=t.cycle||6,this.phase=Math.random()*Math.PI*2,this.stunTimer=0,this.agitated=!1,this.sneezeTimer=1.5,this.isSneezing=!1,this.isInhaling=!1,this.wingPhase=0}},ea=class{constructor(t){this.x=t.x,this.y=t.y,this.width=t.width||60,this.height=t.height||320,this.strength=t.strength||380,this.period=t.period||5,this.phase=t.phase||0,this.active=!1,this.power=0}update(t){let e=(t+this.phase)%this.period/this.period;if(e>=.25&&e<=.78){this.active=!0;let n=(e-.25)/.53;this.power=Math.sin(n*Math.PI)}else this.active=!1,this.power=0}},si=class{constructor(t,e,n,i,r,a,o,l=220){this.x=t,this.y=e,this.vx=n,this.vy=i,this.color=r,this.size=a,this.life=o,this.maxLife=o,this.gravity=l}},Ti=class{constructor(t,e,n,i="#fff7d6"){this.x=t,this.y=e,this.text=n,this.color=i,this.life=1.35,this.maxLife=1.35}};var xh="ugh_remake_save_v1";function Fd(){try{return typeof window<"u"?window.localStorage:null}catch{return null}}var na=class{constructor(t={}){this.audio=t.audio||null,this.storage=t.storage!==void 0?t.storage:Fd(),this.lang=t.lang||"pt",this.onStateChange=t.onStateChange||null,this.state="title",this.playersCount=1,this.currentLevelIndex=0,this.score=0,this.levelScore=0,this.combo=1,this.comboTimer=0,this.gameOverReason="",this.progress=this._loadProgress(),this.level=An[0],this.levelTime=0,this.waterY=560,this.choppers=[],this.passengers=[],this.stones=[],this.fruits=[],this.trees=[],this.stonePiles=[],this.enemies=[],this.geysers=[],this.particles=[],this.floatingTexts=[],this.rainDrops=[],this.lightningAlpha=0,this.lightningTimer=4,this.lastStats={rescuesScore:0,timeBonus:0,hullBonus:0,totalLevelScore:0,stars:3,nextPassword:""},this.startDemo()}_loadProgress(){let t={unlockedLevel:1,highScore:0,stars:{},bestScores:{}};if(!this.storage)return t;try{let e=this.storage.getItem(xh);if(!e)return t;let n=JSON.parse(e);return{unlockedLevel:Math.max(1,Math.min(An.length,Number(n.unlockedLevel)||1)),highScore:Number(n.highScore)||0,stars:n.stars&&typeof n.stars=="object"?n.stars:{},bestScores:n.bestScores&&typeof n.bestScores=="object"?n.bestScores:{}}}catch{return t}}_saveProgress(){if(this.storage)try{this.storage.setItem(xh,JSON.stringify(this.progress))}catch{}}unlockLevel(t){t>this.progress.unlockedLevel&&(this.progress.unlockedLevel=Math.min(An.length,t),this._saveProgress())}t(t){return(pl[this.lang]||pl.pt)[t]||t}setLang(t){this.lang=t==="en"?"en":"pt",this._emitState()}_emitState(){this.onStateChange&&this.onStateChange(this.state)}_setState(t){this.state=t,t!=="playing"&&this.audio?.stopRotor(),this._emitState()}startDemo(){this._setupLevel(0,1,!0),this._setState("title"),this.audio?.setTension(0),this.audio?.playMusic("title")}startGame(t=1,e=1){let n=Math.max(0,Math.min(An.length-1,t-1));this.playersCount=e===2?2:1,n===0&&(this.score=0),this._setupLevel(n,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")}restartLevel(){this._setupLevel(this.currentLevelIndex,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")}nextLevel(){this.currentLevelIndex+1<An.length?(this._setupLevel(this.currentLevelIndex+1,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")):this._setState("campaign_victory")}togglePause(){this.state==="playing"?this._setState("paused"):this.state==="paused"&&this._setState("playing")}_setupLevel(t,e,n){if(this.currentLevelIndex=t,this.level=An[t],this.levelTime=0,this.levelScore=0,this.combo=1,this.comboTimer=0,this.gameOverReason="",this.waterY=this.level.initialWaterY,this.particles=[],this.floatingTexts=[],this.stones=[],this.fruits=[],this.trees=(this.level.trees||[]).map(i=>({x:i.x,y:i.y,fruits:i.fruits??3,maxFruits:i.fruits??3,shakeTimer:0,regrowTimer:0})),this.stonePiles=(this.level.stonePiles||[]).map(i=>({x:i.x,y:i.y})),this.enemies=(this.level.enemies||[]).map(i=>new ta(i)),this.geysers=(this.level.geysers||[]).map(i=>new ea(i)),this.choppers=[new Js(0,this.level.spawnP1.x,this.level.spawnP1.y)],!n&&e===2&&this.choppers.push(new Js(1,this.level.spawnP2.x,this.level.spawnP2.y)),this.passengers=(this.level.passengers||[]).map((i,r)=>new Kr(r+1,i,this.level.platforms)),this.rainDrops=[],this.level.rain)for(let i=0;i<85;i++)this.rainDrops.push({x:Math.random()*960,y:Math.random()*600,speed:380+Math.random()*160,len:10+Math.random()*10});this.lightningAlpha=0,this.lightningTimer=3.5}getDeliveredCount(){return this.passengers.filter(t=>t.state==="delivered").length}getFloodRatio(){let t=Math.max(1,this.level.initialWaterY-this.level.maxWaterY);return Math.max(0,Math.min(1,(this.level.initialWaterY-this.waterY)/t))}update(t,e={}){let n=Math.min(.05,Math.max(.001,t));if(this.state==="title"){this._updateDemo(n);return}if(this.state!=="playing"){this.audio?.stopRotor();return}if(this.levelTime+=n,this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-n),this.comboTimer===0&&(this.combo=1)),this.waterY>this.level.maxWaterY&&(this.waterY=Math.max(this.level.maxWaterY,this.waterY-this.level.waterRiseSpeed*n)),this.audio?.setTension(this.getFloodRatio()),this.level.rain){for(let c of this.rainDrops)c.x+=this.level.windBase*1.4*n,c.y+=c.speed*n,c.y>this.waterY&&(c.y=-10,c.x=Math.random()*960),c.x>960&&(c.x-=960),c.x<0&&(c.x+=960);this.lightningTimer-=n,this.lightningTimer<=0&&(this.lightningAlpha=.65,this.lightningTimer=6+Math.random()*7,this.audio?.playThunder()),this.lightningAlpha>0&&(this.lightningAlpha=Math.max(0,this.lightningAlpha-n*2.2))}for(let c of this.geysers)c.update(this.levelTime);for(let c of this.trees)c.shakeTimer>0&&(c.shakeTimer=Math.max(0,c.shakeTimer-n)),c.fruits<c.maxFruits&&(c.regrowTimer+=n,c.regrowTimer>=14&&(c.fruits+=1,c.regrowTimer=0));this._updateEnemies(n);let i=e.p1||{},r=e.p2||{},a=0,o=!1,l=!1;for(let c of this.choppers){if(!c.alive)continue;let u=c.playerIndex===0?i:r;this._updateChopper(c,n,u),c.landed||(l=!0),c.isPedaling&&(o=!0),c.rotorRpm>a&&(a=c.rotorRpm)}if(this.audio?.updateRotor(a,o,l||o),this._updateStones(n),this._updateFruits(n),this._updatePassengers(n),this._updateParticles(n),this.passengers.length>0&&this.getDeliveredCount()===this.passengers.length){this._completeLevel();return}this.choppers.filter(c=>c.alive).length===0&&this._triggerGameOver(this.gameOverReason||"reasonCrash")}_updateDemo(t){this.levelTime+=t;let e=this.choppers[0];if(e){let n=960*.5+Math.sin(this.levelTime*.55)*260,i=230+Math.cos(this.levelTime*.85)*55,r=n-e.x,a=i-e.y;e.vx+=(r*1.4-e.vx)*t*2.2,e.vy+=(a*1.6-e.vy)*t*2.5,e.x+=e.vx*t,e.y+=e.vy*t,e.facing=e.vx>=0?1:-1,e.tilt=Math.max(-.22,Math.min(.22,e.vx/420)),e.rotorRpm=.85,e.rotorAngle+=24*t,e.pedalPhase+=12*t,e.isPedaling=!0}this.audio?.stopRotor()}_computeWindAt(t,e){let n=this.level.windBase?this.level.windBase+Math.sin(this.levelTime*.8)*14:0;for(let i of this.enemies)if(i.type==="sneeze"&&i.isSneezing&&i.stunTimer<=0){let r=Math.abs(e-i.y)<55,a=(t-i.x)*i.dir;r&&a>=0&&a<=i.range&&(n+=i.dir*320)}return n}_updateChopper(t,e,n){let i=this._computeWindAt(t.x,t.y);if(!t.landed)for(let u of this.geysers)u.active&&Math.abs(t.x-u.x)<u.width*.55&&t.y<=u.y&&t.y>=u.y-u.height&&(t.vy-=u.strength*u.power*e,Math.random()<.28&&this.particles.push(new si(t.x+(Math.random()-.5)*26,t.y+16,(Math.random()-.5)*30,-90-Math.random()*80,"rgba(240, 250, 255, 0.75)",4+Math.random()*4,.45,-30)));t.stamina<25&&t.isPedaling&&(t.sweatTimer+=e,t.sweatTimer>.25&&(t.sweatTimer=0,this.particles.push(new si(t.x+t.facing*8,t.y-8,t.facing*35,-35,"#89d4ff",3,.45,250))));let r=t.y,a=t.x;t.updatePhysics(e,n,i);let o=Ys*.5,l=En*.5;if(t.x<o+4?(t.x=o+4,t.vx=Math.abs(t.vx)*.35):t.x>960-o-4&&(t.x=960-o-4,t.vx=-Math.abs(t.vx)*.35),t.y<l+8&&(t.y=l+8,t.vy<-160&&t.invulnTimer===0&&this._damageChopper(t,1,"reasonCrash"),t.vy=Math.max(25,Math.abs(t.vy)*.35)),n.action&&t.actionCooldown===0){if(t.carryingStone){let u=new Qr(t.x,t.y+16,t.vx*.65+t.facing*75,Math.max(30,t.vy*.3+45),t.playerIndex);this.stones.push(u),t.carryingStone=!1,t.actionCooldown=.35,this.audio?.playStoneDrop()}else for(let u of this.stonePiles)if(Math.abs(t.x-u.x)<46&&Math.abs(t.y+l-u.y)<38){t.carryingStone=!0,t.actionCooldown=.35,this.audio?.playStonePickup(),this.floatingTexts.push(new Ti(t.x,t.y-26,this.t("shoutStone"),"#f3d285"));break}}let h=[...this.level.platforms.map(u=>({...u,isPad:!0})),...(this.level.obstacles||[]).map(u=>({...u,isPad:!1,padId:null}))];for(let u of h){let d=u.isPad&&u.y>=this.waterY-4;this._resolveBoxCollision(t,a,r,u,d)}if(t.y+l>=this.waterY?(t.landed=!1,t.landedPadId=null,t._inWater||(t._inWater=!0,this.audio?.playSplash(!1),this._spawnSplash(t.x,this.waterY,10)),t.waterDipTimer+=e,t.vx*=Math.pow(.2,e),t.vy-=130*e,t.waterDipTimer>.72&&(t.hull=0,t.alive=!1,this.gameOverReason="reasonDrown",this.audio?.playSplash(!0),this._spawnSplash(t.x,this.waterY,22))):(t._inWater=!1,t.waterDipTimer=Math.max(0,t.waterDipTimer-e*2.5)),t.invulnTimer<=0&&t.alive){for(let u of this.enemies)if(!(u.stunTimer>0)){if(u.type==="pterodactyl"){if(Math.hypot(t.x-u.x,t.y-u.y)<32){this._damageChopper(t,1,"reasonCrash"),t.vx=(t.x<u.x?-1:1)*145,t.vy=-105;break}}else if(u.type==="triceratops"&&Math.hypot(t.x-u.x,t.y+8-(u.y-16))<34){this._damageChopper(t,1,"reasonCrash"),t.vx=(t.x<u.x?-1:1)*155,t.vy=-135,t.landed=!1,t.landedPadId=null;break}}}}_resolveBoxCollision(t,e,n,i,r){let a=Ys*.5,o=En*.5,l=t.x-a,h=t.x+a,c=t.y-o,u=t.y+o;if(h<=i.x||l>=i.x+i.w||u<=i.y||c>=i.y+i.h)return;let d=n+o,p=n-o;if(d<=i.y+10&&t.vy>=0&&!r){let g=t.vy;t.y=i.y-o;for(let v of this.passengers)v.state==="waiting"&&v.fromPad===i.padId&&Math.abs(t.x-v.x)<22&&(v.state="swimming",v.y=Math.min(this.waterY,i.y+24),v.x=t.x<i.x+i.w/2?i.x-18:i.x+i.w+18,v.drownTimer=15,v.shoutText=this.t("shoutWater"),v.shoutTimer=3,this.audio?.playSplash(!1),this._spawnSplash(v.x,this.waterY,10));g>qi?(t.vy=-90,t.skidCompress=1,this._damageChopper(t,2,"reasonCrash")):g>Yi?(t.vy=-55,t.skidCompress=1,this._damageChopper(t,1,"reasonCrash")):(!t.landed&&g>30&&(this.audio?.playSoftLand(),this._spawnDust(t.x,i.y,5)),t.vy=0,t.vx=0,t.landed=!0,t.landedPadId=i.padId,t.skidCompress=Math.max(t.skidCompress,Math.min(1,g/Yi)));return}if(p>=i.y+i.h-10&&t.vy<=0){t.y=i.y+i.h+o+1,t.vy=Math.max(65,Math.abs(t.vy)*.45),t.invulnTimer<=0&&this._damageChopper(t,1,"reasonCrash");return}e<i.x+i.w*.5?t.x=i.x-a-1:t.x=i.x+i.w+a+1,Math.abs(t.vx)>ch&&t.invulnTimer<=0&&this._damageChopper(t,1,"reasonCrash"),t.vx=-t.vx*.45}_damageChopper(t,e,n){!t.alive||t.invulnTimer>0||(t.hull=Math.max(0,t.hull-e),t.invulnTimer=1.25,this.combo=1,this._spawnSplinters(t.x,t.y,e>1?14:8),t.hull<=0?(t.alive=!1,this.gameOverReason=n||"reasonCrash",this.audio?.playCrash()):this.audio?.playHardHit())}_updateEnemies(t){for(let e of this.enemies){if(e.stunTimer>0){e.stunTimer=Math.max(0,e.stunTimer-t),e.isSneezing=!1,e.isInhaling=!1;continue}if(e.type==="pterodactyl")e.phase+=t*3.2,e.wingPhase+=t*11,e.x+=e.dir*e.speed*t,e.x<=e.minX?(e.x=e.minX,e.dir=1,Math.random()<.35&&this.audio?.playPteroScreech()):e.x>=e.maxX&&(e.x=e.maxX,e.dir=-1,Math.random()<.35&&this.audio?.playPteroScreech()),e.y=e.baseY+Math.sin(e.phase)*e.amp;else if(e.type==="triceratops"){let n=this.choppers.find(i=>i.alive&&i.landed&&i.landedPadId===e.padId);n?(e.agitated||(e.agitated=!0,this.audio?.playTriceraCharge()),e.dir=n.x>=e.x?1:-1,e.x+=e.dir*e.speed*2.05*t):(e.agitated=!1,e.x+=e.dir*e.speed*t,e.x<=e.minX?(e.x=e.minX,e.dir=1):e.x>=e.maxX&&(e.x=e.maxX,e.dir=-1)),e.x=Math.max(e.minX,Math.min(e.maxX,e.x))}else if(e.type==="sneeze"){e.sneezeTimer=(e.sneezeTimer+t)%e.cycle;let n=e.cycle-2.4,i=e.cycle-1.3,r=e.isSneezing;e.isInhaling=e.sneezeTimer>=n&&e.sneezeTimer<i,e.isSneezing=e.sneezeTimer>=i,e.isSneezing&&!r&&this.audio?.playDinoSneeze()}}}_updateStones(t){for(let e of this.stones){if(!e.active)continue;e.update(t);for(let i of this.trees){let r=i.x,a=i.y-48;if(Math.hypot(e.x-r,e.y-a)<34){e.active=!1,i.shakeTimer=.55,this.audio?.playTreeHit(),this._spawnLeaves(r,a,8),i.fruits>0&&(i.fruits-=1,this.fruits.push(new jr(r+(Math.random()-.5)*24,a+14)));break}}if(!e.active)continue;for(let i of this.enemies)if(i.type==="sneeze"){if(Math.hypot(e.x-i.x,e.y-i.y)<36&&i.stunTimer<=0){i.stunTimer=6.5,e.active=!1,this.score+=250,this.levelScore+=250,this.audio?.playDinoBonk(),this.floatingTexts.push(new Ti(i.x,i.y-34,"BONK! +250","#ffe57f"));break}}else{let r=i.type==="triceratops"?i.y-16:i.y;if(Math.hypot(e.x-i.x,e.y-r)<34&&i.stunTimer<=0){i.stunTimer=6,i.agitated=!1,e.active=!1,this.score+=250,this.levelScore+=250,this.audio?.playDinoBonk(),this.floatingTexts.push(new Ti(i.x,r-28,"BONK! +250","#ffe57f"));break}}if(!e.active)continue;let n=[...this.level.platforms,...this.level.obstacles||[]];for(let i of n)if(e.x>i.x&&e.x<i.x+i.w&&e.y+e.r>=i.y&&e.y<i.y+i.h){e.active=!1,this._spawnDust(e.x,i.y,4);break}e.active&&e.y>=this.waterY&&(e.active=!1,this.audio?.playSplash(!1),this._spawnSplash(e.x,this.waterY,7))}this.stones=this.stones.filter(e=>e.active&&e.y<630)}_updateFruits(t){for(let e of this.fruits)if(e.active){if(e.life-=t,e.bob+=t*4,e.life<=0){e.active=!1;continue}if(e.landed)e.y>=this.waterY-4&&(e.y=this.waterY-4);else{e.vy+=290*t,e.x+=e.vx*t,e.y+=e.vy*t;for(let n of this.level.platforms)n.y<this.waterY&&e.x>=n.x&&e.x<=n.x+n.w&&e.y+e.r>=n.y&&e.y-e.r<=n.y+12&&e.vy>0&&(e.y=n.y-e.r,e.vy=-e.vy*.35,e.vx*=.5,Math.abs(e.vy)<35&&(e.vy=0,e.vx=0,e.landed=!0));e.y>=this.waterY-4&&(e.y=this.waterY-4,e.vy=0,e.vx*=.85)}for(let n of this.choppers)if(n.alive&&Math.hypot(n.x-e.x,n.y-e.y)<32){e.active=!1,n.stamina=Math.min(cs,n.stamina+dh),this.score+=100,this.levelScore+=100,this.audio?.playFruitEat(),this.floatingTexts.push(new Ti(n.x,n.y-28,"+F\xD4LEGO +100","#a8ff78"));break}}this.fruits=this.fruits.filter(e=>e.active)}_updatePassengers(t){let e=this.level.platforms.filter(i=>i.y<this.waterY-6),n=e.length?e.reduce((i,r)=>r.y<i.y?r:i,e[0]):null;for(let i of this.passengers){if(i.bobPhase+=t*5,i.shoutTimer>0&&(i.shoutTimer=Math.max(0,i.shoutTimer-t)),i.state==="spawning"){i.spawnTimer-=t,i.spawnTimer<=0&&(i.state="waiting",i.shoutText=`${this.t("shoutPad")} ${i.toPad}!`,i.shoutTimer=3.2,this.audio?.playCaveCall());continue}if(i.state==="waiting"){if(i.waitDuration+=t,i.pad&&this.waterY<=i.pad.y+4){i.state="swimming",i.y=this.waterY,i.drownTimer=15,i.panic=!0,i.shoutText=this.t("shoutHelp"),i.shoutTimer=4,this.audio?.playSplash(!1),this._spawnSplash(i.x,this.waterY,10);continue}i.pad&&this.waterY-i.pad.y<60?(i.panic=!0,i.shoutTimer<=0&&(i.shoutText=this.t("shoutWater"),i.shoutTimer=2)):i.shoutTimer<=0&&(i.shoutText=`${i.toPad}!`,i.shoutTimer=2.6);for(let r of this.choppers){if(!r.alive||r.passenger)continue;let a=r.landed&&r.landedPadId===i.fromPad,o=Math.abs(r.x-i.x)<42&&Math.abs(r.y+En*.5-i.y)<18&&Math.abs(r.vy)<45;if(a||o){let l=r.x-i.x;if(Math.abs(l)<28){this._boardPassenger(i,r);break}else i.x+=Math.sign(l)*65*t}}}else if(i.state==="swimming"){if(i.y=this.waterY,i.waterBob+=t*4,i.drownTimer-=t,i.drownTimer<=0){this._triggerGameOver("reasonFlood");return}for(let r of this.choppers){if(!r.alive||r.passenger||r.landed)continue;let a=Math.abs(r.x-i.x),o=i.y-r.y;if(a<36&&o>=12&&o<=76){if(r.rescueRopeLen=o,i.x+=(r.x-i.x)*Math.min(1,t*6),i.drownTimer=Math.min(15,i.drownTimer+t*1.4),o<36){this._boardPassenger(i,r),r.rescueRopeLen=0;break}}else r.rescueRopeLen>0&&(r.rescueRopeLen=Math.max(0,r.rescueRopeLen-t*120))}}else if(i.state==="aboard"){let r=this.choppers.find(h=>h.passenger===i);if(!r||!r.alive){i.state="swimming",i.y=Math.min(this.waterY,i.y),i.drownTimer=14;continue}i.x=r.x-r.facing*6,i.y=r.y+4;let a=this.level.platforms.find(h=>h.padId===i.toPad),o=a&&a.y>=this.waterY-4;r.landed&&(r.landedPadId===i.toPad||o&&n&&r.landedPadId===n.padId)&&this._deliverPassenger(i,r)}else i.state==="exiting"&&(i.deliverTimer-=t,i.x+=(i.exitTargetX-i.x)*Math.min(1,t*4.5),i.deliverTimer<=0&&(i.state="delivered"))}}_boardPassenger(t,e){t.state="aboard",t.panic=!1,t.shoutText=`${t.toPad}!`,t.shoutTimer=2,e.passenger=t,this.audio?.playBoard()}_deliverPassenger(t,e){e.passenger=null,t.state="exiting",t.deliverTimer=.7;let n=this.level.platforms.find(o=>o.padId===e.landedPadId);t.y=n?n.y:e.y+En*.5,t.exitTargetX=n?n.x+28:t.x,t.shoutText=this.t("shoutThanks"),t.shoutTimer=1.4;let i=Math.round(Math.max(0,220-t.waitDuration*5.5)),r=Math.round((t.fare+i)*this.combo);this.score+=r,this.levelScore+=r,this.combo=Math.min(5,this.combo+1),this.comboTimer=24,this.audio?.playDeliver(this.combo-1);let a=this.combo>2?`+${r} (x${this.combo-1})`:`+${r}`;this.floatingTexts.push(new Ti(e.x,e.y-30,a,"#ffe066"))}_completeLevel(){let e=Math.max(0,Math.round((this.waterY-this.level.maxWaterY)*.8))*4,i=this.choppers.reduce((u,d)=>u+(d.alive?d.hull:0),0)*200;this.score+=e+i,this.levelScore+=e+i;let r=this.choppers.reduce((u,d)=>u+d.hull,0)/(this.choppers.length*Zi),a=1;r>=.66&&this.getFloodRatio()<.88&&(a=2),r>=.99&&this.getFloodRatio()<.75&&(a=3);let o=this.level.id,l=this.progress.stars[o]||0;a>l&&(this.progress.stars[o]=a);let h=this.progress.bestScores[o]||0;this.levelScore>h&&(this.progress.bestScores[o]=this.levelScore),this.score>this.progress.highScore&&(this.progress.highScore=this.score);let c=An[this.currentLevelIndex+1]||null;c&&this.unlockLevel(c.id),this._saveProgress(),this.lastStats={rescuesScore:this.levelScore-e-i,timeBonus:e,hullBonus:i,totalLevelScore:this.levelScore,stars:a,nextPassword:c?c.password:""},this.audio?.playVictory(),this.currentLevelIndex+1>=An.length?this._setState("campaign_victory"):this._setState("level_complete")}_triggerGameOver(t){this.gameOverReason=t,this.score>this.progress.highScore&&(this.progress.highScore=this.score,this._saveProgress()),this.audio?.playGameOver(),this._setState("game_over")}_updateParticles(t){for(let e of this.particles)e.life-=t,e.vy+=e.gravity*t,e.x+=e.vx*t,e.y+=e.vy*t;this.particles=this.particles.filter(e=>e.life>0);for(let e of this.floatingTexts)e.life-=t,e.y-=28*t;this.floatingTexts=this.floatingTexts.filter(e=>e.life>0)}_spawnSplash(t,e,n){for(let i=0;i<n;i++)this.particles.push(new si(t+(Math.random()-.5)*20,e,(Math.random()-.5)*140,-60-Math.random()*140,"#d8fbff",3+Math.random()*3,.45+Math.random()*.25,340))}_spawnDust(t,e,n){for(let i=0;i<n;i++)this.particles.push(new si(t+(Math.random()-.5)*24,e-2,(Math.random()-.5)*80,-20-Math.random()*35,"rgba(220, 195, 155, 0.75)",3+Math.random()*3,.35+Math.random()*.2,20))}_spawnSplinters(t,e,n){for(let i=0;i<n;i++)this.particles.push(new si(t,e,(Math.random()-.5)*220,-90-Math.random()*140,i%2===0?"#c9893a":"#6f9d3a",3+Math.random()*4,.65+Math.random()*.35,380))}_spawnLeaves(t,e,n){for(let i=0;i<n;i++)this.particles.push(new si(t+(Math.random()-.5)*32,e,(Math.random()-.5)*90,-20-Math.random()*60,"#59a335",4+Math.random()*3,.7+Math.random()*.4,120))}};var yh=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],ds={" ":["00","00","00","00","00","00","00"],0:["0000","0110","1001","1001","1001","0110","0000"],1:["0000","0100","1100","0100","0100","1110","0000"],2:["0000","1110","0001","0110","1000","1111","0000"],3:["0000","1110","0001","0110","0001","1110","0000"],4:["0000","1010","1010","1111","0010","0010","0000"],5:["0000","1111","1000","1110","0001","1110","0000"],6:["0000","0111","1000","1110","1001","0110","0000"],7:["0000","1111","0001","0010","0100","0100","0000"],8:["0000","0110","1001","0110","1001","0110","0000"],9:["0000","0110","1001","0111","0001","1110","0000"],A:["0000","0110","1001","1111","1001","1001","0000"],B:["0000","1110","1001","1110","1001","1110","0000"],C:["0000","0111","1000","1000","1000","0111","0000"],D:["0000","1110","1001","1001","1001","1110","0000"],E:["0000","1111","1000","1110","1000","1111","0000"],F:["0000","1111","1000","1110","1000","1000","0000"],G:["0000","0111","1000","1011","1001","0110","0000"],H:["0000","1001","1001","1111","1001","1001","0000"],I:["000","111","010","010","010","111","000"],J:["0000","0001","0001","0001","1001","0110","0000"],K:["0000","1001","1010","1100","1010","1001","0000"],L:["0000","1000","1000","1000","1000","1111","0000"],M:["00000","10001","11011","10101","10001","10001","00000"],N:["0000","1001","1101","1011","1001","1001","0000"],O:["0000","0110","1001","1001","1001","0110","0000"],P:["0000","1110","1001","1110","1000","1000","0000"],Q:["0000","0110","1001","1001","1011","0111","0000"],R:["0000","1110","1001","1110","1010","1001","0000"],S:["0000","0111","1000","0110","0001","1110","0000"],T:["00000","11111","00100","00100","00100","00100","00000"],U:["0000","1001","1001","1001","1001","0110","0000"],V:["0000","1001","1001","1001","0110","0110","0000"],W:["00000","10001","10001","10101","11011","10001","00000"],X:["0000","1001","0110","0110","0110","1001","0000"],Y:["00000","10001","01010","00100","00100","00100","00000"],Z:["0000","1111","0010","0100","1000","1111","0000"],\u00C1:["0010","0110","1001","1111","1001","1001","0000"],\u00C0:["0100","0110","1001","1111","1001","1001","0000"],\u00C2:["0110","1001","1111","1001","1001","1001","0000"],\u00C3:["1101","0110","1001","1111","1001","1001","0000"],\u00C9:["0010","1111","1000","1110","1000","1111","0000"],\u00CA:["0110","1111","1000","1110","1000","1111","0000"],\u00CD:["010","111","010","010","010","111","000"],\u00D3:["0010","0110","1001","1001","1001","0110","0000"],\u00D4:["0110","1001","1001","1001","1001","0110","0000"],\u00D5:["1101","0110","1001","1001","1001","0110","0000"],\u00DA:["0010","1001","1001","1001","1001","0110","0000"],\u00C7:["0000","0111","1000","1000","1000","0111","0010"],"!":["00","10","10","10","00","10","00"],"+":["000","000","010","111","010","000","000"],"-":["000","000","000","111","000","000","000"],"/":["000","001","001","010","100","100","000"],":":["00","00","10","00","10","00","00"],".":["00","00","00","00","00","10","00"],"?":["0000","0110","1001","0010","0000","0010","0000"],"(":["00","01","10","10","10","01","00"],")":["00","10","01","01","01","10","00"]};function xl(s){let t=String(s||"").toUpperCase(),e=0;for(let n=0;n<t.length;n++){let i=ds[t[n]]||ds[" "];e+=i[0].length+(n<t.length-1?1:0)}return e}function Ks(s,t,e,n,i,r=null,a="center"){let o=String(t||"").toUpperCase(),l=xl(o),h=Math.round(e);a==="center"?h=Math.round(e-l*.5):a==="right"&&(h=Math.round(e-l));let c=Math.round(n-3);if(r){s.fillStyle=r;let u=h;for(let d=0;d<o.length;d++){let p=ds[o[d]]||ds[" "];for(let g=0;g<p.length;g++)for(let v=0;v<p[g].length;v++)p[g][v]==="1"&&(s.fillRect(u+v-1,c+g,3,1),s.fillRect(u+v,c+g-1,1,3));u+=p[0].length+1}}s.fillStyle=i;for(let u=0;u<o.length;u++){let d=ds[o[u]]||ds[" "];for(let p=0;p<d.length;p++)for(let g=0;g<d[p].length;g++)d[p][g]==="1"&&s.fillRect(h+g,c+p,1,1);h+=d[0].length+1}}var Bd={chopperFrame0:["..............kkk...............",".............kBBBk..............","............kkdddkk.............","...........kbBkkkBbk............","....kk....kBk.khhk..kBk.........","...krrk...kb.krrrrk..kBk........","..krBrrk.kb.krhswsk...kBk.......","..kGGrBkkkBkkhssssSk...kBk......","...kggbbbbbbbbhhssSkk..kdk......","...kBBBBbkkkkdbBbbBkkk.kdk......","..kkbbddk....kbBBbbbBkkBBk......","....kkk......kbbkBBkbbbBbk......",".............kdkssksdkkdk.......",".............kbBBBBbk.kdk.......","............kBkkddkkBkkdk.......","...........kdk......kdk..kk.....","..........kdk........kdkkBBk....","........kkBBBBBBBBBBBBBBBBk.....","........kkkkkkkkkkkkkkkkkk......","................................"],chopperFrame1:["..............kkk...............",".............kBBBk..............","............kkdddkk.............","...........kbBkkkBbk............","....kk....kBk.khhk..kBk.........","...krrk...kb.krrrrk..kBk........","..krBrrk.kb.krhswsk...kBk.......","..kGGrBkkkBkkhssssSk...kBk......","...kggbbbbbbbbhhssSkk..kdk......","...kBBBBbkkkkdBBbbbBkk.kdk......","..kkbbddk....kbBbbBbbkkBBk......","....kkk......kdkbBBkbbBBbk......",".............ksskdksdkkdk.......",".............kbBBBBbk.kdk.......","............kBkkddkkBkkdk.......","...........kdk......kdk..kk.....","..........kdk........kdkkBBk....","........kkBBBBBBBBBBBBBBBBk.....","........kkkkkkkkkkkkkkkkkk......","................................"],passengerNormal0:["....kkkk....","...khhhhk...","..khhssssk..","..khsSskSk..","...kssssk...","..kkTTTTkk..",".kttTkkTttk.",".ksttTTttsk.","..kkttttkk..","...ktTttk...","...kttttk...","...ksSSsk...","...ks..sk...","...kS..Sk...","..kkS..Skk..","..kkk..kkk..","............"],passengerNormal1:[".........kk.","....kkkkksk.","...khhhhssk.","..khhssssk..","..khsSskSk..","...kssssk...","..kkTTTTkk..",".ksttTtkk...","..kttttkk...","...ktTttk...","...kttttk...","...ksSSsk...","...ks..sk...","...kS..Sk...","..kkS..Skk..","..kkk..kkk..","............"],passengerElder0:["....kkkk....","...kwwwwk...","..kwwssssk..","..kwsSskSk..","...kwwwwk...","..kkwwwwkk..",".kttTwwTttk.","kctttwwttsk.","kc.kttttkk..","kc.ktTttk...","kc.kttttk...","kc.ksSSsk...","kc.ks..sk...","kc.kS..Sk...","kckkS..Skk..","kckkk..kkk..","............"],passengerElder1:[".........kk.","....kkkkksk.","...kwwwwssk.","..kwwssssk..","..kwsSskSk..","...kwwwwk...","..kkwwwwkk..","kctttwwtk...","kc.kwwwwk...","kc.ktTttk...","kc.kttttk...","kc.ksSSsk...","kc.ks..sk...","kc.kS..Sk...","kckkS..Skk..","kckkk..kkk..","............"],passengerHeavy0:["...kkkkkk...","..khhhhhhk..",".khhssssssk.",".khsSsksSsk.","..kssssssk..",".kkTTTTTTkk.","kTTTccccTTTk","ksttTTTTttsk","kttttttttttk",".kttttttttk.",".kttTccTttk.","..kssSSssk..","..kss..ssk..","..kSS..SSk..",".kkSS..SSkk.",".kkkk..kkkk.","............"],passengerHeavy1:["..........kk","...kkkkkkssk","..khhhhhhssk",".khhssssssk.",".khsSsksSsk.","..kssssssk..",".kkTTTTTTkk.","kTTTccccTTk.","ksttTTTTttk.",".kttttttttk.",".kttTccTttk.","..kssSSssk..","..kss..ssk..","..kSS..SSk..",".kkSS..SSkk.",".kkkk..kkkk.","............"],passengerKid0:["............","............","....kkkk....","...khhhhk...","..khhssssk..","..khsSskSk..","...kssssk...","...kTTTTk...","..kstTTtsk..","..kttttttk..","...kttttk...","...ks..sk...","...ks..sk...","..kkS..Skk..","..kkk..kkk..","............","............"],passengerKid1:["............",".........kk.","....kkkkksk.","...khhhhssk.","..khhssssk..","..khsSskSk..","...kssssk...","...kTTTTk...","..kstTTtk...","...kttttk...","...kttttk...","...ks..sk...","...ks..sk...","..kkS..Skk..","..kkk..kkk..","............","............"],ptero0:["......kkk...............",".....kPPPk..............","....kPPPPpk.............","....kPPPppk..kkk........",".....kPpppk.kpppk.......","......kpppkkmmpwk.kkk...",".....kmmmmmmmmmmmkYYyk..","..kkkmmmmmmmmmmmmYYYYYk.",".kmmmmmkkkkmmmmmkkkkkk..","..kkkk.....kkkk.........","........................","........................","........................","........................","........................"],ptero1:["........................","........................",".............kkk........","............kpppk.......",".....kkkkkkkmmpwk.kkk...","..kkkPPPPppmmmmmmkYYyk..",".kmmPPPPppmmmmmmmYYYYYk.","..kkkkkppmmmmmmmkkkkkk..","......kkkk.kkkk.........","........................","........................","........................","........................","........................","........................"],ptero2:["........................","........................",".............kkk........","............kpppk.......","...........kmmpwk.kkk...","..kkkkkkkkkmmmmmmkYYyk..",".kmmmmmmmmmmmmmmmYYYYYk.","..kkkkkpppmmmmmmkkkkkk..",".....kPPppk.kkkk........","....kPPPppk.............","....kPPppk..............",".....kPpk...............","......kk................","........................","........................"],tricera0:["................kkkk........","...............kffffk.......","......kkkkkkk.kfGGGGfk...kk.","....kkGGGGGGGkfGGGGGGk..kwwk","..kkGGGGgggggkfGGggGGkkkwwk.",".kGGGGgggggggkkggggggkkwk...","kGGGgggggddddkfggwkggGGk....","kggddddddddddkffgggggggkkkk.","kddggggddddddkffgggggggwwkwk","kddggggggggggkffggggggggkkk.",".kkddddddggggggddddddkkk....","..kdddsk.kdddddk.kdddk......","..kdddk...kdddk...kdddk.....","..kddwk...kddwk...kddwk.....","..kkkkk...kkkkk...kkkkk.....","............................","............................"],tricera1:["................kkkk........","...............kffffk.......","......kkkkkkk.kfGGGGfk...kk.","....kkGGGGGGGkfGGGGGGk..kwwk","..kkGGGGgggggkfGGggGGkkkwwk.",".kGGGGgggggggkkggggggkkwk...","kGGGgggggddddkfggwkggGGk....","kggddddddddddkffgggggggkkkk.","kddggggddddddkffgggggggwwkwk","kddggggggggggkffggggggggkkk.",".kkddddddggggggddddddkkk....","...kdddk..kdddsk..kdddk.....","...kdddk...kdddk...kdddk....","...kddwk...kddwk...kddwk....","...kkkkk...kkkkk...kkkkk....","............................","............................"],sneezeIdle:["....kkkkkk........","..kkGGGGGGkk......",".kGGggggggggk.....","kGGggggwkggggk....","kGgggggkkgggggk...","kggggggggggggggk..","kggggdddgggggggk..","kgggddddrrrrrrrrk.","kgggdddrrrrrrrrrk.","kggggddrrrrrrrrk..",".kggggggggggggk...",".kdddggggggdddk...","..kkddddddddkk....","....kkkkkkkk......","..................",".................."],sneezeInhale:["...kkkkkkkk.......",".kkGGGGGGGGkk.....","kGGGgggggggggk....","kGGggggwkgggggk...","kGgggggkkggggggk..","kgggggggggrrrrrk..","kggggdddgrrrrrrrk.","kgggddddrrrrrrrrk.","kgggddddrrrrrrrrk.","kggggddgrrrrrrrk..","kgggggggggrrrrrk..",".kdddgggggggggk...",".kkdddddddddkk....","...kkkkkkkkk......","..................",".................."],sneezeBlast:["....kkkkkk........","..kkGGGGGGkk......",".kGGggggggggk.....","kGGggggwkggggk....","kGgggggkkgggggk...","kggggggggggggggk..","kggggdddggggwwwwk.","kgggddddrrrrrrrrk.","kgggdddrrrrrrrrrk.","kggggddgggggwwwwk.",".kggggggggggggk...",".kdddggggggdddk...","..kkddddddddkk....","....kkkkkkkk......","..................",".................."],treeCrown:["........kkkkkkkkkk........","......kkGGGGGGGGGGkk......","....kkGGGGGGggggGGGGkk....","...kGGGGggggggggggGGGGk...","..kGGGggggggggggggggGGGk..",".kGGgggggGGGGggggggggggGk.",".kGgggggGGGGGGggggggggggk.","kGGggggggggggggggGGGGggggk","kGggggddddggggggggGGGGgggk","kggggddddddggggggggggggggk","kgggddddddddgggggddddggggk",".kggddddddddddddddddddggk.",".kddddddddddddddddddddddk.","..kkddddddddddddddddddkk..","....kkkkddddddddddkkkk....","........kkkkkkkkkk........","..........................",".........................."],fruit:["...kgg.","..kggk.",".kwoork","koooork","kooorrk",".krrrk.","..kkk.."],stone:["..kkk..",".kllmk.","klmmmdk","kmmdddk",".kdddk.","..kkk.."],stonePile:[".....kkkk.......","....kllmmk......","....kmmddk......",".kkkkkdddkkkkk..","kllmmkddkllmmmk.","kmmdddkkmmddddk.","kdddddkdddddkkk.",".kkkkk.kkkkk....","................"],torch0:["...y...","..yoy..","..ror..",".kror..","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."],torch1:["..y....","...oy..","..ror..","..rork.","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."],torch2:["....y..","..yo...",".yror..","..rokk.","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."]},_l=new Map;function vn(s,t,e=!1){let n=Bd[s];if(!n||typeof document>"u")return null;let i=Object.keys(t).sort().map(c=>`${c}:${t[c]}`).join("|"),r=`${s}|${e?1:0}|${i}`;if(_l.has(r))return _l.get(r);let a=n.length,o=n[0].length,l=document.createElement("canvas");l.width=o,l.height=a;let h=l.getContext("2d");h.imageSmoothingEnabled=!1;for(let c=0;c<a;c++){let u=n[c];for(let d=0;d<o;d++){let p=u[d];if(p===".")continue;let g=t[p];if(!g)continue;h.fillStyle=g;let v=e?o-1-d:d;h.fillRect(v,c,1,1)}}return _l.set(r,l),l}var fn={chopper0:{k:"#1e110a",b:"#c47f35",B:"#f0bb65",d:"#73431a",s:"#ebbd94",S:"#c48a5f",h:"#3b2012",r:"#e64227",g:"#4f8f33",G:"#88cf53",w:"#f6e8c8"},chopper1:{k:"#1e110a",b:"#398ec4",B:"#72c4f5",d:"#1e5378",s:"#ebbd94",S:"#c48a5f",h:"#3b2012",r:"#2ecc71",g:"#4f8f33",G:"#88cf53",w:"#f6e8c8"},normal:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#3d2415",t:"#d86c1e",T:"#f59b42",c:"#8a5226",w:"#f6eedc"},elder:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#d6d0c4",t:"#7f6343",T:"#b39069",c:"#8c5b2e",w:"#f5f1e6"},heavy:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#2a1810",t:"#a82b1e",T:"#e34b39",c:"#f0c965",w:"#f6eedc"},kid:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#5a3319",t:"#239452",T:"#4cd480",c:"#8a5226",w:"#f6eedc"},ptero:{k:"#1e110a",p:"#7d4368",P:"#b56b96",m:"#9e5882",y:"#d98f32",Y:"#ffd066",w:"#ffffff"},triceraCalm:{k:"#1e110a",g:"#5d8a49",G:"#8ec26d",d:"#3f6130",f:"#37542a",w:"#f5eedc",s:"#4f753d"},triceraAngry:{k:"#1e110a",g:"#c94c2c",G:"#f07b51",d:"#872814",f:"#6b1c0b",w:"#fff3cc",s:"#a6351a"},sneeze:{k:"#1e110a",g:"#6f9442",G:"#9ec95f",d:"#476326",r:"#e67367",w:"#ffffff"},fruit:{k:"#1e110a",r:"#d9411e",o:"#ff7833",w:"#fff3c4",g:"#59b336"},stone:{k:"#1e110a",d:"#595650",m:"#858178",l:"#b8b3a8"},torch:{k:"#1e110a",b:"#9e632b",d:"#593414",r:"#e64a19",o:"#ffa726",y:"#fff59d"}};function ri(s,t){let e=s.replace("#",""),n=parseInt(e,16),i=Math.max(0,Math.min(255,Math.round((n>>16&255)*t))),r=Math.max(0,Math.min(255,Math.round((n>>8&255)*t))),a=Math.max(0,Math.min(255,Math.round((n&255)*t)));return`rgb(${i},${r},${a})`}var ia=class{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.animTime=0,this.backdropCache=new Map,this.resize()}resize(){this.canvas&&(this.canvas.width=480,this.canvas.height=300,this.ctx.imageSmoothingEnabled=!1)}_px(t){return Math.round(t*.5)}_getBackdropCanvas(t,e){let n=`${e.id}_${t}`;if(this.backdropCache.has(n))return this.backdropCache.get(n);let i=ni[t]||ni.dawn,r=document.createElement("canvas");r.width=480,r.height=300;let a=r.getContext("2d");a.imageSmoothingEnabled=!1;let o=165;for(let f=0;f<300;f++){let m=f<o?i.skyTop:i.skyMid,x=f<o?i.skyMid:i.skyBot,w=f<o?f/o:(f-o)/(300-o),S=yh[f&3];for(let E=0;E<480;E++){let T=(S[E&3]+.5)/16;a.fillStyle=w>T?x:m,a.fillRect(E,f,1,1)}}if(t==="storm"||t==="deluge"||t==="cavern"||t==="grotto")for(let f=0;f<32;f++){let m=(f*73+19)%456+12,x=(f*41+9)%105;a.fillStyle=f%3===0?"#fff5cc":"rgba(255,255,255,0.6)",a.fillRect(m,x,1,1)}let l=380,h=52;for(let f=-34;f<=34;f++)for(let m=-34;m<=34;m++){let x=m*m+f*f,w=l+m,S=h+f;x<=256||x<=625&&(w+S&1)===0?(a.fillStyle=i.sunColor,a.fillRect(w,S,1,1)):x<=1156&&(w&1)===0&&(S&1)===0&&(a.fillStyle=i.sunGlow,a.fillRect(w,S,1,1))}let c=t==="volcano"?[{x0:0,y0:170,px:68,py:112,x1:145,y1:168},{x0:120,y0:168,px:215,py:98,x1:300,y1:165},{x0:265,y0:165,px:345,py:74,x1:480,y1:156,volcano:!0}]:[{x0:0,y0:170,px:68,py:112,x1:145,y1:168},{x0:120,y0:168,px:215,py:98,x1:318,y1:162},{x0:280,y0:162,px:392,py:105,x1:480,y1:152}],u=i.mountFar,d=ri(i.mountFar,.78);for(let f of c){for(let m=f.x0;m<=f.x1;m++){let x;if(f.volcano&&Math.abs(m-f.px)<=14)x=f.py+2;else if(m<=f.px){let w=(m-f.x0)/Math.max(1,f.px-f.x0);x=Math.round(f.y0+(f.py-f.y0)*w)}else{let w=(m-f.px)/Math.max(1,f.x1-f.px);x=Math.round(f.py+(f.y1-f.py)*w)}a.fillStyle=m<=f.px?u:d,a.fillRect(m,x,1,300-x),a.fillStyle="#3b2419",a.fillRect(m,x,1,1)}f.volcano&&(a.fillStyle="#ff6d2e",a.fillRect(f.px-12,f.py+1,24,3),a.fillStyle="#ffe066",a.fillRect(f.px-7,f.py+1,14,2))}let p=ri(i.mountMid,.85),g=[[0,210],[85,180],[175,224],[275,188],[375,218],[480,178]];for(let f=0;f<g.length-1;f++){let[m,x]=g[f],[w,S]=g[f+1],E=S<x;for(let T=m;T<w;T++){let _=(T-m)/(w-m),b=Math.round(x+(S-x)*_);a.fillStyle=E?i.mountMid:p,a.fillRect(T,b,1,300-b),a.fillStyle=ri(i.mountMid,.65),a.fillRect(T,b,1,1)}}let v=ri(i.cliffBg,.72);for(let f=0;f<300;f++){let m=9+(f*7+(f>>3)*3)%4,x=9+(f*5+(f>>2)*3)%4;a.fillStyle=i.cliffBg,a.fillRect(0,f,m,1),a.fillRect(480-x,f,x,1),a.fillStyle=v,a.fillRect(m-1,f,1,1),a.fillRect(480-x,f,1,1),f%28===0&&(a.fillStyle=i.rockTop,a.fillRect(0,f,m+1,2),a.fillRect(480-x-1,f,x+1,2))}return this.backdropCache.set(n,r),r}render(t,e=.016){this.animTime+=e;let n=this.ctx;n.imageSmoothingEnabled=!1;let i=t.level,r=i.biome||"dawn",a=ni[r]||ni.dawn;n.save(),n.drawImage(this._getBackdropCanvas(r,i),0,0),this._drawClouds(n,i),this._drawWaterfall(n,r,t.waterY),this._drawGeysers(n,t.geysers),this._drawObstacles(n,i.obstacles||[],a),this._drawPlatforms(n,i.platforms,a,t),this._drawStonePiles(n,t.stonePiles),this._drawTrees(n,t.trees,a),this._drawFruits(n,t.fruits),this._drawEnemies(n,t.enemies),this._drawPassengers(n,t.passengers,t),this._drawStones(n,t.stones),this._drawChoppers(n,t.choppers,i.platforms),this._drawWater(n,t.waterY,a,t),this._drawParticles(n,t.particles,t.floatingTexts),this._drawWeather(n,t),this._drawFloodIndicator(n,t),n.restore()}_drawClouds(t,e){for(let n=0;n<4;n++){let i=Math.round((n*135+this.animTime*(5+n*1.5))%570-45),r=26+n%2*18;t.fillStyle="rgba(255,250,235,0.45)",t.fillRect(i-18,r,36,6),t.fillRect(i-12,r-3,24,3),t.fillRect(i-6,r-5,11,2),t.fillStyle="rgba(220,210,195,0.35)",t.fillRect(i-16,r+5,32,2)}if(e.biome==="volcano")for(let n=0;n<4;n++){let i=(this.animTime*.4+n*.25)%1,r=Math.round(345-i*20),a=Math.round(68-i*44),o=Math.round(6+i*10);t.fillStyle=`rgba(95,78,72,${(1-i)*.55})`,t.fillRect(r-(o>>1),a-(o>>1),o,o)}}_drawWaterfall(t,e,n){if(e!=="dawn"&&e!=="jungle"&&e!=="grotto"&&e!=="tropical"&&e!=="deluge")return;let i=e==="grotto"?112:318,r=186,a=Math.min(300,this._px(n)+2);if(a<=r)return;t.fillStyle="rgba(72, 188, 204, 0.55)",t.fillRect(i,r,10,a-r),t.fillStyle="rgba(218, 250, 255, 0.72)";let o=Math.floor(this.animTime*28)%8;for(let h=r+o;h<a-2;h+=8)t.fillRect(i+2,h,2,4),t.fillRect(i+6,h+3,2,3);let l=Math.floor(this.animTime*8)%2;t.fillStyle="#e8ffff",t.fillRect(i-2-l,a-3,14+l*2,2)}_drawGeysers(t,e){for(let n of e){let i=this._px(n.x),r=this._px(n.y);if(t.fillStyle="#242927",t.fillRect(i-12,r-4,24,4),t.fillStyle="#5c6662",t.fillRect(i-10,r-5,20,2),n.active&&n.power>.05){let a=Math.round(n.height*.5*n.power),o=r-a,l=Math.max(4,Math.round(n.width*.2));for(let h=o;h<r;h+=3){let c=(h-o)/Math.max(1,a),u=Math.round(l*(1.5-c*.7));t.fillStyle=h%6===0?"rgba(245,252,255,0.7)":"rgba(195,235,245,0.45)",t.fillRect(i-u,h,u*2,2)}for(let h=0;h<4;h++){let c=(this.animTime*1.9+h*.25)%1,u=Math.round(r-c*a),d=i+Math.round(Math.sin(this.animTime*6+h)*5);t.fillStyle="rgba(255,255,255,0.65)",t.fillRect(d-3,u-2,6,4)}}}}_drawObstacles(t,e,n){let i=ri(n.rockFace,1.25);for(let r of e){let a=this._px(r.x),o=this._px(r.y),l=Math.max(8,this._px(r.w)),h=Math.max(8,this._px(r.h));t.fillStyle="#1e110a",t.fillRect(a,o,l,h),t.fillStyle=n.rockDeep,t.fillRect(a+1,o+1,l-2,h-2),t.fillStyle=n.rockFace,t.fillRect(a+2,o+2,l-4,Math.max(2,h-6)),t.fillStyle=i,t.fillRect(a+2,o+2,l-4,2),t.fillStyle=n.rockDeep;for(let d=a+6;d<a+l-6;d+=11)t.fillRect(d,o+5,1,4),t.fillRect(d+1,o+8,2,1);let c=Math.max(2,Math.floor(l/10)),u=l/c;for(let d=0;d<c;d++){let p=Math.round(a+d*u+u*.5);t.fillStyle="#1e110a",t.fillRect(p-3,o+h,6,2),t.fillRect(p-2,o+h+2,4,2),t.fillRect(p-1,o+h+4,2,2),t.fillStyle=n.rockDeep,t.fillRect(p-2,o+h,4,2),t.fillRect(p-1,o+h+2,2,2)}}}_drawPlatforms(t,e,n,i){let r=new Set(i.choppers.filter(c=>c.alive&&c.passenger).map(c=>c.passenger.toPad)),a=ri(n.rockFace,1.22),o=ri(n.rockTop,1.28),l=`torch${Math.floor(this.animTime*9)%3}`,h=vn(l,fn.torch);for(let c of e){let u=this._px(c.x),d=this._px(c.y),p=this._px(c.w),g=this._px(c.h);t.fillStyle="#1e110a",t.fillRect(u,d,p,g-2),t.fillRect(u+2,d+g-2,p-4,2),t.fillRect(u+5,d+g,p-10,1),t.fillStyle=n.rockDeep,t.fillRect(u+1,d+1,p-2,g-3),t.fillRect(u+3,d+g-2,p-6,1),t.fillStyle=n.rockFace,t.fillRect(u+2,d+2,p-4,Math.max(4,g-6)),t.fillStyle=a;for(let w=u+5;w<u+p-8;w+=13)t.fillRect(w,d+6,4,1);t.fillStyle=n.rockDeep;for(let w=u+9;w<u+p-6;w+=15)t.fillRect(w,d+9,3,2);t.fillStyle=n.rockTop,t.fillRect(u,d,p,3),t.fillStyle=o,t.fillRect(u+1,d,p-2,1);for(let w=u+2;w<u+p-3;w+=5)t.fillStyle=n.rockTop,t.fillRect(w,d+3,2,w%2+1),w%25===0&&(t.fillStyle=n.foliage,t.fillRect(w,d+4,1,6));let v=u+24,f=p-31;t.fillStyle="#5c3416",t.fillRect(v,d-1,f,3);for(let w=v+1;w<v+f-2;w+=6)t.fillStyle="#d99a52",t.fillRect(w,d-1,5,1),t.fillStyle="#9e622b",t.fillRect(w,d,5,1);if(c.hasCave){let w=u+6;t.fillStyle="#1e110a",t.fillRect(w+3,d-18,12,1),t.fillRect(w+1,d-17,16,2),t.fillRect(w-1,d-15,20,15),t.fillStyle=n.rockFace,t.fillRect(w+3,d-17,12,2),t.fillRect(w+1,d-15,16,15),t.fillStyle=a,t.fillRect(w+4,d-17,4,1),t.fillRect(w+10,d-17,4,1),t.fillStyle="#120a06",t.fillRect(w+4,d-14,10,14),t.fillRect(w+3,d-11,12,11);let S=w+21,E=d-11;for(let T=-6;T<=3;T++)for(let _=-5;_<=5;_++)_*_+T*T<=28&&(S+_+E+T&1)===0&&(t.fillStyle="rgba(255, 175, 55, 0.36)",t.fillRect(S+_,E+2+T,1,1));h&&t.drawImage(h,S-3,E)}let m=u+p-11,x=d-13;if(t.fillStyle="#1e110a",t.fillRect(m-6,x,12,13),t.fillStyle="#7b7467",t.fillRect(m-5,x+1,10,11),t.fillStyle="#a1998a",t.fillRect(m-5,x+1,10,1),t.fillRect(m-5,x+1,1,11),Ks(t,String(c.padId),m,x+6,r.has(c.padId)?"#ffe066":"#f7eed8","#1e110a"),r.has(c.padId)){let w=Math.round(Math.sin(this.animTime*6)*2.5),S=u+Math.round(p*.55),E=d-22+w;t.fillStyle="#1e110a",t.fillRect(S-2,E-6,4,6),t.fillRect(S-5,E,10,2),t.fillRect(S-3,E+2,6,2),t.fillRect(S-1,E+4,2,2),t.fillStyle="#ffd54f",t.fillRect(S-1,E-5,2,6),t.fillRect(S-4,E+1,8,1),t.fillRect(S-2,E+2,4,1),t.fillRect(S-1,E+3,2,1)}}}_drawStonePiles(t,e){let n=vn("stonePile",fn.stone);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-8,this._px(i.y)-8)}_drawTrees(t,e,n){let i={k:"#1e110a",d:ri(n.foliage,.72),g:n.foliage,G:ri(n.foliage,1.32)},r=vn("treeCrown",i),a=vn("fruit",fn.fruit),o=[{dx:-6,dy:-21},{dx:5,dy:-20},{dx:-1,dy:-25}];for(let l of e){let h=this._px(l.x),c=this._px(l.y),u=l.shakeTimer>0?Math.round(Math.sin(this.animTime*55)*2):0,d=Math.round(Math.sin(this.animTime*2+l.x*.01))+u;if(t.fillStyle="#1e110a",t.fillRect(h-3,c-23,6,23),t.fillStyle="#6e4222",t.fillRect(h-2,c-23,4,23),t.fillStyle="#9c6236",t.fillRect(h-1,c-22,1,21),r&&t.drawImage(r,h-13+d,c-34),a)for(let p=0;p<l.fruits;p++){let g=o[p%3];t.drawImage(a,h+d+g.dx-3,c+g.dy-3)}}}_drawFruits(t,e){let n=vn("fruit",fn.fruit);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-3,this._px(i.y)-3)}_drawStones(t,e){let n=vn("stone",fn.stone);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-3,this._px(i.y)-3)}_drawEnemies(t,e){let n=["ptero0","ptero1","ptero2","ptero1"];for(let i of e){let r=this._px(i.x),a=this._px(i.y);if(i.type==="pterodactyl"){let o=i.stunTimer>0?1:Math.floor(i.wingPhase*.45)%4,l=vn(n[o],fn.ptero,i.dir<0);l&&t.drawImage(l,r-12,a-7)}else if(i.type==="triceratops"){let o=i.stunTimer>0||Math.floor(this.animTime*(i.agitated?10:5))%2===0?"tricera0":"tricera1",l=i.agitated?fn.triceraAngry:fn.triceraCalm,h=vn(o,l,i.dir<0);h&&t.drawImage(h,r-14,a-15),i.agitated&&i.stunTimer<=0&&Ks(t,"!",r,a-20,"#ff4d40","#1e110a")}else if(i.type==="sneeze"){let o=i.isSneezing&&i.stunTimer<=0?"sneezeBlast":i.isInhaling?"sneezeInhale":"sneezeIdle",l=vn(o,fn.sneeze,i.dir<0);if(l&&t.drawImage(l,r-9,a-8),i.isSneezing&&i.stunTimer<=0){let h=this._px(i.range);for(let c=-1;c<=1;c++){let u=Math.round((this.animTime*210+(c+1)*30)%h),d=i.dir>0?r+10+u:r-22-u;t.fillStyle="#e8fbff",t.fillRect(d,a+c*7,14,2),t.fillStyle="rgba(200,242,255,0.65)",t.fillRect(d+3,a+c*7+2,8,1)}}}if(i.stunTimer>0){let o=i.type==="triceratops"?a-19:a-11;for(let l=0;l<3;l++){let h=this.animTime*6+l*Math.PI*2/3,c=r+Math.round(Math.cos(h)*8),u=o+Math.round(Math.sin(h)*3);t.fillStyle="#ffe14d",t.fillRect(c-1,u-1,2,2)}}}}_drawPassengers(t,e,n){for(let i of e){if(i.state==="spawning"||i.state==="delivered"||i.state==="aboard")continue;let r=i.state==="swimming"?Math.round(Math.sin(i.waterBob)*1.5):0,a=this._px(i.x),o=this._px(i.y)+r,l=i.type==="elder"?"passengerElder":i.type==="heavy"?"passengerHeavy":i.type==="kid"?"passengerKid":"passengerNormal",h=fn[l.replace("passenger","").toLowerCase()]||fn.normal,c=(i.state==="waiting"||i.state==="swimming")&&Math.floor(this.animTime*(i.panic?8:4)+i.id)%2===1?"1":"0",u=vn(l+c,h,!1);if(u&&(i.state==="swimming"?(t.drawImage(u,0,0,12,10,a-6,o-9,12,10),t.fillStyle="#e8ffff",t.fillRect(a-6,o+1,12,1)):t.drawImage(u,a-6,o-16)),i.state==="swimming"){let d=Math.max(0,Math.min(1,i.drownTimer/15));t.fillStyle="#1e110a",t.fillRect(a-9,o-18,18,3),t.fillStyle=d>.4?"#ffbe3d":"#ff4757",t.fillRect(a-8,o-17,Math.round(16*d),1)}if(i.shoutText&&(i.shoutTimer>0||i.state==="waiting"||i.state==="swimming")){let d=i.shoutText||`${n.t("shoutPad")} ${i.toPad}!`,p=Math.max(14,xl(d)+6),g=Math.max((p>>1)+4,Math.min(480-(p>>1)-4,a)),v=o-24;t.fillStyle=i.panic?"#b02318":"#3a2410",t.fillRect(g-(p>>1)-1,v-5,p+2,11),t.fillRect(a-1,v+6,2,2),t.fillStyle=i.panic?"#ffe0d9":"#fff8e7",t.fillRect(g-(p>>1),v-4,p,9),Ks(t,d,g,v,i.panic?"#b02318":"#3a2410")}}}_drawChoppers(t,e,n){for(let i of e){if(!i.alive)continue;let r=this._px(i.x),a=this._px(i.y)+Math.round(i.skidCompress*1.5);if(i.rescueRopeLen>4){let p=this._px(i.rescueRopeLen),g=a+this._px(En*.4);for(let v=g;v<a+p;v++)t.fillStyle=v%2===0?"#d8a65a":"#6e4019",t.fillRect(r,v,1,1)}if(!i.landed&&i.vy>10&&n.find(g=>i.x>=g.x-10&&i.x<=g.x+g.w+10&&g.y>i.y&&g.y-i.y<140)){let g="#2ecc71";i.vy>qi?g="#e74c3c":i.vy>Yi&&(g="#f39c12");let v=a+this._px(En*.5)+3;t.fillStyle="#1e110a",t.fillRect(r-9,v,18,3),t.fillStyle=g,t.fillRect(r-8,v+1,Math.round(16*Math.min(1,i.vy/(qi+40))),1)}i.invulnTimer>0&&Math.floor(i.invulnTimer*14)%2===0&&(t.globalAlpha=.45);let o=Math.floor(i.pedalPhase*.4)%2===0?"chopperFrame0":"chopperFrame1",l=i.playerIndex===0?fn.chopper0:fn.chopper1,h=vn(o,l,i.facing<0);if(h&&t.drawImage(h,r-16,a-10),i.passenger){let p=i.facing>0?-6:2;t.fillStyle="#1e110a",t.fillRect(r+p-1,a-5,5,6),t.fillStyle=i.passenger.tunicColor,t.fillRect(r+p,a-2,3,3),t.fillStyle="#ebbd94",t.fillRect(r+p,a-4,3,2)}if(i.carryingStone){let p=vn("stone",fn.stone);p&&t.drawImage(p,r-3,a+6)}let c=Math.floor(i.rotorAngle*.7)%3,u=c===0?16:c===1?9:4,d=a-10;t.fillStyle="rgba(245, 225, 165, 0.38)",t.fillRect(r-16,d,32,1),t.fillStyle="#1e110a",t.fillRect(r-u-1,d-1,u*2+2,3),t.fillStyle="#4f8f33",t.fillRect(r-u,d,u*2,1),t.fillStyle="#9be364",t.fillRect(r-Math.max(1,u>>1),d,Math.max(2,u),1),t.globalAlpha=1}}_drawWater(t,e,n,i){let r=this._px(e);if(r>=300)return;let a=n.waterTop,o=n.waterBot;for(let h=0;h<480;h+=2){let c=Math.round(Math.sin(h*.06+this.animTime*3.2)*1.6+Math.cos(h*.11-this.animTime*2.1)*1),u=r+c;t.fillStyle=n.foam,t.fillRect(h,u,2,1),t.fillStyle=a,t.fillRect(h,u+1,2,10),t.fillStyle=o,t.fillRect(h,u+11,2,Math.max(0,300-(u+11))),(h&2)===0&&(t.fillStyle=a,t.fillRect(h,u+11,2,2)),(h+Math.floor(this.animTime*16))%22===0&&(t.fillStyle="rgba(235, 255, 255, 0.55)",t.fillRect(h,u+4,4,1))}let l=300-r;if(l>12){t.fillStyle="rgba(235, 255, 255, 0.45)";for(let h=0;h<8;h++){let c=(h*63+22)%480,u=300-Math.round((this.animTime*19+h*16)%l);t.fillRect(c,u,2,2)}}if(i.getFloodRatio()>.78&&i.state==="playing"){let h=.08+Math.sin(this.animTime*6)*.05;t.fillStyle=`rgba(255, 70, 50, ${h})`,t.fillRect(0,0,480,4)}}_drawParticles(t,e,n){for(let i of e){t.globalAlpha=Math.max(0,i.life/i.maxLife),t.fillStyle=i.color;let r=Math.max(1,Math.round(i.size*.6));t.fillRect(this._px(i.x),this._px(i.y),r,r)}t.globalAlpha=1;for(let i of n)t.globalAlpha=Math.max(0,i.life/i.maxLife),Ks(t,i.text,this._px(i.x),this._px(i.y),i.color,"#1e110a");t.globalAlpha=1}_drawWeather(t,e){if(!e.level.rain)return;t.fillStyle="rgba(215, 238, 255, 0.52)";let n=Math.round(e.level.windBase*.04);for(let i of e.rainDrops){let r=this._px(i.x),a=this._px(i.y);t.fillRect(r,a,1,3),t.fillRect(r+Math.sign(n),a+3,1,2)}e.lightningAlpha>0&&(t.fillStyle=`rgba(245, 252, 255, ${e.lightningAlpha})`,t.fillRect(0,0,480,300))}_drawFloodIndicator(t,e){if(e.state!=="playing")return;let n=473,i=this._px(e.level.maxWaterY),r=this._px(e.level.initialWaterY),a=this._px(e.waterY);t.fillStyle="#1e110a",t.fillRect(n-1,i-1,5,r-i+2),t.fillStyle="#38d9e8",t.fillRect(n,a,3,Math.max(0,r-a)),t.fillStyle="#ff6b6b",t.fillRect(n-1,i-1,5,2)}};var qh=0,Jl=1,Zh=2;var Ar=1,oo=2,Bs=3,Bi=0,hn=1,un=2,ts=0,Os=1,Cr=2,Kl=3,Ql=4,$h=5;var es=100,Jh=101,Kh=102,Qh=103,jh=104,tu=200,eu=201,nu=202,iu=203,jl=204,tc=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,du=214,Ca=0,Ra=1,Pa=2,As=3,Ia=4,La=5,ka=6,Da=7,ec=0,fu=1,pu=2,Kn=0,nc=1,ic=2,sc=3,Rr=4,rc=5,ac=6,oc=7;var lc=300,ns=301,Gs=302,lo=303,co=304,Bn=1e3,qn=1001,Na=1002,We=1003,mu=1004;var Pr=1005;var ln=1006,ho=1007;var gi=1008;var mn=1009,cc=1010,hc=1011,zs=1012,uo=1013,zn=1014,Vn=1015,Hn=1016,fo=1017,po=1018,is=1020,uc=35902,dc=35899,fc=1021,pc=1022,Wn=1023,di=1026,_i=1027,mc=1028,mo=1029,Oi=1030,go=1031;var _o=1033,Ir=33776,Lr=33777,kr=33778,Dr=33779,xo=35840,yo=35841,vo=35842,So=35843,Mo=36196,bo=37492,wo=37496,To=37488,Eo=37489,Nr=37490,Ao=37491,Co=37808,Ro=37809,Po=37810,Io=37811,Lo=37812,ko=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Bo=37818,Oo=37819,Go=37820,zo=37821,Vo=36492,Ho=36494,Wo=36495,Xo=36283,Yo=36284,Ur=36285,qo=36286;var sr=2300,Ua=2301,Ea=2302,Vl=2303,Hl=2400,Wl=2401,Xl=2402;var gu=3200;var Zo=0,_u=1,xi="",Ue="srgb",rr="srgb-linear",ar="linear",ae="srgb";var Aa=7680;var xu=519,yu=512,vu=513,Su=514,gc=515,Mu=516,bu=517,_c=518,xc=519,wu=35044;var yc="300 es",Rn=2e3,Cs=2001;function Od(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Gd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tu(){let s=or("canvas");return s.style.display="block",s}var vh={},Rs=null;function vc(...s){let t="THREE."+s.shift();Rs?Rs("log",t,...s):console.log(t,...s)}function Eu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=Eu(s);let t="THREE."+s.shift();if(Rs)Rs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=Eu(s);let t="THREE."+s.shift();if(Rs)Rs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ir(...s){let t=s.join(" ");t in vh||(vh[t]=!0,Dt(...s))}function Au(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cu={[Ca]:Ca,[Pa]:ka,[Ia]:Ia,[As]:La,[Ra]:Ra,[ka]:Pa,[Da]:Da,[La]:As},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yl=Math.PI/180,Fa=180/Math.PI;function Fr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[s&255]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function zd(s,t){return(s%t+t)%t}function vl(s,t,e){return(1-e)*s+e*t}function Ru(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Sc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(s,t){if(t.constructor===Float32Array)return s;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Hd(s,t){if(t.constructor===Float32Array)return s;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ec=class Ec{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ec.prototype.isVector2=!0;var Zt=Ec,$n=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||h!==p||c!==g){let f=l*d+h*p+c*g+u*v;f<0&&(d=-d,p=-p,g=-g,v=-v,f=-f);let m=1-o;if(f<.9995){let x=Math.acos(f),w=Math.sin(x);m=Math.sin(m*x)/w,o=Math.sin(o*x)/w,l=l*m+d*o,h=h*m+p*o,c=c*m+g*o,u=u*m+v*o}else{l=l*m+d*o,h=h*m+p*o,c=c*m+g*o,u=u*m+v*o;let x=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=x,h*=x,c*=x,u*=x}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+c*u+l*p-h*d,t[e+1]=l*g+c*d+h*u-o*p,t[e+2]=h*g+c*p+o*d-l*u,t[e+3]=c*g-o*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"YXZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"ZXY":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"ZYX":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"YZX":this._x=d*c*u+h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u-d*p*g;break;case"XZY":this._x=d*c*u-h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u+d*p*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-h)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ac=class Ac{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),c=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=i+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ac.prototype.isVector3=!0;var G=Ac,Sl=new G,Sh=new $n,Cc=class Cc{constructor(t,e,n,i,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h)}set(t,e,n,i,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=i[0],f=i[3],m=i[6],x=i[1],w=i[4],S=i[7],E=i[2],T=i[5],_=i[8];return r[0]=a*v+o*x+l*E,r[3]=a*f+o*w+l*T,r[6]=a*m+o*S+l*_,r[1]=h*v+c*x+u*E,r[4]=h*f+c*w+u*T,r[7]=h*m+c*S+u*_,r[2]=d*v+p*x+g*E,r[5]=d*f+p*w+g*T,r[8]=d*m+p*S+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*r,p=h*r-a*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(i*h-c*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(c*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=p*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cc.prototype.isMatrix3=!0;var zt=Cc,Ml=new zt,Mh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let s={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?ar:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rr]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:Mh,fromXYZ:bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Mh,fromXYZ:bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}var te=Wd();function ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fs,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=or("canvas")),fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(bl(i[a].image)):r.push(bl(i[a]))}else r=bl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function bl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ba.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Yd=0,wl=new G,cn=class s extends Zn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=qn,i=qn,r=ln,a=gi,o=Wn,l=mn,h=s.DEFAULT_ANISOTROPY,c=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Fr(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bn:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bn:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=lc;cn.DEFAULT_ANISOTROPY=1;var Rc=class Rc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],f=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,S=(p+1)/2,E=(m+1)/2,T=(c+d)/4,_=(u+v)/4,b=(g+f)/4;return w>S&&w>E?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=_/n):S>E?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=T/i,r=b/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=_/r,i=b/r),this.set(n,i,r,e),this}let x=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(u-v)/x,this.z=(d-c)/x,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rc.prototype.isVector4=!0;var we=Rc,Oa=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lr=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ao=class ao{constructor(t,e,n,i,r,a,o,l,h,c,u,d,p,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h,c,u,d,p,g,v,f)}set(t,e,n,i,r,a,o,l,h,c,u,d,p,g,v,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*c,p=a*u,g=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+g*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=g+p*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,g=h*c,v=h*u;e[0]=d+v*o,e[4]=g*o-p,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,g=h*c,v=h*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*c,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,p=a*u,g=o*c,v=o*u;e[0]=l*c,e[4]=g*h-p,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=p*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=a*c,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qd,t,Zd)}lookAt(t,e,n){let i=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ei.crossVectors(n,Mn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ei.crossVectors(n,Mn)),Ei.normalize(),sa.crossVectors(Mn,Ei),i[0]=Ei.x,i[4]=sa.x,i[8]=Mn.x,i[1]=Ei.y,i[5]=sa.y,i[9]=Mn.y,i[2]=Ei.z,i[6]=sa.z,i[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],f=n[10],m=n[14],x=n[3],w=n[7],S=n[11],E=n[15],T=i[0],_=i[4],b=i[8],I=i[12],C=i[1],D=i[5],F=i[9],Z=i[13],P=i[2],N=i[6],O=i[10],z=i[14],it=i[3],V=i[7],$=i[11],nt=i[15];return r[0]=a*T+o*C+l*P+h*it,r[4]=a*_+o*D+l*N+h*V,r[8]=a*b+o*F+l*O+h*$,r[12]=a*I+o*Z+l*z+h*nt,r[1]=c*T+u*C+d*P+p*it,r[5]=c*_+u*D+d*N+p*V,r[9]=c*b+u*F+d*O+p*$,r[13]=c*I+u*Z+d*z+p*nt,r[2]=g*T+v*C+f*P+m*it,r[6]=g*_+v*D+f*N+m*V,r[10]=g*b+v*F+f*O+m*$,r[14]=g*I+v*Z+f*z+m*nt,r[3]=x*T+w*C+S*P+E*it,r[7]=x*_+w*D+S*N+E*V,r[11]=x*b+w*F+S*O+E*$,r[15]=x*I+w*Z+S*z+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],f=t[11],m=t[15],x=l*p-h*d,w=o*p-h*u,S=o*d-l*u,E=a*p-h*c,T=a*d-l*c,_=a*u-o*c;return e*(v*x-f*w+m*S)-n*(g*x-f*E+m*T)+i*(g*w-v*E+m*_)-r*(g*S-v*T+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+i*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],f=t[14],m=t[15],x=e*o-n*a,w=e*l-i*a,S=e*h-r*a,E=n*l-i*o,T=n*h-r*o,_=i*h-r*l,b=c*v-u*g,I=c*f-d*g,C=c*m-p*g,D=u*f-d*v,F=u*m-p*v,Z=d*m-p*f,P=x*Z-w*F+S*D+E*C-T*I+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=(o*Z-l*F+h*D)*N,t[1]=(i*F-n*Z-r*D)*N,t[2]=(v*_-f*T+m*E)*N,t[3]=(d*T-u*_-p*E)*N,t[4]=(l*C-a*Z-h*I)*N,t[5]=(e*Z-i*C+r*I)*N,t[6]=(f*S-g*_-m*w)*N,t[7]=(c*_-d*S+p*w)*N,t[8]=(a*F-o*C+h*b)*N,t[9]=(n*C-e*F-r*b)*N,t[10]=(g*T-v*S+m*x)*N,t[11]=(u*S-c*T-p*x)*N,t[12]=(o*I-a*D-l*b)*N,t[13]=(e*D-n*I+i*b)*N,t[14]=(v*w-g*E-f*x)*N,t[15]=(c*E-u*w+d*x)*N,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,d=r*h,p=r*c,g=r*u,v=a*c,f=a*u,m=o*u,x=l*h,w=l*c,S=l*u,E=n.x,T=n.y,_=n.z;return i[0]=(1-(v+m))*E,i[1]=(p+S)*E,i[2]=(g-w)*E,i[3]=0,i[4]=(p-S)*T,i[5]=(1-(d+m))*T,i[6]=(f+x)*T,i[7]=0,i[8]=(g+w)*_,i[9]=(f-x)*_,i[10]=(1-(d+v))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ps.set(i[0],i[1],i[2]).length(),o=ps.set(i[4],i[5],i[6]).length(),l=ps.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Dn.copy(this);let h=1/a,c=1/o,u=1/l;return Dn.elements[0]*=h,Dn.elements[1]*=h,Dn.elements[2]*=h,Dn.elements[4]*=c,Dn.elements[5]*=c,Dn.elements[6]*=c,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Rn,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Rn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Cs)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Rn,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),p=-(n+i)/(n-i),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Rn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Cs)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ao.prototype.isMatrix4=!0;var ye=ao,ps=new G,Dn=new ye,qd=new G(0,0,0),Zd=new G(1,1,1),Ei=new G,sa=new G,Mn=new G,wh=new ye,Th=new $n,fi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$d=0,Eh=new G,ms=new $n,ai=new ye,ra=new G,Qs=new G,Jd=new G,Kd=new $n,Ah=new G(1,0,0),Ch=new G(0,1,0),Rh=new G(0,0,1),Ph={type:"added"},Qd={type:"removed"},gs={type:"childadded",child:null},Tl={type:"childremoved",child:null},Ye=class s extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new G,e=new fi,n=new $n,i=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ye},normalMatrix:{value:new zt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Qs,ra,this.up):ai.lookAt(ra,Qs,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(ai),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),gs.child=t,this.dispatchEvent(gs),gs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Tl.child=t,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ye.DEFAULT_UP=new G(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,n),m=this._getHandJoint(h,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,g=.005;h.inputState.pinching&&d>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},aa={h:0,s:0,l:0};function El(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=zd(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=El(a,r,t+1/3),this.g=El(a,r,t),this.b=El(a,r,t-1/3)}return te.colorSpaceToWorking(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return te.workingToColorSpace(tn.copy(this),t),Math.round(ne(tn.r*255,0,255))*65536+Math.round(ne(tn.g*255,0,255))*256+Math.round(ne(tn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(tn.copy(this),e);let n=tn.r,i=tn.g,r=tn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Ue){te.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,i=tn.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(aa);let n=vl(Ai.h,aa.h,e),i=vl(Ai.s,aa.s,e),r=vl(Ai.l,aa.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Vt;Vt.NAMES=Pu;var hr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ur=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new G,oi=new G,Al=new G,li=new G,_s=new G,xs=new G,Ih=new G,Cl=new G,Rl=new G,Pl=new G,Il=new we,Ll=new we,kl=new we,Ii=class s{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Nn.subVectors(t,e),i.cross(Nn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Nn.subVectors(i,e),oi.subVectors(n,e),Al.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(oi),l=Nn.dot(Al),h=oi.dot(oi),c=oi.dot(Al),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,g=(a*c-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Il.setScalar(0),Ll.setScalar(0),kl.setScalar(0),Il.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,n,i){return Nn.subVectors(n,e),oi.subVectors(t,e),Nn.cross(oi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Nn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;_s.subVectors(i,n),xs.subVectors(r,n),Cl.subVectors(t,n);let l=_s.dot(Cl),h=xs.dot(Cl);if(l<=0&&h<=0)return e.copy(n);Rl.subVectors(t,i);let c=_s.dot(Rl),u=xs.dot(Rl);if(c>=0&&u<=c)return e.copy(i);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(_s,a);Pl.subVectors(t,r);let p=_s.dot(Pl),g=xs.dot(Pl);if(g>=0&&p<=g)return e.copy(r);let v=p*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(xs,o);let f=c*g-p*u;if(f<=0&&u-c>=0&&p-g>=0)return Ih.subVectors(r,i),o=(u-c)/(u-c+(p-g)),e.copy(i).addScaledVector(Ih,o);let m=1/(f+v+d);return a=v*m,o=d*m,e.copy(n).addScaledVector(_s,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),la.subVectors(this.max,js),ys.subVectors(t.a,js),vs.subVectors(t.b,js),Ss.subVectors(t.c,js),Ci.subVectors(vs,ys),Ri.subVectors(Ss,vs),$i.subVectors(ys,Ss);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-$i.z,$i.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,$i.z,0,-$i.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-$i.y,$i.x,0];return!Dl(e,ys,vs,Ss,la)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,ys,vs,Ss,la))?!1:(ca.crossVectors(Ci,Ri),e=[ca.x,ca.y,ca.z],Dl(e,ys,vs,Ss,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new G,new G,new G,new G,new G,new G,new G,new G],Un=new G,oa=new Li,ys=new G,vs=new G,Ss=new G,Ci=new G,Ri=new G,$i=new G,js=new G,la=new G,ca=new G,Ji=new G;function Dl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ji.fromArray(s,r);let o=i.x*Math.abs(Ji.x)+i.y*Math.abs(Ji.y)+i.z*Math.abs(Ji.z),l=t.dot(Ji),h=e.dot(Ji),c=n.dot(Ji);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var De=new G,ha=new Zt,tf=0,Pn=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?Sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hd(t,this.array)}};var dr=class extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fr=class extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ef=new Li,tr=new G,Nl=new G,ji=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ef.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(Nl)),this.expandByPoint(tr.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nf=0,Cn=new ye,Ul=new Ye,Ms=new G,bn=new Li,er=new Li,He=new G,qe=class s extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Od(t)?fr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Ul.lookAt(t),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(bn.min,er.min),bn.expandByPoint(He),He.addVectors(bn.max,er.max),bn.expandByPoint(He)):(bn.expandByPoint(er.min),bn.expandByPoint(er.max))}bn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)He.fromBufferAttribute(o,h),l&&(Ms.fromBufferAttribute(t,h),He.add(Ms)),i=Math.max(i,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new G,l[I]=new G;let c=new G,u=new G,d=new G,p=new Zt,g=new Zt,v=new Zt,f=new G,m=new G;function x(I,C,D){h[I]=h[C]=h[D]=1,c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),u.sub(c),d.sub(c),g.sub(p),v.sub(p);let F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(f.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(F),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(F),o[I].add(f),o[C].add(f),o[D].add(f),l[I].add(m),l[C].add(m),l[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,C=w.length;I<C;++I){let D=w[I],F=D.start,Z=D.count;for(let P=F,N=F+Z;P<N;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new G,E=new G,T=new G,_=new G;function b(I){T.fromBufferAttribute(i,I),_.copy(T);let C=o[I];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(_,C);let F=E.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,F)}for(let I=0,C=n.count;I<C;++I)h[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new G,r=new G,a=new G,o=new G,l=new G,h=new G,c=new G,u=new G;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),c.subVectors(a,r),u.subVectors(i,r),c.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,f),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(i,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let m=0;m<c;m++)d[g++]=h[p++]}return new Pn(d,c,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fl=new G,sf=new G,rf=new zt,Fn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Fl.subVectors(n,e).cross(sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Fl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rf.getNormalMatrix(t),i=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},af=0,pi=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Os,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=tc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new G,Bl=new G,ua=new G,da=new G,pr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Bl.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),da.copy(this.origin).sub(Bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ua),o=da.dot(this.direction),l=-da.dot(ua),h=da.lengthSq(),c=Math.abs(1-a*a),u,d,p,g;if(c>0)if(u=a*l-o,d=a*o-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let v=1/c;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bl).addScaledVector(ua,d),p}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,g=e.x-a.x,v=e.y-a.y,f=e.z-a.z,m=n.x-a.x,x=n.y-a.y,w=n.z-a.z,S=Math.abs(l),E=Math.abs(h),T=Math.abs(c),_,b,I,C,D,F,Z,P,N,O,z,it;if(S>=E&&S>=T?(I=l,F=u,N=g,it=m,l>=0?(_=h,b=c,C=d,D=p,Z=v,P=f,O=x,z=w):(_=c,b=h,C=p,D=d,Z=f,P=v,O=w,z=x)):E>=T?(I=h,F=d,N=v,it=x,h>=0?(_=c,b=l,C=p,D=u,Z=f,P=g,O=w,z=m):(_=l,b=c,C=u,D=p,Z=g,P=f,O=m,z=w)):(I=c,F=p,N=f,it=w,c>=0?(_=l,b=h,C=u,D=d,Z=g,P=v,O=m,z=x):(_=h,b=l,C=d,D=u,Z=v,P=g,O=x,z=m)),I===0)return null;let V=_/I,$=b/I,nt=1/I,ot=C-V*F,Et=D-$*F,et=Z-V*N,ct=P-$*N,Mt=O-V*it,At=z-$*it,xt=Mt*ct-At*et,Nt=ot*At-Et*Mt,oe=et*Et-ct*ot;if(i){if(xt<0||Nt<0||oe<0)return null}else if((xt<0||Nt<0||oe<0)&&(xt>0||Nt>0||oe>0))return null;let Ct=xt+Nt+oe;if(Ct===0)return null;let Jt=nt*(xt*F+Nt*N+oe*it);return(Ct>0?Jt<0:Jt>0)?null:this.at(Jt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lh=new ye,Ki=new pr,fa=new ji,kh=new G,pa=new G,ma=new G,ga=new G,Ol=new G,_a=new G,Dh=new G,xa=new G,Q=class extends Ye{constructor(t=new qe,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){_a.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(Ol.fromBufferAttribute(u,t),a?_a.addScaledVector(Ol,c):_a.addScaledVector(Ol.sub(e),c))}e.add(_a)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(fa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(fa,kh)===null||Ki.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=a[f.materialIndex],x=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=x,E=w;S<E;S+=3){let T=o.getX(S),_=o.getX(S+1),b=o.getX(S+2);i=ya(this,m,t,n,h,c,u,T,_,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let x=o.getX(f),w=o.getX(f+1),S=o.getX(f+2);i=ya(this,a,t,n,h,c,u,x,w,S),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=a[f.materialIndex],x=Math.max(f.start,p.start),w=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=x,E=w;S<E;S+=3){let T=S,_=S+1,b=S+2;i=ya(this,m,t,n,h,c,u,T,_,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let x=f,w=f+1,S=f+2;i=ya(this,a,t,n,h,c,u,x,w,S),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}};function of(s,t,e,n,i,r,a,o){let l;if(t.side===hn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Bi,o),l===null)return null;xa.copy(o),xa.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(xa);return h<e.near||h>e.far?null:{distance:h,point:xa.clone(),object:s}}function ya(s,t,e,n,i,r,a,o,l,h){s.getVertexPosition(o,pa),s.getVertexPosition(l,ma),s.getVertexPosition(h,ga);let c=of(s,t,e,n,pa,ma,ga,Dh);if(c){let u=new G;Ii.getBarycoord(Dh,pa,ma,ga,u),i&&(c.uv=Ii.getInterpolatedAttribute(i,o,l,h,u,new Zt)),r&&(c.uv1=Ii.getInterpolatedAttribute(r,o,l,h,u,new Zt)),a&&(c.normal=Ii.getInterpolatedAttribute(a,o,l,h,u,new G),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new G,materialIndex:0};Ii.getNormal(pa,ma,ga,d.normal),c.face=d,c.barycoord=u}return c}var za=class extends cn{constructor(t=null,e=1,n=1,i,r,a,o,l,h=We,c=We,u,d){super(null,a,o,l,h,c,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=new ji,lf=new Zt(.5,.5),va=new G,ki=class{constructor(t=new Fn,e=new Fn,n=new Fn,i=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],p=r[7],g=r[8],v=r[9],f=r[10],m=r[11],x=r[12],w=r[13],S=r[14],E=r[15];if(i[0].setComponents(h-a,p-c,m-g,E-x).normalize(),i[1].setComponents(h+a,p+c,m+g,E+x).normalize(),i[2].setComponents(h+o,p+u,m+v,E+w).normalize(),i[3].setComponents(h-o,p-u,m-v,E-w).normalize(),n)i[4].setComponents(l,d,f,S).normalize(),i[5].setComponents(h-l,p-d,m-f,E-S).normalize();else if(i[4].setComponents(h-l,p-d,m-f,E-S).normalize(),e===Rn)i[5].setComponents(h+l,p+d,m+f,E+S).normalize();else if(e===Cs)i[5].setComponents(l,d,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=lf.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(va.x=i.normal.x>0?t.max.x:t.min.x,va.y=i.normal.y>0?t.max.y:t.min.y,va.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nh=new ye,Va=class s{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Nh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ki),n[i].setFromProjectionMatrix(Nh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ki),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ls=class extends pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ha=new G,Wa=new G,Uh=new ye,nr=new pr,Sa=new ji,Gl=new G,Fh=new G,Xa=class extends Ye{constructor(t=new qe,e=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ha.fromBufferAttribute(e,i-1),Wa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ha.distanceTo(Wa);t.setAttribute("lineDistance",new se(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(i),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Uh.copy(i).invert(),nr.copy(t.ray).applyMatrix4(Uh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let v=p,f=g-1;v<f;v+=h){let m=c.getX(v),x=c.getX(v+1),w=Ma(this,t,nr,l,m,x,v);w&&e.push(w)}if(this.isLineLoop){let v=c.getX(g-1),f=c.getX(p),m=Ma(this,t,nr,l,v,f,g-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=p,f=g-1;v<f;v+=h){let m=Ma(this,t,nr,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=Ma(this,t,nr,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ma(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Ha.fromBufferAttribute(o,i),Wa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ha,Wa,Gl,Fh)>n)return;Gl.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(Gl);if(!(h<t.near||h>t.far))return{distance:h,point:Fh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Bh=new G,Oh=new G,mr=class extends Xa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Bh.fromBufferAttribute(e,i),Oh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bh.distanceTo(Oh);t.setAttribute("lineDistance",new se(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gr=class extends cn{constructor(t=[],e=ns,n,i,r,a,o,l,h,c){super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Di=class extends cn{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends cn{constructor(t,e,n=zn,i,r,a,o=We,l=We,h,c=di,u=1){if(c!==di&&c!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends mi{constructor(t,e=zn,n=ns,i,r,a=We,o=We,l,h=di){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ee=class s extends qe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(u,2));function g(v,f,m,x,w,S,E,T,_,b,I){let C=S/_,D=E/b,F=S/2,Z=E/2,P=T/2,N=_+1,O=b+1,z=0,it=0,V=new G;for(let $=0;$<O;$++){let nt=$*D-Z;for(let ot=0;ot<N;ot++){let Et=ot*C-F;V[v]=Et*x,V[f]=nt*w,V[m]=P,h.push(V.x,V.y,V.z),V[v]=0,V[f]=0,V[m]=T>0?1:-1,c.push(V.x,V.y,V.z),u.push(ot/_),u.push(1-$/b),z+=1}}for(let $=0;$<b;$++)for(let nt=0;nt<_;nt++){let ot=d+nt+N*$,Et=d+nt+N*($+1),et=d+(nt+1)+N*($+1),ct=d+(nt+1)+N*$;l.push(ot,Et,ct),l.push(Et,et,ct),it+=6}o.addGroup(p,it,I),p+=it,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},On=class s extends qe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],c=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=n*2+r,v=i+1,f=new G,m=new G;for(let x=0;x<=g;x++){let w=0,S=0,E=0,T=0;if(x<=n){let I=x/n,C=I*Math.PI/2;S=-c-t*Math.cos(C),E=t*Math.sin(C),T=-t*Math.cos(C),w=I*u}else if(x<=n+r){let I=(x-n)/r;S=-c+I*e,E=t,T=0,w=u+I*d}else{let I=(x-n-r)/n,C=I*Math.PI/2;S=c+t*Math.sin(C),E=t*Math.cos(C),T=t*Math.sin(C),w=u+d+I*u}let _=Math.max(0,Math.min(1,w/p)),b=0;x===0?b=.5/i:x===g&&(b=-.5/i);for(let I=0;I<=i;I++){let C=I/i,D=C*Math.PI*2,F=Math.sin(D),Z=Math.cos(D);m.x=-E*Z,m.y=S,m.z=E*F,o.push(m.x,m.y,m.z),f.set(-E*Z,T,E*F),f.normalize(),l.push(f.x,f.y,f.z),h.push(C+b,_)}if(x>0){let I=(x-1)*v;for(let C=0;C<i;C++){let D=I+C,F=I+C+1,Z=x*v+C,P=x*v+C+1;a.push(D,F,Z),a.push(F,P,Z)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Bt=class s extends qe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let c=[],u=[],d=[],p=[],g=0,v=[],f=n/2,m=0;x(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(p,2));function x(){let S=new G,E=new G,T=0,_=(e-t)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,D=C*(e-t)+t;for(let F=0;F<=i;F++){let Z=F/i,P=Z*l+o,N=Math.sin(P),O=Math.cos(P);E.x=D*N,E.y=-C*n+f,E.z=D*O,u.push(E.x,E.y,E.z),S.set(N,_,O).normalize(),d.push(S.x,S.y,S.z),p.push(Z,1-C),I.push(g++)}v.push(I)}for(let b=0;b<i;b++)for(let I=0;I<r;I++){let C=v[I][b],D=v[I+1][b],F=v[I+1][b+1],Z=v[I][b+1];(t>0||I!==0)&&(c.push(C,D,Z),T+=3),(e>0||I!==r-1)&&(c.push(D,F,Z),T+=3)}h.addGroup(m,T,0),m+=T}function w(S){let E=g,T=new Zt,_=new G,b=0,I=S===!0?t:e,C=S===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,f*C,0),d.push(0,C,0),p.push(.5,.5),g++;let D=g;for(let F=0;F<=i;F++){let P=F/i*l+o,N=Math.cos(P),O=Math.sin(P);_.x=I*O,_.y=f*C,_.z=I*N,u.push(_.x,_.y,_.z),d.push(0,C,0),T.x=N*.5+.5,T.y=O*.5*C+.5,p.push(T.x,T.y),g++}for(let F=0;F<i;F++){let Z=E+F,P=D+F;S===!0?c.push(P,P+1,Z):c.push(P+1,P,Z),b+=3}h.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fe=class s extends Bt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yr=class s extends qe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),h(n),c(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let w=new G,S=new G,E=new G;for(let T=0;T<e.length;T+=3)p(e[T+0],w),p(e[T+1],S),p(e[T+2],E),l(w,S,E,x)}function l(x,w,S,E){let T=E+1,_=[];for(let b=0;b<=T;b++){_[b]=[];let I=x.clone().lerp(S,b/T),C=w.clone().lerp(S,b/T),D=T-b;for(let F=0;F<=D;F++)F===0&&b===T?_[b][F]=I:_[b][F]=I.clone().lerp(C,F/D)}for(let b=0;b<T;b++)for(let I=0;I<2*(T-b)-1;I++){let C=Math.floor(I/2);I%2===0?(d(_[b][C+1]),d(_[b+1][C]),d(_[b][C])):(d(_[b][C+1]),d(_[b+1][C+1]),d(_[b+1][C]))}}function h(x){let w=new G;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(x),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function c(){let x=new G;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];let S=f(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;a.push(S,1-E)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let w=a[x+0],S=a[x+2],E=a[x+4],T=Math.max(w,S,E),_=Math.min(w,S,E);T>.9&&_<.1&&(w<.2&&(a[x+0]+=1),S<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,w){let S=x*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function g(){let x=new G,w=new G,S=new G,E=new G,T=new Zt,_=new Zt,b=new Zt;for(let I=0,C=0;I<r.length;I+=9,C+=6){x.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),T.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),E.copy(x).add(w).add(S).divideScalar(3);let D=f(E);v(T,C+0,x,D),v(_,C+2,w,D),v(b,C+4,S,D)}}function v(x,w,S,E){E<0&&x.x===1&&(a[w]=x.x-1),S.x===0&&S.z===0&&(a[w]=E/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Gn=class s extends yr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var vr=class s extends yr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Jn=class s extends qe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,u=t/o,d=e/l,p=[],g=[],v=[],f=[];for(let m=0;m<c;m++){let x=m*d-a;for(let w=0;w<h;w++){let S=w*u-r;g.push(S,-x,0),v.push(0,0,1),f.push(w/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let w=x+h*m,S=x+h*(m+1),E=x+1+h*(m+1),T=x+1+h*m;p.push(w,S,T),p.push(S,E,T)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ks=class s extends qe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],h=[],c=[],u=t,d=(e-t)/i,p=new G,g=new Zt;for(let v=0;v<=i;v++){for(let f=0;f<=n;f++){let m=r+f/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,c.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){let f=v*(n+1);for(let m=0;m<n;m++){let x=m+f,w=x,S=x+n+1,E=x+n+2,T=x+1;o.push(w,S,T),o.push(S,E,T)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Te=class s extends qe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new G,d=new G,p=[],g=[],v=[],f=[];for(let m=0;m<=n;m++){let x=[],w=m/n,S=a+w*o,E=t*Math.cos(S),T=Math.sqrt(t*t-E*E),_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let I=b/e,C=i+I*r;u.x=-T*Math.cos(C),u.y=E,u.z=T*Math.sin(C),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(I+_,1-w),x.push(h++)}c.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let w=c[m][x+1],S=c[m][x],E=c[m+1][x],T=c[m+1][x+1];(m!==0||a>0)&&p.push(w,S,T),(m!==n-1||l<Math.PI)&&p.push(S,E,T)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ds=class s extends qe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],h=[],c=[],u=[],d=new G,p=new G,g=new G;for(let v=0;v<=n;v++){let f=a+v/n*o;for(let m=0;m<=i;m++){let x=m/i*r;p.x=(t+e*Math.cos(f))*Math.cos(x),p.y=(t+e*Math.cos(f))*Math.sin(x),p.z=e*Math.sin(f),h.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),g.subVectors(p,d).normalize(),c.push(g.x,g.y,g.z),u.push(m/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let f=1;f<=i;f++){let m=(i+1)*v+f-1,x=(i+1)*(v-1)+f-1,w=(i+1)*(v-1)+f,S=(i+1)*v+f;l.push(m,x,S),l.push(x,w,S)}this.setIndex(l),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ss(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Gh(i))i.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Gh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function nn(s){let t={};for(let e=0;e<s.length;e++){let n=ss(s[e]);for(let i in n)t[i]=n[i]}return t}function Gh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function cf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Mc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Iu={clone:ss,merge:nn},hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new we().fromArray(i.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ya=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qa=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ba(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ni=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Ni{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wl:r=t,o=2*e-n;break;case Xl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:a=t,l=2*n-e;break;case Xl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),v=g*g,f=v*g,m=-d*f+2*d*v-d*g,x=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,w=(-1-p)*f+(1.5+p)*v+.5*g,S=p*f-p*v;for(let E=0;E!==o;++E)r[E]=m*a[c+E]+x*a[h+E]+w*a[l+E]+S*a[u+E];return r}},Ja=class extends Ni{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},Ka=class extends Ni{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends Ni{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(n-e)/(i-e),v=1-g;for(let f=0;f!==o;++f)r[f]=a[h+f]*v+a[l+f]*g;return r}let d=o*2,p=t-1;for(let g=0;g!==o;++g){let v=a[h+g],f=a[l+g],m=p*d+g*2,x=u[m],w=u[m+1],S=t*d+g*2,E=c[S],T=c[S+1],_=ff(n,e,x,E,i);r[g]=Lu(_,v,w,T,f)}return r}};function Lu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function df(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function ff(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Lu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=df(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ba(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Ua:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break;case Vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ba(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ba(this.settings)&&(Vh(this.settings.inTangents,t),Vh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Gd(i))for(let o=0,l=i.length;o!==l;++o){let h=i[o];if(isNaN(h)){Gt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ba(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function zh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Vh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ua;var Ui=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=sr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};ja.prototype.ValueTypeName="color";var to=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};to.prototype.ValueTypeName="number";var eo=class extends Ni{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),h=t*o;for(let c=h+o;h!==c;h+=4)$n.slerpFlat(r,0,a,h-o,a,h,l);return r}},Sr=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=sr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};no.prototype.ValueTypeName="vector";var io=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],g=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new io,so=class{constructor(t){this.manager=t!==void 0?t:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Mr=class extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zl=new ye,Hh=new G,Wh=new G,br=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hh),Wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,h=i?i.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wa=new G,Ta=new $n,Yn=new G,wr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Ta,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(wa,Ta,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new G,Xh=new Zt,Yh=new Zt,en=class extends wr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Xh,Yh),e.subVectors(Yh,Xh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yl=class extends br{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Tr=class extends Ns{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Er=class extends wr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ql=class extends br{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new ql}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ws=-90,Ts=1,Fs=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(ws,Ts,t,e);i.layers=this.layers,this.add(i);let r=new en(ws,Ts,t,e);r.layers=this.layers,this.add(r);let a=new en(ws,Ts,t,e);a.layers=this.layers,this.add(a);let o=new en(ws,Ts,t,e);o.layers=this.layers,this.add(o);let l=new en(ws,Ts,t,e);l.layers=this.layers,this.add(l);let h=new en(ws,Ts,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bc="\\[\\]\\.:\\/",pf=new RegExp("["+bc+"]","g"),wc="[^"+bc+"]",mf="[^"+bc.replace("\\.","")+"]",gf=/((?:WC+[\/:])*)/.source.replace("WC",wc),_f=/(WCOD+)?/.source.replace("WCOD",mf),xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),vf=new RegExp("^"+gf+_f+xf+yf+"$"),Sf=["material","materials","bones","map"],Zl=class{constructor(t,e,n){let i=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pf,"")}static parseTrackName(t){let e=vf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[i];if(a===void 0){let h=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Zl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);var Pc=class Pc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Pc.prototype.isMatrix2=!0;var $l=Pc;function Tc(s,t,e,n){let i=Mf(n);switch(e){case fc:return s*t;case mc:return s*t/i.components*i.byteLength;case mo:return s*t/i.components*i.byteLength;case Oi:return s*t*2/i.components*i.byteLength;case go:return s*t*2/i.components*i.byteLength;case pc:return s*t*3/i.components*i.byteLength;case Wn:return s*t*4/i.components*i.byteLength;case _o:return s*t*4/i.components*i.byteLength;case Ir:case Lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case kr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yo:case So:return Math.max(s,16)*Math.max(t,8)/4;case xo:case vo:return Math.max(s,8)*Math.max(t,8)/2;case Mo:case bo:case To:case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wo:case Nr:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Ho:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Xo:case Yo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ur:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mf(s){switch(s){case mn:case cc:return{byteLength:1,components:1};case zs:case hc:case Hn:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case zn:case uo:case Vn:return{byteLength:4,components:1};case uc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ed(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wf(s){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){let c=l.array,u=l.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];s.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:r,update:a}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,If=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,$f=`vec3 transformedNormal = objectNormal;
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
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,Mp=`uniform sampler2D dfgLUT;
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
}`,bp=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform float backgroundBlurriness;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Vm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,Ym=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,Km=`#define TOON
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
}`,Qm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,n0=`uniform float rotation;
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
}`,i0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Tf,alphahash_pars_fragment:Ef,alphamap_fragment:Af,alphamap_pars_fragment:Cf,alphatest_fragment:Rf,alphatest_pars_fragment:Pf,aomap_fragment:If,aomap_pars_fragment:Lf,batching_pars_vertex:kf,batching_vertex:Df,begin_vertex:Nf,beginnormal_vertex:Uf,bsdfs:Ff,iridescence_fragment:Bf,bumpmap_pars_fragment:Of,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Hf,color_fragment:Wf,color_pars_fragment:Xf,color_pars_vertex:Yf,color_vertex:qf,common:Zf,defaultnormal_vertex:$f,displacementmap_pars_vertex:Jf,displacementmap_vertex:Kf,emissivemap_fragment:Qf,emissivemap_pars_fragment:jf,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:ap,fog_vertex:op,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:up,lightmap_pars_fragment:dp,lights_lambert_fragment:fp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:_p,lights_toon_pars_fragment:xp,lights_phong_fragment:yp,lights_phong_pars_fragment:vp,lights_physical_fragment:Sp,lights_physical_pars_fragment:Mp,lights_fragment_begin:bp,lights_fragment_maps:wp,lights_fragment_end:Tp,lightprobes_pars_fragment:Ep,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Pp,map_fragment:Ip,map_pars_fragment:Lp,map_particle_fragment:kp,map_particle_pars_fragment:Dp,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Up,morphinstance_vertex:Fp,morphcolor_vertex:Bp,morphnormal_vertex:Op,morphtarget_pars_vertex:Gp,morphtarget_vertex:zp,normal_fragment_begin:Vp,normal_fragment_maps:Hp,normal_pars_fragment:Wp,normal_pars_vertex:Xp,normal_vertex:Yp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:Kp,opaque_fragment:Qp,packing:jp,premultiplied_alpha_fragment:tm,project_vertex:em,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:am,shadowmap_pars_vertex:om,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:dm,skinnormal_vertex:fm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:_m,transmission_fragment:xm,transmission_pars_fragment:ym,uv_pars_fragment:vm,uv_pars_vertex:Sm,uv_vertex:Mm,worldpos_vertex:bm,background_vert:wm,background_frag:Tm,backgroundCube_vert:Em,backgroundCube_frag:Am,cube_vert:Cm,cube_frag:Rm,depth_vert:Pm,depth_frag:Im,distance_vert:Lm,distance_frag:km,equirect_vert:Dm,equirect_frag:Nm,linedashed_vert:Um,linedashed_frag:Fm,meshbasic_vert:Bm,meshbasic_frag:Om,meshlambert_vert:Gm,meshlambert_frag:zm,meshmatcap_vert:Vm,meshmatcap_frag:Hm,meshnormal_vert:Wm,meshnormal_frag:Xm,meshphong_vert:Ym,meshphong_frag:qm,meshphysical_vert:Zm,meshphysical_frag:$m,meshtoon_vert:Jm,meshtoon_frag:Km,points_vert:Qm,points_frag:jm,shadow_vert:t0,shadow_frag:e0,sprite_vert:n0,sprite_frag:i0},vt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},jn={basic:{uniforms:nn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:nn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:nn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:nn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:nn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:nn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:nn([vt.points,vt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:nn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:nn([vt.common,vt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:nn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:nn([vt.sprite,vt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:nn([vt.common,vt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:nn([vt.lights,vt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};jn.physical={uniforms:nn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var $o={r:0,b:0,g:0},s0=new ye,nd=new zt;nd.set(-1,0,0,0,1,0,0,0,1);function r0(s,t,e,n,i,r){let a=new Vt(0),o=i===!0?0:1,l,h,c=null,u=0,d=null;function p(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){let S=x.backgroundBlurriness>0;w=t.get(w,S)}return w}function g(x){let w=!1,S=p(x);S===null?f(a,o):S&&S.isColor&&(f(S,1),w=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,w){let S=p(w);S&&S.isCubeTexture?(h===void 0&&(h=new Q(new ee(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ss(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=S,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(nd),h.material.toneMapped=te.getTransfer(S.colorSpace)!==ae,(c!==S||u!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=S,u=S.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Q(new Jn(2,2),new pn({name:"BackgroundMaterial",uniforms:ss(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=te.getTransfer(S.colorSpace)!==ae,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||u!==S.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,c=S,u=S.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,w){x.getRGB($o,Mc(s)),e.buffers.color.setClear($o.r,$o.g,$o.b,w,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),o=w,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,f(a,o)},render:g,addToRenderList:v,dispose:m}}function a0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(D,F,Z,P,N){let O=!1,z=u(D,P,Z,F);r!==z&&(r=z,h(r.object)),O=p(D,P,Z,N),O&&g(D,P,Z,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,S(D,F,Z,P),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function h(D){return s.bindVertexArray(D)}function c(D){return s.deleteVertexArray(D)}function u(D,F,Z,P){let N=P.wireframe===!0,O=n[F.id];O===void 0&&(O={},n[F.id]=O);let z=D.isInstancedMesh===!0?D.id:0,it=O[z];it===void 0&&(it={},O[z]=it);let V=it[Z.id];V===void 0&&(V={},it[Z.id]=V);let $=V[N];return $===void 0&&($=d(l()),V[N]=$),$}function d(D){let F=[],Z=[],P=[];for(let N=0;N<e;N++)F[N]=0,Z[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:P,object:D,attributes:{},index:null}}function p(D,F,Z,P){let N=r.attributes,O=F.attributes,z=0,it=Z.getAttributes();for(let V in it)if(it[V].location>=0){let nt=N[V],ot=O[V];if(ot===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(ot=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(ot=D.instanceColor)),nt===void 0||nt.attribute!==ot||ot&&nt.data!==ot.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function g(D,F,Z,P){let N={},O=F.attributes,z=0,it=Z.getAttributes();for(let V in it)if(it[V].location>=0){let nt=O[V];nt===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor));let ot={};ot.attribute=nt,nt&&nt.data&&(ot.data=nt.data),N[V]=ot,z++}r.attributes=N,r.attributesNum=z,r.index=P}function v(){let D=r.newAttributes;for(let F=0,Z=D.length;F<Z;F++)D[F]=0}function f(D){m(D,0)}function m(D,F){let Z=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;Z[D]=1,P[D]===0&&(s.enableVertexAttribArray(D),P[D]=1),N[D]!==F&&(s.vertexAttribDivisor(D,F),N[D]=F)}function x(){let D=r.newAttributes,F=r.enabledAttributes;for(let Z=0,P=F.length;Z<P;Z++)F[Z]!==D[Z]&&(s.disableVertexAttribArray(Z),F[Z]=0)}function w(D,F,Z,P,N,O,z){z===!0?s.vertexAttribIPointer(D,F,Z,N,O):s.vertexAttribPointer(D,F,Z,P,N,O)}function S(D,F,Z,P){v();let N=P.attributes,O=Z.getAttributes(),z=F.defaultAttributeValues;for(let it in O){let V=O[it];if(V.location>=0){let $=N[it];if($===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let nt=$.normalized,ot=$.itemSize,Et=t.get($);if(Et===void 0)continue;let et=Et.buffer,ct=Et.type,Mt=Et.bytesPerElement,At=ct===s.INT||ct===s.UNSIGNED_INT||$.gpuType===uo;if($.isInterleavedBufferAttribute){let xt=$.data,Nt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,oe=$.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ct=0;Ct<V.locationSize;Ct++)m(V.location+Ct,xt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ct=0;Ct<V.locationSize;Ct++)f(V.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Ct=0;Ct<V.locationSize;Ct++)w(V.location+Ct,ot/V.locationSize,ct,nt,Nt*Mt,(oe+ot/V.locationSize*Ct)*Mt,At)}else{if($.isInstancedBufferAttribute){for(let xt=0;xt<V.locationSize;xt++)m(V.location+xt,$.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xt=0;xt<V.locationSize;xt++)f(V.location+xt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let xt=0;xt<V.locationSize;xt++)w(V.location+xt,ot/V.locationSize,ct,nt,ot*Mt,ot/V.locationSize*xt*Mt,At)}}else if(z!==void 0){let nt=z[it];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(V.location,nt);break;case 3:s.vertexAttrib3fv(V.location,nt);break;case 4:s.vertexAttrib4fv(V.location,nt);break;default:s.vertexAttrib1fv(V.location,nt)}}}}x()}function E(){I();for(let D in n){let F=n[D];for(let Z in F){let P=F[Z];for(let N in P){let O=P[N];for(let z in O)c(O[z].object),delete O[z];delete P[N]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let Z in F){let P=F[Z];for(let N in P){let O=P[N];for(let z in O)c(O[z].object),delete O[z];delete P[N]}}delete n[D.id]}function _(D){for(let F in n){let Z=n[F];for(let P in Z){let N=Z[P];if(N[D.id]===void 0)continue;let O=N[D.id];for(let z in O)c(O[z].object),delete O[z];delete N[D.id]}}}function b(D){for(let F in n){let Z=n[F],P=D.isInstancedMesh===!0?D.id:0,N=Z[P];if(N!==void 0){for(let O in N){let z=N[O];for(let it in z)c(z[it].object),delete z[it];delete N[O]}delete Z[P],Object.keys(Z).length===0&&delete n[F]}}}function I(){C(),a=!0,r!==i&&(r=i,h(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:f,disableUnusedAttributes:x}}function o0(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(s.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=h[p];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function l0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Wn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==mn&&_!==Vn&&!b&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Dt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:T}}function c0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Fn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?c(null):h();else{let x=r?0:n,w=x*4,S=m.clippingState||null;l.value=S,S=c(g,d,w,p);for(let E=0;E!==w;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,p,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let w=0,S=p;w!==v;++w,S+=4)a.copy(u[w]).applyMatrix4(x,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var Gr=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new gr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ee(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ts});r.uniforms.tEquirect.value=e;let a=new Q(i,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=ln),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Du=256,h0=3,u0=20,id=256,sd=16,d0=3,f0=new G,p0=new Vt,Ko=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Q(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=f0}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(p0));let f=new Fs(n,i,c);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Du,Ru(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Gs?this._setSize(t.image.length===0?Du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nu(t,!1,!1),n=Math.log2(t)-h0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ns||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m0(),this._integrationMaterial=g0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-d0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(id*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_0());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Nu(s,t,e){return new Gr(s,{minFilter:gi,generateMipmaps:t,type:Hn,colorSpace:rr,depthBuffer:e})}function zr(s,t,e){return new pn({name:s,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:hn,blending:ts,depthTest:!1,depthWrite:!1})}function m0(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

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
	`)}function g0(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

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
	`)}function _0(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u0}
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
	`)}function Uu(){return zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fu(){return zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function x0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===lo||p===co)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Gr(g.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===lo||p===co,v=p===ns||p===Gs;if(g||v){let f=e.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ko(s)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let x=d.image;return g&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Ko(s)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",c),f.texture):null}}}return d}function o(d,p){return p===lo?d.mapping=ns:p===co&&(d.mapping=Gs),d}function l(d){let p=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function y0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ir("WebGLRenderer: "+n+" extension not supported."),i}}}function v0(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function h(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(g){let v=g.attributes;for(let f in v)t.update(v[f],s.ARRAY_BUFFER)}function u(g){let v=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let x=v!==null?v.array.length:f.array.length/3-1,w=f.count>=65535?fr:dr,S=new w(Math.ceil(x/3)*6,1),E=S.array;if(v!==null){let _=v.array;m=v.version;for(let b=0,I=0;b<x;b+=3){let C=_[b+0],D=_[b+1],F=_[b+2];E[I++]=C,E[I++]=D,E[I++]=D,E[I++]=F,E[I++]=F,E[I++]=C}}else{m=f.version;for(let _=0,b=0;_<x;_+=3){let I=_+0,C=_+1,D=_+2;E[b++]=I,E[b++]=C,E[b++]=C,E[b++]=D,E[b++]=D,E[b++]=I}}S.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,S)}function d(g){let v=r.get(g);if(v){let f=g.index;f!==null&&v.version<f.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in i){let v=i[g].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:d,dispose:p}}function S0(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function h(u,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function c(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let v=0;for(let f=0;f<p;f++)v+=d[f];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function M0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function b0(s,t,e){let n=new WeakMap,i=new we;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let S=o.attributes.position.count*w,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*E*4*u),_=new lr(T,S,E,u);_.type=Vn,_.needsUpdate=!0;let b=w*4;for(let C=0;C<u;C++){let D=f[C],F=m[C],Z=x[C],P=S*E*4*C;for(let N=0;N<D.count;N++){let O=N*b;p===!0&&(i.fromBufferAttribute(D,N),T[P+O+0]=i.x,T[P+O+1]=i.y,T[P+O+2]=i.z,T[P+O+3]=0),g===!0&&(i.fromBufferAttribute(F,N),T[P+O+4]=i.x,T[P+O+5]=i.y,T[P+O+6]=i.z,T[P+O+7]=0),v===!0&&(i.fromBufferAttribute(Z,N),T[P+O+8]=i.x,T[P+O+9]=i.y,T[P+O+10]=i.z,T[P+O+11]=Z.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new Zt(S,E)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function w0(s,t,e,n,i){let r=new WeakMap;function a(h){let c=i.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return d}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var T0={[nc]:"LINEAR_TONE_MAPPING",[ic]:"REINHARD_TONE_MAPPING",[sc]:"CINEON_TONE_MAPPING",[Rr]:"ACES_FILMIC_TONE_MAPPING",[ac]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[rc]:"CUSTOM_TONE_MAPPING"};function E0(s,t,e,n,i,r){let a=new wn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new qe;c.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Q(c,u),p=new Er(-1,1,1,-1,0,1),g=null,v=null,f=!1,m,x=null,w=[],S=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<w.length;_++){let b=w[_];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){w=E,S=w.length>0&&w[0].isRenderPass===!0;let T=a.width,_=a.height;w.length>0&&o===null&&(o=new wn(T,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(T,_,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&w.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&h===null&&(h=new mi(T,_),r===!0&&(h.format=_i,h.type=is)),a.dispose(),a.depthTexture=b?h:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<w.length;I++){let C=w[I];C.setSize&&C.setSize(T,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(E,T){if(f||E.toneMapping===Kn&&w.length===0)return!1;if(x=T,T!==null){let _=T.width,b=T.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Kn,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=m,f=!0;let _=a,b=o;for(let I=0;I<w.length;I++){let C=w[I];C.enabled!==!1&&(C.render(E,b,_,T),C.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(g!==E.outputColorSpace||v!==E.toneMapping){g=E.outputColorSpace,v=E.toneMapping,u.defines={},te.getTransfer(g)===ae&&(u.defines.SRGB_TRANSFER="");let I=T0[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(x),E.render(d,p),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var rd=new cn,ad=new mi(1,1),od=new _r(1),ld=new lr,cd=new Ga,hd=new gr,Bu=[],Ou=[],Gu=new Float32Array(16),zu=new Float32Array(9),Vu=new Float32Array(4);function Hs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Bu[i];if(r===void 0&&(r=new Float32Array(i),Bu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function jo(s,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function A0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function C0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function R0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function P0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function I0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;Vu.set(n),s.uniformMatrix2fv(this.addr,!1,Vu),Oe(e,n)}}function L0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;zu.set(n),s.uniformMatrix3fv(this.addr,!1,zu),Oe(e,n)}}function k0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;Gu.set(n),s.uniformMatrix4fv(this.addr,!1,Gu),Oe(e,n)}}function D0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function N0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function U0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function F0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function B0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function O0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function G0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function tl(s){return s.version===0&&(s.compareFunction=xc,s.needsUpdate=!0),s}function V0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=tl(ad):r=rd,e.setTexture2D(t||r,i)}function H0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||cd,i)}function W0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=tl(od):r=hd,e.setTextureCube(t||r,i)}function X0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ld,i)}function Y0(s){switch(s){case 5126:return A0;case 35664:return C0;case 35665:return R0;case 35666:return P0;case 35674:return I0;case 35675:return L0;case 35676:return k0;case 5124:case 35670:return D0;case 35667:case 35671:return N0;case 35668:case 35672:return U0;case 35669:case 35673:return F0;case 5125:return B0;case 36294:return O0;case 36295:return G0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function q0(s,t){s.uniform1fv(this.addr,t)}function Z0(s,t){let e=Hs(t,this.size,2);s.uniform2fv(this.addr,e)}function $0(s,t){let e=Hs(t,this.size,3);s.uniform3fv(this.addr,e)}function J0(s,t){let e=Hs(t,this.size,4);s.uniform4fv(this.addr,e)}function K0(s,t){let e=Hs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Q0(s,t){let e=Hs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function j0(s,t){let e=Hs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function tg(s,t){s.uniform1iv(this.addr,t)}function eg(s,t){s.uniform2iv(this.addr,t)}function ng(s,t){s.uniform3iv(this.addr,t)}function ig(s,t){s.uniform4iv(this.addr,t)}function sg(s,t){s.uniform1uiv(this.addr,t)}function rg(s,t){s.uniform2uiv(this.addr,t)}function ag(s,t){s.uniform3uiv(this.addr,t)}function og(s,t){s.uniform4uiv(this.addr,t)}function lg(s,t,e){let n=this.cache,i=t.length,r=jo(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=tl(ad):a=rd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function cg(s,t,e){let n=this.cache,i=t.length,r=jo(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||cd,r[a])}function hg(s,t,e){let n=this.cache,i=t.length,r=jo(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=tl(od):a=hd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function ug(s,t,e){let n=this.cache,i=t.length,r=jo(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ld,r[a])}function dg(s){switch(s){case 5126:return q0;case 35664:return Z0;case 35665:return $0;case 35666:return J0;case 35674:return K0;case 35675:return Q0;case 35676:return j0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}var kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y0(e.type)}},Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function Hu(s,t){s.seq.push(t),s.map[t.id]=t}function fg(s,t,e){let n=s.name,i=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),a=Ic.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){Hu(e,h===void 0?new kc(o,s,t):new Dc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Nc(o),Hu(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);fg(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Wu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var pg=37297,mg=0;function gg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xu=new zt;function _g(s){te._getMatrix(Xu,te.workingColorSpace,s);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case ar:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Yu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+gg(s.getShaderSource(t),o)}else return r}function xg(s,t){let e=_g(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yg={[nc]:"Linear",[ic]:"Reinhard",[sc]:"Cineon",[Rr]:"ACESFilmic",[ac]:"AgX",[oc]:"Neutral",[rc]:"Custom"};function vg(s,t){let e=yg[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new G;function Sg(){te.getLuminanceCoefficients(Jo);let s=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function bg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Or(s){return s!==""}function qu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(s){return s.replace(Tg,Eg)}function Eg(s,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uc(e)}var Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(s){return s.replace(Ag,Cg)}function Cg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ju(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Rg={[Ar]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function Pg(s){return Rg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ig={[Gs]:"ENVMAP_MODE_REFRACTION"};function Lg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ig[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kg={[ec]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function Dg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kg[s.combine]||"ENVMAP_BLENDING_NONE"}function Ng(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Pg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Lg(e),u=Dg(e),d=Mg(e),p=bg(r),g=i.createProgram(),v,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Or).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Or).join(`
`),f.length>0&&(f+=`
`)):(v=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),f=[Ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Kn?vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,xg("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=Uc(a),a=qu(a,e),a=Zu(a,e),o=Uc(o),o=qu(o,e),o=Zu(o,e),a=$u(a),o=$u(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=m+v+a,w=m+f+o,S=Wu(i,i.VERTEX_SHADER,x),E=Wu(i,i.FRAGMENT_SHADER,w);i.attachShader(g,S),i.attachShader(g,E),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(g)||"",F=i.getShaderInfoLog(S)||"",Z=i.getShaderInfoLog(E)||"",P=D.trim(),N=F.trim(),O=Z.trim(),z=!0,it=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,S,E);else{let V=Yu(i,S,"vertex"),$=Yu(i,E,"fragment");Gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+V+`
`+$)}else P!==""?Dt("WebGLProgram: Program Info Log:",P):(N===""||O==="")&&(it=!1);it&&(C.diagnostics={runnable:z,programLog:P,vertexShader:{log:N,prefix:v},fragmentShader:{log:O,prefix:f}})}i.deleteShader(S),i.deleteShader(E),_=new Vs(i,g),b=wg(i,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(g,pg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var Ug=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bc(t),e.set(t,n)),n}},Bc=class{constructor(t){this.id=Ug++,this.code=t,this.usedTimes=0}};function Fg(s){return s===Oi||s===Nr||s===Ur}function Bg(s,t,e,n,i,r){let a=new cr,o=new Fc,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,I,C,D,F){let Z=C.fog,P=D.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||N,O),it=d[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Dt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,nt=$!==void 0?$.length:0,ot=0;P.morphAttributes.position!==void 0&&(ot=1),P.morphAttributes.normal!==void 0&&(ot=2),P.morphAttributes.color!==void 0&&(ot=3);let Et,et,ct,Mt;if(it){let yt=jn[it];Et=yt.vertexShader,et=yt.fragmentShader}else{Et=_.vertexShader,et=_.fragmentShader;let yt=o.getVertexShaderStage(_),ce=o.getFragmentShaderStage(_);o.update(_,yt,ce),ct=yt.id,Mt=ce.id}let At=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,oe=D.isBatchedMesh===!0,Ct=!!_.map,Jt=!!_.matcap,Kt=!!z,Ut=Kt&&z.isPMREMTexture===!0,ve=!!_.aoMap,de=!!_.lightMap,Ee=!!_.bumpMap&&_.wireframe===!1,le=!!_.normalMap,Ge=!!_.displacementMap,Se=!!_.emissiveMap,Ie=!!_.metalnessMap,Me=!!_.roughnessMap,an=_.anisotropy>0,U=_.clearcoat>0,Ze=_.diffuseRoughness>0,fe=_.dispersion>0,pe=_.retroreflectivity>0,pt=_.iridescence>0,Re=_.sheen>0,Lt=_.transmission>0,Ft=an&&!!_.anisotropyMap,A=U&&!!_.clearcoatMap,y=U&&!!_.clearcoatNormalMap,H=U&&!!_.clearcoatRoughnessMap,rt=Ze&&!!_.diffuseRoughnessMap,st=pt&&!!_.iridescenceMap,ht=pt&&!!_.iridescenceThicknessMap,dt=Re&&!!_.sheenColorMap,X=Re&&!!_.sheenRoughnessMap,Y=!!_.specularMap,at=!!_.specularColorMap,R=!!_.specularIntensityMap,tt=Lt&&!!_.transmissionMap,K=Lt&&!!_.thicknessMap,mt=!!_.gradientMap,ut=!!_.alphaMap,ft=_.alphaTest>0,Pt=!!_.alphaHash,qt=!!_.extensions,lt=Kn;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(lt=s.toneMapping);let kt=Ut?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Yt={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:Et,fragmentShader:et,defines:_.defines,customVertexShaderID:ct,customFragmentShaderID:Mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:oe,batchingColor:oe&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:Jt,envMap:Kt,envMapMode:Kt&&z.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?kt.length-1:null,envMapSize:Ut?kt[0].width:null,aoMap:ve,lightMap:de,bumpMap:Ee,normalMap:le,displacementMap:Ge,emissiveMap:Se,normalMapObjectSpace:le&&_.normalMapType===_u,normalMapTangentSpace:le&&_.normalMapType===Zo,packedNormalMap:le&&_.normalMapType===Zo&&Fg(_.normalMap.format),metalnessMap:Ie,roughnessMap:Me,anisotropy:an,anisotropyMap:Ft,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:Ze,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:pt,iridescenceMap:st,iridescenceThicknessMap:ht,sheen:Re,sheenColorMap:dt,sheenRoughnessMap:X,specularMap:Y,specularColorMap:at,specularIntensityMap:R,transmission:Lt,transmissionMap:tt,thicknessMap:K,gradientMap:mt,opaque:_.transparent===!1&&_.blending===Os&&_.alphaToCoverage===!1,alphaMap:ut,alphaTest:ft,alphaHash:Pt,combine:_.combine,mapUv:Ct&&p(_.map.channel),aoMapUv:ve&&p(_.aoMap.channel),lightMapUv:de&&p(_.lightMap.channel),bumpMapUv:Ee&&p(_.bumpMap.channel),normalMapUv:le&&p(_.normalMap.channel),displacementMapUv:Ge&&p(_.displacementMap.channel),emissiveMapUv:Se&&p(_.emissiveMap.channel),metalnessMapUv:Ie&&p(_.metalnessMap.channel),roughnessMapUv:Me&&p(_.roughnessMap.channel),anisotropyMapUv:Ft&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(_.sheenRoughnessMap.channel),specularMapUv:Y&&p(_.specularMap.channel),specularColorMapUv:at&&p(_.specularColorMap.channel),specularIntensityMapUv:R&&p(_.specularIntensityMap.channel),transmissionMapUv:tt&&p(_.transmissionMap.channel),thicknessMapUv:K&&p(_.thicknessMap.channel),alphaMapUv:ut&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(le||an),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Ct||ut),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&le===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===ae,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===un,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&_.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(f(b,_),m(b,_),b.push(s.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let b=d[_.type],I;if(b){let C=jn[b];I=Iu.clone(C.uniforms)}else I=_.uniforms;return I}function w(_,b){let I=c.get(b);return I!==void 0?++I.usedTimes:(I=new Ng(s,b,_,i),h.push(I),c.set(b,I)),I}function S(_){if(--_.usedTimes===0){let b=h.indexOf(_);h[b]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function Og(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Gg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ku(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Qu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,v,f,m){let x=s[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:m},s[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=g,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=f,x.group=m),t++,x}function l(d,p,g,v,f,m,x){x.reversedDepth===!0&&(f=-f);let w=o(d,p,g,v,f,m);g.transmission>0?n.push(w):g.transparent===!0?i.push(w):e.push(w)}function h(d,p,g,v,f,m){let x=o(d,p,g,v,f,m);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):e.unshift(x)}function c(d,p){e.length>1&&e.sort(d||Gg),n.length>1&&n.sort(p||Ku),i.length>1&&i.sort(p||Ku)}function u(){for(let d=t,p=s.length;d<p;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:h,finish:u,sort:c}}function zg(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Qu,s.set(n,[a])):i>=r.length?(a=new Qu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Vg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Vt};break;case"SpotLight":e={position:new G,direction:new G,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[t.id]=e,e}}}function Hg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Wg=0;function Xg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Yg(s){let t=new Vg,e=Hg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new G);let i=new G,r=new ye,a=new ye;function o(h){let c=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,x=0,w=0,S=0,E=0,T=0,_=0,b=0,I=0,C=0;h.sort(Xg);for(let F=0,Z=h.length;F<Z;F++){let P=h[F],N=P.color,O=P.intensity,z=P.distance,it=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Oi?it=P.shadow.map.texture:it=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=N.r*O,u+=N.g*O,d+=N.b*O;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],O);C++}else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,nt=e.get(P);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=nt,n.sunShadowMap[g]=it;let ot=$.getViewportCount();for(let Et=0;Et<ot;Et++)n.sunShadowMatrix[v+Et]=$.getMatrix(Et),n.sunShadowCascade[v+Et]=$._cascadeData[Et];v+=ot,g++}n.sun[p]=V,p++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,nt=e.get(P);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.directionalShadow[f]=nt,n.directionalShadowMap[f]=it,n.directionalShadowMatrix[f]=P.shadow.matrix,E++}n.directional[f]=V,f++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(N).multiplyScalar(O),V.distance=z,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[x]=V;let $=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,$.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[x]=$.matrix,P.castShadow){let nt=e.get(P);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.spotShadow[x]=nt,n.spotShadowMap[x]=it,_++}x++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(N).multiplyScalar(O),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=V,w++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let $=P.shadow,nt=e.get(P);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,nt.shadowCameraNear=$.camera.near,nt.shadowCameraFar=$.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=it,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=V,m++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(O),V.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[S]=V,S++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==p||D.directionalLength!==f||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==w||D.hemiLength!==S||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==b||D.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=f,n.spot.length=x,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,D.sunLength=p,D.directionalLength=f,D.pointLength=m,D.spotLength=x,D.rectAreaLength=w,D.hemiLength=S,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=b,D.numLightProbes=C,n.version=Wg++)}function l(h,c){let u=0,d=0,p=0,g=0,v=0,f=0,m=c.matrixWorldInverse;for(let x=0,w=h.length;x<w;x++){let S=h[x];if(S.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),d++}else if(S.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function ju(s){let t=new Yg(s),e=[],n=[],i=[];function r(u){c.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function qg(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new ju(s),t.set(i,[o])):r>=a.length?(o=new ju(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`,Jg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Kg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],td=new ye,Br=new G,Lc=new G;function Qg(s,t,e){let n=new ki,i=new Zt,r=new Zt,a=new we,o=new qa,l=new Za,h={},c=e.maxTextureSize,u={[Bi]:hn,[hn]:Bi,[un]:un},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Zg,fragmentShader:$g}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new qe;g.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Q(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let m=this.type;this.render=function(T,_,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===oo&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);let I=s.getRenderTarget(),C=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ts),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Z=m!==this.type;Z&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=T.length;P<N;P++){let O=T[P],z=O.shadow;if(z===void 0){Dt("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let it=z.getFrameExtents();i.multiply(it),r.copy(z.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/it.x),i.x=r.x*it.x,z.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/it.y),i.y=r.y*it.y,z.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||Z===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Bs){if(O.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new wn(i.x,i.y,{format:Oi,type:Hn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new mi(i.x,i.y,Vn),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=di,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We}else O.isPointLight?(z.map=new Gr(i.x),z.map.depthTexture=new _r(i.x,zn)):(z.map=new wn(i.x,i.y),z.map.depthTexture=new mi(i.x,i.y,zn)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=di,this.type===Ar?(z.map.depthTexture.compareFunction=V?_c:gc,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=We,z.map.depthTexture.magFilter=We);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,b);let nt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let ot=0;ot<$;ot++){let Et=z.getCamera(ot);if(O.isPointLight){let et=z.camera,ct=z.matrix,Mt=O.distance||et.far;Mt!==et.far&&(et.far=Mt,et.updateProjectionMatrix()),Br.setFromMatrixPosition(O.matrixWorld),et.position.copy(Br),Lc.copy(et.position),Lc.add(Jg[ot]),et.up.copy(Kg[ot]),et.lookAt(Lc),et.updateMatrixWorld(),ct.makeTranslation(-Br.x,-Br.y,-Br.z),td.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),z._frustum.setFromProjectionMatrix(td,et.coordinateSystem,et.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,ot),s.clear();else{ot===0&&(s.setRenderTarget(z.map),s.clear());let et=z.getViewport(ot);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),F.viewport(a)}n=z.getFrustum(ot),S(_,b,Et,O,nt,this.type)}z.isPointLightShadow!==!0&&this.type===Bs&&x(z,b),z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(I,C,D)};function x(T,_){let b=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new wn(i.x,i.y,{format:Oi,type:Hn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,b,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,b,p,v,null)}function w(T,_,b,I){let C=null,D=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,Z=_.uuid,P=h[F];P===void 0&&(P={},h[F]=P);let N=P[Z];N===void 0&&(N=C.clone(),P[Z]=N,_.addEventListener("dispose",E)),C=N}if(C.visible=_.visible,C.wireframe=_.wireframe,I===Bs?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=b}return C}function S(T,_,b,I,C,D){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Bs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let P=t.update(T),N=T.material;if(Array.isArray(N)){let O=P.groups;for(let z=0,it=O.length;z<it;z++){let V=O[z],$=N[V.materialIndex];if($&&$.visible){let nt=w(T,$,I,D);T.onBeforeShadow(s,T,_,b,P,nt,V),s.renderBufferDirect(b,null,P,nt,T,V),T.onAfterShadow(s,T,_,b,P,nt,V)}}}else if(N.visible){let O=w(T,N,I,D);T.onBeforeShadow(s,T,_,b,P,O,null),s.renderBufferDirect(b,null,P,O,T,null),T.onAfterShadow(s,T,_,b,P,O,null)}}let Z=T.children;for(let P=0,N=Z.length;P<N;P++)S(Z[P],_,b,I,C,D)}function E(T){T.target.removeEventListener("dispose",E);for(let b in h){let I=h[b],C=T.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function jg(s,t){function e(){let R=!1,tt=new we,K=null,mt=new we(0,0,0,0);return{setMask:function(ut){K!==ut&&!R&&(s.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){R=ut},setClear:function(ut,ft,Pt,qt,lt){lt===!0&&(ut*=qt,ft*=qt,Pt*=qt),tt.set(ut,ft,Pt,qt),mt.equals(tt)===!1&&(s.clearColor(ut,ft,Pt,qt),mt.copy(tt))},reset:function(){R=!1,K=null,mt.set(-1,0,0,0)}}}function n(){let R=!1,tt=!1,K=null,mt=null,ut=null;return{setReversed:function(ft){if(tt!==ft){let Pt=t.get("EXT_clip_control");ft?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),tt=ft;let qt=ut;ut=null,this.setClear(qt)}},getReversed:function(){return tt},setTest:function(ft){ft?xt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(ft){K!==ft&&!R&&(s.depthMask(ft),K=ft)},setFunc:function(ft){if(tt&&(ft=Cu[ft]),mt!==ft){switch(ft){case Ca:s.depthFunc(s.NEVER);break;case Ra:s.depthFunc(s.ALWAYS);break;case Pa:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case Ia:s.depthFunc(s.EQUAL);break;case La:s.depthFunc(s.GEQUAL);break;case ka:s.depthFunc(s.GREATER);break;case Da:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}mt=ft}},setLocked:function(ft){R=ft},setClear:function(ft){ut!==ft&&(ut=ft,tt&&(ft=1-ft),s.clearDepth(ft))},reset:function(){R=!1,K=null,mt=null,ut=null,tt=!1}}}function i(){let R=!1,tt=null,K=null,mt=null,ut=null,ft=null,Pt=null,qt=null,lt=null;return{setTest:function(kt){R||(kt?xt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(kt){tt!==kt&&!R&&(s.stencilMask(kt),tt=kt)},setFunc:function(kt,Yt,yt){(K!==kt||mt!==Yt||ut!==yt)&&(s.stencilFunc(kt,Yt,yt),K=kt,mt=Yt,ut=yt)},setOp:function(kt,Yt,yt){(ft!==kt||Pt!==Yt||qt!==yt)&&(s.stencilOp(kt,Yt,yt),ft=kt,Pt=Yt,qt=yt)},setLocked:function(kt){R=kt},setClear:function(kt){lt!==kt&&(s.clearStencil(kt),lt=kt)},reset:function(){R=!1,tt=null,K=null,mt=null,ut=null,ft=null,Pt=null,qt=null,lt=null}}}let r=new e,a=new n,o=new i,l={},h=new WeakMap,c={},u={},d={},p=new WeakMap,g=[],v=null,f=!1,m=null,x=null,w=null,S=null,E=null,T=null,_=null,b=new Vt(0,0,0),I=0,C=!1,D=null,F=null,Z=null,P=null,N=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,it=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=it>=1):V.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=it>=2);let $=null,nt={},ot=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),et=new we().fromArray(ot),ct=new we().fromArray(Et);function Mt(R,tt,K,mt){let ut=new Uint8Array(4),ft=s.createTexture();s.bindTexture(R,ft),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<K;Pt++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,mt,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(tt+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ft}let At={};At[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(As),Ee(!1),le(Jl),xt(s.CULL_FACE),ve(ts);function xt(R){c[R]!==!0&&(s.enable(R),c[R]=!0)}function Nt(R){c[R]!==!1&&(s.disable(R),c[R]=!1)}function oe(R,tt){return d[R]!==tt?(s.bindFramebuffer(R,tt),d[R]=tt,R===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=tt),R===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ct(R,tt){let K=g,mt=!1;if(R){K=p.get(tt),K===void 0&&(K=[],p.set(tt,K));let ut=R.textures;if(K.length!==ut.length||K[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Pt=ut.length;ft<Pt;ft++)K[ft]=s.COLOR_ATTACHMENT0+ft;K.length=ut.length,mt=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,mt=!0);mt&&s.drawBuffers(K)}function Jt(R){return v!==R?(s.useProgram(R),v=R,!0):!1}let Kt={[es]:s.FUNC_ADD,[Jh]:s.FUNC_SUBTRACT,[Kh]:s.FUNC_REVERSE_SUBTRACT};Kt[Qh]=s.MIN,Kt[jh]=s.MAX;let Ut={[tu]:s.ZERO,[eu]:s.ONE,[nu]:s.SRC_COLOR,[jl]:s.SRC_ALPHA,[lu]:s.SRC_ALPHA_SATURATE,[au]:s.DST_COLOR,[su]:s.DST_ALPHA,[iu]:s.ONE_MINUS_SRC_COLOR,[tc]:s.ONE_MINUS_SRC_ALPHA,[ou]:s.ONE_MINUS_DST_COLOR,[ru]:s.ONE_MINUS_DST_ALPHA,[cu]:s.CONSTANT_COLOR,[hu]:s.ONE_MINUS_CONSTANT_COLOR,[uu]:s.CONSTANT_ALPHA,[du]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(R,tt,K,mt,ut,ft,Pt,qt,lt,kt){if(R===ts){f===!0&&(Nt(s.BLEND),f=!1);return}if(f===!1&&(xt(s.BLEND),f=!0),R!==$h){if(R!==m||kt!==C){if((x!==es||E!==es)&&(s.blendEquation(s.FUNC_ADD),x=es,E=es),kt)switch(R){case Os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cr:s.blendFunc(s.ONE,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",R);break}else switch(R){case Os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Kl:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",R);break}w=null,S=null,T=null,_=null,b.set(0,0,0),I=0,m=R,C=kt}return}ut=ut||tt,ft=ft||K,Pt=Pt||mt,(tt!==x||ut!==E)&&(s.blendEquationSeparate(Kt[tt],Kt[ut]),x=tt,E=ut),(K!==w||mt!==S||ft!==T||Pt!==_)&&(s.blendFuncSeparate(Ut[K],Ut[mt],Ut[ft],Ut[Pt]),w=K,S=mt,T=ft,_=Pt),(qt.equals(b)===!1||lt!==I)&&(s.blendColor(qt.r,qt.g,qt.b,lt),b.copy(qt),I=lt),m=R,C=!1}function de(R,tt){R.side===un?Nt(s.CULL_FACE):xt(s.CULL_FACE);let K=R.side===hn;tt&&(K=!K),Ee(K),R.blending===Os&&R.transparent===!1?ve(ts):ve(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let mt=R.stencilWrite;o.setTest(mt),mt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Se(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(R){D!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),D=R)}function le(R){R!==qh?(xt(s.CULL_FACE),R!==F&&(R===Jl?s.cullFace(s.BACK):R===Zh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),F=R}function Ge(R){R!==Z&&(z&&s.lineWidth(R),Z=R)}function Se(R,tt,K){R?(xt(s.POLYGON_OFFSET_FILL),(P!==tt||N!==K)&&(P=tt,N=K,a.getReversed()&&(tt=-tt,K=-K),s.polygonOffset(tt,K))):Nt(s.POLYGON_OFFSET_FILL)}function Ie(R){R?xt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function Me(R){R===void 0&&(R=s.TEXTURE0+O-1),$!==R&&(s.activeTexture(R),$=R)}function an(R,tt,K){K===void 0&&($===null?K=s.TEXTURE0+O-1:K=$);let mt=nt[K];mt===void 0&&(mt={type:void 0,texture:void 0},nt[K]=mt),(mt.type!==R||mt.texture!==tt)&&($!==K&&(s.activeTexture(K),$=K),s.bindTexture(R,tt||At[R]),mt.type=R,mt.texture=tt)}function U(){let R=nt[$];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ze(){try{s.compressedTexImage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function fe(){try{s.compressedTexImage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function pe(){try{s.texSubImage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function pt(){try{s.texSubImage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function Re(){try{s.compressedTexSubImage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function Ft(){try{s.texStorage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function A(){try{s.texStorage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function y(){try{s.texImage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function H(){try{s.texImage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function rt(R){return u[R]!==void 0?u[R]:s.getParameter(R)}function st(R,tt){u[R]!==tt&&(s.pixelStorei(R,tt),u[R]=tt)}function ht(R){et.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),et.copy(R))}function dt(R){ct.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),ct.copy(R))}function X(R,tt){let K=h.get(tt);K===void 0&&(K=new WeakMap,h.set(tt,K));let mt=K.get(R);mt===void 0&&(mt=s.getUniformBlockIndex(tt,R.name),s.uniformBlockBinding(tt,mt,mt),K.set(R,mt))}function Y(R,tt,K){let ut=h.get(tt).get(R);l[ut]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,ut,K),l[ut]=K)}function at(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},$=null,nt={},d={},l={},p=new WeakMap,g=[],v=null,f=!1,m=null,x=null,w=null,S=null,E=null,T=null,_=null,b=new Vt(0,0,0),I=0,C=!1,D=null,F=null,Z=null,P=null,N=null,et.set(0,0,s.canvas.width,s.canvas.height),ct.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Nt,bindFramebuffer:oe,drawBuffers:Ct,useProgram:Jt,setBlending:ve,setMaterial:de,setFlipSided:Ee,setCullFace:le,setLineWidth:Ge,setPolygonOffset:Se,setScissorTest:Ie,activeTexture:Me,bindTexture:an,unbindTexture:U,compressedTexImage2D:Ze,compressedTexImage3D:fe,texImage2D:y,texImage3D:H,pixelStorei:st,getParameter:rt,updateUBOMapping:X,uniformBlockBinding:Y,texStorage2D:Ft,texStorage3D:A,texSubImage2D:pe,texSubImage3D:pt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Lt,scissor:ht,viewport:dt,reset:at}}function t_(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Zt,c=new WeakMap,u=new Set,d,p=new WeakMap,g=new Set,v=new FinalizationRegistry(A=>g.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return f?new OffscreenCanvas(A,y):or("canvas")}function x(A,y,H){let rt=1,st=Ft(A);if((st.width>H||st.height>H)&&(rt=H/Math.max(st.width,st.height)),rt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ht=Math.floor(rt*st.width),dt=Math.floor(rt*st.height);d===void 0&&(d=m(ht,dt));let X=y?m(ht,dt):d;return X.width=ht,X.height=dt,X.getContext("2d").drawImage(A,0,0,ht,dt),Dt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ht+"x"+dt+")."),X}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function w(A){return A.generateMipmaps}function S(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(A,y,H,rt,st,ht=!1){if(A!==null){if(s[A]!==void 0)return s[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;rt&&(dt=t.get("EXT_texture_norm16"),dt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=y;if(y===s.RED&&(H===s.FLOAT&&(X=s.R32F),H===s.HALF_FLOAT&&(X=s.R16F),H===s.UNSIGNED_BYTE&&(X=s.R8),H===s.UNSIGNED_SHORT&&dt&&(X=dt.R16_EXT),H===s.SHORT&&dt&&(X=dt.R16_SNORM_EXT)),y===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.R8UI),H===s.UNSIGNED_SHORT&&(X=s.R16UI),H===s.UNSIGNED_INT&&(X=s.R32UI),H===s.BYTE&&(X=s.R8I),H===s.SHORT&&(X=s.R16I),H===s.INT&&(X=s.R32I)),y===s.RG&&(H===s.FLOAT&&(X=s.RG32F),H===s.HALF_FLOAT&&(X=s.RG16F),H===s.UNSIGNED_BYTE&&(X=s.RG8),H===s.UNSIGNED_SHORT&&dt&&(X=dt.RG16_EXT),H===s.SHORT&&dt&&(X=dt.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.RG8UI),H===s.UNSIGNED_SHORT&&(X=s.RG16UI),H===s.UNSIGNED_INT&&(X=s.RG32UI),H===s.BYTE&&(X=s.RG8I),H===s.SHORT&&(X=s.RG16I),H===s.INT&&(X=s.RG32I)),y===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.RGB8UI),H===s.UNSIGNED_SHORT&&(X=s.RGB16UI),H===s.UNSIGNED_INT&&(X=s.RGB32UI),H===s.BYTE&&(X=s.RGB8I),H===s.SHORT&&(X=s.RGB16I),H===s.INT&&(X=s.RGB32I)),y===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),H===s.UNSIGNED_INT&&(X=s.RGBA32UI),H===s.BYTE&&(X=s.RGBA8I),H===s.SHORT&&(X=s.RGBA16I),H===s.INT&&(X=s.RGBA32I)),y===s.RGB&&(H===s.UNSIGNED_SHORT&&dt&&(X=dt.RGB16_EXT),H===s.SHORT&&dt&&(X=dt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),y===s.RGBA){let Y=ht?ar:te.getTransfer(st);H===s.FLOAT&&(X=s.RGBA32F),H===s.HALF_FLOAT&&(X=s.RGBA16F),H===s.UNSIGNED_BYTE&&(X=Y===ae?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&dt&&(X=dt.RGBA16_EXT),H===s.SHORT&&dt&&(X=dt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(A,y){let H;return A?y===null||y===zn||y===is?H=s.DEPTH24_STENCIL8:y===Vn?H=s.DEPTH32F_STENCIL8:y===zs&&(H=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zn||y===is?H=s.DEPTH_COMPONENT24:y===Vn?H=s.DEPTH_COMPONENT32F:y===zs&&(H=s.DEPTH_COMPONENT16),H}function b(A,y){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==We&&A.minFilter!==ln?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),v.register(A,y,y)}function C(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),v.unregister(y))}function D(A){Z(A.target)}function F(A){P(A.target)}function Z(A){A.removeEventListener("dispose",D),C(A),O(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",F),C(A),it(A)}function N(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):Z(y))}g.clear(),u.clear()}function O(A){let y=n.get(A);if(y.__webglInit===void 0)return;let H=A.source,rt=p.get(H);if(rt){let st=rt[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&z(A),Object.keys(rt).length===0&&p.delete(H)}n.remove(A)}function z(A){let y=n.get(A);s.deleteTexture(y.__webglTexture);let H=A.source,rt=p.get(H);delete rt[y.__cacheKey],a.memory.textures--}function it(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&Z(H),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(y.__webglFramebuffer[st]))for(let ht=0;ht<y.__webglFramebuffer[st].length;ht++)s.deleteFramebuffer(y.__webglFramebuffer[st][ht]);else s.deleteFramebuffer(y.__webglFramebuffer[st]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[st])}else{if(Array.isArray(y.__webglFramebuffer))for(let st=0;st<y.__webglFramebuffer.length;st++)s.deleteFramebuffer(y.__webglFramebuffer[st]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let st=0;st<y.__webglColorRenderbuffer.length;st++)y.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[st]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let rt=A.textures;for(let st=0,ht=rt.length;st<ht;st++){let dt=n.get(rt[st]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(rt[st])}n.remove(A)}let V=0;function $(){V=0}function nt(){return V}function ot(A){V=A}function Et(){let A=V;return A>=i.maxTextures&&Dt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,A}function et(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ct(A,y){let H=n.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let rt=A.image;if(rt===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,A,y);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+y)}function Mt(A,y){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){de(H,A,y);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+y)}function At(A,y){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){de(H,A,y);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+y)}function xt(A,y){let H=n.get(A);if(A.version>0&&H.__version!==A.version){Ee(H,A,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+y)}let Nt={[Bn]:s.REPEAT,[qn]:s.CLAMP_TO_EDGE,[Na]:s.MIRRORED_REPEAT},oe={[We]:s.NEAREST,[mu]:s.NEAREST_MIPMAP_NEAREST,[Pr]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[ho]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},Ct={[yu]:s.NEVER,[xc]:s.ALWAYS,[vu]:s.LESS,[gc]:s.LEQUAL,[Su]:s.EQUAL,[_c]:s.GEQUAL,[Mu]:s.GREATER,[bu]:s.NOTEQUAL};function Jt(A,y){if(y.type===Vn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ln||y.magFilter===ho||y.magFilter===Pr||y.magFilter===gi||y.minFilter===ln||y.minFilter===ho||y.minFilter===Pr||y.minFilter===gi)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Nt[y.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Nt[y.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Nt[y.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,oe[y.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,oe[y.minFilter]),y.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===We||y.minFilter!==Pr&&y.minFilter!==gi||y.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Kt(A,y){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),I(y));let rt=y.source,st=p.get(rt);st===void 0&&(st={},p.set(rt,st));let ht=et(y);if(ht!==A.__cacheKey){st[ht]===void 0&&(st[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),st[ht].usedTimes++;let dt=st[A.__cacheKey];dt!==void 0&&(st[A.__cacheKey].usedTimes--,dt.usedTimes===0&&z(y)),A.__cacheKey=ht,A.__webglTexture=st[ht].texture}return H}function Ut(A,y,H){return Math.floor(Math.floor(A/H)/y)}function ve(A,y,H,rt){let ht=A.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,H,rt,y.data);else{ht.sort((R,tt)=>R.start-tt.start);let dt=0;for(let R=1;R<ht.length;R++){let tt=ht[dt],K=ht[R],mt=tt.start+tt.count,ut=Ut(K.start,y.width,4),ft=Ut(tt.start,y.width,4);K.start<=mt+1&&ut===ft&&Ut(K.start+K.count-1,y.width,4)===ut?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++dt,ht[dt]=K)}ht.length=dt+1;let X=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let R=0,tt=ht.length;R<tt;R++){let K=ht[R],mt=Math.floor(K.start/4),ut=Math.ceil(K.count/4),ft=mt%y.width,Pt=Math.floor(mt/y.width),qt=ut,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(s.TEXTURE_2D,0,ft,Pt,qt,lt,H,rt,y.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,X),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function de(A,y,H){let rt=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(rt=s.TEXTURE_3D);let st=Kt(A,y),ht=y.source;e.bindTexture(rt,A.__webglTexture,s.TEXTURE0+H);let dt=n.get(ht);if(ht.version!==dt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let lt=te.getPrimaries(te.workingColorSpace),kt=y.colorSpace===xi?null:te.getPrimaries(y.colorSpace),Yt=y.colorSpace===xi||lt===kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let Y=x(y.image,!1,i.maxTextureSize);Y=Lt(y,Y);let at=r.convert(y.format,y.colorSpace),R=r.convert(y.type),tt=T(y.internalFormat,at,R,y.normalized,y.colorSpace,y.isVideoTexture);Jt(rt,y);let K,mt=y.mipmaps,ut=y.isVideoTexture!==!0,ft=dt.__version===void 0||st===!0,Pt=ht.dataReady,qt=b(y,Y);if(y.isDepthTexture)tt=_(y.format===_i,y.type),ft&&(ut?e.texStorage2D(s.TEXTURE_2D,1,tt,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,tt,Y.width,Y.height,0,at,R,null));else if(y.isDataTexture)if(mt.length>0){ut&&ft&&e.texStorage2D(s.TEXTURE_2D,qt,tt,mt[0].width,mt[0].height);for(let lt=0,kt=mt.length;lt<kt;lt++)K=mt[lt],ut?Pt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,K.width,K.height,at,R,K.data):e.texImage2D(s.TEXTURE_2D,lt,tt,K.width,K.height,0,at,R,K.data);y.generateMipmaps=!1}else ut?(ft&&e.texStorage2D(s.TEXTURE_2D,qt,tt,Y.width,Y.height),Pt&&ve(y,Y,at,R)):e.texImage2D(s.TEXTURE_2D,0,tt,Y.width,Y.height,0,at,R,Y.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ut&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,tt,mt[0].width,mt[0].height,Y.depth);for(let lt=0,kt=mt.length;lt<kt;lt++)if(K=mt[lt],y.format!==Wn)if(at!==null)if(ut){if(Pt)if(y.layerUpdates.size>0){let Yt=Tc(K.width,K.height,y.format,y.type);for(let yt of y.layerUpdates){let ce=K.data.subarray(yt*Yt/K.data.BYTES_PER_ELEMENT,(yt+1)*Yt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,yt,K.width,K.height,1,at,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,Y.depth,at,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,tt,K.width,K.height,Y.depth,0,K.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,Y.depth,at,R,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,tt,K.width,K.height,Y.depth,0,at,R,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ut&&ft&&e.texStorage2D(s.TEXTURE_2D,qt,tt,mt[0].width,mt[0].height);for(let lt=0,kt=mt.length;lt<kt;lt++)K=mt[lt],y.format!==Wn?at!==null?ut?Pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,K.width,K.height,at,K.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,tt,K.width,K.height,0,K.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Pt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,K.width,K.height,at,R,K.data):e.texImage2D(s.TEXTURE_2D,lt,tt,K.width,K.height,0,at,R,K.data)}else if(y.isDataArrayTexture)if(ut){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,tt,Y.width,Y.height,Y.depth),Pt)if(y.layerUpdates.size>0){let lt=Tc(Y.width,Y.height,y.format,y.type);for(let kt of y.layerUpdates){let Yt=Y.data.subarray(kt*lt/Y.data.BYTES_PER_ELEMENT,(kt+1)*lt/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,kt,Y.width,Y.height,1,at,R,Yt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,at,R,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,Y.width,Y.height,Y.depth,0,at,R,Y.data);else if(y.isData3DTexture)ut?(ft&&e.texStorage3D(s.TEXTURE_3D,qt,tt,Y.width,Y.height,Y.depth),Pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,at,R,Y.data)):e.texImage3D(s.TEXTURE_3D,0,tt,Y.width,Y.height,Y.depth,0,at,R,Y.data);else if(y.isFramebufferTexture){if(ft)if(ut)e.texStorage2D(s.TEXTURE_2D,qt,tt,Y.width,Y.height);else{let lt=Y.width,kt=Y.height;for(let Yt=0;Yt<qt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,tt,lt,kt,0,at,R,null),lt>>=1,kt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){let lt=s.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),Y.parentNode!==lt){lt.appendChild(Y),u.add(y),lt.onpaint=kt=>{let Yt=kt.changedElements;for(let yt of u)Yt.includes(yt.image)&&(yt.needsUpdate=!0)},lt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Y);else{let Yt=s.RGBA,yt=s.RGBA,ce=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Yt,yt,ce,Y)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ut&&ft){let lt=Ft(mt[0]);e.texStorage2D(s.TEXTURE_2D,qt,tt,lt.width,lt.height)}for(let lt=0,kt=mt.length;lt<kt;lt++)K=mt[lt],ut?Pt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,at,R,K):e.texImage2D(s.TEXTURE_2D,lt,tt,at,R,K);y.generateMipmaps=!1}else if(ut){if(ft){let lt=Ft(Y);e.texStorage2D(s.TEXTURE_2D,qt,tt,lt.width,lt.height)}Pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,R,Y)}else e.texImage2D(s.TEXTURE_2D,0,tt,at,R,Y);w(y)&&y.mipmapsAutoUpdate===!0&&S(rt),dt.__version=ht.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ee(A,y,H){if(y.image.length!==6)return;let rt=Kt(A,y),st=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+H);let ht=n.get(st);if(st.version!==ht.__version||rt===!0){e.activeTexture(s.TEXTURE0+H);let dt=te.getPrimaries(te.workingColorSpace),X=y.colorSpace===xi?null:te.getPrimaries(y.colorSpace),Y=y.colorSpace===xi||dt===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let at=y.isCompressedTexture||y.image[0].isCompressedTexture,R=y.image[0]&&y.image[0].isDataTexture,tt=[];for(let yt=0;yt<6;yt++)!at&&!R?tt[yt]=x(y.image[yt],!0,i.maxCubemapSize):tt[yt]=R?y.image[yt].image:y.image[yt],tt[yt]=Lt(y,tt[yt]);let K=tt[0],mt=r.convert(y.format,y.colorSpace),ut=r.convert(y.type),ft=T(y.internalFormat,mt,ut,y.normalized,y.colorSpace),Pt=y.isVideoTexture!==!0,qt=ht.__version===void 0||rt===!0,lt=st.dataReady,kt=b(y,K);Jt(s.TEXTURE_CUBE_MAP,y);let Yt;if(y.isDepthTexture){if(ft=_(y.format===_i,y.type),qt)if(Pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,K.width,K.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,K.width,K.height,0,mt,ut,null)}else if(at){Pt&&qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ft,K.width,K.height);for(let yt=0;yt<6;yt++){Yt=tt[yt].mipmaps;for(let ce=0;ce<Yt.length;ce++){let ze=Yt[ce];y.format!==Wn?mt!==null?Pt?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,0,0,ze.width,ze.height,mt,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,ft,ze.width,ze.height,0,ze.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,0,0,ze.width,ze.height,mt,ut,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,ft,ze.width,ze.height,0,mt,ut,ze.data)}}}else{if(Yt=y.mipmaps,Pt&&qt){Yt.length>0&&kt++;let yt=Ft(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ft,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(R){Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,tt[yt].width,tt[yt].height,mt,ut,tt[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,tt[yt].width,tt[yt].height,0,mt,ut,tt[yt].data);for(let ce=0;ce<Yt.length;ce++){let Si=Yt[ce].image[yt].image;Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,0,0,Si.width,Si.height,mt,ut,Si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,ft,Si.width,Si.height,0,mt,ut,Si.data)}}else{Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,mt,ut,tt[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,mt,ut,tt[yt]);for(let ce=0;ce<Yt.length;ce++){let ze=Yt[ce];Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,0,0,mt,ut,ze.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,ft,mt,ut,ze.image[yt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),ht.__version=st.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function le(A,y,H,rt,st,ht){let dt=r.convert(H.format,H.colorSpace),X=r.convert(H.type),Y=T(H.internalFormat,dt,X,H.normalized,H.colorSpace),at=n.get(y),R=n.get(H);if(R.__renderTarget=y,!at.__hasExternalTextures){let tt=Math.max(1,y.width>>ht),K=Math.max(1,y.height>>ht);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,ht,Y,tt,K,y.depth,0,dt,X,null):e.texImage2D(st,ht,Y,tt,K,0,dt,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),pt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,st,R.__webglTexture,0,pe(y)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,st,R.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(A,y,H){if(s.bindRenderbuffer(s.RENDERBUFFER,A),y.depthBuffer){let rt=y.depthTexture,st=rt&&rt.isDepthTexture?rt.type:null,ht=_(y.stencilBuffer,st),dt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(y),ht,y.width,y.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(y),ht,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ht,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,A)}else{let rt=y.textures;for(let st=0;st<rt.length;st++){let ht=rt[st],dt=r.convert(ht.format,ht.colorSpace),X=r.convert(ht.type),Y=T(ht.internalFormat,dt,X,ht.normalized,ht.colorSpace);pt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(y),Y,y.width,y.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(y),Y,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Y,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(A,y,H){let rt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(y.depthTexture);st.__renderTarget=y;let ht=rt?y.depthTexture.image[0]:y.depthTexture.image;(!st.__webglTexture||ht.width!==y.width||ht.height!==y.height)&&(ht.width=y.width,ht.height=y.height,y.depthTexture.needsUpdate=!0),rt?xt(y.depthTexture,0):ct(y.depthTexture,0);let dt=st.__webglTexture,X=pe(y),Y=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,at=y.depthTexture.format===_i?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===di)pt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Y,dt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,at,Y,dt,0);else if(y.depthTexture.format===_i)pt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Y,dt,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,at,Y,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(A){let y=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let rt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),rt){let st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,rt.removeEventListener("dispose",st)};rt.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=rt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let rt=0;rt<6;rt++)Se(y.__webglFramebuffer[rt],A,rt);else A.texture.mipmaps.length>0?Se(y.__webglFramebuffer[0],A,0):Se(y.__webglFramebuffer,A,0);else if(H){y.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[rt]),y.__webglDepthbuffer[rt]===void 0)y.__webglDepthbuffer[rt]=s.createRenderbuffer(),Ge(y.__webglDepthbuffer[rt],A,!1);else{let st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=y.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ht)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Ge(y.__webglDepthbuffer,A,!1);else{let st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Me(A,y,H){let rt=n.get(A);y!==void 0&&le(rt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ie(A)}function an(A){let y=A.texture,H=n.get(A),rt=n.get(y);A.addEventListener("dispose",F),I(A);let st=A.textures,ht=A.isWebGLCubeRenderTarget===!0,dt=st.length>1;if(dt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=y.version,a.memory.textures++),ht){H.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps.length>0){H.__webglFramebuffer[X]=[];for(let Y=0;Y<y.mipmaps.length;Y++)H.__webglFramebuffer[X][Y]=s.createFramebuffer()}else H.__webglFramebuffer[X]=s.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)H.__webglFramebuffer[X]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(dt)for(let X=0,Y=st.length;X<Y;X++){let at=n.get(st[X]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let X=0;X<st.length;X++){let Y=st[X];H.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[X]);let at=r.convert(Y.format,Y.colorSpace),R=r.convert(Y.type),tt=T(Y.internalFormat,at,R,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),K=pe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,tt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,H.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ge(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Jt(s.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)le(H.__webglFramebuffer[X][Y],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else le(H.__webglFramebuffer[X],A,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);w(y)?S(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let X=0,Y=st.length;X<Y;X++){let at=st[X],R=n.get(at),tt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(tt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,R.__webglTexture),Jt(tt,at),le(H.__webglFramebuffer,A,at,s.COLOR_ATTACHMENT0+X,tt,0),w(at)&&S(tt)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,rt.__webglTexture),Jt(X,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)le(H.__webglFramebuffer[Y],A,y,s.COLOR_ATTACHMENT0,X,Y);else le(H.__webglFramebuffer,A,y,s.COLOR_ATTACHMENT0,X,0);w(y)?S(X):y.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ie(A)}function U(A){let y=A.textures;for(let H=0,rt=y.length;H<rt;H++){let st=y[H];if(w(st)&&st.mipmapsAutoUpdate===!0){let ht=E(A),dt=n.get(st).__webglTexture;e.bindTexture(ht,dt),S(ht),e.unbindTexture()}}}let Ze=[];function fe(A){if(A.samples>0){if(pt(A)===!1){let y=A.textures,H=A.width,rt=A.height,st=s.COLOR_BUFFER_BIT,ht=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=n.get(A),X=y.length>1;if(X)for(let at=0;at<y.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let at=0;at<y.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[at]);let R=n.get(y[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,R,0)}s.blitFramebuffer(0,0,H,rt,0,0,H,rt,st,s.NEAREST),l===!0&&(Ze.length=0,Ze.push(s.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ze.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let at=0;at<y.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,dt.__webglColorRenderbuffer[at]);let R=n.get(y[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,R,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function pe(A){return Math.min(i.maxSamples,A.samples)}function pt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Re(A){let y=a.render.frame;c.get(A)!==y&&(c.set(A,y),A.update())}function Lt(A,y){let H=A.colorSpace,rt=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==rr&&H!==xi&&(te.getTransfer(H)===ae?(rt!==Wn||st!==mn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",H)),y}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Et,this.resetTextureUnits=$,this.getTextureUnits=nt,this.setTextureUnits=ot,this.setTexture2D=ct,this.setTexture2DArray=Mt,this.setTexture3D=At,this.setTextureCube=xt,this.rebindTextures=Me,this.setupRenderTarget=an,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=le,this.useMultisampledRTT=pt,this.dispose=N}function e_(s,t){function e(n,i=xi){let r,a=te.getTransfer(i);if(n===mn)return s.UNSIGNED_BYTE;if(n===fo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===po)return s.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return s.BYTE;if(n===hc)return s.SHORT;if(n===zs)return s.UNSIGNED_SHORT;if(n===uo)return s.INT;if(n===zn)return s.UNSIGNED_INT;if(n===Vn)return s.FLOAT;if(n===Hn)return s.HALF_FLOAT;if(n===fc)return s.ALPHA;if(n===pc)return s.RGB;if(n===Wn)return s.RGBA;if(n===di)return s.DEPTH_COMPONENT;if(n===_i)return s.DEPTH_STENCIL;if(n===mc)return s.RED;if(n===mo)return s.RED_INTEGER;if(n===Oi)return s.RG;if(n===go)return s.RG_INTEGER;if(n===_o)return s.RGBA_INTEGER;if(n===Ir||n===Lr||n===kr||n===Dr)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===yo||n===vo||n===So)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===bo||n===wo||n===To||n===Eo||n===Nr||n===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===bo)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Co||n===Ro||n===Po||n===Io||n===Lo||n===ko||n===Do||n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===Go||n===zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Ho||n===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===Yo||n===Ur||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends Zn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",f=new Oc,m={},x=e.getContextAttributes(),w=null,S=null,E=[],T=[],_=new Zt,b=null,I=null,C=new en;C.viewport=new we;let D=new en;D.viewport=new we;let F=[C,D],Z=new ro,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ct=E[et];return ct===void 0&&(ct=new Is,E[et]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(et){let ct=E[et];return ct===void 0&&(ct=new Is,E[et]=ct),ct.getGripSpace()},this.getHand=function(et){let ct=E[et];return ct===void 0&&(ct=new Is,E[et]=ct),ct.getHandSpace()};function O(et){let ct=T.indexOf(et.inputSource);if(ct===-1)return;let Mt=E[ct];Mt!==void 0&&(Mt.update(et.inputSource,et.frame,h||a),Mt.dispatchEvent({type:et.type,data:et.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",it);for(let et=0;et<E.length;et++){let ct=T[et];ct!==null&&(T[et]=null,E[et].disconnect(ct))}P=null,N=null,f.reset();for(let et in m)delete m[et];if(t.setRenderTarget(w),p=null,d=null,u=null,i=null,S=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),I!==null){let et=I.camera;et.fov=I.fov,et.zoom=I.zoom,et.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(et){h=et},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",it),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,At=null,xt=null;x.depth&&(xt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=x.stencil?_i:di,At=x.stencil?is:zn);let Nt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new wn(d.textureWidth,d.textureHeight,{format:Wn,type:mn,depthTexture:new mi(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function it(et){for(let ct=0;ct<et.removed.length;ct++){let Mt=et.removed[ct],At=T.indexOf(Mt);At>=0&&(T[At]=null,E[At].disconnect(Mt))}for(let ct=0;ct<et.added.length;ct++){let Mt=et.added[ct],At=T.indexOf(Mt);if(At===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=T.length){T.push(Mt),At=Nt;break}else if(T[Nt]===null){T[Nt]=Mt,At=Nt;break}if(At===-1)break}let xt=E[At];xt&&xt.connect(Mt)}}function V(et,ct){ct===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ct.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let ct=et.near,Mt=et.far;f.texture!==null&&(f.depthNear>0&&(ct=f.depthNear),f.depthFar>0&&(Mt=f.depthFar)),Z.near=D.near=C.near=ct,Z.far=D.far=C.far=Mt,(P!==Z.near||N!==Z.far)&&(i.updateRenderState({depthNear:Z.near,depthFar:Z.far}),P=Z.near,N=Z.far),Z.layers.mask=et.layers.mask|6,C.layers.mask=Z.layers.mask&-5,D.layers.mask=Z.layers.mask&-3;let At=et.parent,xt=Z.cameras;V(Z,At);for(let Nt=0;Nt<xt.length;Nt++)V(xt[Nt],At);Z.projectionMatrix.copy(C.projectionMatrix),Z.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&et.isPerspectiveCamera&&(I={camera:et,fov:et.fov,zoom:et.zoom}),$(et,Z,At)};function $(et,ct,Mt){Mt===null?et.matrix.copy(ct.matrixWorld):(et.matrix.copy(Mt.matrixWorld),et.matrix.invert(),et.matrix.multiply(ct.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ct.projectionMatrix),et.projectionMatrixInverse.copy(ct.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Fa*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Z)},this.getCameraTexture=function(et){return m[et]};let nt=null;function ot(et,ct){if(c=ct.getViewerPose(h||a),g=ct,c!==null){let Mt=c.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let At=!1;Mt.length!==Z.cameras.length&&(Z.cameras.length=0,At=!0);for(let Ct=0;Ct<Mt.length;Ct++){let Jt=Mt[Ct],Kt=null;if(p!==null)Kt=p.getViewport(Jt);else{let ve=u.getViewSubImage(d,Jt);Kt=ve.viewport,Ct===0&&(t.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(S))}let Ut=F[Ct];Ut===void 0&&(Ut=new en,Ut.layers.enable(Ct),Ut.viewport=new we,F[Ct]=Ut),Ut.matrix.fromArray(Jt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Jt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Ct===0&&(Z.matrix.copy(Ut.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),At===!0&&Z.cameras.push(Ut)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ct=u.getDepthInformation(Mt[0]);Ct&&Ct.isValid&&Ct.texture&&f.init(Ct,i.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Ct=0;Ct<Mt.length;Ct++){let Jt=Mt[Ct].camera;if(Jt){let Kt=m[Jt];Kt||(Kt=new xr,m[Jt]=Kt);let Ut=u.getCameraImage(Jt);Kt.sourceTexture=Ut}}}}for(let Mt=0;Mt<E.length;Mt++){let At=T[Mt],xt=E[Mt];At!==null&&xt!==void 0&&xt.update(At,ct,h||a)}nt&&nt(et,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}let Et=new ed;Et.setAnimationLoop(ot),this.setAnimationLoop=function(et){nt=et},this.dispose=function(){}}},s_=new ye,ud=new zt;ud.set(-1,0,0,0,1,0,0,0,1);function r_(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Mc(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,x,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),c(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,S)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,x,w):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===hn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===hn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let x=t.get(m),w=x.envMap,S=x.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ud),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,w){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=w*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let x=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function a_(s,t,e,n){let i={},r={};function a(x,w){let S=w.program;n.uniformBlockBinding(x,S,i[x.id])}function o(x,w){let S=i[x.id];S===void 0&&(g(x),S=l(x),i[x.id]=S,x.addEventListener("dispose",f));let E=w.program;n.updateUBOMapping(x,E);let T=t.render.frame;r[x.id]!==T&&(h(x),r[x.id]=T)}function l(x){let w=s.createBuffer(),S=x.__size,E=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function h(x){let w=i[x.id],S=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,_=S.length;T<_;T++){let b=S[T];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)c(b[I],T,I,E);else c(b,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(x,w,S,E){if(d(x,w,S,E)===!0){let T=x.__offset,_=x.value;if(Array.isArray(_)){let b=0;for(let I=0;I<_.length;I++){let C=_[I],D=v(C,!0);u(C,x.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function u(x,w,S){typeof x=="number"||typeof x=="boolean"?w[S]=x:x.isMatrix3?(w[S]=x.elements[0],w[S+1]=x.elements[1],w[S+2]=x.elements[2],w[S+3]=0,w[S+4]=x.elements[3],w[S+5]=x.elements[4],w[S+6]=x.elements[5],w[S+7]=0,w[S+8]=x.elements[6],w[S+9]=x.elements[7],w[S+10]=x.elements[8],w[S+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-S),S):x.toArray(w,S)}function d(x,w,S,E){let T=x.value,_=w+"_"+S;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let b=E[_],I=!1;for(let C=0;C<T.length;C++)p(T[C],b,C)===!0&&(I=!0);return I}return p(T,E,_)}function p(x,w,S){if(w[S]===void 0)return typeof x=="number"||typeof x=="boolean"?w[S]=x:ArrayBuffer.isView(x)?w[S]=x.slice():w[S]=x.clone(),!0;{let E=w[S];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return w[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let w=x.uniforms,S=0,E=16;for(let _=0,b=w.length;_<b;_++){let I=Array.isArray(w[_])?w[_]:[w[_]];for(let C=0,D=I.length;C<D;C++){let F=I[C],Z=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(w[_])||Array.isArray(F.value),N=S;for(let z=0,it=Z.length;z<it;z++){let V=Z[z],$=v(V,P),nt=S%E,ot=nt%$.boundary,Et=nt+ot;S+=ot,Et!==0&&E-Et<$.storage&&(S+=E-Et),z===0&&(N=S),S+=$.storage}let O=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new O((S-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}let T=S%E;return T>0&&(S+=E-T),x.__size=S,x.__cache={},this}function v(x,w){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(x){let w=x.target;w.removeEventListener("dispose",f),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:a,update:o,dispose:m}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function l_(){return Qn===null&&(Qn=new za(o_,16,16,Oi,Hn),Qn.name="DFG_LUT",Qn.minFilter=ln,Qn.magFilter=ln,Qn.wrapS=qn,Qn.wrapT=qn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Qo=class{constructor(t={}){let{canvas:e=Tu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,f=new Set([_o,go,mo]),m=new Set([mn,zn,zs,is,fo,po]),x=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,T=null,_=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,F=null,Z=null,P=null,N=null;this._outputColorSpace=Ue;let O=0,z=0,it=null,V=-1,$=null,nt=new we,ot=new we,Et=null,et=new Vt(0),ct=0,Mt=e.width,At=e.height,xt=1,Nt=null,oe=null,Ct=new we(0,0,Mt,At),Jt=new we(0,0,Mt,At),Kt=!1,Ut=new ki,ve=new Va,de=!1,Ee=!1,le=new ye,Ge=new G,Se=new we,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function an(){return it===null?xt:1}let U=n;function Ze(M,k){return e.getContext(M,k)}let fe,pe,pt,Re,Lt,Ft,A,y,H,rt,st,ht,dt,X,Y,at,R,tt,K,mt,ut,ft,Pt;try{let M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){let k="webgl2";if(U=Ze(k,M),U===null)throw Ze(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(M){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Gt("WebGLRenderer: "+M.message),M}function qt(){fe=new y0(U),fe.init(),ut=new e_(U,fe),pe=new l0(U,fe,t,ut),pt=new jg(U,fe),pe.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),Z=U.createFramebuffer(),P=U.createFramebuffer(),N=U.createFramebuffer(),Re=new M0(U),Lt=new Og,Ft=new t_(U,fe,pt,Lt,pe,ut,Re),A=new x0(C),y=new wf(U),ft=new a0(U,y),H=new v0(U,y,Re,ft),rt=new w0(U,H,y,ft,Re),tt=new b0(U,pe,Ft),Y=new c0(Lt),st=new Bg(C,A,fe,pe,ft,Y),ht=new r_(C,Lt),dt=new zg,X=new qg(fe),R=new r0(C,A,pt,rt,g,l),at=new Qg(C,rt,pe),Pt=new a_(U,Re,pe,pt),K=new o0(U,fe,Re),mt=new S0(U,fe,Re),Re.programs=st.programs,C.capabilities=pe,C.extensions=fe,C.properties=Lt,C.renderLists=dt,C.shadowMap=at,C.state=pt,C.info=Re}v!==mn&&(I=new E0(v,e.width,e.height,o,i,r));let lt=new Gc(C,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=fe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=fe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(M){M!==void 0&&(xt=M,this.setSize(Mt,At,!1))},this.getSize=function(M){return M.set(Mt,At)},this.setSize=function(M,k,J=!0){if(lt.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=M,At=k,e.width=Math.floor(M*xt),e.height=Math.floor(k*xt),J===!0&&(e.style.width=M+"px",e.style.height=k+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,k)},this.getDrawingBufferSize=function(M){return M.set(Mt*xt,At*xt).floor()},this.setDrawingBufferSize=function(M,k,J){Mt=M,At=k,xt=J,e.width=Math.floor(M*J),e.height=Math.floor(k*J),this.setViewport(0,0,M,k)},this.setEffects=function(M){if(v===mn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let k=0;k<M.length;k++)if(M[k].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(nt)},this.getViewport=function(M){return M.copy(Ct)},this.setViewport=function(M,k,J,W){M.isVector4?Ct.set(M.x,M.y,M.z,M.w):Ct.set(M,k,J,W),pt.viewport(nt.copy(Ct).multiplyScalar(an()).round())},this.getScissor=function(M){return M.copy(Jt)},this.setScissor=function(M,k,J,W){M.isVector4?Jt.set(M.x,M.y,M.z,M.w):Jt.set(M,k,J,W),pt.scissor(ot.copy(Jt).multiplyScalar(an()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(M){pt.setScissorTest(Kt=M)},this.setOpaqueSort=function(M){Nt=M},this.setTransparentSort=function(M){oe=M},this.getClearColor=function(M){return M.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(M=!0,k=!0,J=!0){let W=0;if(M){let q=!1;if(it!==null){let _t=it.texture.format;q=f.has(_t)}if(q){let _t=it.texture.type,bt=m.has(_t),gt=R.getClearColor(),St=R.getClearAlpha(),Rt=gt.r,Ht=gt.g,Qt=gt.b;bt?(x[0]=Rt,x[1]=Ht,x[2]=Qt,x[3]=St,U.clearBufferuiv(U.COLOR,0,x)):(w[0]=Rt,w[1]=Ht,w[2]=Qt,w[3]=St,U.clearBufferiv(U.COLOR,0,w))}else W|=U.COLOR_BUFFER_BIT}k&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),R.dispose(),dt.dispose(),X.dispose(),Ft.dispose(),Lt.dispose(),A.dispose(),rt.dispose(),H.dispose(),ft.dispose(),Pt.dispose(),st.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",$c),lt.removeEventListener("sessionend",Jc),Hi.stop()};function kt(M){M.preventDefault(),vc("WebGLRenderer: Context Lost."),D=!0}function Yt(){vc("WebGLRenderer: Context Restored."),D=!1;let M=Re.autoReset,k=at.enabled,J=at.autoUpdate,W=at.needsUpdate,q=at.type;qt(),Re.autoReset=M,at.enabled=k,at.autoUpdate=J,at.needsUpdate=W,at.type=q}function yt(M){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ce(M){let k=M.target;k.removeEventListener("dispose",ce),ze(k)}function ze(M){Si(M),Lt.remove(M)}function Si(M){let k=Lt.get(M).programs;k!==void 0&&(k.forEach(function(J){st.releaseProgram(J)}),M.isShaderMaterial&&st.releaseShaderCache(M))}this.renderBufferDirect=function(M,k,J,W,q,_t){k===null&&(k=Ie);let bt=q.isMesh&&q.matrixWorld.determinantAffine()<0,gt=Id(M,k,J,W,q);pt.setMaterial(W,bt);let St=J.index,Rt=1;if(W.wireframe===!0){if(St=H.getWireframeAttribute(J),St===void 0)return;Rt=2}let Ht=J.drawRange,Qt=J.attributes.position,wt=Ht.start*Rt,jt=(Ht.start+Ht.count)*Rt;_t!==null&&(wt=Math.max(wt,_t.start*Rt),jt=Math.min(jt,(_t.start+_t.count)*Rt)),St!==null?(wt=Math.max(wt,0),jt=Math.min(jt,St.count)):Qt!=null&&(wt=Math.max(wt,0),jt=Math.min(jt,Qt.count));let Le=jt-wt;if(Le<0||Le===1/0)return;ft.setup(q,W,gt,J,St);let ge,me=K;if(St!==null&&(ge=y.get(St),me=mt,me.setIndex(ge)),q.isMesh)W.wireframe===!0?(pt.setLineWidth(W.wireframeLinewidth*an()),me.setMode(U.LINES)):me.setMode(U.TRIANGLES);else if(q.isLine){let $e=W.linewidth;$e===void 0&&($e=1),pt.setLineWidth($e*an()),q.isLineSegments?me.setMode(U.LINES):q.isLineLoop?me.setMode(U.LINE_LOOP):me.setMode(U.LINE_STRIP)}else q.isPoints?me.setMode(U.POINTS):q.isSprite&&me.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let $e=q._multiDrawStarts,Tt=q._multiDrawCounts,on=q._multiDrawCount,re=St?y.get(St).bytesPerElement:1,Wi=Lt.get(W).currentProgram.getUniforms();for(let Je=0;Je<on;Je++)Wi.setValue(U,"_gl_DrawID",Je),me.render($e[Je]/re,Tt[Je])}else if(q.isInstancedMesh)me.renderInstances(wt,Le,q.count);else if(J.isInstancedBufferGeometry){let $e=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Tt=Math.min(J.instanceCount,$e);me.renderInstances(wt,Le,Tt)}else me.render(wt,Le)};function Zc(M,k,J,W){F!==null&&M.isNodeMaterial&&F.setObject(W,M),de===!0&&Y.setState(M,J,!1),M.transparent===!0&&M.side===un&&M.forceSinglePass===!1?(M.side=hn,M.needsUpdate=!0,Ws(M,k,W),M.side=Bi,M.needsUpdate=!0,Ws(M,k,W),M.side=un):Ws(M,k,W)}this.compile=function(M,k,J=null){J===null&&(J=M),F!==null&&F.renderStart(M,k,J),T=X.get(J),T.init(k),b.push(T),J.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),M!==J&&M.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Ee=this.localClippingEnabled,de=Y.init(this.clippingPlanes,Ee),de===!0&&Y.setGlobalState(this.clippingPlanes,k),F!==null&&at.render(T.state.shadowsArray,J,k);let W=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _t=q.material;if(_t)if(Array.isArray(_t))for(let bt=0;bt<_t.length;bt++){let gt=_t[bt];Zc(gt,J,k,q),W.add(gt)}else Zc(_t,J,k,q),W.add(_t)}),T=b.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(M,k,J=null){let W=this.compile(M,k,J);return new Promise(q=>{function _t(){if(W.forEach(function(bt){let St=Lt.get(bt).currentProgram;(St===void 0||St.isReady())&&W.delete(bt)}),W.size===0){q(M);return}setTimeout(_t,10)}fe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let cl=null;function Rd(M){cl&&cl(M)}function $c(){Hi.stop()}function Jc(){Hi.start()}let Hi=new ed;Hi.setAnimationLoop(Rd),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(M){cl=M,lt.setAnimationLoop(M),M===null?Hi.stop():Hi.start()},lt.addEventListener("sessionstart",$c),lt.addEventListener("sessionend",Jc),this.render=function(M,k){if(k!==void 0&&k.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(M,k);let J=lt.enabled===!0&&lt.isPresenting===!0,W=I!==null&&(it===null||J)&&I.begin(C,it);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,k,it),T=X.get(M,b.length),T.init(k),T.state.textureUnits=Ft.getTextureUnits(),b.push(T),le.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ve.setFromArrayCamera(k):Ut.setFromProjectionMatrix(le,Rn,k.reversedDepth),Ee=this.localClippingEnabled,de=Y.init(this.clippingPlanes,Ee),E=dt.get(M,_.length),E.init(),_.push(E),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let bt=C.xr.getDepthSensingMesh();bt!==null&&hl(bt,k,-1/0,C.sortObjects)}hl(M,k,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Nt,oe),Me=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Me&&R.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),de===!0&&Y.beginShadows();let q=T.state.shadowsArray;if(at.render(q,M,k),de===!0&&Y.endShadows(),(W&&I.hasRenderPass())===!1){let bt=E.opaque,gt=E.transmissive;if(T.setupLights(),k.isArrayCamera){let St=k.cameras;if(gt.length>0)for(let Rt=0,Ht=St.length;Rt<Ht;Rt++){let Qt=St[Rt];Qc(bt,gt,M,Qt)}Me&&R.render(M);for(let Rt=0,Ht=St.length;Rt<Ht;Rt++){let Qt=St[Rt];Kc(E,M,Qt,Qt.viewport)}}else gt.length>0&&Qc(bt,gt,M,k),Me&&R.render(M),Kc(E,M,k)}it!==null&&z===0&&(Ft.updateMultisampleRenderTarget(it),Ft.updateRenderTargetMipmap(it)),W&&I.end(C),M.isScene===!0&&M.onAfterRender(C,M,k),ft.resetDefaultState(),V=-1,$=null,b.pop(),b.length>0?(T=b[b.length-1],Ft.setTextureUnits(T.state.textureUnits),de===!0&&Y.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function hl(M,k,J,W){if(M.visible===!1)return;if(M.layers.test(k.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(k);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let bt=k.isArrayCamera?ve:Ut;if(!M.frustumCulled||M.intersectsFrustum(bt)){W&&Se.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);let gt=rt.update(M),St=M.material;St.visible&&E.push(M,gt,St,J,Se.z,null,k)}}else if(M.isMesh||M.isLine||M.isPoints){let bt=k.isArrayCamera?ve:Ut;if(!M.frustumCulled||M.intersectsFrustum(bt)){let gt=rt.update(M),St=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Se.copy(M.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Se.copy(gt.boundingSphere.center)),Se.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray(St)){let Rt=gt.groups;for(let Ht=0,Qt=Rt.length;Ht<Qt;Ht++){let wt=Rt[Ht],jt=St[wt.materialIndex];jt&&jt.visible&&E.push(M,gt,jt,J,Se.z,wt,k)}}else St.visible&&E.push(M,gt,St,J,Se.z,null,k)}}}let _t=M.children;for(let bt=0,gt=_t.length;bt<gt;bt++)hl(_t[bt],k,J,W)}function Kc(M,k,J,W){let{opaque:q,transmissive:_t,transparent:bt}=M;T.setupLightsView(J),de===!0&&Y.setGlobalState(C.clippingPlanes,J),W&&pt.viewport(nt.copy(W)),q.length>0&&Xr(q,k,J),_t.length>0&&Xr(_t,k,J),bt.length>0&&Xr(bt,k,J),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Qc(M,k,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let wt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new wn(1,1,{generateMipmaps:!0,type:wt?Hn:mn,minFilter:gi,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let _t=T.state.transmissionRenderTarget[W.id],bt=W.viewport||nt;_t.setSize(bt.z*C.transmissionResolutionScale,bt.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),St=C.getActiveCubeFace(),Rt=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(et),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),Me&&R.render(J);let Ht=C.toneMapping;C.toneMapping=Kn;let Qt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),de===!0&&Y.setGlobalState(C.clippingPlanes,W),Xr(M,J,W),Ft.updateMultisampleRenderTarget(_t),Ft.updateRenderTargetMipmap(_t),fe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let jt=0,Le=k.length;jt<Le;jt++){let ge=k[jt],{object:me,geometry:$e,material:Tt,group:on}=ge;if(Tt.side===un&&me.layers.test(W.layers)){let re=Tt.side;Tt.side=hn,Tt.needsUpdate=!0,jc(me,J,W,$e,Tt,on),Tt.side=re,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(Ft.updateMultisampleRenderTarget(_t),Ft.updateRenderTargetMipmap(_t))}C.setRenderTarget(gt,St,Rt),C.setClearColor(et,ct),Qt!==void 0&&(W.viewport=Qt),C.toneMapping=Ht}function Xr(M,k,J){let W=k.isScene===!0?k.overrideMaterial:null;for(let q=0,_t=M.length;q<_t;q++){let bt=M[q],{object:gt,geometry:St,group:Rt}=bt,Ht=bt.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),gt.layers.test(J.layers)&&jc(gt,k,J,St,Ht,Rt)}}function jc(M,k,J,W,q,_t){F!==null&&q.isNodeMaterial&&F.setObject(M,q),M.onBeforeRender(C,k,J,W,q,_t),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(C,k,J,W,M,_t),q.transparent===!0&&q.side===un&&q.forceSinglePass===!1?(q.side=hn,q.needsUpdate=!0,C.renderBufferDirect(J,k,W,q,M,_t),q.side=Bi,q.needsUpdate=!0,C.renderBufferDirect(J,k,W,q,M,_t),q.side=un):C.renderBufferDirect(J,k,W,q,M,_t),M.onAfterRender(C,k,J,W,q,_t)}function th(M){let k=0;for(let J of M)J.texture!==null&&k++;return k}function Ws(M,k,J){k.isScene!==!0&&(k=Ie);let W=Lt.get(M),q=T.state.lights,_t=T.state.shadowsArray,bt=q.state.version,gt=st.getParameters(M,q.state,_t,k,J,T.state.lightProbeGridArray),St=st.getProgramCacheKey(gt),Rt=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let Ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=A.get(M.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&M.envMap===null?k.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",ce),Rt=new Map,W.programs=Rt,W.programVariants=new Map);let Qt=Rt.get(St);if(Qt!==void 0){if(W.currentProgram===Qt&&W.lightsStateVersion===bt)return nh(M,gt),Qt}else gt.uniforms=st.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,J,gt),M.onBeforeCompile(gt,C),Qt=st.acquireProgram(gt,St),Rt.set(St,Qt),W.uniforms=gt.uniforms;let wt=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(wt.clippingPlanes=Y.uniform),nh(M,gt),W.needsLights=kd(M),W.lightsStateVersion=bt,W.needsLights&&(wt.ambientLightColor.value=q.state.ambient,wt.lightProbe.value=q.state.probe,wt.sunLights.value=q.state.sun,wt.sunLightShadows.value=q.state.sunShadow,wt.directionalLights.value=q.state.directional,wt.directionalLightShadows.value=q.state.directionalShadow,wt.spotLights.value=q.state.spot,wt.spotLightShadows.value=q.state.spotShadow,wt.rectAreaLights.value=q.state.rectArea,wt.ltc_1.value=q.state.rectAreaLTC1,wt.ltc_2.value=q.state.rectAreaLTC2,wt.pointLights.value=q.state.point,wt.pointLightShadows.value=q.state.pointShadow,wt.hemisphereLights.value=q.state.hemi,wt.sunShadowMatrix.value=q.state.sunShadowMatrix,wt.sunShadowCascade.value=q.state.sunShadowCascade,wt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,wt.spotLightMatrix.value=q.state.spotLightMatrix,wt.spotLightMap.value=q.state.spotLightMap,wt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=th(T.state.lightProbeGridArray),W.currentProgram=Qt,W.uniformsList=null,Qt}function Pd(M,k,J,W,q){let _t=Lt.get(M),bt=_t.currentProgram.id+","+W+","+q,gt=_t.programVariants.get(bt);return gt===void 0?(gt=Ws(M,k,J),_t.programVariants.set(bt,gt)):(_t.currentProgram=gt,_t.uniformsList=null,_t.outputColorSpace=W,_t.toneMapping=q),gt}function eh(M){if(M.uniformsList===null){let k=M.currentProgram.getUniforms();M.uniformsList=Vs.seqWithValue(k.seq,M.uniforms)}return M.uniformsList}function nh(M,k){let J=Lt.get(M);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Id(M,k,J,W,q){k.isScene!==!0&&(k=Ie),Ft.resetTextureUnits();let _t=k.fog,bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,gt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:te.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Rt=A.get(W.envMap||bt,St),Ht=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qt=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),wt=!!J.morphAttributes.position,jt=!!J.morphAttributes.normal,Le=!!J.morphAttributes.color,ge=Kn;W.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ge=C.toneMapping);let me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,$e=me!==void 0?me.length:0,Tt=Lt.get(W),on=T.state.lights;if(de===!0&&(Ee===!0||M!==$)){let Ae=M===$&&W.id===V;Y.setState(W,M,Ae)}let re=!1,Wi=!1;W.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==on.state.version||q.isBatchedMesh&&Tt.batching===!1||!q.isBatchedMesh&&Tt.batching===!0||q.isBatchedMesh&&Tt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Tt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Tt.instancing===!1||!q.isInstancedMesh&&Tt.instancing===!0||q.isSkinnedMesh&&Tt.skinning===!1||!q.isSkinnedMesh&&Tt.skinning===!0||q.isInstancedMesh&&Tt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Tt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Tt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Tt.instancingMorph===!1&&q.morphTexture!==null||Tt.envMap!==Rt||W.fog===!0&&Tt.fog!==_t||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Y.numPlanes||Tt.numIntersection!==Y.numIntersection)||Tt.vertexAlphas!==Ht||Tt.vertexTangents!==Qt||Tt.morphTargets!==wt||Tt.morphNormals!==jt||Tt.morphColors!==Le||Tt.morphTargetsCount!==$e||Tt.numLightProbeGrids!==th(T.state.lightProbeGridArray)?re=!0:(Tt.outputColorSpace!==gt||Tt.toneMapping!==ge)&&(Wi=!0):(re=!0,Tt.__version=W.version);let Je=Tt.currentProgram;(re===!0||Wi===!0)&&(Je=Wi===!0?Pd(W,k,q,gt,ge):Ws(W,k,q),F&&W.isNodeMaterial&&F.onUpdateProgram(W,Je,Tt));let Yr=!1,Mi=!1,Xi=!1,ie=Je.getUniforms(),Xe=Tt.uniforms;if(pt.useProgram(Je.program)&&(Yr=!0,Mi=!0,Xi=!0),W.id!==V&&(V=W.id,Mi=!0),Yr||$!==M){pt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ie.setValue(U,"projectionMatrix",M.projectionMatrix),ie.setValue(U,"viewMatrix",M.matrixWorldInverse);let Ve=ie.map.cameraPosition;Ve!==void 0&&Ve.setValue(U,Ge.setFromMatrixPosition(M.matrixWorld)),pe.logarithmicDepthBuffer&&ie.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ie.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),$!==M&&($=M,Mi=!0,Xi=!0)}if(Tt.needsLights&&(on.state.sunShadowMap.length>0&&ie.setValue(U,"sunShadowMap",on.state.sunShadowMap,Ft),on.state.directionalShadowMap.length>0&&ie.setValue(U,"directionalShadowMap",on.state.directionalShadowMap,Ft),on.state.spotShadowMap.length>0&&ie.setValue(U,"spotShadowMap",on.state.spotShadowMap,Ft),on.state.pointShadowMap.length>0&&ie.setValue(U,"pointShadowMap",on.state.pointShadowMap,Ft)),q.isSkinnedMesh){ie.setOptional(U,q,"bindMatrix"),ie.setOptional(U,q,"bindMatrixInverse");let Ae=q.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ie.setValue(U,"boneTexture",Ae.boneTexture,Ft))}q.isBatchedMesh&&(ie.setOptional(U,q,"batchingTexture"),ie.setValue(U,"batchingTexture",q._matricesTexture,Ft),ie.setOptional(U,q,"batchingIdTexture"),ie.setValue(U,"batchingIdTexture",q._indirectTexture,Ft),ie.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&ie.setValue(U,"batchingColorTexture",q._colorsTexture,Ft));let Ln=J.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&tt.update(q,J,Je),(Mi||Tt.receiveShadow!==q.receiveShadow)&&(Tt.receiveShadow=q.receiveShadow,ie.setValue(U,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(Xe.envMapIntensity.value=k.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=l_()),Mi){if(ie.setValue(U,"toneMappingExposure",C.toneMappingExposure),Tt.needsLights&&Ld(Xe,Xi),_t&&W.fog===!0&&ht.refreshFogUniforms(Xe,_t),ht.refreshMaterialUniforms(Xe,W,xt,At,T.state.transmissionRenderTarget[M.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Ae=S,Ve=0;for(let ei of T.state.lightProbeGridArray)ei.texture!==null&&(Ae.textures[Ve]=ei.texture,Ae.min[Ve]=ei.boundingBox.min,Ae.max[Ve]=ei.boundingBox.max,Ae.resolution[Ve]=ei.resolution,Ve++);for(let ei in Ae)Ae[ei].length=Ve;Xe.probesSH.value=Ae.textures,Xe.probesMin.value=Ae.min,Xe.probesMax.value=Ae.max,Xe.probesResolution.value=Ae.resolution}Vs.upload(U,eh(Tt),Xe,Ft)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Vs.upload(U,eh(Tt),Xe,Ft),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ie.setValue(U,"center",q.center),ie.setValue(U,"modelViewMatrix",q.modelViewMatrix),ie.setValue(U,"normalMatrix",q.normalMatrix),ie.setValue(U,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ae=W.uniformsGroups;for(let Ve=0,ei=Ae.length;Ve<ei;Ve++){let sh=Ae[Ve];Pt.update(sh,Je),Pt.bind(sh,Je)}}return Je}function Ld(M,k){M.ambientLightColor.needsUpdate=k,M.lightProbe.needsUpdate=k,M.sunLights.needsUpdate=k,M.sunLightShadows.needsUpdate=k,M.directionalLights.needsUpdate=k,M.directionalLightShadows.needsUpdate=k,M.pointLights.needsUpdate=k,M.pointLightShadows.needsUpdate=k,M.spotLights.needsUpdate=k,M.spotLightShadows.needsUpdate=k,M.rectAreaLights.needsUpdate=k,M.hemisphereLights.needsUpdate=k}function kd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(M,k,J){let W=Lt.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Lt.get(M.texture).__webglTexture=k,Lt.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,k){let J=Lt.get(M);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(M,k=0,J=0){it=M,O=k,z=J;let W=null,q=!1,_t=!1;if(M){let gt=Lt.get(M);if(gt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,gt.__webglFramebuffer),nt.copy(M.viewport),ot.copy(M.scissor),Et=M.scissorTest,pt.viewport(nt),pt.scissor(ot),pt.setScissorTest(Et),V=-1;return}else if(gt.__webglFramebuffer===void 0)Ft.setupRenderTarget(M);else if(gt.__hasExternalTextures)Ft.rebindTextures(M,Lt.get(M.texture).__webglTexture,Lt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ht=M.depthTexture;if(gt.__boundDepthTexture!==Ht){if(Ht!==null&&Lt.has(Ht)&&(M.width!==Ht.image.width||M.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(M)}}let St=M.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(_t=!0);let Rt=Lt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[k])?W=Rt[k][J]:W=Rt[k],q=!0):M.samples>0&&Ft.useMultisampledRTT(M)===!1?W=Lt.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?W=Rt[J]:W=Rt,nt.copy(M.viewport),ot.copy(M.scissor),Et=M.scissorTest}else nt.copy(Ct).multiplyScalar(xt).floor(),ot.copy(Jt).multiplyScalar(xt).floor(),Et=Kt;if(J!==0&&(W=Z),pt.bindFramebuffer(U.FRAMEBUFFER,W)&&pt.drawBuffers(M,W),pt.viewport(nt),pt.scissor(ot),pt.setScissorTest(Et),q){let gt=Lt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,gt.__webglTexture,J)}else if(_t){let gt=k;for(let St=0;St<M.textures.length;St++){let Rt=Lt.get(M.textures[St]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+St,Rt.__webglTexture,J,gt)}}else if(M!==null&&J!==0){let gt=Lt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,J)}V=-1};function ih(M){let k=Lt.get(M);return(k.__readFormat!==M.format||k.__readType!==M.type)&&(k.__readFormat=M.format,k.__readType=M.type,k.__formatReadable=pe.textureFormatReadable(M.format),k.__typeReadable=pe.textureTypeReadable(M.type)),k}this.readRenderTargetPixels=function(M,k,J,W,q,_t,bt,gt=0){if(!(M&&M.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&bt!==void 0&&(St=St[bt],Array.isArray(St)&&(St=St[0])),St){pt.bindFramebuffer(U.FRAMEBUFFER,St);try{let Rt=M.textures[gt],Ht=Rt.format,Qt=Rt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let wt=ih(Rt);if(wt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=M.width-W&&J>=0&&J<=M.height-q&&U.readPixels(k,J,W,q,ut.convert(Ht),ut.convert(Qt),_t)}finally{let Rt=it!==null?Lt.get(it).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,k,J,W,q,_t,bt,gt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&bt!==void 0&&(St=St[bt],Array.isArray(St)&&(St=St[0])),St)if(k>=0&&k<=M.width-W&&J>=0&&J<=M.height-q){pt.bindFramebuffer(U.FRAMEBUFFER,St);let Rt=M.textures[gt],Ht=Rt.format,Qt=Rt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let wt=ih(Rt);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.bufferData(U.PIXEL_PACK_BUFFER,_t.byteLength,U.STREAM_READ),U.readPixels(k,J,W,q,ut.convert(Ht),ut.convert(Qt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Le=it!==null?Lt.get(it).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Le);let ge=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Au(U,ge,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,jt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,_t),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(jt),U.deleteSync(ge),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,k=null,J=0){let W=Math.pow(2,-J),q=Math.floor(M.image.width*W),_t=Math.floor(M.image.height*W),bt=k!==null?k.x:0,gt=k!==null?k.y:0;Ft.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,bt,gt,q,_t),pt.unbindTexture()},this.copyTextureToTexture=function(M,k,J=null,W=null,q=0,_t=0){let bt,gt,St,Rt,Ht,Qt,wt,jt,Le,ge=M.isCompressedTexture?M.mipmaps[_t]:M.image;if(J!==null)bt=J.max.x-J.min.x,gt=J.max.y-J.min.y,St=J.isBox3?J.max.z-J.min.z:1,Rt=J.min.x,Ht=J.min.y,Qt=J.isBox3?J.min.z:0;else{let ie=Math.pow(2,-q);bt=Math.floor(ge.width*ie),gt=Math.floor(ge.height*ie),M.isDataArrayTexture?St=ge.depth:M.isData3DTexture?St=Math.floor(ge.depth*ie):St=1,Rt=0,Ht=0,Qt=0}W!==null?(wt=W.x,jt=W.y,Le=W.z):(wt=0,jt=0,Le=0);let me=ut.convert(k.format),$e=ut.convert(k.type),Tt;k.isData3DTexture?(Ft.setTexture3D(k,0),Tt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ft.setTexture2DArray(k,0),Tt=U.TEXTURE_2D_ARRAY):(Ft.setTexture2D(k,0),Tt=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let on=pt.getParameter(U.UNPACK_ROW_LENGTH),re=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),Wi=pt.getParameter(U.UNPACK_SKIP_PIXELS),Je=pt.getParameter(U.UNPACK_SKIP_ROWS),Yr=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,ge.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ge.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt);let Mi=M.isDataArrayTexture||M.isData3DTexture,Xi=k.isDataArrayTexture||k.isData3DTexture;if(M.isDepthTexture){let ie=Lt.get(M),Xe=Lt.get(k),Ln=Lt.get(ie.__renderTarget),Ae=Lt.get(Xe.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,Ln.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ve=0;Ve<St;Ve++)Mi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(M).__webglTexture,q,Qt+Ve),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(k).__webglTexture,_t,Le+Ve)),U.blitFramebuffer(Rt,Ht,Rt+bt,Ht+gt,wt,jt,wt+bt,jt+gt,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||Lt.has(M)){let ie=Lt.get(M),Xe=Lt.get(k);pt.bindFramebuffer(U.READ_FRAMEBUFFER,P),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let Ln=0;Ln<St;Ln++)Mi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.__webglTexture,q,Qt+Ln):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ie.__webglTexture,q),Xi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,_t,Le+Ln):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,_t),q!==0?U.blitFramebuffer(Rt,Ht,Rt+bt,Ht+gt,wt,jt,wt+bt,jt+gt,U.COLOR_BUFFER_BIT,U.NEAREST):Xi?U.copyTexSubImage3D(Tt,_t,wt,jt,Le+Ln,Rt,Ht,bt,gt):U.copyTexSubImage2D(Tt,_t,wt,jt,Rt,Ht,bt,gt);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Xi?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Tt,_t,wt,jt,Le,bt,gt,St,me,$e,ge.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,_t,wt,jt,Le,bt,gt,St,me,ge.data):U.texSubImage3D(Tt,_t,wt,jt,Le,bt,gt,St,me,$e,ge):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,_t,wt,jt,bt,gt,me,$e,ge.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,_t,wt,jt,ge.width,ge.height,me,ge.data):U.texSubImage2D(U.TEXTURE_2D,_t,wt,jt,bt,gt,me,$e,ge);pt.pixelStorei(U.UNPACK_ROW_LENGTH,on),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Wi),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Je),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,Yr),_t===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),pt.unbindTexture()},this.initRenderTarget=function(M){Lt.get(M).__webglFramebuffer===void 0&&Ft.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ft.setTextureCube(M,0):M.isData3DTexture?Ft.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ft.setTexture2DArray(M,0):Ft.setTexture2D(M,0),pt.unbindTexture()},this.resetState=function(){O=0,z=0,it=null,pt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var gn=.1,c_=960*.5,h_=600*.5;function sn(s){return(s-c_)*gn}function rn(s){return(h_-s)*gn}function yi(s,t,e){return s<t?t:s>e?e:s}function Gi(s){if(!s)return new Vt("#1b6e84");let t=String(s).match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);return t?new Vt(Number(t[1])/255,Number(t[2])/255,Number(t[3])/255):new Vt(s)}function dd(s,t,e,n,i,r){let a=Math.min(r,n*.5,i*.5);s.beginPath(),s.moveTo(t+a,e),s.lineTo(t+n-a,e),s.quadraticCurveTo(t+n,e,t+n,e+a),s.lineTo(t+n,e+i-a),s.quadraticCurveTo(t+n,e+i,t+n-a,e+i),s.lineTo(t+a,e+i),s.quadraticCurveTo(t,e+i,t,e+i-a),s.lineTo(t,e+a),s.quadraticCurveTo(t,e,t+a,e),s.closePath()}var el=class{constructor(t,e){if(this.canvas3d=t,this.overlayCanvas=e,this.ctx2d=e?e.getContext("2d"):null,this.supported=!1,this.animTime=0,!(!t||typeof window>"u")){try{this.renderer=new Qo({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch{this.supported=!1;return}this.supported=!0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=oo,this.renderer.toneMapping=Rr,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=Ue,t.addEventListener("webglcontextlost",n=>{n.preventDefault()}),this.scene=new ur,this.camera=new en(36,960/600,1,420),this.camera.position.set(0,0,93.5),this.camera.lookAt(0,0,0),this.camX=0,this.camY=0,this.textures={rock:this._createNoiseTexture("#b5aba0","#6d6259",128,3),bamboo:this._createBambooTexture(),grass:this._createNoiseTexture("#86ba5c","#4d782d",128,2),leopardP1:this._createLeopardTexture("#f29b2e","#5a2b0d"),leopardP2:this._createLeopardTexture("#30b9e8","#145073"),pads:new Map},this.sharedGeo={box1:new ee(1,1,1),sphere1:new Te(1,14,12),sphereLow:new Gn(1,0),cyl1:new Bt(1,1,1,10),cone6:new Fe(1,1,6),capsule:new On(.32,.55,4,8),star:new vr(.28,0),particle:new Gn(.25,0)},this.sharedMat={stoneDark:new Ot({color:"#47433e",roughness:.9,flatShading:!0}),stoneMid:new Ot({color:"#78726a",roughness:.85,flatShading:!0}),stoneLight:new Ot({color:"#a59f94",roughness:.8,flatShading:!0}),fruit:new Ot({color:"#e64227",emissive:"#5a1004",emissiveIntensity:.45,roughness:.25,metalness:.1}),leafFruit:new Ot({color:"#5bb83b",roughness:.65}),wood:new Ot({color:"#784824",roughness:.85}),rope:new Ot({color:"#e8d090",roughness:.7}),star:new Ce({color:"#ffe566"})},this.levelGroup=new Xt,this.entityGroup=new Xt,this.scene.add(this.levelGroup),this.scene.add(this.entityGroup),this.currentLevelKey="",this.biome=ni.dawn,this.skyMat=null,this.waterSurfaceMat=null,this.waterGroup=null,this.waterfallMat=null,this.waterfallGroup=null,this.waterfallMist=null,this.clouds=[],this.torchLights=[],this.torchFlames=[],this.padSignMeshes=new Map,this.treeFruitGroups=[],this.geyserGroups=[],this.chopperMap=new Map,this.passengerMap=new Map,this.enemyMap=new Map,this.stoneMap=new Map,this.fruitMap=new Map,this.particlePool=[],this.rainLines=null,this.rainPositions=null,this._projVec=new G,this.resize()}}_createNoiseTexture(t,e,n=128,i=3){let r=document.createElement("canvas");r.width=n,r.height=n;let a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,n,n);let o=new Vt(e),l=new Vt(t),h=i;for(let u=0;u<n;u+=h)for(let d=0;d<n;d+=h){let p=Math.abs(Math.sin(d*12.9898+u*78.233)*43758.5453)%1,g=o.clone().lerp(l,p);a.fillStyle=`#${g.getHexString()}`,a.fillRect(d,u,h,h)}let c=new Di(r);return c.wrapS=Bn,c.wrapT=Bn,c.colorSpace=Ue,c}_createBambooTexture(){let t=document.createElement("canvas");t.width=128,t.height=64;let e=t.getContext("2d");e.fillStyle="#c58f48",e.fillRect(0,0,128,64);for(let i=0;i<128;i+=16)e.fillStyle="#8e5a23",e.fillRect(i,0,2,64),e.fillStyle="#e5b76d",e.fillRect(i+3,0,3,64);e.fillStyle="#6c4016",e.fillRect(0,30,128,3);let n=new Di(t);return n.wrapS=Bn,n.wrapT=Bn,n.colorSpace=Ue,n}_createLeopardTexture(t,e){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,128,128),i.fillStyle=e;let r=[[18,22,8,6],[52,16,7,9],[96,26,9,7],[34,52,10,7],[78,48,8,10],[112,62,7,8],[16,84,9,8],[58,88,10,7],[94,92,8,9],[32,114,7,6],[76,118,9,6],[114,110,7,7]];for(let[o,l,h,c]of r)i.beginPath(),i.ellipse(o,l,h,c,(o+l)*.05,0,Math.PI*2),i.fill();let a=new Di(n);return a.wrapS=Bn,a.wrapT=Bn,a.colorSpace=Ue,a}_getPadTexture(t){if(this.textures.pads.has(t))return this.textures.pads.get(t);let e=document.createElement("canvas");e.width=128,e.height=128;let n=e.getContext("2d");n.fillStyle="#6b665d",n.fillRect(0,0,128,128),n.strokeStyle="#332e29",n.lineWidth=10,n.strokeRect(5,5,118,118),n.fillStyle="#25190d",n.fillRect(18,18,92,92),n.fillStyle="#ffe585",n.font='bold 74px "Trebuchet MS", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(String(t),64,68);let i=new Di(e);return i.colorSpace=Ue,this.textures.pads.set(t,i),i}resize(){if(!this.supported||!this.canvas3d)return;let t=this.canvas3d.parentElement,e=t&&t.clientWidth>0?t.clientWidth:960,n=t&&t.clientHeight>0?t.clientHeight:600,i=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(i),this.renderer.setSize(e,n,!1);let r=e/Math.max(1,n),a=18*Math.PI/180,o=Math.tan(a),l=33.5/o,h=51.5/(o*Math.max(.35,r));this.camZ=yi(Math.max(l,h),102,260),this.camera&&(this.camera.aspect=r,this.camera.updateProjectionMatrix()),this.overlayWidth=Math.max(1,Math.round(e)),this.overlayHeight=Math.max(1,Math.round(n)),this.overlayCanvas&&(this.overlayCanvas.width!==this.overlayWidth||this.overlayCanvas.height!==this.overlayHeight)&&(this.overlayCanvas.width=this.overlayWidth,this.overlayCanvas.height=this.overlayHeight)}_disposeGroup(t){t.traverse(e=>{if(e.geometry&&!e.userData.sharedGeo&&e.geometry.dispose(),e.material){let n=Array.isArray(e.material)?e.material:[e.material];for(let i of n)i&&!i.userData?.sharedMat&&i.dispose()}}),t.clear()}_rebuildLevel(t){this._disposeGroup(this.levelGroup),this.clouds=[],this.torchLights=[],this.torchFlames=[],this.padSignMeshes.clear(),this.treeFruitGroups=[],this.geyserGroups=[];let e=ni[t.biome]||ni.dawn;this.biome=e,this.currentLevelKey=`${t.id}:${t.biome}`;let n=Gi(e.skyBot);this.scene.background=n,this.scene.fog=new hr(n.getHex(),.0028);let i=new Mr(e.skyMid,e.cliffBg,1.05);this.levelGroup.add(i);let r=new Us(e.sunColor,1.85);r.position.set(28,36,42),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.left=-56,r.shadow.camera.right=56,r.shadow.camera.top=36,r.shadow.camera.bottom=-36,r.shadow.camera.near=5,r.shadow.camera.far=140,r.shadow.bias=-8e-4,this.levelGroup.add(r);let a=new Us("#6ee7f5",.45);a.position.set(-22,-26,28),this.levelGroup.add(a),this.skyMat=new pn({uniforms:{uTop:{value:Gi(e.skyTop)},uMid:{value:Gi(e.skyMid)},uBot:{value:Gi(e.skyBot)},uSun:{value:Gi(e.sunColor)},uFlash:{value:0}},vertexShader:`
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
      `,depthWrite:!1});let o=new Q(new Jn(460,320),this.skyMat);o.position.set(0,0,-110),this.levelGroup.add(o);let l=new Xt;l.position.set(34,24,-68);let h=new Q(new Te(5.8,18,14),new Ce({color:e.sunColor,fog:!1})),c=new Q(new ks(5.9,10.5,24),new Ce({color:e.sunColor,transparent:!0,opacity:.28,blending:Cr,depthWrite:!1,fog:!1}));l.add(h,c),this.levelGroup.add(l);let u=new Ot({color:"#fff8ea",emissive:e.skyMid,emissiveIntensity:.25,roughness:.9,transparent:!0,opacity:.86});for(let N=0;N<6;N++){let O=new Xt,z=.75+N%3*.28,it=[[0,0,0,2.2],[-2,-.35,.3,1.55],[2.1,-.25,-.2,1.65],[.8,.75,.1,1.45]];for(let[V,$,nt,ot]of it){let Et=new Q(new Gn(ot*z,1),u);Et.position.set(V*z,$*z,nt*z),O.add(Et)}O.position.set(-46+N*19,14+N%3*4.5,-24-N%3*6),O.userData.speed=.65+N%4*.22,O.userData.baseY=O.position.y,this.clouds.push(O),this.levelGroup.add(O)}let d=new Ot({color:e.mountFar,roughness:.95,flatShading:!0}),p=new Ot({color:e.mountMid,roughness:.92,flatShading:!0}),g=[[-42,-2,22,34,6],[-20,4,24,40,7],[4,2,26,44,6],[27,-1,21,36,5],[44,1,20,34,6]];for(let[N,O,z,it,V]of g){let $=new Q(new Fe(z,it,V),d);$.position.set(N,O-10,-56),this.levelGroup.add($)}let v=[[-36,-6,17,26,6],[-10,-4,19,30,6],[15,-5,18,28,7],[38,-7,17,25,5]];for(let[N,O,z,it,V]of v){let $=new Q(new Fe(z,it,V),p);$.position.set(N,O-12,-32),$.receiveShadow=!0,this.levelGroup.add($)}if(t.biome==="volcano"||t.biome==="deluge"){let N=new Q(new Fe(12,22,7,1,!0),new Ot({color:e.cliffBg,roughness:.92,flatShading:!0}));N.position.set(22,-7,-38);let O=new Q(new Bt(3.4,2.2,1.2,10),new Ce({color:"#ff6d1f"}));O.position.set(22,3.8,-38),this.levelGroup.add(N,O)}let f=new Ot({color:e.cliffBg,map:this.textures.rock,roughness:.92,flatShading:!0});for(let N of[-1,1])for(let O=0;O<6;O++){let z=-25+O*10.5,it=4.2+O*7%3*.65,V=new Q(new Gn(it,0),f);V.scale.set(.95,1.9,1.8),V.position.set(N*50.2,z,-1.5+O%2*1.2),V.rotation.set(O*.3,O*.6,N*.15),V.receiveShadow=!0,this.levelGroup.add(V)}let m=new Xt;m.position.set(17,2,-20),this.waterfallMat=new pn({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      `});let x=new Q(new Jn(3.8,48),this.waterfallMat);m.add(x),this.waterfallMist=new Q(new Bt(3.2,4.4,1.2,12),new Ce({color:"#e6fcff",transparent:!0,opacity:.42,depthWrite:!1})),m.add(this.waterfallMist),this.waterfallGroup=m,this.levelGroup.add(m);let w=new Ot({color:e.rockTop,map:this.textures.grass,roughness:.82}),S=new Ot({color:e.rockFace,map:this.textures.rock,roughness:.9,flatShading:!0}),E=new Ot({color:e.rockDeep,roughness:.94,flatShading:!0}),T=new Ot({color:"#d89d54",map:this.textures.bamboo,roughness:.72});for(let N of t.platforms){let O=sn(N.x+N.w*.5),z=rn(N.y),it=N.w*gn,V=N.h*gn,$=new Xt;$.position.set(O,z,0);let nt=new Q(new ee(it+.3,.52,6.4),w);nt.position.set(0,-.26,0),nt.castShadow=!0,nt.receiveShadow=!0,$.add(nt);let ot=new Q(new ee(it,V,5.8),S);ot.position.set(0,-.52-V*.5,0),ot.castShadow=!0,ot.receiveShadow=!0,$.add(ot);let Et=Math.max(2,Math.floor(it/4.5));for(let Ct=0;Ct<Et;Ct++){let Jt=-it*.34+(Et>1?Ct/(Et-1)*it*.68:0),Kt=1.6+Ct%2*.4,Ut=new Q(new Fe(Kt,2.2,5),E);Ut.rotation.x=Math.PI,Ut.position.set(Jt,-V-1.3,(Ct%2-.5)*1.2),$.add(Ut)}let et=Math.max(4,it-7.5),ct=new Q(new ee(et,.14,3.6),T);if(ct.position.set(.5,.05,0),ct.receiveShadow=!0,$.add(ct),N.hasCave){let Ct=sn(N.x+36)-O,Jt=new Xt;Jt.position.set(Ct,0,-1.35);let Kt=new Q(new ee(3.4,3.3,2.6),this.sharedMat.stoneDark);Kt.position.set(0,1.65,0),Kt.castShadow=!0;let Ut=new Q(new Gn(2.15,0),this.sharedMat.stoneMid);Ut.scale.set(1,.72,.85),Ut.position.set(0,3.2,0),Ut.castShadow=!0;let ve=new Q(new ee(2.1,2.55,.35),new Ce({color:"#100a06"}));ve.position.set(0,1.28,1.22);let de=new Q(new Te(.45,8,8),new Ce({color:"#ff6e24"}));de.position.set(0,.4,1.05),Jt.add(Kt,Ut,ve,de),$.add(Jt);let Ee=new Xt;Ee.position.set(Ct+2.45,0,-.35);let le=new Q(new Bt(.11,.14,1.65,6),this.sharedMat.wood);le.position.y=.82;let Ge=new Q(new Bt(.24,.14,.25,6),this.sharedMat.stoneDark);Ge.position.y=1.68;let Se=new Ce({color:"#ffaa2b"}),Ie=new Q(new Fe(.28,.72,6),Se);if(Ie.position.y=2.08,Ie.userData.phase=N.padId*1.9,Ee.add(le,Ge,Ie),this.torchFlames.push(Ie),this.torchLights.length<4){let Me=new Tr("#ff9a36",4.8,18,1.6);Me.position.set(0,2.25,.8),Me.userData.phase=N.padId*1.9,Ee.add(Me),this.torchLights.push(Me)}$.add(Ee)}let Mt=sn(N.x+N.w-28)-O,At=new Xt;At.position.set(Mt,0,-.75);let xt=new Q(new ee(.28,1.4,.28),this.sharedMat.wood);xt.position.y=.7;let Nt=new Ot({map:this._getPadTexture(N.padId),roughness:.65,emissive:new Vt("#f0b143"),emissiveIntensity:0}),oe=new Q(new ee(1.8,1.8,.34),Nt);oe.position.y=2.15,oe.castShadow=!0,At.add(xt,oe),this.padSignMeshes.set(N.padId,oe),$.add(At),this.levelGroup.add($)}for(let N of t.obstacles||[]){let O=sn(N.x+N.w*.5),z=rn(N.y+N.h*.5),it=N.w*gn,V=N.h*gn,$=new Xt;$.position.set(O,z,0);let nt=new Q(new ee(it*.92,V*.88,5.2),S);nt.castShadow=!0,nt.receiveShadow=!0;let ot=new Q(new ee(it+.25,.45,5.6),w);ot.position.y=V*.46;let Et=new Q(new Fe(it*.34,1.8,5),E);Et.rotation.x=Math.PI,Et.position.y=-V*.55,$.add(nt,ot,Et),this.levelGroup.add($)}let _=new Ot({color:e.foliage,roughness:.8,flatShading:!0});for(let N of t.trees||[]){let O=new Xt;O.position.set(sn(N.x),rn(N.y),-.9);let z=new Q(new Bt(.32,.52,5.8,7),this.sharedMat.wood);z.position.y=2.9,z.castShadow=!0,O.add(z);let it=[[0,6.2,0,2.25],[-1.6,5.5,.4,1.55],[1.65,5.6,-.25,1.6],[.15,7.1,.2,1.45]];for(let[nt,ot,Et,et]of it){let ct=new Q(new Gn(et,1),_);ct.position.set(nt,ot,Et),ct.castShadow=!0,O.add(ct)}let V=[],$=[[-1.1,4.9,1.35],[1.05,5.1,1.3],[0,4.5,1.65],[.45,5.6,1.5]];for(let nt=0;nt<4;nt++){let ot=new Q(this.sharedGeo.sphere1,this.sharedMat.fruit);ot.userData.sharedGeo=!0,ot.userData.sharedMat=!0,ot.scale.setScalar(.38),ot.position.set($[nt][0],$[nt][1],$[nt][2]),O.add(ot),V.push(ot)}this.treeFruitGroups.push({tree:N,fruitMeshes:V}),this.levelGroup.add(O)}for(let N of t.stonePiles||[]){let O=new Xt;O.position.set(sn(N.x),rn(N.y),.7);let z=[[-.55,.38,.2,.55],[.45,.35,-.1,.5],[0,.82,.05,.48],[.95,.25,.25,.38]];for(let[it,V,$,nt]of z){let ot=new Q(this.sharedGeo.sphereLow,this.sharedMat.stoneMid);ot.userData.sharedGeo=!0,ot.userData.sharedMat=!0,ot.scale.setScalar(nt),ot.position.set(it,V,$),ot.castShadow=!0,O.add(ot)}this.levelGroup.add(O)}for(let N of t.geysers||[]){let O=sn(N.x),z=rn(N.y),it=new Xt;it.position.set(O,z,-.2);let V=new Q(new Bt(1.4,2.2,1,10),this.sharedMat.stoneDark);V.position.y=.5,it.add(V);let $=new Ce({color:"#ebfcff",transparent:!0,opacity:0,depthWrite:!1}),nt=new Q(new Bt(N.width*gn*.42,.9,N.height*gn,12,1,!0),$);nt.position.y=N.height*gn*.5,it.add(nt);let ot=[];for(let Et=0;Et<6;Et++){let et=new Ce({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),ct=new Q(this.sharedGeo.sphereLow,et);ct.userData.sharedGeo=!0,u_(it,ct),ot.push(ct)}this.geyserGroups.push({source:N,group:it,column:nt,columnMat:$,puffs:ot,maxH:N.height*gn}),this.levelGroup.add(it)}let b=new Xt,I=Gi(e.waterTop),C=Gi(e.waterBot),D=Gi(e.foam);this.waterSurfaceMat=new pn({uniforms:{uTime:{value:0},uWaterTop:{value:I},uWaterBot:{value:C},uFoam:{value:D}},transparent:!0,side:un,vertexShader:`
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
      `});let F=new Q(new Jn(220,26,56,10),this.waterSurfaceMat);F.rotation.x=-Math.PI*.5,F.position.set(0,0,-2);let Z=new Q(new Jn(220,120),new Ce({color:C,transparent:!0,opacity:.78,depthWrite:!1}));Z.position.set(0,-60,8.8);let P=new Q(new ee(220,.32,.5),new Ce({color:D,transparent:!0,opacity:.85}));P.position.set(0,.08,8.85),b.add(F,Z,P),this.waterGroup=b,this.levelGroup.add(b)}_buildChopperMesh(t){let e=new Xt,n=new Xt;n.scale.setScalar(1.16),e.add(n);let i=t===0?"#e63928":"#24d16c",r=new Ot({color:"#dfa960",map:this.textures.bamboo,roughness:.62}),a=new Ot({color:"#a86a2e",roughness:.78}),o=new Ot({color:"#4e2c14",roughness:.88}),l=new Ot({color:"#2b180a",roughness:.95}),h=new Ot({color:"#ebb962",roughness:.55}),c=new Ot({map:t===0?this.textures.leopardP1:this.textures.leopardP2,roughness:.76}),u=new Ot({color:"#ebb78a",roughness:.72}),d=new Ot({color:"#361c0e",roughness:.9}),p=new Ot({color:i,roughness:.55}),g=new Ot({color:"#f5c542",roughness:.45}),v=new Ot({color:"#5cc43e",roughness:.55}),f=new Ot({color:"#9ae854",roughness:.5}),m=new Ot({color:"#ffffff",roughness:.35}),x=new Ot({color:"#140b05",roughness:.5}),w=new Xt;for(let X of[-.88,.88]){let Y=new Q(new Bt(.11,.11,3.25,8),a);Y.rotation.z=Math.PI*.5,Y.position.set(.05,-1.33,X),Y.castShadow=!0;let at=new Q(new Bt(.08,.11,.78,8),a);at.rotation.z=-.95,at.position.set(1.88,-1.11,X),at.castShadow=!0;let R=new Q(new Bt(.08,.11,.45,8),a);R.rotation.z=1.05,R.position.set(-1.68,-1.22,X);let tt=new Q(new Bt(.07,.08,.75,6),o);tt.position.set(.82,-1.04,X*.9),tt.rotation.z=-.32,tt.rotation.x=X>0?.22:-.22;let K=new Q(new Bt(.07,.08,.75,6),o);K.position.set(-.78,-1.04,X*.9),K.rotation.z=.28,K.rotation.x=X>0?.22:-.22,w.add(Y,at,R,tt,K)}for(let X of[-.78,.82]){let Y=new Q(new Bt(.06,.06,1.82,6),o);Y.rotation.x=Math.PI*.5,Y.position.set(X,-1.32,0),w.add(Y)}n.add(w);let S=new Q(new ee(2.35,.15,1.46),r);S.position.set(.05,-.8,0),S.castShadow=!0;for(let X of[-.75,.75]){let Y=new Q(new Bt(.11,.11,2.55,8),r);Y.rotation.z=Math.PI*.5,Y.position.set(.08,-.78,X),Y.castShadow=!0;let at=new Q(new Bt(.075,.085,1.15,8),r);at.position.set(1.26,-.26,X*.82),at.rotation.z=-.18;let R=new Q(new Bt(.07,.08,1.56,8),r);R.position.set(.62,.8,X*.68),R.rotation.z=.76;let tt=new Q(new Bt(.105,.105,.16,8),l);tt.position.set(1.18,.28,X*.8),n.add(Y,at,R,tt)}let E=new Q(new Bt(.1,.1,1.56,8),o);E.rotation.x=Math.PI*.5,E.position.set(1.36,-.78,0);let T=new Q(new Bt(.065,.065,1.18,8),o);T.rotation.x=Math.PI*.5,T.position.set(.95,.02,0);let _=new Q(new Bt(.065,.08,.82,6),r);_.position.set(1.06,-.38,0),_.rotation.z=.25;let b=new Q(new ee(.86,.18,1.24),a);b.position.set(-.74,-.6,0);let I=new Q(new Bt(.065,.065,1.28,8),r);I.rotation.x=Math.PI*.5,I.position.set(-1.12,-.18,0),n.add(S,E,T,_,b,I);let C=new Q(new Bt(.14,.19,2.32,8),r);C.position.set(0,.36,0),C.castShadow=!0;let D=new Q(new Bt(.19,.19,.18,8),l);D.position.set(0,-.58,0);let F=new Q(new Bt(.32,.24,.34,10),o);F.position.set(0,1.38,0);let Z=new Q(new Bt(.045,.045,2.08,6),l);Z.position.set(.41,.42,.26),Z.rotation.z=-.38,n.add(C,D,F,Z);let P=new Xt;P.position.set(.76,-.54,0);let N=new Q(new Ds(.38,.065,6,14),h),O=new Q(new Bt(.09,.09,1.06,8),o);O.rotation.x=Math.PI*.5,P.add(N,O);for(let X=0;X<4;X++){let Y=new Q(new ee(.7,.07,.07),a);Y.rotation.z=X*Math.PI/4,P.add(Y)}for(let[X,Y]of[[.52,1],[-.52,-1]]){let at=new Q(new ee(.38,.08,.08),o);at.position.set(Y*.18,0,X);let R=new Q(new ee(.24,.08,.18),h);R.position.set(Y*.36,0,X+Y*.04),P.add(at,R)}n.add(P);let z=new Q(new Bt(.07,.1,2.38,8),r);z.rotation.z=Math.PI*.5-.16,z.position.set(-1.95,.02,0),z.castShadow=!0;let it=new Q(new Bt(.065,.095,2.36,8),r);it.rotation.z=Math.PI*.5+.14,it.position.set(-1.95,-.4,0);for(let[X,Y]of[[-1.35,.72],[-2.05,.46],[-2.68,.28]]){let at=new Q(new Bt(.045,.045,Y,6),o);at.position.set(X,-.19,0),n.add(at)}let V=new Q(new ee(.78,1.02,.14),p);V.position.set(-3.04,.28,0),V.rotation.z=.26;let $=new Q(new ee(.62,.22,.16),g);$.position.set(-3.16,.78,0),$.rotation.z=.26;let nt=new Xt;nt.position.set(-3.08,.18,.26);let ot=new Q(new Bt(.11,.11,.16,8),o);ot.rotation.x=Math.PI*.5;let Et=new Q(new ee(.16,1.05,.06),f),et=new Q(new ee(1.05,.16,.06),f);nt.add(ot,Et,et),n.add(z,it,V,$,nt);let ct=new Xt;ct.position.set(.24,-.22,0);let Mt=new Q(new Bt(.38,.45,.86,10),c);Mt.position.set(0,.06,0),Mt.castShadow=!0;let At=new Xt;At.position.set(.06,.74,0);let xt=new Q(new Te(.44,14,12),u);xt.castShadow=!0;let Nt=new Q(new Te(.16,10,8),u);Nt.scale.set(1.25,.95,.9),Nt.position.set(.43,-.02,0);let oe=new Q(new Te(.34,10,8),d);oe.scale.set(.95,.72,.95),oe.position.set(.12,-.22,0);for(let X of[-.18,.18]){let Y=new Q(new Te(.11,8,8),m);Y.position.set(.34,.14,X);let at=new Q(new Te(.055,6,6),x);at.position.set(.43,.14,X),At.add(Y,at)}let Ct=new Q(new Te(.45,10,8,0,Math.PI*2,0,Math.PI*.54),d);Ct.position.set(-.05,.06,0);for(let[X,Y,at,R,tt]of[[-.36,.36,0,0,.95],[-.22,.46,.18,.3,.5],[-.22,.46,-.18,-.3,.5]]){let K=new Q(new Fe(.16,.42,5),d);K.position.set(X,Y,at),K.rotation.set(R,0,tt),At.add(K)}let Jt=new Q(new Bt(.455,.455,.17,14),p);Jt.position.set(0,.18,0);let Kt=new Xt;Kt.position.set(-.42,.18,0);let Ut=new Q(new ee(.55,.12,.08),p);Ut.position.set(-.26,.05,.06),Ut.rotation.z=.22;let ve=new Q(new ee(.48,.1,.08),p);ve.position.set(-.22,-.06,-.06),ve.rotation.z=-.18,Kt.add(Ut,ve),At.add(xt,Nt,oe,Ct,Jt,Kt);for(let X of[-.46,.46]){let Y=new Q(new On(.095,.48,4,6),u);Y.position.set(.36,.2,X),Y.rotation.z=-1.18,ct.add(Y)}let de=new Xt;de.position.set(.28,-.28,.34);let Ee=new Q(new On(.11,.38,4,6),u);Ee.position.set(.14,-.14,0),Ee.rotation.z=.65;let le=new Q(new ee(.26,.12,.18),u);le.position.set(.32,-.28,0),de.add(Ee,le);let Ge=new Xt;Ge.position.set(.28,-.28,-.34);let Se=new Q(new On(.11,.38,4,6),u);Se.position.set(.14,-.14,0),Se.rotation.z=.65;let Ie=new Q(new ee(.26,.12,.18),u);Ie.position.set(.32,-.28,0),Ge.add(Se,Ie),ct.add(Mt,At,de,Ge),n.add(ct);let Me=new Xt;Me.position.set(-.76,-.2,0);let an=new Ot({color:"#e67e22",roughness:.72}),U=new Ot({color:"#3d2415",roughness:.88}),Ze=new Q(new Bt(.32,.38,.72,8),an);Ze.position.y=.08,Ze.castShadow=!0;let fe=new Q(new Te(.36,10,8),u);fe.position.y=.66;let pe=new Q(new Te(.37,10,8,0,Math.PI*2,0,Math.PI*.56),U);pe.position.set(-.04,.71,0);for(let X of[-.42,.42]){let Y=new Q(new On(.08,.36,4,6),u);Y.position.set(0,.35,X),Y.rotation.x=X>0?2.4:-2.4,Me.add(Y)}Me.add(Ze,fe,pe),Me.visible=!1,n.add(Me);let pt=new Xt;pt.position.set(0,1.62,0);let Re=new Q(new Bt(.26,.3,.28,8),g),Lt=new Q(new Bt(.07,.07,6.2,6),o);Lt.rotation.z=Math.PI*.5;let Ft=new Q(new ee(5.9,.08,.62),v);Ft.rotation.x=.22,Ft.castShadow=!0;let A=new Q(new ee(.62,.08,5.9),f);A.rotation.z=-.22,A.castShadow=!0;let y=new Ce({color:"#dcf5b8",transparent:!0,opacity:.18,side:un,depthWrite:!1}),H=new Q(new ks(.45,3.05,28),y);H.rotation.x=-Math.PI*.5,pt.add(Re,Lt,Ft,A,H),n.add(pt);let rt=new Q(this.sharedGeo.sphereLow,this.sharedMat.stoneMid);rt.userData.sharedGeo=!0,rt.userData.sharedMat=!0,rt.scale.setScalar(.66),rt.position.set(.1,-1.78,0),rt.visible=!1,n.add(rt);let st=new Xt;st.position.set(0,-1.45,0);let ht=new Q(new Bt(.06,.06,1,6),this.sharedMat.rope);ht.position.y=-.5;let dt=new Q(new Ds(.24,.07,6,12),this.sharedMat.wood);return dt.position.y=-1,st.add(ht,dt),st.visible=!1,e.add(st),this.entityGroup.add(e),{root:e,yawPivot:n,yawAngle:.16,skidGroup:w,crankGroup:P,tailRotorHub:nt,bandanaTail:Kt,rotorHub:pt,blurMat:y,legL:de,legR:Ge,seatSlot:Me,seatMat:an,seatHairMat:U,stoneMesh:rt,ropeGroup:st,ropeLine:ht,ropeHook:dt}}_buildPassengerMesh(t){let e=$s[t]||$s.normal,n=new Xt,i=e.size||1;n.scale.setScalar(i);let r=new Ot({color:e.color,roughness:.72}),a=new Ot({color:e.hair,roughness:.88}),o=new Ot({color:"#ebbd94",roughness:.75}),l=t==="heavy"?.56:.42,h=new Q(new Bt(l*.85,l,1.15,8),r);h.position.y=.85,h.castShadow=!0;let c=new Q(new Te(.45,10,8),o);c.position.y=1.72,c.castShadow=!0;let u=new Q(new Te(.47,10,8,0,Math.PI*2,0,Math.PI*.58),a);u.position.set(-.04,1.78,0);let d=new Q(new On(.1,.52,4,6),o);d.position.set(-l-.14,1.15,0);let p=new Q(new On(.1,.52,4,6),o);if(p.position.set(l+.14,1.15,0),n.add(h,c,u,d,p),t==="elder"){let g=new Q(new Bt(.06,.06,1.85,6),this.sharedMat.wood);g.position.set(.58,.92,.22),n.add(g)}else if(t==="heavy"){let g=new Q(new Bt(l*.97,l*.97,.2,8),new Ot({color:"#f0c965",roughness:.4}));g.position.y=.75,n.add(g)}return this.entityGroup.add(n),{root:n,armL:d,armR:p}}_buildEnemyMesh(t){let e=new Xt,n=[],i=new Xt;for(let w=0;w<3;w++){let S=new Q(this.sharedGeo.star,this.sharedMat.star);S.userData.sharedGeo=!0,S.userData.sharedMat=!0,i.add(S),n.push(S)}if(i.visible=!1,t.type==="pterodactyl"){let w=new Ot({color:"#8c4c74",roughness:.72,flatShading:!0}),S=new Ot({color:"#b56b96",roughness:.7,side:un}),E=new Ot({color:"#f0b143",roughness:.5}),T=new Q(new Fe(.65,2.6,6),w);T.rotation.z=-Math.PI*.5,T.castShadow=!0;let _=new Q(new Te(.55,8,8),w);_.position.set(1.35,.35,0);let b=new Q(new Fe(.32,1.5,5),w);b.rotation.z=1.15,b.position.set(.85,.85,0);let I=new Q(new Fe(.32,1.65,5),E);I.rotation.z=-Math.PI*.5,I.position.set(2.35,.22,0);let C=new Xt;C.position.set(0,.25,.45);let D=new Q(new ee(1.7,.12,2.7),S);D.position.set(-.2,0,1.35),D.castShadow=!0,C.add(D);let F=new Xt;F.position.set(0,.25,-.45);let Z=new Q(new ee(1.7,.12,2.7),S);return Z.position.set(-.2,0,-1.35),Z.castShadow=!0,F.add(Z),i.position.set(0,1.7,0),e.add(T,_,b,I,C,F,i),this.entityGroup.add(e),{root:e,kind:"pterodactyl",wingL:C,wingR:F,stunGroup:i,stunStars:n}}if(t.type==="triceratops"){let w=new Ot({color:"#5d8a49",roughness:.8,flatShading:!0}),S=new Ot({color:"#f5eedc",roughness:.45}),E=new Q(new Bt(.95,1,2.6,8),w);E.rotation.z=Math.PI*.5,E.position.set(-.1,1.2,0),E.castShadow=!0;let T=new Xt;T.position.set(1.45,1.28,0);let _=new Q(new ee(1.25,.95,1.1),w);_.position.set(.35,-.1,0),_.castShadow=!0;let b=new Q(new Bt(1.1,1,.28,7),w);b.rotation.z=Math.PI*.38,b.position.set(-.22,.42,0),b.castShadow=!0;let I=new Q(new Fe(.14,1.05,6),S);I.rotation.z=-1.25,I.position.set(.9,.35,.34);let C=new Q(new Fe(.14,1.05,6),S);C.rotation.z=-1.25,C.position.set(.9,.35,-.34);let D=new Q(new Fe(.12,.55,6),S);D.rotation.z=-.7,D.position.set(1.05,-.05,0),T.add(_,b,I,C,D);let F=[];for(let[P,N]of[[-.85,.62],[-.85,-.62],[.75,.62],[.75,-.62]]){let O=new Q(new Bt(.24,.22,.95,6),w);O.position.set(P,.48,N),e.add(O),F.push(O)}let Z=new Q(new Fe(.45,1.4,6),w);return Z.rotation.z=1.25,Z.position.set(-1.8,1.05,0),i.position.set(0,2.7,0),e.add(E,T,Z,i),this.entityGroup.add(e),{root:e,kind:"triceratops",bodyMat:w,headGroup:T,legs:F,stunGroup:i,stunStars:n}}let r=new Ot({color:"#6f9442",roughness:.75,flatShading:!0}),a=new Ot({color:"#8cb852",roughness:.65}),o=new Ce({color:"#ffffff"}),l=new Ce({color:"#1b110a"}),h=new Q(new Gn(1.9,1),r);h.scale.set(1.3,1.05,1),h.castShadow=!0;let c=new Q(new Te(.85,10,8),a);c.position.set(.6,-.35,1.15);let u=new Q(new Te(.85,10,8),a);u.position.set(.6,-.35,-1.15);let d=new Q(new Te(.36,8,8),o);d.position.set(.55,1.05,.72);let p=new Q(new Te(.18,6,6),l);p.position.set(.82,1.05,.78);let g=new Q(new Te(.36,8,8),o);g.position.set(.55,1.05,-.72);let v=new Q(new Te(.18,6,6),l);v.position.set(.82,1.05,-.78);let f=new Xt,m=new Ce({color:"#ccf7ff",transparent:!0,opacity:.42,side:un,depthWrite:!1}),x=new Q(new Bt(.7,3.6,Math.max(10,t.range*gn),12,1,!0),m);return x.rotation.z=-Math.PI*.5,x.position.set(Math.max(10,t.range*gn)*.5+1.8,0,0),f.add(x),f.visible=!1,e.add(h,c,u,d,p,g,v,f),this.entityGroup.add(e),{root:e,kind:"sneeze",cheekL:c,cheekR:u,cheekMat:a,blastGroup:f,blastMat:m}}_syncChopper(t,e){let n=this.chopperMap.get(t);if(n||(n=this._buildChopperMesh(t.playerIndex),this.chopperMap.set(t,n)),!t.alive){n.root.visible=!1;return}let i=t.invulnTimer>0&&Math.floor(t.invulnTimer*16)%2===0;n.root.visible=!i,n.root.position.set(sn(t.x),rn(t.y),0);let a=(t.facing>=0?-.16:Math.PI+.16)-n.yawAngle;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;n.yawAngle+=a*Math.min(1,e*14),n.yawPivot.rotation.y=n.yawAngle,n.root.rotation.z=-t.tilt,n.rotorHub.rotation.y=t.rotorAngle,n.blurMat.opacity=yi((t.rotorRpm-.35)*.48,.04,.32),n.tailRotorHub.rotation.z+=(12+t.rotorRpm*28)*e,n.crankGroup.rotation.z=-t.pedalPhase,n.bandanaTail.rotation.z=Math.sin(this.animTime*16+t.rotorAngle)*.25*(.4+t.rotorRpm),n.skidGroup.position.y=t.skidCompress*.14;let o=Math.sin(t.pedalPhase)*.48;if(n.legL.rotation.z=o,n.legR.rotation.z=-o,t.passenger?(n.seatSlot.visible=!0,n.seatMat.color.set(t.passenger.tunicColor||"#e67e22"),n.seatHairMat.color.set(t.passenger.hairColor||"#3d2415")):n.seatSlot.visible=!1,n.stoneMesh.visible=!!t.carryingStone,t.rescueRopeLen>0){let l=t.rescueRopeLen*gn;n.ropeGroup.visible=!0,n.ropeLine.scale.y=l,n.ropeLine.position.y=-l*.5,n.ropeHook.position.y=-l}else n.ropeGroup.visible=!1}_syncDynamicEntities(t,e){let n=new Set(t.choppers);for(let[c,u]of this.chopperMap.entries())n.has(c)||(this._disposeGroup(u.root),this.entityGroup.remove(u.root),this.chopperMap.delete(c));for(let c of t.choppers)this._syncChopper(c,e);let i=new Set(t.passengers);for(let[c,u]of this.passengerMap.entries())i.has(c)||(this._disposeGroup(u.root),this.entityGroup.remove(u.root),this.passengerMap.delete(c));for(let c of t.passengers){let u=this.passengerMap.get(c);u||(u=this._buildPassengerMesh(c.type),this.passengerMap.set(c,u));let d=c.state==="aboard"||c.state==="delivered"||c.state==="spawning";if(u.root.visible=!d,d)continue;let p=c.state==="swimming"?Math.sin(this.animTime*5+c.bobPhase)*.25:Math.abs(Math.sin(this.animTime*4.5+c.bobPhase))*.22,g=c.panic?Math.sin(this.animTime*28)*.14:0;u.root.position.set(sn(c.x)+g,rn(c.y)+p,.55);let v=Math.sin(this.animTime*(c.panic?14:6)+c.bobPhase)*.65;u.armL.rotation.z=2.4+v,u.armR.rotation.z=-2.4-v}let r=new Set(t.enemies);for(let[c,u]of this.enemyMap.entries())r.has(c)||(this._disposeGroup(u.root),this.entityGroup.remove(u.root),this.enemyMap.delete(c));for(let c of t.enemies){let u=this.enemyMap.get(c);if(u||(u=this._buildEnemyMesh(c),this.enemyMap.set(c,u)),u.root.position.set(sn(c.x),rn(c.y),c.type==="sneeze"?-.4:.2),u.kind==="pterodactyl"){u.root.rotation.y=c.dir>=0?0:Math.PI;let d=c.stunTimer>0?.25:Math.sin(c.wingPhase)*.62;u.wingL.rotation.x=d,u.wingR.rotation.x=-d,u.root.rotation.z=c.stunTimer>0?Math.sin(this.animTime*16)*.18:0}else if(u.kind==="triceratops"){u.root.rotation.y=c.dir>=0?0:Math.PI,c.agitated?(u.bodyMat.color.set("#d44d2a"),u.bodyMat.emissive.set("#661100"),u.bodyMat.emissiveIntensity=.4,u.headGroup.rotation.z=-.22):(u.bodyMat.color.set("#5d8a49"),u.bodyMat.emissiveIntensity=0,u.headGroup.rotation.z=0);let d=c.stunTimer>0?0:Math.sin(this.animTime*(c.agitated?18:10))*.45;u.legs[0].rotation.z=d,u.legs[1].rotation.z=-d,u.legs[2].rotation.z=-d,u.legs[3].rotation.z=d}else u.kind==="sneeze"&&(u.root.rotation.y=c.dir>=0?0:Math.PI,c.isInhaling?(u.cheekL.scale.setScalar(1.52),u.cheekR.scale.setScalar(1.52),u.cheekMat.color.set("#e67367")):(u.cheekL.scale.setScalar(1),u.cheekR.scale.setScalar(1),u.cheekMat.color.set("#8cb852")),u.blastGroup.visible=!!c.isSneezing,c.isSneezing&&(u.blastGroup.rotation.x+=e*10,u.blastMat.opacity=.32+Math.sin(this.animTime*24)*.14));if(u.stunGroup&&(u.stunGroup.visible=c.stunTimer>0,c.stunTimer>0))for(let d=0;d<u.stunStars.length;d++){let p=this.animTime*6+d*Math.PI*2/u.stunStars.length;u.stunStars[d].position.set(Math.cos(p)*1.1,0,Math.sin(p)*.8),u.stunStars[d].rotation.y=p}}let a=new Set(t.stones.filter(c=>c.active));for(let[c,u]of this.stoneMap.entries())a.has(c)||(this.entityGroup.remove(u),this.stoneMap.delete(c));for(let c of a){let u=this.stoneMap.get(c);u||(u=new Q(this.sharedGeo.sphereLow,this.sharedMat.stoneMid),u.scale.setScalar(.68),u.castShadow=!0,this.entityGroup.add(u),this.stoneMap.set(c,u)),u.position.set(sn(c.x),rn(c.y),.3),u.rotation.set(c.rotation,c.rotation*.6,0)}let o=new Set(t.fruits.filter(c=>c.active));for(let[c,u]of this.fruitMap.entries())o.has(c)||(this.entityGroup.remove(u),this.fruitMap.delete(c));for(let c of o){let u=this.fruitMap.get(c);u||(u=new Q(this.sharedGeo.sphere1,this.sharedMat.fruit),u.scale.setScalar(.55),u.castShadow=!0,this.entityGroup.add(u),this.fruitMap.set(c,u));let d=c.landed?Math.sin(this.animTime*5+c.bob)*.16:0;u.position.set(sn(c.x),rn(c.y)+d,.45)}for(let c of this.treeFruitGroups){let u=c.tree.fruits||0;for(let d=0;d<c.fruitMeshes.length;d++)c.fruitMeshes[d].visible=d<u}let l=Math.min(t.particles.length,120);for(;this.particlePool.length<l;){let c=new Ce({color:"#ffffff",transparent:!0,opacity:1}),u=new Q(this.sharedGeo.particle,c);u.userData.sharedGeo=!0,this.entityGroup.add(u),this.particlePool.push(u)}for(let c=0;c<this.particlePool.length;c++){let u=this.particlePool[c];if(c<l){let d=t.particles[c];u.visible=!0,u.position.set(sn(d.x),rn(d.y),.7),u.scale.setScalar(Math.max(.25,d.size*.08)),u.material.color.set(d.color||"#ffffff"),u.material.opacity=yi(d.life/(d.maxLife||1),0,1)}else u.visible=!1}let h=t.rainDrops||[];if(h.length>0){if(!this.rainLines||this.rainPositions.length!==h.length*6){this.rainLines&&(this.rainLines.geometry.dispose(),this.entityGroup.remove(this.rainLines)),this.rainPositions=new Float32Array(h.length*6);let c=new qe;c.setAttribute("position",new Pn(this.rainPositions,3)),this.rainLines=new mr(c,new Ls({color:"#bfe6ff",transparent:!0,opacity:.55})),this.entityGroup.add(this.rainLines)}this.rainLines.visible=!0;for(let c=0;c<h.length;c++){let u=h[c],d=c*6,p=sn(u.x),g=rn(u.y);this.rainPositions[d]=p,this.rainPositions[d+1]=g,this.rainPositions[d+2]=2,this.rainPositions[d+3]=p-.35,this.rainPositions[d+4]=g-(u.len||12)*gn,this.rainPositions[d+5]=2}this.rainLines.geometry.attributes.position.needsUpdate=!0}else this.rainLines&&(this.rainLines.visible=!1)}_updateEnvironment(t,e){if(this.skyMat&&(this.skyMat.uniforms.uFlash.value=t.lightningAlpha||0),this.waterSurfaceMat&&(this.waterSurfaceMat.uniforms.uTime.value=this.animTime),this.waterGroup&&(this.waterGroup.position.y=rn(t.waterY)),this.waterfallMat&&this.waterfallMist){this.waterfallMat.uniforms.uTime.value=this.animTime;let i=rn(t.waterY)-this.waterfallGroup.position.y;this.waterfallMist.position.y=i,this.waterfallMist.scale.setScalar(.92+Math.sin(this.animTime*8)*.12)}for(let i of this.clouds)i.position.x+=i.userData.speed*e,i.position.x>62&&(i.position.x=-62),i.position.y=i.userData.baseY+Math.sin(this.animTime*.7+i.position.x*.1)*.45;for(let i of this.torchFlames){let r=.85+Math.sin(this.animTime*16+i.userData.phase)*.25;i.scale.set(.9+r*.15,r,.9+r*.15)}for(let i of this.torchLights)i.intensity=4.2+Math.sin(this.animTime*19+i.userData.phase)*1.1;let n=new Set;for(let i of t.choppers)i.alive&&i.passenger&&n.add(i.passenger.toPad);for(let[i,r]of this.padSignMeshes.entries()){let a=n.has(i);r.material.emissiveIntensity=a?.55+Math.sin(this.animTime*8)*.35:0}for(let i of this.geyserGroups){let r=i.source.power||0;i.columnMat.opacity=r*.36,i.column.scale.set(.6+r*.5,.2+r*.8,.6+r*.5);for(let a=0;a<i.puffs.length;a++){let o=i.puffs[a];if(r<=.04){o.material.opacity=0;continue}let l=(this.animTime*1.4+a/i.puffs.length)%1;o.position.set(Math.sin(l*9+a)*.85,l*i.maxH*r,Math.cos(l*7+a)*.55),o.scale.setScalar(.55+l*1.1),o.material.opacity=(1-l)*r*.55}}}_projectTo2D(t,e,n=0){return this._projVec.set(sn(t),rn(e),n),this._projVec.project(this.camera),{x:(this._projVec.x*.5+.5)*960,y:(-this._projVec.y*.5+.5)*600}}_renderOverlay2D(t){let e=this.ctx2d;if(!e)return;e.clearRect(0,0,960,600);let n=new Set;for(let c of t.choppers)c.alive&&c.passenger&&n.add(c.passenger.toPad);for(let c of t.level.platforms){if(!n.has(c.padId))continue;let u=this._projectTo2D(c.x+c.w-28,c.y-46+Math.sin(this.animTime*6)*5,0);e.save(),e.translate(u.x,u.y),e.fillStyle="#ffe066",e.strokeStyle="#3b1e08",e.lineWidth=2.5,e.beginPath(),e.moveTo(0,12),e.lineTo(-10,-2),e.lineTo(-4,-2),e.lineTo(-4,-12),e.lineTo(4,-12),e.lineTo(4,-2),e.lineTo(10,-2),e.closePath(),e.fill(),e.stroke(),e.restore()}e.font='800 13px "Trebuchet MS", sans-serif',e.textAlign="center",e.textBaseline="middle";for(let c of t.passengers){if(c.state==="aboard"||c.state==="delivered"||c.state==="spawning")continue;let u=c.state==="swimming"?"SOS!":c.shoutText||`${t.lang==="en"?"PAD":"PARA"} ${c.toPad}!`,d=this._projectTo2D(c.x,c.y-46,.6),p=e.measureText(u).width+18,g=yi(d.x-p*.5,8,960-p-8),v=yi(d.y-14,8,564);e.save(),e.fillStyle=c.panic?"#ffe4df":"#fff8e6",e.strokeStyle=c.panic?"#d93829":"#3d2410",e.lineWidth=2,dd(e,g,v,p,24,8),e.fill(),e.stroke(),e.fillStyle=c.panic?"#b31d12":"#2b1808",e.fillText(u,g+p*.5,v+12.5),e.restore()}for(let c of t.choppers){if(!c.alive||c.landed)continue;let u=this._projectTo2D(c.x,c.y+En*.5+14,.5);if(c.vy>35){let d="#55e070";c.vy>qi?d="#ff4d3b":c.vy>Yi&&(d="#ffc845"),e.save(),e.fillStyle=d,e.strokeStyle="#1f1208",e.lineWidth=1.5,e.beginPath(),e.moveTo(u.x,u.y+8),e.lineTo(u.x-8,u.y-1),e.lineTo(u.x+8,u.y-1),e.closePath(),e.fill(),e.stroke(),e.restore()}if(c.stamina<25){let d=this._projectTo2D(c.x,c.y-34,.5);e.save(),e.fillStyle=Math.floor(this.animTime*8)%2===0?"#ff5242":"#ffd54f",e.font='800 12px "Trebuchet MS", sans-serif',e.fillText(t.lang==="en"?"LOW STAMINA!":"SEM F\xD4LEGO!",d.x,d.y),e.restore()}}for(let c of t.floatingTexts){let u=yi(c.life/(c.maxLife||1),0,1),d=this._projectTo2D(c.x,c.y,1);e.save(),e.globalAlpha=u,e.font='900 16px "Trebuchet MS", sans-serif',e.strokeStyle="#1c0f06",e.lineWidth=4,e.strokeText(c.text,d.x,d.y),e.fillStyle=c.color||"#fff7d6",e.fillText(c.text,d.x,d.y),e.restore()}let i=946,r=30,a=576,o=a-r,l=yi((t.level.initialWaterY-t.waterY)/Math.max(1,t.level.initialWaterY-t.level.maxWaterY),0,1);e.save(),e.fillStyle="rgba(18, 12, 8, 0.55)",e.strokeStyle="#8a6842",e.lineWidth=1.5,dd(e,i,r,7,o,3),e.fill(),e.stroke(),e.fillStyle=l>.72?"#ff6248":"#34d4e6";let h=Math.max(4,o*l);e.fillRect(i+1.5,a-h,4,h),e.restore()}render(t,e=1/60){if(!this.supported)return;this.animTime+=e,`${t.level.id}:${t.level.biome}`!==this.currentLevelKey&&this._rebuildLevel(t.level);let i=t.choppers[0],r=i?yi(sn(i.x)*.035,-1.5,1.5):0,a=i?yi(rn(i.y)*.025,-.9,.9):0,o=Math.min(1,e*4);this.camX+=(r-this.camX)*o,this.camY+=(a-this.camY)*o,this.camera.position.set(this.camX,this.camY,93.5),this.camera.lookAt(this.camX*.35,this.camY*.35,0),this.camera.updateMatrixWorld(),this._updateEnvironment(t,e),this._syncDynamicEntities(t,e),this.renderer.render(this.scene,this.camera),this._renderOverlay2D(t)}dispose(){this.supported&&(this._disposeGroup(this.levelGroup),this._disposeGroup(this.entityGroup),this.renderer.dispose())}};function u_(s,t){s.add(t)}var md="Xlhoube/Hug",d_=`https://api.github.com/repos/${md}/releases/latest`,fd=`https://github.com/${md}/releases/latest`;function pd(s){let e=String(s||"").trim().replace(/^v/i,"").split(".").map(n=>parseInt(n,10));return[e[0]||0,e[1]||0,e[2]||0]}function f_(s,t){let e=pd(s),n=pd(t);for(let i=0;i<3;i++){if(e[i]>n[i])return!0;if(e[i]<n[i])return!1}return!1}async function gd(s,t=typeof fetch=="function"?fetch:null){if(!t)return{status:"unavailable",currentVersion:s};try{let e=await t(d_,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});if(!e.ok)return{status:"error",currentVersion:s,httpStatus:e.status};let n=await e.json(),i=n.tag_name||"",r=Array.isArray(n.assets)?n.assets.find(l=>typeof l.name=="string"&&l.name.toLowerCase().endsWith(".apk")):null,a=r&&r.browser_download_url||n.html_url||fd;return{status:f_(i,s)?"update_available":"up_to_date",currentVersion:s,latestVersion:i.replace(/^v/i,""),downloadUrl:a,releaseUrl:n.html_url||fd}}catch{return{status:"offline",currentVersion:s}}}var Hc=document.getElementById("game-canvas-3d"),Wr=document.getElementById("game-canvas"),_d=Wr?Wr.parentElement:null,os=new el(Hc,Wr),sl=new ia(Wr),It=new Jr,B={hudLevelLabel:document.getElementById("hud-level-label"),hudLevelVal:document.getElementById("hud-level-val"),hudRescuedLabel:document.getElementById("hud-rescued-label"),hudRescuedVal:document.getElementById("hud-rescued-val"),hudScoreLabel:document.getElementById("hud-score-label"),hudScoreVal:document.getElementById("hud-score-val"),hudComboBadge:document.getElementById("hud-combo-badge"),hudHullLabel:document.getElementById("hud-hull-label"),hudHullHearts:document.getElementById("hud-hull-hearts"),hudStaminaLabel:document.getElementById("hud-stamina-label"),hudStaminaFill:document.getElementById("hud-stamina-fill"),hudFloodLabel:document.getElementById("hud-flood-label"),hudFloodFill:document.getElementById("hud-flood-fill"),uiHudMenuLbl:document.getElementById("ui-hud-menu-lbl"),btnPause:document.getElementById("btn-pause"),crtOverlay:document.getElementById("crt-overlay"),levelBanner:document.getElementById("level-banner"),overlayTitle:document.getElementById("overlay-title"),overlayMenu:document.getElementById("overlay-menu"),overlayComplete:document.getElementById("overlay-complete"),overlayGameover:document.getElementById("overlay-gameover"),uiGameTitle:document.getElementById("ui-game-title"),uiSubtitle:document.getElementById("ui-subtitle"),uiTagline:document.getElementById("ui-tagline"),btnPlay:document.getElementById("btn-play"),btnOpenMenu:document.getElementById("btn-open-menu"),uiMenuTitle:document.getElementById("ui-menu-title"),btnMenuClose:document.getElementById("btn-menu-close"),tabBtnOptions:document.getElementById("tab-btn-options"),tabBtnLevels:document.getElementById("tab-btn-levels"),tabBtnHelp:document.getElementById("tab-btn-help"),tabPanelOptions:document.getElementById("tab-panel-options"),tabPanelLevels:document.getElementById("tab-panel-levels"),tabPanelHelp:document.getElementById("tab-panel-help"),menuGameActions:document.getElementById("menu-game-actions"),btnResume:document.getElementById("btn-resume"),btnPauseRestart:document.getElementById("btn-pause-restart"),btnPauseMenu:document.getElementById("btn-pause-menu"),btnMode1p:document.getElementById("btn-mode-1p"),btnMode2p:document.getElementById("btn-mode-2p"),uiVolumeLabel:document.getElementById("ui-volume-label"),volumeSlider:document.getElementById("volume-slider"),volumeVal:document.getElementById("volume-val"),btnMusic:document.getElementById("btn-music"),btnSfx:document.getElementById("btn-sfx"),btnGfx:document.getElementById("btn-gfx"),btnFullscreen:document.getElementById("btn-fullscreen"),btnCrt:document.getElementById("btn-crt"),btnTouchToggle:document.getElementById("btn-touch-toggle"),btnLang:document.getElementById("btn-lang"),btnUpdateCheck:document.getElementById("btn-update-check"),uiLockedHint:document.getElementById("ui-locked-hint"),levelsGrid:document.getElementById("levels-grid"),passwordForm:document.getElementById("password-form"),passwordInput:document.getElementById("password-input"),btnPasswordGo:document.getElementById("btn-password-go"),passwordFeedback:document.getElementById("password-feedback"),uiP1Label:document.getElementById("ui-p1-label"),uiP1Keys:document.getElementById("ui-p1-keys"),uiP2Label:document.getElementById("ui-p2-label"),uiP2Keys:document.getElementById("ui-p2-keys"),uiPauseHint:document.getElementById("ui-pause-hint"),uiRule1:document.getElementById("ui-rule-1"),uiRule2:document.getElementById("ui-rule-2"),uiRule3:document.getElementById("ui-rule-3"),uiRule4:document.getElementById("ui-rule-4"),uiCompleteTitle:document.getElementById("ui-complete-title"),uiCompleteSub:document.getElementById("ui-complete-sub"),uiStarsDisplay:document.getElementById("ui-stars-display"),statRescuesLbl:document.getElementById("stat-rescues-lbl"),statRescuesVal:document.getElementById("stat-rescues-val"),statTimeLbl:document.getElementById("stat-time-lbl"),statTimeVal:document.getElementById("stat-time-val"),statHullLbl:document.getElementById("stat-hull-lbl"),statHullVal:document.getElementById("stat-hull-val"),statTotalLbl:document.getElementById("stat-total-lbl"),statTotalVal:document.getElementById("stat-total-val"),nextPasswordBox:document.getElementById("next-password-box"),uiNextPwdLbl:document.getElementById("ui-next-pwd-lbl"),uiNextPwdVal:document.getElementById("ui-next-pwd-val"),btnNextLevel:document.getElementById("btn-next-level"),btnCompleteReplay:document.getElementById("btn-complete-replay"),btnCompleteMenu:document.getElementById("btn-complete-menu"),uiGameoverTitle:document.getElementById("ui-gameover-title"),uiGameoverReason:document.getElementById("ui-gameover-reason"),uiGoScoreLbl:document.getElementById("ui-go-score-lbl"),uiGoScoreVal:document.getElementById("ui-go-score-val"),btnRetry:document.getElementById("btn-retry"),btnGoMenu:document.getElementById("btn-go-menu"),touchControls:document.getElementById("touch-controls"),touchDpad:document.getElementById("touch-dpad"),touchLeft:document.getElementById("touch-left"),touchRight:document.getElementById("touch-right"),touchUp:document.getElementById("touch-up"),touchAction:document.getElementById("touch-action")},Vi=1,Hr=!1,rs=os.supported?"3d":"2d",ti=!1,p_="options",as="ontouchstart"in window||navigator.maxTouchPoints>0||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),nl=0,Pe=new Set,In={left:!1,right:!1,up:!1,action:!1},j=null;j=new na({audio:It,lang:"pt",onStateChange:()=>{j&&wd()}});function rl(s,t=5.5){B.levelBanner.textContent=s,B.levelBanner.classList.remove("hidden"),nl=t}function Sd(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function vi(){B.btnMusic.textContent=It.musicEnabled?j.t("musicOn"):j.t("musicOff"),B.btnMusic.classList.toggle("active-toggle",It.musicEnabled),B.btnMusic.classList.toggle("muted",!It.musicEnabled),B.btnSfx.textContent=It.sfxEnabled?j.t("sfxOn"):j.t("sfxOff"),B.btnSfx.classList.toggle("active-toggle",It.sfxEnabled),B.btnSfx.classList.toggle("muted",!It.sfxEnabled);let s=rs==="2d";B.btnGfx.textContent=s?j.t("gfx2dFull"):j.t("gfx3dFull"),B.btnGfx.classList.toggle("active-toggle",!s),B.btnGfx.disabled=!os.supported;let t=Sd();B.btnFullscreen.textContent=t?j.t("fullscreenOn"):j.t("fullscreenOff"),B.btnFullscreen.classList.toggle("active-toggle",t),B.btnCrt.textContent=Hr?j.t("crtOn"):j.t("crtOff"),B.btnCrt.classList.toggle("active-toggle",Hr),B.btnTouchToggle.textContent=as?j.t("touchOn"):j.t("touchOff"),B.btnTouchToggle.classList.toggle("active-toggle",as),B.btnLang.textContent=`${j.t("langLabel")}: ${j.lang.toUpperCase()}`}function al(s){p_=s;let t=s==="options",e=s==="levels",n=s==="help";B.tabBtnOptions.classList.toggle("active",t),B.tabBtnLevels.classList.toggle("active",e),B.tabBtnHelp.classList.toggle("active",n),B.tabBtnOptions.setAttribute("aria-selected",String(t)),B.tabBtnLevels.setAttribute("aria-selected",String(e)),B.tabBtnHelp.setAttribute("aria-selected",String(n)),B.tabPanelOptions.classList.toggle("hidden",!t),B.tabPanelLevels.classList.toggle("hidden",!e),B.tabPanelHelp.classList.toggle("hidden",!n),e&&Wc()}function ol(s="options"){j.state==="playing"&&j.togglePause(),ti=!0,al(s),B.passwordFeedback.textContent="",B.overlayMenu.classList.remove("hidden"),Md(),vi()}function ll(){ti=!1,B.overlayMenu.classList.add("hidden"),j.state==="paused"&&j.togglePause()}function Md(){let s=j.state==="paused"||j.state==="playing";B.menuGameActions.classList.toggle("hidden",!s)}function bd(){B.hudLevelLabel.textContent=j.t("levelLabel"),B.hudRescuedLabel.textContent=j.t("rescuedLabel"),B.hudScoreLabel.textContent=j.t("scoreLabel"),B.hudHullLabel.textContent=j.t("hullLabel"),B.hudStaminaLabel.textContent=j.t("staminaLabel"),B.hudFloodLabel.textContent=j.t("floodLabel"),B.uiHudMenuLbl.textContent=j.t("menuBtnShort"),B.uiGameTitle.textContent=j.t("gameTitle"),B.uiSubtitle.textContent=j.t("subtitle"),B.uiTagline.textContent=j.t("tagline"),B.btnPlay.textContent=j.t("startGame"),B.btnOpenMenu.textContent=j.t("menuTitle"),B.uiMenuTitle.textContent=j.t("menuTitle"),B.tabBtnOptions.textContent=j.t("tabOptions"),B.tabBtnLevels.textContent=j.t("levelsBtn"),B.tabBtnHelp.textContent=j.t("howToPlayBtn"),B.btnMode1p.textContent=j.t("playSolo"),B.btnMode2p.textContent=j.t("playCoop"),B.uiVolumeLabel.textContent=j.t("volumeLabel"),B.btnResume.textContent=j.t("resumeBtn"),B.btnPauseRestart.textContent=j.t("restartBtn"),B.btnPauseMenu.textContent=j.t("menuBtn"),B.uiLockedHint.textContent=j.t("lockedHint"),B.passwordInput.placeholder=j.t("passwordPlaceholder"),B.btnPasswordGo.textContent=j.t("passwordGo"),B.uiP1Label.textContent=j.t("p1Label"),B.uiP1Keys.textContent=j.t("p1Keys"),B.uiP2Label.textContent=j.t("p2Label"),B.uiP2Keys.textContent=j.t("p2Keys"),B.uiPauseHint.textContent=j.t("pauseKeyHint"),B.uiRule1.textContent=j.t("rule1"),B.uiRule2.textContent=j.t("rule2"),B.uiRule3.textContent=j.t("rule3"),B.uiRule4.textContent=j.t("rule4"),B.statRescuesLbl.textContent=j.t("statRescues"),B.statTimeLbl.textContent=j.t("statTime"),B.statHullLbl.textContent=j.t("statHull"),B.statTotalLbl.textContent=j.t("statTotal"),B.uiNextPwdLbl.textContent=j.t("nextPasswordLabel"),B.btnNextLevel.textContent=j.t("nextLevelBtn"),B.btnCompleteReplay.textContent=j.t("restartBtn"),B.btnCompleteMenu.textContent=j.t("menuBtn"),B.uiGameoverTitle.textContent=j.t("gameOverTitle"),B.uiGoScoreLbl.textContent=j.t("scoreLabel"),B.btnRetry.textContent=j.t("restartBtn"),B.btnGoMenu.textContent=j.t("menuBtn"),document.documentElement.lang=j.lang,document.querySelector('[data-touch="left"]').textContent=j.t("touchLeft"),document.querySelector('[data-touch="right"]').textContent=j.t("touchRight"),document.querySelector('[data-touch="up"]').textContent=j.t("touchUp"),document.querySelector('[data-touch="action"]').textContent=j.t("touchAction"),vi(),Wc(),Xc()}function Wc(){B.levelsGrid.innerHTML="";for(let s of An){let t=s.id<=j.progress.unlockedLevel,e=j.progress.stars[s.id]||0,n=document.createElement("button");n.type="button",n.className="level-card",n.disabled=!t;let i=j.lang==="en"?s.nameEn:s.namePt,r=t?"\u2605".repeat(e)+"\u2606".repeat(3-e):"\u{1F512}";n.innerHTML=`
      <span class="level-card-num">${j.t("levelLabel")} ${s.id}</span>
      <span class="level-card-name">${i}</span>
      <span class="level-card-stars">${r}</span>
    `,n.addEventListener("click",()=>{It.unlock(),It.playUiClick(),ti=!1,B.overlayMenu.classList.add("hidden"),Yc(s.id)}),B.levelsGrid.appendChild(n)}}function wd(){B.overlayTitle.classList.toggle("hidden",j.state!=="title"),B.overlayGameover.classList.toggle("hidden",j.state!=="game_over");let s=j.state==="level_complete"||j.state==="campaign_victory";if(B.overlayComplete.classList.toggle("hidden",!s),j.state==="paused"?(ti=!0,B.overlayMenu.classList.remove("hidden")):ti||B.overlayMenu.classList.add("hidden"),Md(),s){let t=j.lastStats,e=j.state==="campaign_victory";B.uiCompleteTitle.textContent=e?j.t("campaignVictoryTitle"):j.t("levelCompleteTitle"),B.uiCompleteSub.textContent=j.t("campaignVictorySub"),B.uiCompleteSub.classList.toggle("hidden",!e),B.uiStarsDisplay.textContent="\u2605".repeat(t.stars)+"\u2606".repeat(3-t.stars),B.statRescuesVal.textContent=String(t.rescuesScore),B.statTimeVal.textContent=String(t.timeBonus),B.statHullVal.textContent=String(t.hullBonus),B.statTotalVal.textContent=String(t.totalLevelScore),B.nextPasswordBox.classList.toggle("hidden",!t.nextPassword),B.uiNextPwdVal.textContent=t.nextPassword,B.btnNextLevel.classList.toggle("hidden",e)}j.state==="game_over"&&(B.uiGameoverReason.textContent=j.t(j.gameOverReason||"reasonCrash"),B.uiGoScoreVal.textContent=String(j.score)),j.state!=="playing"&&(B.levelBanner.classList.add("hidden"),B.touchUp.classList.remove("hint-pulse")),Wc(),Xc()}function Xc(){let s=j.level,t=j.lang==="en"?s.nameEn:s.namePt;B.hudLevelVal.textContent=`${s.id} \u2014 ${t}`;let e=j.passengers.length,n=j.getDeliveredCount();B.hudRescuedVal.textContent=`${n} / ${e}`,B.hudScoreVal.textContent=String(j.score),j.combo>1?(B.hudComboBadge.textContent=`x${j.combo}`,B.hudComboBadge.classList.remove("hidden")):B.hudComboBadge.classList.add("hidden");let i=j.choppers[0],r=j.choppers[1];if(i){let l="\u2665".repeat(i.hull)+"\u2661".repeat(Math.max(0,Zi-i.hull));if(r){let c="\u2665".repeat(r.hull)+"\u2661".repeat(Math.max(0,Zi-r.hull));B.hudHullHearts.textContent=`${l} | ${c}`}else B.hudHullHearts.textContent=l;let h=r&&r.alive?Math.min(i.stamina,r.stamina):i.stamina;B.hudStaminaFill.style.width=`${Math.max(0,Math.min(100,h))}%`}let a=Math.round(j.getFloodRatio()*100);B.hudFloodFill.style.width=`${a}%`;let o=j.state==="playing"&&j.levelTime<6&&!!(i&&i.landed);B.touchUp.classList.toggle("hint-pulse",o)}function Yc(s){j.startGame(s,Vi);let t=j.lang==="en"?j.level.tipEn:j.level.tipPt;rl(`${j.t("levelLabel")} ${j.level.id}: ${t}`,6)}function Td(){let s=rs==="2d";_d&&_d.classList.toggle("pixel-mode",s),vi(),s?sl.resize():os.resize()}function qc(s){as=!!s,B.touchControls.classList.toggle("hidden",!as),vi()}B.btnPlay.addEventListener("click",()=>{It.unlock(),It.playUiClick(),Yc(1)});B.btnOpenMenu.addEventListener("click",()=>{It.unlock(),It.playUiClick(),ol("options")});B.btnPause.addEventListener("click",()=>{It.unlock(),It.playUiClick(),ti?ll():ol("options")});B.btnMenuClose.addEventListener("click",()=>{It.playUiClick(),ll()});B.tabBtnOptions.addEventListener("click",()=>{It.playUiClick(),al("options")});B.tabBtnLevels.addEventListener("click",()=>{It.playUiClick(),al("levels")});B.tabBtnHelp.addEventListener("click",()=>{It.playUiClick(),al("help")});B.btnResume.addEventListener("click",()=>{It.playUiClick(),ll()});B.btnPauseRestart.addEventListener("click",()=>{It.playUiClick(),ti=!1,B.overlayMenu.classList.add("hidden"),j.restartLevel();let s=j.lang==="en"?j.level.tipEn:j.level.tipPt;rl(s,4.5)});B.btnPauseMenu.addEventListener("click",()=>{It.playUiClick(),ti=!1,B.overlayMenu.classList.add("hidden"),j.startDemo()});B.btnMode1p.addEventListener("click",()=>{It.unlock(),It.playUiClick(),Vi=1,B.btnMode1p.classList.add("active"),B.btnMode2p.classList.remove("active")});B.btnMode2p.addEventListener("click",()=>{It.unlock(),It.playUiClick(),Vi=2,B.btnMode2p.classList.add("active"),B.btnMode1p.classList.remove("active")});B.volumeSlider.addEventListener("input",()=>{It.unlock();let s=Math.max(0,Math.min(150,Number(B.volumeSlider.value)||0));It.setMasterVolume(s/100),B.volumeVal.textContent=`${s}%`});B.btnMusic.addEventListener("click",()=>{It.unlock(),It.setMusicEnabled(!It.musicEnabled),vi()});B.btnSfx.addEventListener("click",()=>{It.unlock(),It.setSfxEnabled(!It.sfxEnabled),vi()});B.btnGfx.addEventListener("click",()=>{os.supported&&(It.unlock(),It.playUiClick(),rs=rs==="3d"?"2d":"3d",Td())});B.btnFullscreen.addEventListener("click",()=>{It.unlock(),It.playUiClick();try{if(Sd()){let s=document.exitFullscreen||document.webkitExitFullscreen;s&&s.call(document)}else{let s=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;s&&s.call(document.documentElement)}}catch{}vi()});document.addEventListener("fullscreenchange",()=>{vi(),rs==="3d"?os.resize():sl.resize()});B.btnCrt.addEventListener("click",()=>{Hr=!Hr,B.crtOverlay.classList.toggle("hidden",!Hr),vi()});B.btnTouchToggle.addEventListener("click",()=>{It.unlock(),qc(!as)});B.btnLang.addEventListener("click",()=>{It.unlock(),It.playUiClick(),j.setLang(j.lang==="pt"?"en":"pt"),bd()});var Vr=null;async function xd(s=!1){if(!B.btnUpdateCheck)return;let t=j.lang==="en";s&&(B.btnUpdateCheck.textContent=t?"Checking...":"A verificar...");let e=await gd(ls);Vr=e,e.status==="update_available"?(B.btnUpdateCheck.textContent=t?`Update APK (v${e.latestVersion})`:`Atualizar APK (v${e.latestVersion})`,B.btnUpdateCheck.classList.add("active-toggle"),rl(t?`New version v${e.latestVersion} available! Open Menu to update.`:`Nova vers\xE3o v${e.latestVersion} dispon\xEDvel! Abre o Menu para atualizar.`,6.5)):e.status==="up_to_date"?(B.btnUpdateCheck.textContent=t?`Up to date (v${ls})`:`Atualizado (v${ls})`,B.btnUpdateCheck.classList.remove("active-toggle")):B.btnUpdateCheck.textContent=t?`Updates (v${ls})`:`Atualiza\xE7\xF5es (v${ls})`}B.btnUpdateCheck&&(B.btnUpdateCheck.addEventListener("click",()=>{if(It.unlock(),It.playUiClick(),Vr&&Vr.status==="update_available"&&Vr.downloadUrl){window.open(Vr.downloadUrl,"_blank","noopener,noreferrer");return}xd(!0)}),setTimeout(()=>xd(!1),1800));B.passwordForm.addEventListener("submit",s=>{s.preventDefault(),It.unlock();let t=_h(B.passwordInput.value);if(!t){B.passwordFeedback.textContent=j.t("passwordInvalid");return}j.unlockLevel(t.id),B.passwordFeedback.textContent=j.t("passwordAccepted"),It.playBoard(),ti=!1,B.overlayMenu.classList.add("hidden"),Yc(t.id)});B.btnNextLevel.addEventListener("click",()=>{It.unlock(),It.playUiClick(),j.nextLevel();let s=j.lang==="en"?j.level.tipEn:j.level.tipPt;rl(`${j.t("levelLabel")} ${j.level.id}: ${s}`,6)});B.btnCompleteReplay.addEventListener("click",()=>{It.playUiClick(),j.restartLevel()});B.btnCompleteMenu.addEventListener("click",()=>{It.playUiClick(),j.startDemo()});B.btnRetry.addEventListener("click",()=>{It.unlock(),It.playUiClick(),j.restartLevel()});B.btnGoMenu.addEventListener("click",()=>{It.playUiClick(),j.startDemo()});var m_=()=>It.unlock();window.addEventListener("pointerdown",m_,{passive:!0});window.addEventListener("touchstart",()=>{It.unlock(),as||qc(!0)},{passive:!0});window.addEventListener("keydown",s=>{It.unlock(),document.activeElement!==B.passwordInput&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&(j.state==="playing"||j.state==="paused")&&s.preventDefault(),Pe.add(s.code),s.code==="KeyP"||s.code==="Escape"?ti?ll():ol("options"):s.code==="KeyR"&&(j.state==="playing"||j.state==="game_over")&&j.restartLevel())});window.addEventListener("keyup",s=>{Pe.delete(s.code)});var _n={left:new Set,right:new Set,up:new Set,action:new Set},zi=new Map;function il(){In.left=_n.left.size>0,In.right=_n.right.size>0,In.up=_n.up.size>0,In.action=_n.action.size>0,B.touchLeft.classList.toggle("pressed",In.left),B.touchRight.classList.toggle("pressed",In.right),B.touchUp.classList.toggle("pressed",In.up),B.touchAction.classList.toggle("pressed",In.action)}function Ed(){Pe.clear(),_n.left.clear(),_n.right.clear(),_n.up.clear(),_n.action.clear(),zi.clear(),il()}window.addEventListener("blur",()=>{Ed()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Ed(),j.state==="playing"&&ol("options"))});window.addEventListener("resize",()=>{rs==="3d"?os.resize():sl.resize()});function Ad(s,t){let e=i=>{i.preventDefault(),It.unlock(),_n[t].add(i.pointerId);try{s.setPointerCapture(i.pointerId)}catch{}il()},n=i=>{i.preventDefault(),_n[t].delete(i.pointerId),il()};s.addEventListener("pointerdown",e),s.addEventListener("pointerup",n),s.addEventListener("pointercancel",n),s.addEventListener("lostpointercapture",n)}function yd(s){let t=B.touchDpad.getBoundingClientRect();return s<t.left+t.width*.5?"left":"right"}function zc(){_n.left.clear(),_n.right.clear();for(let[s,t]of zi.entries())t==="left"?_n.left.add(s):_n.right.add(s);il()}if(B.touchDpad){B.touchDpad.addEventListener("pointerdown",t=>{t.preventDefault(),It.unlock(),zi.set(t.pointerId,yd(t.clientX));try{B.touchDpad.setPointerCapture(t.pointerId)}catch{}zc()}),B.touchDpad.addEventListener("pointermove",t=>{if(!zi.has(t.pointerId))return;t.preventDefault();let e=yd(t.clientX);zi.get(t.pointerId)!==e&&(zi.set(t.pointerId,e),zc())});let s=t=>{zi.has(t.pointerId)&&(t.preventDefault(),zi.delete(t.pointerId),zc())};B.touchDpad.addEventListener("pointerup",s),B.touchDpad.addEventListener("pointercancel",s),B.touchDpad.addEventListener("lostpointercapture",s)}Ad(B.touchUp,"up");Ad(B.touchAction,"action");B.touchControls.addEventListener("contextmenu",s=>s.preventDefault());Wr.addEventListener("contextmenu",s=>s.preventDefault());Hc&&Hc.addEventListener("contextmenu",s=>s.preventDefault());qc(as);Td();function g_(){return{p1:{up:Pe.has("ArrowUp")||In.up||Vi===1&&Pe.has("KeyW"),down:Pe.has("ArrowDown")||Vi===1&&Pe.has("KeyS"),left:Pe.has("ArrowLeft")||In.left||Vi===1&&Pe.has("KeyA"),right:Pe.has("ArrowRight")||In.right||Vi===1&&Pe.has("KeyD"),action:Pe.has("Space")||Pe.has("Enter")||Pe.has("ShiftRight")||In.action||Vi===1&&Pe.has("KeyE")},p2:{up:Pe.has("KeyW"),down:Pe.has("KeyS"),left:Pe.has("KeyA"),right:Pe.has("KeyD"),action:Pe.has("KeyE")||Pe.has("ShiftLeft")}}}var vd=performance.now(),Vc=0;function Cd(s){let t=Math.min(.1,(s-vd)/1e3);for(vd=s,Vc+=t,nl>0&&(nl-=t,nl<=0&&B.levelBanner.classList.add("hidden"));Vc>=qr;)j.update(qr,g_()),Vc-=qr;rs==="3d"?os.render(j,t):sl.render(j,t),j.state==="playing"&&Xc(),requestAnimationFrame(Cd)}bd();wd();requestAnimationFrame(Cd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
