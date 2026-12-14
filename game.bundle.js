(()=>{var cs="1.0.0";var $r=.016666666666666666,ch=235,hh=490,pl=380,uh=2.4,dh=140,qs=225,ml=-230,gl=320,qi=145,Zi=245,fh=115,Ji=3,hs=100,ph=8.5,mh=10,gh=45,Zs=46,An=34,si={dawn:{skyTop:"#ff9e5e",skyMid:"#ffd089",skyBot:"#fff1c9",sunColor:"#fff4b8",sunGlow:"rgba(255, 224, 130, 0.45)",mountFar:"#c87d55",mountMid:"#9f5d42",cliffBg:"#7a4431",rockTop:"#6c8d3f",rockFace:"#8f593c",rockDeep:"#5b3423",waterTop:"rgba(42, 168, 178, 0.72)",waterBot:"rgba(14, 86, 108, 0.90)",foam:"rgba(225, 252, 255, 0.78)",foliage:"#4f7a2c"},jungle:{skyTop:"#4fa8b8",skyMid:"#95d6c5",skyBot:"#dff5d8",sunColor:"#fff7cc",sunGlow:"rgba(255, 245, 180, 0.4)",mountFar:"#5c937c",mountMid:"#3f7359",cliffBg:"#2e5540",rockTop:"#4b8f38",rockFace:"#7a5438",rockDeep:"#4d3320",waterTop:"rgba(34, 166, 152, 0.74)",waterBot:"rgba(13, 79, 82, 0.91)",foam:"rgba(218, 255, 246, 0.78)",foliage:"#2f6d2c"},canyon:{skyTop:"#e07a47",skyMid:"#f2b16e",skyBot:"#fce2b2",sunColor:"#fff2ba",sunGlow:"rgba(255, 200, 110, 0.42)",mountFar:"#b9643d",mountMid:"#96492c",cliffBg:"#733420",rockTop:"#b0783f",rockFace:"#a55233",rockDeep:"#642c1a",waterTop:"rgba(45, 149, 163, 0.72)",waterBot:"rgba(17, 74, 92, 0.90)",foam:"rgba(220, 248, 255, 0.75)",foliage:"#6a7d32"},grotto:{skyTop:"#2c5364",skyMid:"#4f7f8c",skyBot:"#8db8b5",sunColor:"#e7f5e8",sunGlow:"rgba(180, 235, 220, 0.3)",mountFar:"#3a5d66",mountMid:"#2a464e",cliffBg:"#1e333a",rockTop:"#4e7f63",rockFace:"#5d625e",rockDeep:"#393e3c",waterTop:"rgba(46, 169, 184, 0.76)",waterBot:"rgba(13, 72, 92, 0.92)",foam:"rgba(210, 252, 255, 0.8)",foliage:"#3d6f55"},tropical:{skyTop:"#3c98d1",skyMid:"#7ec9e8",skyBot:"#d9f3f5",sunColor:"#fff6be",sunGlow:"rgba(255, 238, 150, 0.45)",mountFar:"#6199a1",mountMid:"#487a77",cliffBg:"#375c55",rockTop:"#649e3a",rockFace:"#9b6b43",rockDeep:"#614026",waterTop:"rgba(28, 178, 194, 0.72)",waterBot:"rgba(11, 88, 114, 0.90)",foam:"rgba(232, 255, 255, 0.85)",foliage:"#44822b"},geyser:{skyTop:"#64857a",skyMid:"#9eb8a8",skyBot:"#d9e3d5",sunColor:"#fff5d4",sunGlow:"rgba(255, 240, 190, 0.35)",mountFar:"#69786e",mountMid:"#505b53",cliffBg:"#3b423c",rockTop:"#768f56",rockFace:"#6f6556",rockDeep:"#473f36",waterTop:"rgba(54, 163, 168, 0.76)",waterBot:"rgba(18, 82, 92, 0.91)",foam:"rgba(235, 252, 252, 0.82)",foliage:"#587442"},storm:{skyTop:"#263849",skyMid:"#455a6e",skyBot:"#778d9c",sunColor:"#d0dce5",sunGlow:"rgba(175, 200, 220, 0.25)",mountFar:"#394b59",mountMid:"#2a3944",cliffBg:"#1e2932",rockTop:"#4c6d56",rockFace:"#5d554d",rockDeep:"#3a3430",waterTop:"rgba(32, 118, 140, 0.78)",waterBot:"rgba(12, 52, 74, 0.93)",foam:"rgba(212, 236, 246, 0.75)",foliage:"#3a5c44"},cavern:{skyTop:"#3e352b",skyMid:"#635141",skyBot:"#94785b",sunColor:"#ffcf88",sunGlow:"rgba(255, 190, 100, 0.3)",mountFar:"#574637",mountMid:"#423328",cliffBg:"#2e221b",rockTop:"#7c6b4d",rockFace:"#7a5d47",rockDeep:"#4c382a",waterTop:"rgba(38, 146, 152, 0.74)",waterBot:"rgba(14, 72, 82, 0.92)",foam:"rgba(210, 245, 248, 0.75)",foliage:"#5b6639"},volcano:{skyTop:"#7c2b21",skyMid:"#c4582e",skyBot:"#f09f56",sunColor:"#ffe082",sunGlow:"rgba(255, 140, 60, 0.45)",mountFar:"#6d3024",mountMid:"#4e2119",cliffBg:"#361611",rockTop:"#7a4834",rockFace:"#5c3c31",rockDeep:"#39221c",waterTop:"rgba(42, 140, 145, 0.75)",waterBot:"rgba(18, 68, 78, 0.92)",foam:"rgba(255, 224, 190, 0.75)",foliage:"#6b4d2a"},deluge:{skyTop:"#1e3e52",skyMid:"#37677e",skyBot:"#73a5b4",sunColor:"#ffe9aa",sunGlow:"rgba(255, 215, 120, 0.35)",mountFar:"#2c5364",mountMid:"#203f4d",cliffBg:"#162d38",rockTop:"#568548",rockFace:"#7a583f",rockDeep:"#4a3425",waterTop:"rgba(29, 152, 174, 0.76)",waterBot:"rgba(10, 68, 92, 0.93)",foam:"rgba(225, 252, 255, 0.85)",foliage:"#3d703b"}},xl={pt:{gameTitle:"UGH!",subtitle:"Resgate Pr\xE9-Hist\xF3rico",tagline:"Pedala o helic\xF3ptero de bambu, salva os habitantes das cavernas antes que a cheia suba e sobrevive aos dinossauros!",playSolo:"1 Jogador",playCoop:"2 Jogadores Co-op",startGame:"Jogar Agora",continueGame:"Continuar",levelsBtn:"N\xEDveis & Passwords",howToPlayBtn:"Como Jogar",backBtn:"Voltar",closeBtn:"Fechar",resumeBtn:"Retomar",restartBtn:"Reiniciar N\xEDvel",nextLevelBtn:"Pr\xF3ximo N\xEDvel",menuBtn:"Menu Principal",levelLabel:"N\xEDvel",rescuedLabel:"Resgatados",scoreLabel:"Pontos",hullLabel:"Casco",staminaLabel:"F\xF4lego",floodLabel:"Cheia",comboLabel:"Combo",musicOn:"M\xFAsica ON",musicOff:"M\xFAsica OFF",sfxOn:"Efeitos ON",sfxOff:"Efeitos OFF",crtOn:"CRT ON",crtOff:"CRT OFF",touchOn:"Controlos T\xE1teis ON",touchOff:"Controlos T\xE1teis OFF",pauseTitle:"Jogo em Pausa",levelSelectTitle:"Selecionar N\xEDvel",passwordPlaceholder:"INSERIR PASSWORD",passwordGo:"Ir",passwordInvalid:"Password desconhecida!",passwordAccepted:"N\xEDvel desbloqueado!",lockedHint:"Completa os n\xEDveis anteriores ou usa uma password",levelCompleteTitle:"N\xEDvel Conclu\xEDdo!",campaignVictoryTitle:"Salvaste Toda a Tribo!",campaignVictorySub:"Sobreviveste ao Grande Dil\xFAvio e tornaste-te a lenda dos c\xE9us pr\xE9-hist\xF3ricos!",gameOverTitle:"Fim de Jogo",reasonFlood:"A cheia engoliu um sobrevivente antes do resgate!",reasonCrash:"O teu helic\xF3ptero de bambu partiu-se em peda\xE7os!",reasonDrown:"O helic\xF3ptero afundou-se nas \xE1guas da cheia!",reasonExhausted:"Todos os pilotos perderam as for\xE7as!",statRescues:"Resgates & B\xF3nus",statTime:"B\xF3nus de Rapidez",statHull:"B\xF3nus de Casco",statTotal:"Pontua\xE7\xE3o do N\xEDvel",nextPasswordLabel:"Password do Pr\xF3ximo N\xEDvel",controlsTitle:"Controlos & Regras",p1Label:"Jogador 1",p2Label:"Jogador 2",p1Keys:"Setas (Pedalar/Mover) \u2022 Espa\xE7o / Enter (Pedra)",p2Keys:"W A S D (Pedalar/Mover) \u2022 E / Shift Esq. (Pedra)",pauseKeyHint:"P ou Esc para pausar \u2022 R para reiniciar",rule1:"Pedala para ganhar altitude e aterra suavemente (indicador verde) junto aos passageiros.",rule2:"Leva cada passageiro at\xE9 \xE0 plataforma com o n\xFAmero que ele grita no bal\xE3o de fala.",rule3:"Se um passageiro cair \xE0 \xE1gua, paira logo acima dele para o i\xE7ar com a corda de salvamento!",rule4:"Apanha pedras e larga-as nas \xE1rvores para fazer cair fruta (recupera f\xF4lego) ou atordoar dinossauros!",padPrefix:"Plat.",shoutHelp:"SOCORRO!",shoutWater:"\xC1GUA!",shoutPad:"PARA",shoutThanks:"OBRIGADO!",shoutOof:"AI!",shoutStone:"PEDRA!",chiefTag:"Chefe Pesado",elderTag:"Anci\xE3o",kidTag:"Jovem",touchLeft:"ESQ",touchRight:"DIR",touchUp:"PEDALAR",touchAction:"PEDRA",volumeLabel:"Volume",gfx3dLabel:"3D",gfx2dLabel:"2D",menuTitle:"Menu & Op\xE7\xF5es",menuBtnShort:"Menu",tabOptions:"Op\xE7\xF5es",fullscreenOn:"Ecr\xE3 Inteiro: ON",fullscreenOff:"Ecr\xE3 Inteiro: OFF",gfx3dFull:"Gr\xE1ficos: 3D",gfx2dFull:"Gr\xE1ficos: 2D Pixel",langLabel:"Idioma"},en:{gameTitle:"UGH!",subtitle:"Prehistoric Flood Rescue",tagline:"Pedal your bamboo chopper, rescue cave dwellers from rising floodwaters, and outsmart prehistoric beasts!",playSolo:"1 Player",playCoop:"2 Players Co-op",startGame:"Play Now",continueGame:"Continue",levelsBtn:"Levels & Passwords",howToPlayBtn:"How to Play",backBtn:"Back",closeBtn:"Close",resumeBtn:"Resume",restartBtn:"Restart Level",nextLevelBtn:"Next Level",menuBtn:"Main Menu",levelLabel:"Level",rescuedLabel:"Rescued",scoreLabel:"Score",hullLabel:"Hull",staminaLabel:"Stamina",floodLabel:"Flood",comboLabel:"Combo",musicOn:"Music: ON",musicOff:"Music: OFF",sfxOn:"SFX: ON",sfxOff:"SFX: OFF",crtOn:"CRT Filter: ON",crtOff:"CRT Filter: OFF",touchOn:"Touch Controls: ON",touchOff:"Touch Controls: OFF",pauseTitle:"Game Paused",levelSelectTitle:"Select Level",passwordPlaceholder:"ENTER PASSWORD",passwordGo:"Go",passwordInvalid:"Unknown password!",passwordAccepted:"Level unlocked!",lockedHint:"Clear earlier levels or enter a classic password",levelCompleteTitle:"Level Cleared!",campaignVictoryTitle:"You Saved the Whole Tribe!",campaignVictorySub:"You conquered the Great Deluge and became a legend of the Stone-Age skies!",gameOverTitle:"Game Over",reasonFlood:"The rising flood swallowed a survivor before rescue!",reasonCrash:"Your bamboo helicopter shattered into splinters!",reasonDrown:"Your chopper sank beneath the rising flood!",reasonExhausted:"All pilots ran completely out of stamina!",statRescues:"Rescues & Tips",statTime:"Speed Bonus",statHull:"Hull Bonus",statTotal:"Level Score",nextPasswordLabel:"Next Level Password",controlsTitle:"Controls & Rules",p1Label:"Player 1",p2Label:"Player 2",p1Keys:"Arrow Keys (Pedal/Steer) \u2022 Space / Enter (Stone)",p2Keys:"W A S D (Pedal/Steer) \u2022 E / Left Shift (Stone)",pauseKeyHint:"P or Esc to open menu \u2022 R to quick-restart",rule1:"Pedal up to lift off and touch down gently (green landing bar) beside waiting passengers.",rule2:"Fly each passenger to the numbered platform shown in their speech bubble.",rule3:"If someone falls in the flood, hover just above them to hoist them up with the rescue rope!",rule4:"Grab stones and drop them on trees for stamina fruit, or bonk dinosaurs to stun them!",padPrefix:"Pad",shoutHelp:"HELP!",shoutWater:"WATER!",shoutPad:"TO",shoutThanks:"THANKS!",shoutOof:"OOF!",shoutStone:"ROCK!",chiefTag:"Heavy Chief",elderTag:"Elder",kidTag:"Kid",touchLeft:"LEFT",touchRight:"RIGHT",touchUp:"PEDAL",touchAction:"ROCK",volumeLabel:"Volume",gfx3dLabel:"3D",gfx2dLabel:"2D",menuTitle:"Menu & Options",menuBtnShort:"Menu",tabOptions:"Options",fullscreenOn:"Fullscreen: ON",fullscreenOff:"Fullscreen: OFF",gfx3dFull:"Graphics: 3D",gfx2dFull:"Graphics: 2D Pixel",langLabel:"Language"}};function _l(s){return 440*Math.pow(2,(s-69)/12)}var k=0,tn=50;var Kr=53,yl=55,Js=57,Qr=58;var ds=60;var Vd=64,xh=65,Dn=67,he=69,$s=70;var de=72,Wt=74,Ne=76,be=77,vn=79,us=81,ve=38,Ti=41,ri=43,Fe=45,Ei=46,yn=48,_h=[Wt,k,he,Wt,be,k,Wt,de,he,k,Dn,he,de,k,he,k,Wt,k,he,Wt,be,k,vn,be,Ne,k,de,he,Wt,k,k,k,be,k,Wt,de,Wt,k,he,Dn,he,k,de,Wt,Ne,k,de,k,vn,k,be,Ne,Wt,k,de,he,Dn,k,he,de,Wt,k,k,k],Hd=[ve,k,tn,k,ve,k,tn,k,yn,k,ds,k,Fe,k,Js,k,ve,k,tn,k,Ei,k,Qr,k,yn,k,Fe,k,ve,k,Fe,k,Ti,k,Kr,k,ve,k,tn,k,Fe,k,Js,k,yn,k,ds,k,ri,k,yl,k,Ei,k,Fe,k,ri,k,Fe,k,ve,k,tn,k],yh=[Wt,k,be,k,Wt,de,he,k,Dn,he,de,k,he,k,Dn,k,Wt,k,be,vn,us,k,vn,be,Ne,k,de,Ne,Wt,k,k,k,Wt,k,be,k,Wt,de,he,Dn,xh,Dn,he,de,Wt,k,he,k,$s,k,Wt,de,he,k,Dn,xh,Vd,Dn,he,de,Wt,k,k,k,be,k,be,Ne,Wt,k,de,Wt,Ne,k,vn,Ne,de,k,he,k,vn,k,be,Ne,Wt,k,de,he,$s,k,Wt,be,Ne,k,de,k,he,de,Wt,Ne,be,k,Wt,be,vn,k,Ne,de,Wt,k,he,k,$s,Wt,be,k,vn,be,Ne,de,he,k,Dn,he,Wt,k,k,k],Wd=[ve,k,tn,ve,k,tn,ve,k,yn,k,ds,yn,k,Fe,ri,k,ve,k,tn,ve,k,tn,Ti,ri,Fe,k,yn,Fe,ve,k,Fe,k,ve,k,tn,ve,k,tn,ve,k,Ti,k,Kr,Ti,ve,k,Fe,k,Ei,k,Qr,Ei,ri,k,yl,ri,Fe,k,Js,yn,ve,k,tn,Fe,Ti,k,Kr,Ti,ve,k,tn,ve,yn,k,ds,yn,Fe,k,Js,Fe,ri,k,yl,ri,ve,k,tn,ve,Ei,k,Qr,Ei,yn,k,Fe,k,ve,k,tn,ve,Ti,k,Kr,Ti,yn,k,ds,yn,ve,k,Fe,k,Ei,k,Qr,Ei,ri,k,yn,ds,Fe,k,Js,Fe,ve,k,tn,k],vh=[k,k,k,k,k,k,k,k,he,k,k,k,Wt,k,k,k,k,k,k,k,be,k,k,k,de,k,k,k,he,k,k,k,k,k,k,k,he,k,k,k,de,k,k,k,Wt,k,k,k,Wt,k,k,k,de,k,k,k,he,k,k,k,Wt,k,k,k,us,k,vn,be,us,k,be,Wt,vn,k,Ne,de,Ne,k,k,k,$s,k,us,vn,be,k,Wt,k,Wt,k,be,vn,Ne,k,k,k,Wt,k,be,us,Wt,k,us,k,Ne,k,vn,Ne,be,k,Wt,k,Wt,k,$s,Wt,Ne,k,de,Dn,he,k,de,Ne,Wt,k,k,k],jr=class{constructor(){this.ctx=null,this.master=null,this.makeupGain=null,this.limiter=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.musicEnabled=!0,this.sfxEnabled=!0,this.masterVolume=1,this.currentTrack=null,this.stepIndex=0,this.nextNoteTime=0,this.schedulerId=null,this.tension=0,this.rotorRunning=!1,this.rotorOsc=null,this.rotorSubOsc=null,this.rotorFilter=null,this.rotorGain=null,this.rotorLfo=null,this.rotorLfoGain=null}_hasAudioSupport(){return typeof window<"u"&&!!(window.AudioContext||window.webkitAudioContext)}_ensureContext(){if(!this._hasAudioSupport())return!1;if(!this.ctx)try{let t=window.AudioContext||window.webkitAudioContext;this.ctx=new t;let e=this.ctx.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=10,e.ratio.value=4,e.attack.value=.004,e.release.value=.14,this.makeupGain=this.ctx.createGain(),this.makeupGain.gain.value=1.65,this.limiter=this.ctx.createDynamicsCompressor(),this.limiter.threshold.value=-1.5,this.limiter.knee.value=2,this.limiter.ratio.value=20,this.limiter.attack.value=.001,this.limiter.release.value=.06,this.master=this.ctx.createGain(),this.master.gain.value=this.masterVolume,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicEnabled?.85:0,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxEnabled?1:0,this.musicGain.connect(e),this.sfxGain.connect(e),e.connect(this.makeupGain),this.makeupGain.connect(this.limiter),this.limiter.connect(this.master),this.master.connect(this.ctx.destination),this.noiseBuffer=this._createNoiseBuffer(1.2)}catch{return this.ctx=null,!1}return!0}_createNoiseBuffer(t){let e=Math.max(1,Math.floor(this.ctx.sampleRate*t)),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return n}unlock(){this._ensureContext()&&(this.nextNoteTime=this.ctx.currentTime+.04,this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.04),this.musicEnabled&&this.currentTrack&&this._startScheduler()}).catch(()=>{}):this.musicEnabled&&this.currentTrack&&this._startScheduler())}setMasterVolume(t){let e=Math.max(0,Math.min(1.5,Number(t)||0));this.masterVolume=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}setMusicEnabled(t){this.musicEnabled=!!t,this.musicGain&&this.ctx&&this.musicGain.gain.setTargetAtTime(this.musicEnabled?.85:0,this.ctx.currentTime,.04),this.musicEnabled?this.currentTrack&&this._startScheduler():this._stopScheduler()}setSfxEnabled(t){this.sfxEnabled=!!t,this.sfxGain&&this.ctx&&this.sfxGain.gain.setTargetAtTime(this.sfxEnabled?1:0,this.ctx.currentTime,.03),this.sfxEnabled||this.stopRotor()}setTension(t){this.tension=Math.max(0,Math.min(1,Number(t)||0))}playMusic(t){this.currentTrack===t&&this.schedulerId||(this.currentTrack=t,this.stepIndex=0,this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.04),this.musicEnabled&&this._ensureContext()&&this._startScheduler())}stopMusic(){this.currentTrack=null,this._stopScheduler()}_startScheduler(){!this.ctx||!this.currentTrack||this.schedulerId||(this.nextNoteTime=this.ctx.currentTime+.04,typeof window<"u"&&(this.schedulerId=window.setInterval(()=>this._schedulerTick(),28)))}_stopScheduler(){this.schedulerId&&typeof window<"u"&&window.clearInterval(this.schedulerId),this.schedulerId=null}_schedulerTick(){if(!this.ctx||!this.musicEnabled||!this.currentTrack||this.ctx.state==="suspended")return;this.nextNoteTime<this.ctx.currentTime-.1&&(this.nextNoteTime=this.ctx.currentTime+.04);let t=.12;for(;this.nextNoteTime<this.ctx.currentTime+t;){this._scheduleStep(this.stepIndex,this.nextNoteTime);let n=60/(this.currentTrack==="title"?124:132+this.tension*26)/4;this.nextNoteTime+=n;let i=this.currentTrack==="title"?_h.length:yh.length;this.stepIndex=(this.stepIndex+1)%i}}_scheduleStep(t,e){let n=this.currentTrack==="title",i=n?_h:yh,r=n?Hd:Wd,a=i[t%i.length],o=r[t%r.length];if(a>0&&this._playMarimba(_l(a),e,.16,.44),o>0&&this._playPrehistoricBass(_l(o),e,.18,.48),!n){let h=vh[t%vh.length];h>0&&this._playPanFlute(_l(h),e,.26,.28)}let l=t%16;(l===0||l===6||l===10)&&this._playLogDrum(e,l===0?115:148,l===0?.52:.36),(l===4||l===12)&&this._playBongo(e,240,.34),(l===7||l===14||this.tension>.55&&l%4===2)&&this._playBongo(e,310,.24),l%2===1&&this._playShaker(e,l===3||l===11?.16:.1),!n&&this.tension>.65&&(l===15||l===8)&&this._playWoodblock(e,.24)}_playMarimba(t,e,n,i){let r=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(t,e),a.type="sine",a.frequency.setValueAtTime(t*4,e);let l=this.ctx.createGain();l.gain.setValueAtTime(.34,e),l.gain.exponentialRampToValueAtTime(.001,e+.045),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.006),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o),a.connect(l),l.connect(o),o.connect(this.musicGain),r.start(e),a.start(e),r.stop(e+n+.02),a.stop(e+n+.02)}_playPrehistoricBass(t,e,n,i){let r=this.ctx.createOscillator(),a=this.ctx.createBiquadFilter(),o=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(t,e),a.type="lowpass",a.frequency.setValueAtTime(620,e),a.frequency.exponentialRampToValueAtTime(220,e+n),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.01),o.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(a),a.connect(o),o.connect(this.musicGain),r.start(e),r.stop(e+n+.02)}_playPanFlute(t,e,n,i){let r=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createGain(),l=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t,e),a.type="sine",a.frequency.setValueAtTime(5.5,e),o.gain.setValueAtTime(4.5,e),a.connect(o),o.connect(r.frequency),l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i,e+.035),l.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(l),l.connect(this.musicGain),r.start(e),a.start(e),r.stop(e+n+.02),a.stop(e+n+.02)}_playLogDrum(t,e,n){let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(e,t),i.frequency.exponentialRampToValueAtTime(44,t+.13),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.15),i.connect(r),r.connect(this.musicGain),i.start(t),i.stop(t+.16)}_playBongo(t,e,n){let i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(e,t),i.frequency.exponentialRampToValueAtTime(e*.56,t+.09),r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(n,t+.004),r.gain.exponentialRampToValueAtTime(1e-4,t+.1),i.connect(r),r.connect(this.musicGain),i.start(t),i.stop(t+.11)}_playWoodblock(t,e){let n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(920,t),n.frequency.exponentialRampToValueAtTime(760,t+.05),i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(e,t+.002),i.gain.exponentialRampToValueAtTime(1e-4,t+.06),n.connect(i),i.connect(this.musicGain),n.start(t),n.stop(t+.07)}_playShaker(t,e){if(!this.noiseBuffer)return;let n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;let i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.setValueAtTime(5200,t);let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(e,t+.003),r.gain.exponentialRampToValueAtTime(1e-4,t+.045),n.connect(i),i.connect(r),r.connect(this.musicGain),n.start(t),n.stop(t+.05)}updateRotor(t,e,n){if(!this.ctx||!this.sfxEnabled||!n||this.ctx.state==="suspended"){this.stopRotor();return}let i=Math.max(0,Math.min(1,t));if(i<.06&&!e){this.rotorGain&&this.rotorGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.05);return}this.rotorRunning||this._initRotorNodes();let r=this.ctx.currentTime,a=54+i*34+(e?10:0),o=7.5+i*14.5+(e?3.5:0),l=.09+i*.22+(e?.11:0);this.rotorOsc.frequency.setTargetAtTime(a,r,.05),this.rotorSubOsc.frequency.setTargetAtTime(a*2.02,r,.05),this.rotorLfo.frequency.setTargetAtTime(o,r,.05),this.rotorFilter.frequency.setTargetAtTime(340+i*580,r,.05),this.rotorGain.gain.setTargetAtTime(l,r,.05)}_initRotorNodes(){if(!this.ctx||this.rotorRunning)return;let t=this.ctx.currentTime;this.rotorOsc=this.ctx.createOscillator(),this.rotorSubOsc=this.ctx.createOscillator(),this.rotorFilter=this.ctx.createBiquadFilter(),this.rotorGain=this.ctx.createGain(),this.rotorLfo=this.ctx.createOscillator(),this.rotorLfoGain=this.ctx.createGain(),this.rotorOsc.type="triangle",this.rotorOsc.frequency.setValueAtTime(60,t),this.rotorSubOsc.type="sawtooth",this.rotorSubOsc.frequency.setValueAtTime(120,t),this.rotorFilter.type="lowpass",this.rotorFilter.frequency.setValueAtTime(420,t),this.rotorFilter.Q.value=2.2,this.rotorGain.gain.setValueAtTime(1e-4,t),this.rotorLfo.type="sine",this.rotorLfo.frequency.setValueAtTime(12,t),this.rotorLfoGain.gain.setValueAtTime(110,t),this.rotorLfo.connect(this.rotorLfoGain),this.rotorLfoGain.connect(this.rotorFilter.frequency);let e=this.ctx.createGain();e.gain.value=.4,this.rotorOsc.connect(this.rotorFilter),this.rotorSubOsc.connect(e),e.connect(this.rotorFilter),this.rotorFilter.connect(this.rotorGain),this.rotorGain.connect(this.sfxGain),this.rotorOsc.start(t),this.rotorSubOsc.start(t),this.rotorLfo.start(t),this.rotorRunning=!0}stopRotor(){if(this.rotorRunning){try{let t=this.ctx?this.ctx.currentTime:0;this.rotorGain&&this.ctx&&this.rotorGain.gain.setTargetAtTime(1e-4,t,.02),this.rotorOsc&&this.rotorOsc.stop(t+.06),this.rotorSubOsc&&this.rotorSubOsc.stop(t+.06),this.rotorLfo&&this.rotorLfo.stop(t+.06)}catch{}this.rotorRunning=!1,this.rotorOsc=null,this.rotorSubOsc=null,this.rotorFilter=null,this.rotorGain=null,this.rotorLfo=null,this.rotorLfoGain=null}}_canPlaySfx(){return!this.sfxEnabled||!this._ensureContext()?!1:(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx.state==="running")}_tone(t,e,n,i="sine",r=.25,a=0){if(!this._canPlaySfx())return;let o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),h=this.ctx.createGain();l.type=i,l.frequency.setValueAtTime(Math.max(20,t),o),l.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n),h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(r,o+.008),h.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(h),h.connect(this.sfxGain),l.start(o),l.stop(o+n+.02)}_noise(t,e,n="bandpass",i=.25,r=0){if(!this._canPlaySfx()||!this.noiseBuffer)return;let a=this.ctx.currentTime+r,o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;let l=this.ctx.createBiquadFilter();l.type=n,l.frequency.setValueAtTime(e,a),l.Q.value=1.4;let h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(i,a+.01),h.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(h),h.connect(this.sfxGain),o.start(a),o.stop(a+t+.02)}playUiClick(){this._tone(420,620,.06,"triangle",.34)}playCaveCall(){this._tone(210,155,.12,"sawtooth",.36,0),this._tone(240,310,.14,"triangle",.32,.11)}playBoard(){this._tone(320,660,.09,"triangle",.42,0),this._tone(520,880,.11,"sine",.34,.06)}playDeliver(t=1){let e=523.25*Math.pow(1.06,Math.min(t-1,5));this._tone(e,e,.11,"triangle",.44,0),this._tone(e*1.25,e*1.25,.12,"triangle",.44,.07),this._tone(e*1.5,e*1.5,.18,"sine",.48,.14)}playSoftLand(){this._tone(135,68,.09,"sine",.38,0)}playHardHit(){this._tone(180,55,.16,"sawtooth",.55,0),this._noise(.14,950,"bandpass",.5,0)}playCrash(){this._tone(280,42,.36,"sawtooth",.62,0),this._noise(.35,700,"lowpass",.68,0),this._tone(480,190,.25,"triangle",.38,.12)}playSplash(t=!1){this._noise(t?.36:.2,t?800:1200,"bandpass",t?.56:.4,0),this._tone(280,560,.12,"sine",.28,.05),t&&this._tone(340,680,.14,"sine",.3,.12)}playStonePickup(){this._tone(190,260,.07,"triangle",.38,0)}playStoneDrop(){this._tone(460,170,.22,"sine",.36,0)}playTreeHit(){this._noise(.16,1800,"bandpass",.42,0),this._tone(350,520,.08,"triangle",.36,.04)}playFruitEat(){this._tone(440,660,.09,"sine",.42,0),this._tone(660,880,.09,"sine",.42,.06),this._tone(880,1175,.15,"triangle",.46,.12)}playDinoBonk(){this._tone(260,580,.08,"triangle",.56,0),this._tone(580,180,.18,"sine",.46,.05),this._tone(740,920,.1,"sine",.3,.18)}playPteroScreech(){this._tone(980,1480,.1,"sawtooth",.34,0),this._tone(1480,820,.14,"sawtooth",.3,.09)}playTriceraCharge(){this._tone(130,75,.2,"sawtooth",.44,0),this._noise(.16,480,"lowpass",.4,.02)}playDinoSneeze(){this._tone(220,520,.14,"sine",.3,0),this._noise(.32,1600,"bandpass",.58,.14)}playThunder(){this._noise(.65,220,"lowpass",.62,0)}playVictory(){[523.25,659.25,783.99,1046.5].forEach((e,n)=>{this._tone(e,e,.16,"triangle",.48,n*.11)})}playGameOver(){[392,349.23,311.13,261.63].forEach((e,n)=>{this._tone(e,e*.94,.22,"sawtooth",.38,n*.18)})}};var Cn=[{id:1,password:"AMANHECER",biome:"dawn",namePt:"Vale do Amanhecer",nameEn:"Dawn Valley",tipPt:"Pedala devagar, aterra suavemente nas plataformas e leva cada passageiro ao n\xFAmero certo!",tipEn:"Pedal gently, touch down softly on platforms, and carry each passenger to their requested pad!",initialWaterY:560,maxWaterY:260,waterRiseSpeed:2.5,windBase:0,rain:!1,spawnP1:{x:165,y:444},spawnP2:{x:225,y:444},platforms:[{padId:1,x:90,y:465,w:185,h:32,hasCave:!0},{padId:2,x:405,y:345,w:170,h:30,hasCave:!0},{padId:3,x:685,y:215,w:195,h:32,hasCave:!0}],obstacles:[],trees:[{x:495,y:345,fruits:3}],stonePiles:[{x:120,y:465}],enemies:[],geysers:[],passengers:[{fromPad:1,toPad:2,type:"normal",delay:.4},{fromPad:2,toPad:3,type:"elder",delay:3},{fromPad:1,toPad:3,type:"kid",delay:7}]},{id:2,password:"BAMBU",biome:"jungle",namePt:"Desfiladeiro dos Pedais",nameEn:"Pedal Gorge",tipPt:"Apanha pedras na pilha para abanar frutas da \xE1rvore ou atordoar o pterod\xE1ctilo!",tipEn:"Pick up stones to knock fruit from trees or bonk the patrolling pterodactyl!",initialWaterY:560,maxWaterY:235,waterRiseSpeed:3,windBase:0,rain:!1,spawnP1:{x:155,y:448},spawnP2:{x:205,y:448},platforms:[{padId:1,x:70,y:470,w:175,h:32,hasCave:!0},{padId:2,x:690,y:420,w:175,h:30,hasCave:!0},{padId:3,x:375,y:295,w:185,h:30,hasCave:!0},{padId:4,x:105,y:170,w:190,h:32,hasCave:!0}],obstacles:[],trees:[{x:468,y:295,fruits:3}],stonePiles:[{x:102,y:470},{x:725,y:420}],enemies:[{type:"pterodactyl",x:520,y:210,minX:250,maxX:830,speed:95,amp:20}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:4,type:"elder",delay:2.5},{fromPad:3,toPad:4,type:"normal",delay:6.5},{fromPad:2,toPad:3,type:"kid",delay:11}]},{id:3,password:"TRICERA",biome:"canyon",namePt:"Rochedo do Tricer\xE1topo",nameEn:"Triceratops Crag",tipPt:"Cuidado ao aterrar perto do Tricer\xE1topo! Atira-lhe uma pedra antes de recolher passageiros.",tipEn:"Watch out when landing near the Triceratops! Drop a stone on it to stun it first.",initialWaterY:560,maxWaterY:220,waterRiseSpeed:3.4,windBase:6,rain:!1,spawnP1:{x:145,y:438},spawnP2:{x:195,y:438},platforms:[{padId:1,x:65,y:460,w:175,h:32,hasCave:!0},{padId:2,x:455,y:415,w:230,h:32,hasCave:!0},{padId:3,x:725,y:265,w:175,h:30,hasCave:!0},{padId:4,x:205,y:175,w:195,h:32,hasCave:!0}],obstacles:[],trees:[{x:290,y:175,fruits:3}],stonePiles:[{x:100,y:460},{x:760,y:265}],enemies:[{type:"triceratops",padId:2,x:560,y:415,minX:475,maxX:665,speed:58}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:4,type:"heavy",delay:2},{fromPad:2,toPad:3,type:"kid",delay:6.5},{fromPad:3,toPad:4,type:"elder",delay:11.5}]},{id:4,password:"CASCATA",biome:"grotto",namePt:"Cavernas da Cascata",nameEn:"Waterfall Grotto",tipPt:"Cuidado com os arcos de rocha por cima! N\xE3o deixes o rotor tocar no teto.",tipEn:"Watch the overhanging rock arches! Keep your bamboo rotor clear of ceilings.",initialWaterY:560,maxWaterY:210,waterRiseSpeed:3.8,windBase:0,rain:!1,spawnP1:{x:145,y:448},spawnP2:{x:195,y:448},platforms:[{padId:1,x:65,y:470,w:175,h:32,hasCave:!0},{padId:2,x:710,y:445,w:175,h:32,hasCave:!0},{padId:3,x:390,y:315,w:185,h:30,hasCave:!0},{padId:4,x:380,y:155,w:205,h:32,hasCave:!0}],obstacles:[{x:255,y:225,w:85,h:50},{x:625,y:225,w:85,h:50}],trees:[{x:475,y:315,fruits:3}],stonePiles:[{x:95,y:470},{x:745,y:445}],enemies:[{type:"pterodactyl",x:480,y:235,minX:110,maxX:850,speed:108,amp:16}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"elder",delay:.4},{fromPad:2,toPad:4,type:"normal",delay:2.2},{fromPad:1,toPad:4,type:"heavy",delay:7},{fromPad:2,toPad:3,type:"kid",delay:11.5}]},{id:5,password:"ESPIRRO",biome:"tropical",namePt:"Sopro do Gigante",nameEn:"Giant\u2019s Sneeze",tipPt:"Quando o Dino inchar as bochechas, prepara-te para a rajada de vento do espirro!",tipEn:"When the wall Dino puffs its cheeks, brace for a mighty sneeze gust!",initialWaterY:560,maxWaterY:205,waterRiseSpeed:4,windBase:-8,rain:!1,spawnP1:{x:150,y:448},spawnP2:{x:200,y:448},platforms:[{padId:1,x:70,y:470,w:175,h:32,hasCave:!0},{padId:2,x:690,y:430,w:185,h:32,hasCave:!0},{padId:3,x:110,y:280,w:185,h:30,hasCave:!0},{padId:4,x:635,y:170,w:200,h:32,hasCave:!0}],obstacles:[{x:425,y:260,w:110,h:48}],trees:[{x:200,y:280,fruits:3},{x:740,y:430,fruits:2}],stonePiles:[{x:100,y:470},{x:715,y:430}],enemies:[{type:"sneeze",x:40,y:340,dir:1,range:430,cycle:6},{type:"pterodactyl",x:540,y:140,minX:280,maxX:870,speed:105,amp:20}],geysers:[],passengers:[{fromPad:1,toPad:3,type:"heavy",delay:.4},{fromPad:2,toPad:4,type:"normal",delay:2},{fromPad:1,toPad:4,type:"elder",delay:6},{fromPad:3,toPad:4,type:"heavy",delay:10.5},{fromPad:2,toPad:3,type:"kid",delay:14.5}]},{id:6,password:"GEISER",biome:"geyser",namePt:"G\xEAiseres de Vapor",nameEn:"Steam Geysers",tipPt:"Usa os jatos de vapor dos g\xEAiseres para poupar f\xF4lego ao subir para o topo!",tipEn:"Ride the rising steam geysers to save stamina on high climbs!",initialWaterY:560,maxWaterY:195,waterRiseSpeed:4.3,windBase:0,rain:!1,spawnP1:{x:135,y:453},spawnP2:{x:185,y:453},platforms:[{padId:1,x:55,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:455,w:175,h:32,hasCave:!0},{padId:3,x:390,y:365,w:175,h:30,hasCave:!0},{padId:4,x:100,y:215,w:175,h:30,hasCave:!0},{padId:5,x:645,y:155,w:205,h:32,hasCave:!0}],obstacles:[],trees:[{x:475,y:365,fruits:3},{x:188,y:215,fruits:2}],stonePiles:[{x:88,y:475},{x:755,y:455}],enemies:[{type:"pterodactyl",x:500,y:235,minX:210,maxX:830,speed:118,amp:24}],geysers:[{x:295,y:555,width:64,height:340,strength:390,period:5,phase:0},{x:605,y:555,width:64,height:360,strength:410,period:5,phase:2.5}],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:5,type:"elder",delay:2},{fromPad:3,toPad:4,type:"kid",delay:5.5},{fromPad:1,toPad:4,type:"heavy",delay:9.5},{fromPad:4,toPad:5,type:"normal",delay:14}]},{id:7,password:"TEMPESTADE",biome:"storm",namePt:"Tempestade Jur\xE1ssica",nameEn:"Jurassic Storm",tipPt:"Vento forte e chuva! Compensa o vento lateral ao aterrar e salva r\xE1pido quem est\xE1 em baixo.",tipEn:"Heavy storm winds! Counteract the crosswind on landing and evacuate lower pads fast.",initialWaterY:555,maxWaterY:190,waterRiseSpeed:4.7,windBase:28,rain:!0,spawnP1:{x:135,y:448},spawnP2:{x:185,y:448},platforms:[{padId:1,x:55,y:470,w:170,h:32,hasCave:!0},{padId:2,x:720,y:440,w:175,h:32,hasCave:!0},{padId:3,x:385,y:340,w:185,h:30,hasCave:!0},{padId:4,x:80,y:200,w:180,h:30,hasCave:!0},{padId:5,x:675,y:150,w:205,h:32,hasCave:!0}],obstacles:[{x:435,y:190,w:90,h:42}],trees:[{x:475,y:340,fruits:3},{x:760,y:440,fruits:2}],stonePiles:[{x:88,y:470},{x:418,y:340}],enemies:[{type:"triceratops",padId:3,x:475,y:340,minX:405,maxX:550,speed:64},{type:"pterodactyl",x:320,y:135,minX:230,maxX:700,speed:122,amp:18}],geysers:[],passengers:[{fromPad:1,toPad:4,type:"normal",delay:.4},{fromPad:2,toPad:5,type:"heavy",delay:1.8},{fromPad:1,toPad:3,type:"kid",delay:5.5},{fromPad:3,toPad:5,type:"elder",delay:9.5},{fromPad:4,toPad:5,type:"normal",delay:13.5}]},{id:8,password:"ESTALACTITE",biome:"cavern",namePt:"Labirinto de Estalactites",nameEn:"Stalactite Cavern",tipPt:"Navega entre as estalactites e mant\xE9m pedras prontas para atordoar os monstros!",tipEn:"Thread carefully past stalactites and keep a stone ready for the beasts!",initialWaterY:560,maxWaterY:185,waterRiseSpeed:4.9,windBase:0,rain:!1,spawnP1:{x:140,y:448},spawnP2:{x:190,y:448},platforms:[{padId:1,x:60,y:470,w:170,h:32,hasCave:!0},{padId:2,x:715,y:460,w:185,h:32,hasCave:!0},{padId:3,x:390,y:350,w:185,h:30,hasCave:!0},{padId:4,x:115,y:205,w:180,h:30,hasCave:!0},{padId:5,x:660,y:150,w:205,h:32,hasCave:!0}],obstacles:[{x:270,y:0,w:58,h:118},{x:595,y:0,w:58,h:118},{x:280,y:245,w:72,h:48},{x:610,y:255,w:72,h:48}],trees:[{x:480,y:350,fruits:3},{x:205,y:205,fruits:2}],stonePiles:[{x:92,y:470},{x:750,y:460}],enemies:[{type:"triceratops",padId:2,x:800,y:460,minX:735,maxX:880,speed:66},{type:"pterodactyl",x:470,y:180,minX:290,maxX:670,speed:128,amp:20}],geysers:[{x:320,y:555,width:58,height:300,strength:360,period:5.5,phase:0}],passengers:[{fromPad:1,toPad:4,type:"elder",delay:.4},{fromPad:2,toPad:5,type:"normal",delay:2},{fromPad:1,toPad:3,type:"heavy",delay:6},{fromPad:3,toPad:5,type:"kid",delay:10.5},{fromPad:2,toPad:4,type:"normal",delay:14.5}]},{id:9,password:"VULCAO",biome:"volcano",namePt:"Cratera do Vulc\xE3o",nameEn:"Volcano Crater",tipPt:"Dois pterod\xE1ctilos vigiam a cratera! Usa as correntes t\xE9rmicas com intelig\xEAncia.",tipEn:"Two pterodactyls guard the crater! Leverage the thermal updrafts wisely.",initialWaterY:560,maxWaterY:180,waterRiseSpeed:5.2,windBase:-18,rain:!1,spawnP1:{x:135,y:453},spawnP2:{x:185,y:453},platforms:[{padId:1,x:55,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:455,w:175,h:32,hasCave:!0},{padId:3,x:390,y:365,w:185,h:30,hasCave:!0},{padId:4,x:95,y:205,w:185,h:30,hasCave:!0},{padId:5,x:670,y:145,w:205,h:32,hasCave:!0}],obstacles:[{x:430,y:175,w:96,h:48}],trees:[{x:485,y:365,fruits:3},{x:185,y:205,fruits:3}],stonePiles:[{x:88,y:475},{x:758,y:455},{x:422,y:365}],enemies:[{type:"pterodactyl",x:350,y:270,minX:140,maxX:840,speed:126,amp:20},{type:"pterodactyl",x:640,y:115,minX:280,maxX:870,speed:134,amp:14},{type:"sneeze",x:920,y:300,dir:-1,range:360,cycle:5.5}],geysers:[{x:265,y:555,width:60,height:340,strength:395,period:4.5,phase:.5},{x:615,y:555,width:60,height:350,strength:405,period:4.5,phase:2.75}],passengers:[{fromPad:1,toPad:4,type:"heavy",delay:.4},{fromPad:2,toPad:5,type:"normal",delay:1.8},{fromPad:1,toPad:3,type:"elder",delay:5},{fromPad:2,toPad:3,type:"kid",delay:8.5},{fromPad:3,toPad:5,type:"heavy",delay:12.5},{fromPad:4,toPad:5,type:"normal",delay:16.5}]},{id:10,password:"DILUVIO",biome:"deluge",namePt:"O Grande Dil\xFAvio",nameEn:"The Great Deluge",tipPt:"Final \xE9pico! Evacua toda a tribo para o santu\xE1rio no cimo antes que o dil\xFAvio cubra tudo!",tipEn:"Epic finale! Evacuate the entire tribe to the summit sanctuary before the deluge hits!",initialWaterY:560,maxWaterY:175,waterRiseSpeed:5.5,windBase:20,rain:!0,spawnP1:{x:130,y:453},spawnP2:{x:180,y:453},platforms:[{padId:1,x:50,y:475,w:170,h:32,hasCave:!0},{padId:2,x:725,y:465,w:180,h:32,hasCave:!0},{padId:3,x:390,y:360,w:195,h:30,hasCave:!0},{padId:4,x:95,y:230,w:175,h:30,hasCave:!0},{padId:5,x:640,y:135,w:235,h:34,hasCave:!0}],obstacles:[{x:320,y:175,w:74,h:46},{x:530,y:0,w:54,h:95}],trees:[{x:490,y:360,fruits:3},{x:180,y:230,fruits:3}],stonePiles:[{x:84,y:475},{x:760,y:465},{x:420,y:360}],enemies:[{type:"triceratops",padId:3,x:485,y:360,minX:410,maxX:565,speed:68},{type:"pterodactyl",x:510,y:210,minX:250,maxX:850,speed:138,amp:22},{type:"sneeze",x:38,y:315,dir:1,range:360,cycle:5.8}],geysers:[{x:275,y:555,width:62,height:350,strength:415,period:4.2,phase:0}],passengers:[{fromPad:1,toPad:5,type:"elder",delay:.4},{fromPad:2,toPad:5,type:"heavy",delay:1.8},{fromPad:1,toPad:4,type:"kid",delay:5},{fromPad:2,toPad:3,type:"normal",delay:8.5},{fromPad:3,toPad:5,type:"heavy",delay:12.5},{fromPad:4,toPad:5,type:"normal",delay:16.5}]},{id:11,password:"ALDEIA",isSpecial:!0,worldWidth:2400,biome:"tropical",namePt:"\u2605 Travessia das Aldeias",nameEn:"\u2605 Village Crossing",tipPt:"N\xEDvel Especial! Voa da esquerda para a direita para levar o alde\xE3o da Aldeia Oeste (1) at\xE9 \xE0 Aldeia Leste (3)!",tipEn:"Special Level! Fly left-to-right across the valley to carry the villager from West Village (1) to East Village (3)!",initialWaterY:560,maxWaterY:360,waterRiseSpeed:1.4,windBase:4,rain:!1,spawnP1:{x:150,y:438},spawnP2:{x:205,y:438},platforms:[{padId:1,x:70,y:460,w:210,h:32,hasCave:!0},{padId:2,x:1100,y:375,w:220,h:32,hasCave:!0},{padId:3,x:2110,y:420,w:220,h:32,hasCave:!0}],obstacles:[{x:640,y:195,w:120,h:52},{x:1620,y:215,w:130,h:52}],trees:[{x:1210,y:375,fruits:4},{x:2210,y:420,fruits:3}],stonePiles:[{x:105,y:460},{x:1140,y:375}],enemies:[{type:"pterodactyl",x:760,y:290,minX:420,maxX:1040,speed:105,amp:24},{type:"pterodactyl",x:1750,y:270,minX:1400,maxX:2040,speed:115,amp:26}],geysers:[{x:920,y:555,width:64,height:340,strength:390,period:5,phase:0}],passengers:[{fromPad:1,toPad:3,type:"normal",delay:.4},{fromPad:2,toPad:3,type:"elder",delay:2},{fromPad:1,toPad:2,type:"kid",delay:5.5}]},{id:12,password:"CARAVANA",isSpecial:!0,worldWidth:2800,biome:"volcano",namePt:"\u2605 Rota do Vulc\xE3o",nameEn:"\u2605 Volcano Caravan",tipPt:"Expedi\xE7\xE3o Especial! Cruza o desfiladeiro vulc\xE2nico da esquerda para a direita usando os g\xEAiseres at\xE9 \xE0 Aldeia do Cume (4)!",tipEn:"Special Expedition! Cross the volcanic gorge left-to-right riding steam geysers to Summit Village (4)!",initialWaterY:560,maxWaterY:320,waterRiseSpeed:1.7,windBase:10,rain:!1,spawnP1:{x:150,y:443},spawnP2:{x:205,y:443},platforms:[{padId:1,x:70,y:465,w:200,h:32,hasCave:!0},{padId:2,x:960,y:410,w:230,h:32,hasCave:!0},{padId:3,x:1800,y:315,w:210,h:32,hasCave:!0},{padId:4,x:2510,y:240,w:220,h:34,hasCave:!0}],obstacles:[{x:560,y:215,w:115,h:50},{x:1460,y:185,w:120,h:52},{x:2180,y:140,w:105,h:48}],trees:[{x:1070,y:410,fruits:3},{x:1900,y:315,fruits:4}],stonePiles:[{x:102,y:465},{x:1e3,y:410},{x:1835,y:315}],enemies:[{type:"triceratops",padId:2,x:1075,y:410,minX:985,maxX:1170,speed:62},{type:"pterodactyl",x:1550,y:255,minX:1240,maxX:1760,speed:120,amp:24},{type:"pterodactyl",x:2240,y:220,minX:2030,maxX:2470,speed:125,amp:22}],geysers:[{x:740,y:555,width:64,height:360,strength:410,period:4.8,phase:0},{x:1560,y:555,width:64,height:370,strength:420,period:4.8,phase:2.2},{x:2290,y:555,width:64,height:390,strength:430,period:4.6,phase:1}],passengers:[{fromPad:1,toPad:4,type:"heavy",delay:.4},{fromPad:2,toPad:4,type:"kid",delay:2.5},{fromPad:3,toPad:4,type:"elder",delay:5}]}];function Sh(s){if(!s||typeof s!="string")return null;let t=s.trim().toUpperCase();return Cn.find(e=>e.password===t)||null}var Ks={normal:{weight:1,fare:300,color:"#e67e22",hair:"#3d2415",size:1},elder:{weight:.72,fare:400,color:"#9b7b56",hair:"#e8e4dc",size:.94},heavy:{weight:1.48,fare:550,color:"#c0392b",hair:"#2a1810",size:1.24},kid:{weight:.65,fare:350,color:"#27ae60",hair:"#5a3319",size:.8}},Qs=class{constructor(t,e,n){this.playerIndex=t,this.x=e,this.y=n,this.vx=0,this.vy=0,this.w=Zs,this.h=An,this.tilt=0,this.facing=1,this.rotorAngle=0,this.rotorRpm=.2,this.pedalPhase=0,this.isPedaling=!1,this.hull=Ji,this.stamina=hs,this.invulnTimer=0,this.landed=!1,this.landedPadId=null,this.passenger=null,this.carryingStone=!1,this.waterDipTimer=0,this.alive=!0,this.rescueRopeLen=0,this.skidCompress=0,this.sweatTimer=0,this.actionCooldown=0,this.bodyColor=t===0?"#d88b3a":"#3a9fd8",this.bandanaColor=t===0?"#e64227":"#2ecc71"}getWeightMultiplier(){let t=1;return this.passenger&&(t+=(this.passenger.weight-.55)*.36),this.carryingStone&&(t+=.14),t}updatePhysics(t,e,n=0){if(!this.alive)return;this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-t)),this.actionCooldown>0&&(this.actionCooldown=Math.max(0,this.actionCooldown-t)),this.skidCompress>0&&(this.skidCompress=Math.max(0,this.skidCompress-t*5));let i=!!e.up&&this.stamina>.5,r=!!e.left,a=!!e.right,o=!!e.down;if(this.isPedaling=i,this.landed){this.vx=0,this.vy=0,this.tilt*=.8,this.stamina=Math.min(hs,this.stamina+mh*t),this.rotorRpm=Math.max(.15,this.rotorRpm-t*.9),this.rotorAngle+=this.rotorRpm*14*t,i?(this.landed=!1,this.landedPadId=null,this.vy=-78,this.y-=2):(r||a)&&(this.facing=a?1:-1);return}let l=this.getWeightMultiplier(),h=ch*l;if(i){h-=hh;let u=ph*(.85+.25*l);this.stamina=Math.max(0,this.stamina-u*t),this.pedalPhase+=t*15,this.rotorRpm=Math.min(1,this.rotorRpm+t*3.4)}else this.rotorRpm=Math.max(.28,this.rotorRpm-t*.75),this.stamina=Math.min(hs,this.stamina+2.2*t),o&&(h+=dh);let c=n;r&&(c-=pl,this.facing=-1),a&&(c+=pl,this.facing=1),c-=this.vx*uh,this.vx+=c*t,this.vy+=h*t,this.vx>qs&&(this.vx=qs),this.vx<-qs&&(this.vx=-qs),this.vy<ml&&(this.vy=ml),this.vy>gl&&(this.vy=gl),this.x+=this.vx*t,this.y+=this.vy*t;let d=Math.max(-.28,Math.min(.28,this.vx/480));this.tilt+=(d-this.tilt)*Math.min(1,t*10),this.rotorAngle+=(6+this.rotorRpm*24)*t}},ta=class{constructor(t,e,n){this.id=t,this.fromPad=e.fromPad,this.toPad=e.toPad,this.type=e.type||"normal",this.delay=e.delay||0;let i=Ks[this.type]||Ks.normal;this.weight=i.weight,this.fare=i.fare,this.tunicColor=i.color,this.hairColor=i.hair,this.scale=i.size;let r=n.find(a=>a.padId===this.fromPad);this.pad=r,this.x=r?r.x+56+t%3*18:100,this.y=r?r.y:400,this.vx=0,this.vy=0,this.state=this.delay<=.5?"waiting":"spawning",this.spawnTimer=this.delay,this.boardTarget=null,this.panic=!1,this.shoutText="",this.shoutTimer=0,this.bobPhase=t*1.4,this.waterBob=0,this.drownTimer=0,this.waitDuration=0,this.deliverTimer=0,this.exitTargetX=this.x}},ea=class{constructor(t,e,n,i,r){this.x=t,this.y=e,this.vx=n,this.vy=i,this.r=7,this.ownerIndex=r,this.active=!0,this.rotation=0}update(t){this.active&&(this.vy+=460*t,this.x+=this.vx*t,this.y+=this.vy*t,this.rotation+=t*7)}},na=class{constructor(t,e){this.x=t,this.y=e,this.vx=(Math.random()-.5)*45,this.vy=-40,this.r=9,this.active=!0,this.landed=!1,this.life=18,this.bob=Math.random()*Math.PI*2}},ia=class{constructor(t){this.type=t.type,this.x=t.x,this.y=t.y,this.baseY=t.y,this.minX=t.minX??t.x-80,this.maxX=t.maxX??t.x+80,this.speed=t.speed||90,this.dir=t.dir||1,this.amp=t.amp||18,this.padId=t.padId||null,this.range=t.range||340,this.cycle=t.cycle||6,this.phase=Math.random()*Math.PI*2,this.stunTimer=0,this.agitated=!1,this.sneezeTimer=1.5,this.isSneezing=!1,this.isInhaling=!1,this.wingPhase=0}},sa=class{constructor(t){this.x=t.x,this.y=t.y,this.width=t.width||60,this.height=t.height||320,this.strength=t.strength||380,this.period=t.period||5,this.phase=t.phase||0,this.active=!1,this.power=0}update(t){let e=(t+this.phase)%this.period/this.period;if(e>=.25&&e<=.78){this.active=!0;let n=(e-.25)/.53;this.power=Math.sin(n*Math.PI)}else this.active=!1,this.power=0}},ai=class{constructor(t,e,n,i,r,a,o,l=220){this.x=t,this.y=e,this.vx=n,this.vy=i,this.color=r,this.size=a,this.life=o,this.maxLife=o,this.gravity=l}},Ai=class{constructor(t,e,n,i="#fff7d6"){this.x=t,this.y=e,this.text=n,this.color=i,this.life=1.35,this.maxLife=1.35}};var Mh="ugh_remake_save_v1";function Xd(){try{return typeof window<"u"?window.localStorage:null}catch{return null}}var ra=class{constructor(t={}){this.audio=t.audio||null,this.storage=t.storage!==void 0?t.storage:Xd(),this.lang=t.lang||"pt",this.onStateChange=t.onStateChange||null,this.state="title",this.playersCount=1,this.currentLevelIndex=0,this.score=0,this.levelScore=0,this.combo=1,this.comboTimer=0,this.gameOverReason="",this.progress=this._loadProgress(),this.level=Cn[0],this.levelTime=0,this.cameraX=0,this.waterY=560,this.choppers=[],this.passengers=[],this.stones=[],this.fruits=[],this.trees=[],this.stonePiles=[],this.enemies=[],this.geysers=[],this.particles=[],this.floatingTexts=[],this.rainDrops=[],this.lightningAlpha=0,this.lightningTimer=4,this.lastStats={rescuesScore:0,timeBonus:0,hullBonus:0,totalLevelScore:0,stars:3,nextPassword:""},this.startDemo()}_loadProgress(){let t={unlockedLevel:1,highScore:0,stars:{},bestScores:{}};if(!this.storage)return t;try{let e=this.storage.getItem(Mh);if(!e)return t;let n=JSON.parse(e);return{unlockedLevel:Math.max(1,Math.min(Cn.length,Number(n.unlockedLevel)||1)),highScore:Number(n.highScore)||0,stars:n.stars&&typeof n.stars=="object"?n.stars:{},bestScores:n.bestScores&&typeof n.bestScores=="object"?n.bestScores:{}}}catch{return t}}_saveProgress(){if(this.storage)try{this.storage.setItem(Mh,JSON.stringify(this.progress))}catch{}}unlockLevel(t){t>this.progress.unlockedLevel&&(this.progress.unlockedLevel=Math.min(Cn.length,t),this._saveProgress())}t(t){return(xl[this.lang]||xl.pt)[t]||t}setLang(t){this.lang=t==="en"?"en":"pt",this._emitState()}_emitState(){this.onStateChange&&this.onStateChange(this.state)}_setState(t){this.state=t,t!=="playing"&&this.audio?.stopRotor(),this._emitState()}startDemo(){this._setupLevel(0,1,!0),this._setState("title"),this.audio?.setTension(0),this.audio?.playMusic("title")}startGame(t=1,e=1){let n=Math.max(0,Math.min(Cn.length-1,t-1));this.playersCount=e===2?2:1,n===0&&(this.score=0),this._setupLevel(n,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")}restartLevel(){this._setupLevel(this.currentLevelIndex,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")}nextLevel(){this.currentLevelIndex+1<Cn.length?(this._setupLevel(this.currentLevelIndex+1,this.playersCount,!1),this._setState("playing"),this.audio?.setTension(0),this.audio?.playMusic("game")):this._setState("campaign_victory")}togglePause(){this.state==="playing"?this._setState("paused"):this.state==="paused"&&this._setState("playing")}_setupLevel(t,e,n){if(this.currentLevelIndex=t,this.level=Cn[t],this.levelTime=0,this.levelScore=0,this.combo=1,this.comboTimer=0,this.gameOverReason="",this.waterY=this.level.initialWaterY,this.particles=[],this.floatingTexts=[],this.stones=[],this.fruits=[],this.trees=(this.level.trees||[]).map(i=>({x:i.x,y:i.y,fruits:i.fruits??3,maxFruits:i.fruits??3,shakeTimer:0,regrowTimer:0})),this.stonePiles=(this.level.stonePiles||[]).map(i=>({x:i.x,y:i.y})),this.enemies=(this.level.enemies||[]).map(i=>new ia(i)),this.geysers=(this.level.geysers||[]).map(i=>new sa(i)),this.choppers=[new Qs(0,this.level.spawnP1.x,this.level.spawnP1.y)],!n&&e===2&&this.choppers.push(new Qs(1,this.level.spawnP2.x,this.level.spawnP2.y)),this.passengers=(this.level.passengers||[]).map((i,r)=>new ta(r+1,i,this.level.platforms)),this.rainDrops=[],this.level.rain)for(let i=0;i<85;i++)this.rainDrops.push({x:Math.random()*960,y:Math.random()*600,speed:380+Math.random()*160,len:10+Math.random()*10});this.lightningAlpha=0,this.lightningTimer=3.5}getDeliveredCount(){return this.passengers.filter(t=>t.state==="delivered").length}getFloodRatio(){let t=Math.max(1,this.level.initialWaterY-this.level.maxWaterY);return Math.max(0,Math.min(1,(this.level.initialWaterY-this.waterY)/t))}update(t,e={}){let n=Math.min(.05,Math.max(.001,t));if(this.state==="title"){this._updateDemo(n);return}if(this.state!=="playing"){this.audio?.stopRotor();return}if(this.levelTime+=n,this.comboTimer>0&&(this.comboTimer=Math.max(0,this.comboTimer-n),this.comboTimer===0&&(this.combo=1)),this.waterY>this.level.maxWaterY&&(this.waterY=Math.max(this.level.maxWaterY,this.waterY-this.level.waterRiseSpeed*n)),this.audio?.setTension(this.getFloodRatio()),this.level.rain){for(let c of this.rainDrops)c.x+=this.level.windBase*1.4*n,c.y+=c.speed*n,c.y>this.waterY&&(c.y=-10,c.x=Math.random()*960),c.x>960&&(c.x-=960),c.x<0&&(c.x+=960);this.lightningTimer-=n,this.lightningTimer<=0&&(this.lightningAlpha=.65,this.lightningTimer=6+Math.random()*7,this.audio?.playThunder()),this.lightningAlpha>0&&(this.lightningAlpha=Math.max(0,this.lightningAlpha-n*2.2))}for(let c of this.geysers)c.update(this.levelTime);for(let c of this.trees)c.shakeTimer>0&&(c.shakeTimer=Math.max(0,c.shakeTimer-n)),c.fruits<c.maxFruits&&(c.regrowTimer+=n,c.regrowTimer>=14&&(c.fruits+=1,c.regrowTimer=0));this._updateEnemies(n);let i=e.p1||{},r=e.p2||{},a=0,o=!1,l=!1;for(let c of this.choppers){if(!c.alive)continue;let d=c.playerIndex===0?i:r;this._updateChopper(c,n,d),c.landed||(l=!0),c.isPedaling&&(o=!0),c.rotorRpm>a&&(a=c.rotorRpm)}if(this.audio?.updateRotor(a,o,l||o),this._updateStones(n),this._updateFruits(n),this._updatePassengers(n),this._updateParticles(n),this.passengers.length>0&&this.getDeliveredCount()===this.passengers.length){this._completeLevel();return}this.choppers.filter(c=>c.alive).length===0&&this._triggerGameOver(this.gameOverReason||"reasonCrash")}_updateDemo(t){this.levelTime+=t;let e=this.choppers[0];if(e){let n=960*.5+Math.sin(this.levelTime*.55)*260,i=230+Math.cos(this.levelTime*.85)*55,r=n-e.x,a=i-e.y;e.vx+=(r*1.4-e.vx)*t*2.2,e.vy+=(a*1.6-e.vy)*t*2.5,e.x+=e.vx*t,e.y+=e.vy*t,e.facing=e.vx>=0?1:-1,e.tilt=Math.max(-.22,Math.min(.22,e.vx/420)),e.rotorRpm=.85,e.rotorAngle+=24*t,e.pedalPhase+=12*t,e.isPedaling=!0}this.audio?.stopRotor()}_computeWindAt(t,e){let n=this.level.windBase?this.level.windBase+Math.sin(this.levelTime*.8)*14:0;for(let i of this.enemies)if(i.type==="sneeze"&&i.isSneezing&&i.stunTimer<=0){let r=Math.abs(e-i.y)<55,a=(t-i.x)*i.dir;r&&a>=0&&a<=i.range&&(n+=i.dir*320)}return n}_updateChopper(t,e,n){let i=this._computeWindAt(t.x,t.y);if(!t.landed)for(let u of this.geysers)u.active&&Math.abs(t.x-u.x)<u.width*.55&&t.y<=u.y&&t.y>=u.y-u.height&&(t.vy-=u.strength*u.power*e,Math.random()<.28&&this.particles.push(new ai(t.x+(Math.random()-.5)*26,t.y+16,(Math.random()-.5)*30,-90-Math.random()*80,"rgba(240, 250, 255, 0.75)",4+Math.random()*4,.45,-30)));t.stamina<25&&t.isPedaling&&(t.sweatTimer+=e,t.sweatTimer>.25&&(t.sweatTimer=0,this.particles.push(new ai(t.x+t.facing*8,t.y-8,t.facing*35,-35,"#89d4ff",3,.45,250))));let r=t.y,a=t.x;t.updatePhysics(e,n,i);let o=this.level.worldWidth||960,l=Zs*.5,h=An*.5;if(t.x<l+4?(t.x=l+4,t.vx=Math.abs(t.vx)*.35):t.x>o-l-4&&(t.x=o-l-4,t.vx=-Math.abs(t.vx)*.35),t.playerIndex===0)if(o>960){let u=Math.max(0,Math.min(o-960,t.x-960*.42));this.cameraX+=(u-this.cameraX)*Math.min(1,e*6)}else this.cameraX=0;if(t.y<h+8&&(t.y=h+8,t.vy<-160&&t.invulnTimer===0&&this._damageChopper(t,1,"reasonCrash"),t.vy=Math.max(25,Math.abs(t.vy)*.35)),n.action&&t.actionCooldown===0){if(t.carryingStone){let u=new ea(t.x,t.y+16,t.vx*.65+t.facing*75,Math.max(30,t.vy*.3+45),t.playerIndex);this.stones.push(u),t.carryingStone=!1,t.actionCooldown=.35,this.audio?.playStoneDrop()}else for(let u of this.stonePiles)if(Math.abs(t.x-u.x)<46&&Math.abs(t.y+h-u.y)<38){t.carryingStone=!0,t.actionCooldown=.35,this.audio?.playStonePickup(),this.floatingTexts.push(new Ai(t.x,t.y-26,this.t("shoutStone"),"#f3d285"));break}}let c=[...this.level.platforms.map(u=>({...u,isPad:!0})),...(this.level.obstacles||[]).map(u=>({...u,isPad:!1,padId:null}))];for(let u of c){let f=u.isPad&&u.y>=this.waterY-4;this._resolveBoxCollision(t,a,r,u,f)}if(t.y+h>=this.waterY?(t.landed=!1,t.landedPadId=null,t._inWater||(t._inWater=!0,this.audio?.playSplash(!1),this._spawnSplash(t.x,this.waterY,10)),t.waterDipTimer+=e,t.vx*=Math.pow(.2,e),t.vy-=130*e,t.waterDipTimer>.72&&(t.hull=0,t.alive=!1,this.gameOverReason="reasonDrown",this.audio?.playSplash(!0),this._spawnSplash(t.x,this.waterY,22))):(t._inWater=!1,t.waterDipTimer=Math.max(0,t.waterDipTimer-e*2.5)),t.invulnTimer<=0&&t.alive){for(let u of this.enemies)if(!(u.stunTimer>0)){if(u.type==="pterodactyl"){if(Math.hypot(t.x-u.x,t.y-u.y)<32){this._damageChopper(t,1,"reasonCrash"),t.vx=(t.x<u.x?-1:1)*145,t.vy=-105;break}}else if(u.type==="triceratops"&&Math.hypot(t.x-u.x,t.y+8-(u.y-16))<34){this._damageChopper(t,1,"reasonCrash"),t.vx=(t.x<u.x?-1:1)*155,t.vy=-135,t.landed=!1,t.landedPadId=null;break}}}}_resolveBoxCollision(t,e,n,i,r){let a=Zs*.5,o=An*.5,l=t.x-a,h=t.x+a,c=t.y-o,d=t.y+o;if(h<=i.x||l>=i.x+i.w||d<=i.y||c>=i.y+i.h)return;let u=n+o,f=n-o;if(u<=i.y+10&&t.vy>=0&&!r){let g=t.vy;t.y=i.y-o;for(let y of this.passengers)y.state==="waiting"&&y.fromPad===i.padId&&Math.abs(t.x-y.x)<22&&(y.state="swimming",y.y=Math.min(this.waterY,i.y+24),y.x=t.x<i.x+i.w/2?i.x-18:i.x+i.w+18,y.drownTimer=15,y.shoutText=this.t("shoutWater"),y.shoutTimer=3,this.audio?.playSplash(!1),this._spawnSplash(y.x,this.waterY,10));g>Zi?(t.vy=-90,t.skidCompress=1,this._damageChopper(t,2,"reasonCrash")):g>qi?(t.vy=-55,t.skidCompress=1,this._damageChopper(t,1,"reasonCrash")):(!t.landed&&g>30&&(this.audio?.playSoftLand(),this._spawnDust(t.x,i.y,5)),t.vy=0,t.vx=0,t.landed=!0,t.landedPadId=i.padId,t.skidCompress=Math.max(t.skidCompress,Math.min(1,g/qi)));return}if(f>=i.y+i.h-10&&t.vy<=0){t.y=i.y+i.h+o+1,t.vy=Math.max(65,Math.abs(t.vy)*.45),t.invulnTimer<=0&&this._damageChopper(t,1,"reasonCrash");return}e<i.x+i.w*.5?t.x=i.x-a-1:t.x=i.x+i.w+a+1,Math.abs(t.vx)>fh&&t.invulnTimer<=0&&this._damageChopper(t,1,"reasonCrash"),t.vx=-t.vx*.45}_damageChopper(t,e,n){!t.alive||t.invulnTimer>0||(t.hull=Math.max(0,t.hull-e),t.invulnTimer=1.25,this.combo=1,this._spawnSplinters(t.x,t.y,e>1?14:8),t.hull<=0?(t.alive=!1,this.gameOverReason=n||"reasonCrash",this.audio?.playCrash()):this.audio?.playHardHit())}_updateEnemies(t){for(let e of this.enemies){if(e.stunTimer>0){e.stunTimer=Math.max(0,e.stunTimer-t),e.isSneezing=!1,e.isInhaling=!1;continue}if(e.type==="pterodactyl")e.phase+=t*3.2,e.wingPhase+=t*11,e.x+=e.dir*e.speed*t,e.x<=e.minX?(e.x=e.minX,e.dir=1,Math.random()<.35&&this.audio?.playPteroScreech()):e.x>=e.maxX&&(e.x=e.maxX,e.dir=-1,Math.random()<.35&&this.audio?.playPteroScreech()),e.y=e.baseY+Math.sin(e.phase)*e.amp;else if(e.type==="triceratops"){let n=this.choppers.find(i=>i.alive&&i.landed&&i.landedPadId===e.padId);n?(e.agitated||(e.agitated=!0,this.audio?.playTriceraCharge()),e.dir=n.x>=e.x?1:-1,e.x+=e.dir*e.speed*2.05*t):(e.agitated=!1,e.x+=e.dir*e.speed*t,e.x<=e.minX?(e.x=e.minX,e.dir=1):e.x>=e.maxX&&(e.x=e.maxX,e.dir=-1)),e.x=Math.max(e.minX,Math.min(e.maxX,e.x))}else if(e.type==="sneeze"){e.sneezeTimer=(e.sneezeTimer+t)%e.cycle;let n=e.cycle-2.4,i=e.cycle-1.3,r=e.isSneezing;e.isInhaling=e.sneezeTimer>=n&&e.sneezeTimer<i,e.isSneezing=e.sneezeTimer>=i,e.isSneezing&&!r&&this.audio?.playDinoSneeze()}}}_updateStones(t){for(let e of this.stones){if(!e.active)continue;e.update(t);for(let i of this.trees){let r=i.x,a=i.y-48;if(Math.hypot(e.x-r,e.y-a)<34){e.active=!1,i.shakeTimer=.55,this.audio?.playTreeHit(),this._spawnLeaves(r,a,8),i.fruits>0&&(i.fruits-=1,this.fruits.push(new na(r+(Math.random()-.5)*24,a+14)));break}}if(!e.active)continue;for(let i of this.enemies)if(i.type==="sneeze"){if(Math.hypot(e.x-i.x,e.y-i.y)<36&&i.stunTimer<=0){i.stunTimer=6.5,e.active=!1,this.score+=250,this.levelScore+=250,this.audio?.playDinoBonk(),this.floatingTexts.push(new Ai(i.x,i.y-34,"BONK! +250","#ffe57f"));break}}else{let r=i.type==="triceratops"?i.y-16:i.y;if(Math.hypot(e.x-i.x,e.y-r)<34&&i.stunTimer<=0){i.stunTimer=6,i.agitated=!1,e.active=!1,this.score+=250,this.levelScore+=250,this.audio?.playDinoBonk(),this.floatingTexts.push(new Ai(i.x,r-28,"BONK! +250","#ffe57f"));break}}if(!e.active)continue;let n=[...this.level.platforms,...this.level.obstacles||[]];for(let i of n)if(e.x>i.x&&e.x<i.x+i.w&&e.y+e.r>=i.y&&e.y<i.y+i.h){e.active=!1,this._spawnDust(e.x,i.y,4);break}e.active&&e.y>=this.waterY&&(e.active=!1,this.audio?.playSplash(!1),this._spawnSplash(e.x,this.waterY,7))}this.stones=this.stones.filter(e=>e.active&&e.y<630)}_updateFruits(t){for(let e of this.fruits)if(e.active){if(e.life-=t,e.bob+=t*4,e.life<=0){e.active=!1;continue}if(e.landed)e.y>=this.waterY-4&&(e.y=this.waterY-4);else{e.vy+=290*t,e.x+=e.vx*t,e.y+=e.vy*t;for(let n of this.level.platforms)n.y<this.waterY&&e.x>=n.x&&e.x<=n.x+n.w&&e.y+e.r>=n.y&&e.y-e.r<=n.y+12&&e.vy>0&&(e.y=n.y-e.r,e.vy=-e.vy*.35,e.vx*=.5,Math.abs(e.vy)<35&&(e.vy=0,e.vx=0,e.landed=!0));e.y>=this.waterY-4&&(e.y=this.waterY-4,e.vy=0,e.vx*=.85)}for(let n of this.choppers)if(n.alive&&Math.hypot(n.x-e.x,n.y-e.y)<32){e.active=!1,n.stamina=Math.min(hs,n.stamina+gh),this.score+=100,this.levelScore+=100,this.audio?.playFruitEat(),this.floatingTexts.push(new Ai(n.x,n.y-28,"+F\xD4LEGO +100","#a8ff78"));break}}this.fruits=this.fruits.filter(e=>e.active)}_updatePassengers(t){let e=this.level.platforms.filter(i=>i.y<this.waterY-6),n=e.length?e.reduce((i,r)=>r.y<i.y?r:i,e[0]):null;for(let i of this.passengers){if(i.bobPhase+=t*5,i.shoutTimer>0&&(i.shoutTimer=Math.max(0,i.shoutTimer-t)),i.state==="spawning"){i.spawnTimer-=t,i.spawnTimer<=0&&(i.state="waiting",i.shoutText=`${this.t("shoutPad")} ${i.toPad}!`,i.shoutTimer=3.2,this.audio?.playCaveCall());continue}if(i.state==="waiting"){if(i.waitDuration+=t,i.pad&&this.waterY<=i.pad.y+4){i.state="swimming",i.y=this.waterY,i.drownTimer=15,i.panic=!0,i.shoutText=this.t("shoutHelp"),i.shoutTimer=4,this.audio?.playSplash(!1),this._spawnSplash(i.x,this.waterY,10);continue}i.pad&&this.waterY-i.pad.y<60?(i.panic=!0,i.shoutTimer<=0&&(i.shoutText=this.t("shoutWater"),i.shoutTimer=2)):i.shoutTimer<=0&&(i.shoutText=`${i.toPad}!`,i.shoutTimer=2.6);for(let r of this.choppers){if(!r.alive||r.passenger)continue;let a=r.landed&&r.landedPadId===i.fromPad,o=Math.abs(r.x-i.x)<42&&Math.abs(r.y+An*.5-i.y)<18&&Math.abs(r.vy)<45;if(a||o){let l=r.x-i.x;if(Math.abs(l)<28){this._boardPassenger(i,r);break}else i.x+=Math.sign(l)*65*t}}}else if(i.state==="swimming"){if(i.y=this.waterY,i.waterBob+=t*4,i.drownTimer-=t,i.drownTimer<=0){this._triggerGameOver("reasonFlood");return}for(let r of this.choppers){if(!r.alive||r.passenger||r.landed)continue;let a=Math.abs(r.x-i.x),o=i.y-r.y;if(a<36&&o>=12&&o<=76){if(r.rescueRopeLen=o,i.x+=(r.x-i.x)*Math.min(1,t*6),i.drownTimer=Math.min(15,i.drownTimer+t*1.4),o<36){this._boardPassenger(i,r),r.rescueRopeLen=0;break}}else r.rescueRopeLen>0&&(r.rescueRopeLen=Math.max(0,r.rescueRopeLen-t*120))}}else if(i.state==="aboard"){let r=this.choppers.find(h=>h.passenger===i);if(!r||!r.alive){i.state="swimming",i.y=Math.min(this.waterY,i.y),i.drownTimer=14;continue}i.x=r.x-r.facing*6,i.y=r.y+4;let a=this.level.platforms.find(h=>h.padId===i.toPad),o=a&&a.y>=this.waterY-4;r.landed&&(r.landedPadId===i.toPad||o&&n&&r.landedPadId===n.padId)&&this._deliverPassenger(i,r)}else i.state==="exiting"&&(i.deliverTimer-=t,i.x+=(i.exitTargetX-i.x)*Math.min(1,t*4.5),i.deliverTimer<=0&&(i.state="delivered"))}}_boardPassenger(t,e){t.state="aboard",t.panic=!1,t.shoutText=`${t.toPad}!`,t.shoutTimer=2,e.passenger=t,this.audio?.playBoard()}_deliverPassenger(t,e){e.passenger=null,t.state="exiting",t.deliverTimer=.7;let n=this.level.platforms.find(o=>o.padId===e.landedPadId);t.y=n?n.y:e.y+An*.5,t.exitTargetX=n?n.x+28:t.x,t.shoutText=this.t("shoutThanks"),t.shoutTimer=1.4;let i=Math.round(Math.max(0,220-t.waitDuration*5.5)),r=Math.round((t.fare+i)*this.combo);this.score+=r,this.levelScore+=r,this.combo=Math.min(5,this.combo+1),this.comboTimer=24,this.audio?.playDeliver(this.combo-1);let a=this.combo>2?`+${r} (x${this.combo-1})`:`+${r}`;this.floatingTexts.push(new Ai(e.x,e.y-30,a,"#ffe066"))}_completeLevel(){let e=Math.max(0,Math.round((this.waterY-this.level.maxWaterY)*.8))*4,i=this.choppers.reduce((d,u)=>d+(u.alive?u.hull:0),0)*200;this.score+=e+i,this.levelScore+=e+i;let r=this.choppers.reduce((d,u)=>d+u.hull,0)/(this.choppers.length*Ji),a=1;r>=.66&&this.getFloodRatio()<.88&&(a=2),r>=.99&&this.getFloodRatio()<.75&&(a=3);let o=this.level.id,l=this.progress.stars[o]||0;a>l&&(this.progress.stars[o]=a);let h=this.progress.bestScores[o]||0;this.levelScore>h&&(this.progress.bestScores[o]=this.levelScore),this.score>this.progress.highScore&&(this.progress.highScore=this.score);let c=Cn[this.currentLevelIndex+1]||null;c&&this.unlockLevel(c.id),this._saveProgress(),this.lastStats={rescuesScore:this.levelScore-e-i,timeBonus:e,hullBonus:i,totalLevelScore:this.levelScore,stars:a,nextPassword:c?c.password:""},this.audio?.playVictory(),this.currentLevelIndex+1>=Cn.length?this._setState("campaign_victory"):this._setState("level_complete")}_triggerGameOver(t){this.gameOverReason=t,this.score>this.progress.highScore&&(this.progress.highScore=this.score,this._saveProgress()),this.audio?.playGameOver(),this._setState("game_over")}_updateParticles(t){for(let e of this.particles)e.life-=t,e.vy+=e.gravity*t,e.x+=e.vx*t,e.y+=e.vy*t;this.particles=this.particles.filter(e=>e.life>0);for(let e of this.floatingTexts)e.life-=t,e.y-=28*t;this.floatingTexts=this.floatingTexts.filter(e=>e.life>0)}_spawnSplash(t,e,n){for(let i=0;i<n;i++)this.particles.push(new ai(t+(Math.random()-.5)*20,e,(Math.random()-.5)*140,-60-Math.random()*140,"#d8fbff",3+Math.random()*3,.45+Math.random()*.25,340))}_spawnDust(t,e,n){for(let i=0;i<n;i++)this.particles.push(new ai(t+(Math.random()-.5)*24,e-2,(Math.random()-.5)*80,-20-Math.random()*35,"rgba(220, 195, 155, 0.75)",3+Math.random()*3,.35+Math.random()*.2,20))}_spawnSplinters(t,e,n){for(let i=0;i<n;i++)this.particles.push(new ai(t,e,(Math.random()-.5)*220,-90-Math.random()*140,i%2===0?"#c9893a":"#6f9d3a",3+Math.random()*4,.65+Math.random()*.35,380))}_spawnLeaves(t,e,n){for(let i=0;i<n;i++)this.particles.push(new ai(t+(Math.random()-.5)*32,e,(Math.random()-.5)*90,-20-Math.random()*60,"#59a335",4+Math.random()*3,.7+Math.random()*.4,120))}};var bh=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],fs={" ":["00","00","00","00","00","00","00"],0:["0000","0110","1001","1001","1001","0110","0000"],1:["0000","0100","1100","0100","0100","1110","0000"],2:["0000","1110","0001","0110","1000","1111","0000"],3:["0000","1110","0001","0110","0001","1110","0000"],4:["0000","1010","1010","1111","0010","0010","0000"],5:["0000","1111","1000","1110","0001","1110","0000"],6:["0000","0111","1000","1110","1001","0110","0000"],7:["0000","1111","0001","0010","0100","0100","0000"],8:["0000","0110","1001","0110","1001","0110","0000"],9:["0000","0110","1001","0111","0001","1110","0000"],A:["0000","0110","1001","1111","1001","1001","0000"],B:["0000","1110","1001","1110","1001","1110","0000"],C:["0000","0111","1000","1000","1000","0111","0000"],D:["0000","1110","1001","1001","1001","1110","0000"],E:["0000","1111","1000","1110","1000","1111","0000"],F:["0000","1111","1000","1110","1000","1000","0000"],G:["0000","0111","1000","1011","1001","0110","0000"],H:["0000","1001","1001","1111","1001","1001","0000"],I:["000","111","010","010","010","111","000"],J:["0000","0001","0001","0001","1001","0110","0000"],K:["0000","1001","1010","1100","1010","1001","0000"],L:["0000","1000","1000","1000","1000","1111","0000"],M:["00000","10001","11011","10101","10001","10001","00000"],N:["0000","1001","1101","1011","1001","1001","0000"],O:["0000","0110","1001","1001","1001","0110","0000"],P:["0000","1110","1001","1110","1000","1000","0000"],Q:["0000","0110","1001","1001","1011","0111","0000"],R:["0000","1110","1001","1110","1010","1001","0000"],S:["0000","0111","1000","0110","0001","1110","0000"],T:["00000","11111","00100","00100","00100","00100","00000"],U:["0000","1001","1001","1001","1001","0110","0000"],V:["0000","1001","1001","1001","0110","0110","0000"],W:["00000","10001","10001","10101","11011","10001","00000"],X:["0000","1001","0110","0110","0110","1001","0000"],Y:["00000","10001","01010","00100","00100","00100","00000"],Z:["0000","1111","0010","0100","1000","1111","0000"],\u00C1:["0010","0110","1001","1111","1001","1001","0000"],\u00C0:["0100","0110","1001","1111","1001","1001","0000"],\u00C2:["0110","1001","1111","1001","1001","1001","0000"],\u00C3:["1101","0110","1001","1111","1001","1001","0000"],\u00C9:["0010","1111","1000","1110","1000","1111","0000"],\u00CA:["0110","1111","1000","1110","1000","1111","0000"],\u00CD:["010","111","010","010","010","111","000"],\u00D3:["0010","0110","1001","1001","1001","0110","0000"],\u00D4:["0110","1001","1001","1001","1001","0110","0000"],\u00D5:["1101","0110","1001","1001","1001","0110","0000"],\u00DA:["0010","1001","1001","1001","1001","0110","0000"],\u00C7:["0000","0111","1000","1000","1000","0111","0010"],"!":["00","10","10","10","00","10","00"],"+":["000","000","010","111","010","000","000"],"-":["000","000","000","111","000","000","000"],"/":["000","001","001","010","100","100","000"],":":["00","00","10","00","10","00","00"],".":["00","00","00","00","00","10","00"],"?":["0000","0110","1001","0010","0000","0010","0000"],"(":["00","01","10","10","10","01","00"],")":["00","10","01","01","01","10","00"]};function Sl(s){let t=String(s||"").toUpperCase(),e=0;for(let n=0;n<t.length;n++){let i=fs[t[n]]||fs[" "];e+=i[0].length+(n<t.length-1?1:0)}return e}function js(s,t,e,n,i,r=null,a="center"){let o=String(t||"").toUpperCase(),l=Sl(o),h=Math.round(e);a==="center"?h=Math.round(e-l*.5):a==="right"&&(h=Math.round(e-l));let c=Math.round(n-3);if(r){s.fillStyle=r;let d=h;for(let u=0;u<o.length;u++){let f=fs[o[u]]||fs[" "];for(let g=0;g<f.length;g++)for(let y=0;y<f[g].length;y++)f[g][y]==="1"&&(s.fillRect(d+y-1,c+g,3,1),s.fillRect(d+y,c+g-1,1,3));d+=f[0].length+1}}s.fillStyle=i;for(let d=0;d<o.length;d++){let u=fs[o[d]]||fs[" "];for(let f=0;f<u.length;f++)for(let g=0;g<u[f].length;g++)u[f][g]==="1"&&s.fillRect(h+g,c+f,1,1);h+=u[0].length+1}}var Yd={chopperFrame0:["..............kkk...............",".............kBBBk..............","............kkdddkk.............","...........kbBkkkBbk............","....kk....kBk.khhk..kBk.........","...krrk...kb.krrrrk..kBk........","..krBrrk.kb.krhswsk...kBk.......","..kGGrBkkkBkkhssssSk...kBk......","...kggbbbbbbbbhhssSkk..kdk......","...kBBBBbkkkkdbBbbBkkk.kdk......","..kkbbddk....kbBBbbbBkkBBk......","....kkk......kbbkBBkbbbBbk......",".............kdkssksdkkdk.......",".............kbBBBBbk.kdk.......","............kBkkddkkBkkdk.......","...........kdk......kdk..kk.....","..........kdk........kdkkBBk....","........kkBBBBBBBBBBBBBBBBk.....","........kkkkkkkkkkkkkkkkkk......","................................"],chopperFrame1:["..............kkk...............",".............kBBBk..............","............kkdddkk.............","...........kbBkkkBbk............","....kk....kBk.khhk..kBk.........","...krrk...kb.krrrrk..kBk........","..krBrrk.kb.krhswsk...kBk.......","..kGGrBkkkBkkhssssSk...kBk......","...kggbbbbbbbbhhssSkk..kdk......","...kBBBBbkkkkdBBbbbBkk.kdk......","..kkbbddk....kbBbbBbbkkBBk......","....kkk......kdkbBBkbbBBbk......",".............ksskdksdkkdk.......",".............kbBBBBbk.kdk.......","............kBkkddkkBkkdk.......","...........kdk......kdk..kk.....","..........kdk........kdkkBBk....","........kkBBBBBBBBBBBBBBBBk.....","........kkkkkkkkkkkkkkkkkk......","................................"],passengerNormal0:["....kkkk....","...khhhhk...","..khhssssk..","..khsSskSk..","...kssssk...","..kkTTTTkk..",".kttTkkTttk.",".ksttTTttsk.","..kkttttkk..","...ktTttk...","...kttttk...","...ksSSsk...","...ks..sk...","...kS..Sk...","..kkS..Skk..","..kkk..kkk..","............"],passengerNormal1:[".........kk.","....kkkkksk.","...khhhhssk.","..khhssssk..","..khsSskSk..","...kssssk...","..kkTTTTkk..",".ksttTtkk...","..kttttkk...","...ktTttk...","...kttttk...","...ksSSsk...","...ks..sk...","...kS..Sk...","..kkS..Skk..","..kkk..kkk..","............"],passengerElder0:["....kkkk....","...kwwwwk...","..kwwssssk..","..kwsSskSk..","...kwwwwk...","..kkwwwwkk..",".kttTwwTttk.","kctttwwttsk.","kc.kttttkk..","kc.ktTttk...","kc.kttttk...","kc.ksSSsk...","kc.ks..sk...","kc.kS..Sk...","kckkS..Skk..","kckkk..kkk..","............"],passengerElder1:[".........kk.","....kkkkksk.","...kwwwwssk.","..kwwssssk..","..kwsSskSk..","...kwwwwk...","..kkwwwwkk..","kctttwwtk...","kc.kwwwwk...","kc.ktTttk...","kc.kttttk...","kc.ksSSsk...","kc.ks..sk...","kc.kS..Sk...","kckkS..Skk..","kckkk..kkk..","............"],passengerHeavy0:["...kkkkkk...","..khhhhhhk..",".khhssssssk.",".khsSsksSsk.","..kssssssk..",".kkTTTTTTkk.","kTTTccccTTTk","ksttTTTTttsk","kttttttttttk",".kttttttttk.",".kttTccTttk.","..kssSSssk..","..kss..ssk..","..kSS..SSk..",".kkSS..SSkk.",".kkkk..kkkk.","............"],passengerHeavy1:["..........kk","...kkkkkkssk","..khhhhhhssk",".khhssssssk.",".khsSsksSsk.","..kssssssk..",".kkTTTTTTkk.","kTTTccccTTk.","ksttTTTTttk.",".kttttttttk.",".kttTccTttk.","..kssSSssk..","..kss..ssk..","..kSS..SSk..",".kkSS..SSkk.",".kkkk..kkkk.","............"],passengerKid0:["............","............","....kkkk....","...khhhhk...","..khhssssk..","..khsSskSk..","...kssssk...","...kTTTTk...","..kstTTtsk..","..kttttttk..","...kttttk...","...ks..sk...","...ks..sk...","..kkS..Skk..","..kkk..kkk..","............","............"],passengerKid1:["............",".........kk.","....kkkkksk.","...khhhhssk.","..khhssssk..","..khsSskSk..","...kssssk...","...kTTTTk...","..kstTTtk...","...kttttk...","...kttttk...","...ks..sk...","...ks..sk...","..kkS..Skk..","..kkk..kkk..","............","............"],ptero0:["......kkk...............",".....kPPPk..............","....kPPPPpk.............","....kPPPppk..kkk........",".....kPpppk.kpppk.......","......kpppkkmmpwk.kkk...",".....kmmmmmmmmmmmkYYyk..","..kkkmmmmmmmmmmmmYYYYYk.",".kmmmmmkkkkmmmmmkkkkkk..","..kkkk.....kkkk.........","........................","........................","........................","........................","........................"],ptero1:["........................","........................",".............kkk........","............kpppk.......",".....kkkkkkkmmpwk.kkk...","..kkkPPPPppmmmmmmkYYyk..",".kmmPPPPppmmmmmmmYYYYYk.","..kkkkkppmmmmmmmkkkkkk..","......kkkk.kkkk.........","........................","........................","........................","........................","........................","........................"],ptero2:["........................","........................",".............kkk........","............kpppk.......","...........kmmpwk.kkk...","..kkkkkkkkkmmmmmmkYYyk..",".kmmmmmmmmmmmmmmmYYYYYk.","..kkkkkpppmmmmmmkkkkkk..",".....kPPppk.kkkk........","....kPPPppk.............","....kPPppk..............",".....kPpk...............","......kk................","........................","........................"],tricera0:["................kkkk........","...............kffffk.......","......kkkkkkk.kfGGGGfk...kk.","....kkGGGGGGGkfGGGGGGk..kwwk","..kkGGGGgggggkfGGggGGkkkwwk.",".kGGGGgggggggkkggggggkkwk...","kGGGgggggddddkfggwkggGGk....","kggddddddddddkffgggggggkkkk.","kddggggddddddkffgggggggwwkwk","kddggggggggggkffggggggggkkk.",".kkddddddggggggddddddkkk....","..kdddsk.kdddddk.kdddk......","..kdddk...kdddk...kdddk.....","..kddwk...kddwk...kddwk.....","..kkkkk...kkkkk...kkkkk.....","............................","............................"],tricera1:["................kkkk........","...............kffffk.......","......kkkkkkk.kfGGGGfk...kk.","....kkGGGGGGGkfGGGGGGk..kwwk","..kkGGGGgggggkfGGggGGkkkwwk.",".kGGGGgggggggkkggggggkkwk...","kGGGgggggddddkfggwkggGGk....","kggddddddddddkffgggggggkkkk.","kddggggddddddkffgggggggwwkwk","kddggggggggggkffggggggggkkk.",".kkddddddggggggddddddkkk....","...kdddk..kdddsk..kdddk.....","...kdddk...kdddk...kdddk....","...kddwk...kddwk...kddwk....","...kkkkk...kkkkk...kkkkk....","............................","............................"],sneezeIdle:["....kkkkkk........","..kkGGGGGGkk......",".kGGggggggggk.....","kGGggggwkggggk....","kGgggggkkgggggk...","kggggggggggggggk..","kggggdddgggggggk..","kgggddddrrrrrrrrk.","kgggdddrrrrrrrrrk.","kggggddrrrrrrrrk..",".kggggggggggggk...",".kdddggggggdddk...","..kkddddddddkk....","....kkkkkkkk......","..................",".................."],sneezeInhale:["...kkkkkkkk.......",".kkGGGGGGGGkk.....","kGGGgggggggggk....","kGGggggwkgggggk...","kGgggggkkggggggk..","kgggggggggrrrrrk..","kggggdddgrrrrrrrk.","kgggddddrrrrrrrrk.","kgggddddrrrrrrrrk.","kggggddgrrrrrrrk..","kgggggggggrrrrrk..",".kdddgggggggggk...",".kkdddddddddkk....","...kkkkkkkkk......","..................",".................."],sneezeBlast:["....kkkkkk........","..kkGGGGGGkk......",".kGGggggggggk.....","kGGggggwkggggk....","kGgggggkkgggggk...","kggggggggggggggk..","kggggdddggggwwwwk.","kgggddddrrrrrrrrk.","kgggdddrrrrrrrrrk.","kggggddgggggwwwwk.",".kggggggggggggk...",".kdddggggggdddk...","..kkddddddddkk....","....kkkkkkkk......","..................",".................."],treeCrown:["........kkkkkkkkkk........","......kkGGGGGGGGGGkk......","....kkGGGGGGggggGGGGkk....","...kGGGGggggggggggGGGGk...","..kGGGggggggggggggggGGGk..",".kGGgggggGGGGggggggggggGk.",".kGgggggGGGGGGggggggggggk.","kGGggggggggggggggGGGGggggk","kGggggddddggggggggGGGGgggk","kggggddddddggggggggggggggk","kgggddddddddgggggddddggggk",".kggddddddddddddddddddggk.",".kddddddddddddddddddddddk.","..kkddddddddddddddddddkk..","....kkkkddddddddddkkkk....","........kkkkkkkkkk........","..........................",".........................."],fruit:["...kgg.","..kggk.",".kwoork","koooork","kooorrk",".krrrk.","..kkk.."],stone:["..kkk..",".kllmk.","klmmmdk","kmmdddk",".kdddk.","..kkk.."],stonePile:[".....kkkk.......","....kllmmk......","....kmmddk......",".kkkkkdddkkkkk..","kllmmkddkllmmmk.","kmmdddkkmmddddk.","kdddddkdddddkkk.",".kkkkk.kkkkk....","................"],torch0:["...y...","..yoy..","..ror..",".kror..","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."],torch1:["..y....","...oy..","..ror..","..rork.","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."],torch2:["....y..","..yo...",".yror..","..rokk.","..kkk..","..kbk..","..kdk..","..kbk..","..kdk..","..kbk..","..kkk.."]},vl=new Map;function Sn(s,t,e=!1){let n=Yd[s];if(!n||typeof document>"u")return null;let i=Object.keys(t).sort().map(c=>`${c}:${t[c]}`).join("|"),r=`${s}|${e?1:0}|${i}`;if(vl.has(r))return vl.get(r);let a=n.length,o=n[0].length,l=document.createElement("canvas");l.width=o,l.height=a;let h=l.getContext("2d");h.imageSmoothingEnabled=!1;for(let c=0;c<a;c++){let d=n[c];for(let u=0;u<o;u++){let f=d[u];if(f===".")continue;let g=t[f];if(!g)continue;h.fillStyle=g;let y=e?o-1-u:u;h.fillRect(y,c,1,1)}}return vl.set(r,l),l}var pn={chopper0:{k:"#1e110a",b:"#c47f35",B:"#f0bb65",d:"#73431a",s:"#ebbd94",S:"#c48a5f",h:"#3b2012",r:"#e64227",g:"#4f8f33",G:"#88cf53",w:"#f6e8c8"},chopper1:{k:"#1e110a",b:"#398ec4",B:"#72c4f5",d:"#1e5378",s:"#ebbd94",S:"#c48a5f",h:"#3b2012",r:"#2ecc71",g:"#4f8f33",G:"#88cf53",w:"#f6e8c8"},normal:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#3d2415",t:"#d86c1e",T:"#f59b42",c:"#8a5226",w:"#f6eedc"},elder:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#d6d0c4",t:"#7f6343",T:"#b39069",c:"#8c5b2e",w:"#f5f1e6"},heavy:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#2a1810",t:"#a82b1e",T:"#e34b39",c:"#f0c965",w:"#f6eedc"},kid:{k:"#1e110a",s:"#ebbd94",S:"#c48a5f",h:"#5a3319",t:"#239452",T:"#4cd480",c:"#8a5226",w:"#f6eedc"},ptero:{k:"#1e110a",p:"#7d4368",P:"#b56b96",m:"#9e5882",y:"#d98f32",Y:"#ffd066",w:"#ffffff"},triceraCalm:{k:"#1e110a",g:"#5d8a49",G:"#8ec26d",d:"#3f6130",f:"#37542a",w:"#f5eedc",s:"#4f753d"},triceraAngry:{k:"#1e110a",g:"#c94c2c",G:"#f07b51",d:"#872814",f:"#6b1c0b",w:"#fff3cc",s:"#a6351a"},sneeze:{k:"#1e110a",g:"#6f9442",G:"#9ec95f",d:"#476326",r:"#e67367",w:"#ffffff"},fruit:{k:"#1e110a",r:"#d9411e",o:"#ff7833",w:"#fff3c4",g:"#59b336"},stone:{k:"#1e110a",d:"#595650",m:"#858178",l:"#b8b3a8"},torch:{k:"#1e110a",b:"#9e632b",d:"#593414",r:"#e64a19",o:"#ffa726",y:"#fff59d"}};function oi(s,t){let e=s.replace("#",""),n=parseInt(e,16),i=Math.max(0,Math.min(255,Math.round((n>>16&255)*t))),r=Math.max(0,Math.min(255,Math.round((n>>8&255)*t))),a=Math.max(0,Math.min(255,Math.round((n&255)*t)));return`rgb(${i},${r},${a})`}var aa=class{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.animTime=0,this.backdropCache=new Map,this.resize()}resize(){this.canvas&&(this.canvas.width=480,this.canvas.height=300,this.ctx.imageSmoothingEnabled=!1)}_px(t){return Math.round(t*.5)}_getBackdropCanvas(t,e){let n=`${e.id}_${t}`;if(this.backdropCache.has(n))return this.backdropCache.get(n);let i=si[t]||si.dawn,r=document.createElement("canvas");r.width=480,r.height=300;let a=r.getContext("2d");a.imageSmoothingEnabled=!1;let o=165;for(let p=0;p<300;p++){let m=p<o?i.skyTop:i.skyMid,_=p<o?i.skyMid:i.skyBot,w=p<o?p/o:(p-o)/(300-o),S=bh[p&3];for(let E=0;E<480;E++){let T=(S[E&3]+.5)/16;a.fillStyle=w>T?_:m,a.fillRect(E,p,1,1)}}if(t==="storm"||t==="deluge"||t==="cavern"||t==="grotto")for(let p=0;p<32;p++){let m=(p*73+19)%456+12,_=(p*41+9)%105;a.fillStyle=p%3===0?"#fff5cc":"rgba(255,255,255,0.6)",a.fillRect(m,_,1,1)}let l=380,h=52;for(let p=-34;p<=34;p++)for(let m=-34;m<=34;m++){let _=m*m+p*p,w=l+m,S=h+p;_<=256||_<=625&&(w+S&1)===0?(a.fillStyle=i.sunColor,a.fillRect(w,S,1,1)):_<=1156&&(w&1)===0&&(S&1)===0&&(a.fillStyle=i.sunGlow,a.fillRect(w,S,1,1))}let c=t==="volcano"?[{x0:0,y0:170,px:68,py:112,x1:145,y1:168},{x0:120,y0:168,px:215,py:98,x1:300,y1:165},{x0:265,y0:165,px:345,py:74,x1:480,y1:156,volcano:!0}]:[{x0:0,y0:170,px:68,py:112,x1:145,y1:168},{x0:120,y0:168,px:215,py:98,x1:318,y1:162},{x0:280,y0:162,px:392,py:105,x1:480,y1:152}],d=i.mountFar,u=oi(i.mountFar,.78);for(let p of c){for(let m=p.x0;m<=p.x1;m++){let _;if(p.volcano&&Math.abs(m-p.px)<=14)_=p.py+2;else if(m<=p.px){let w=(m-p.x0)/Math.max(1,p.px-p.x0);_=Math.round(p.y0+(p.py-p.y0)*w)}else{let w=(m-p.px)/Math.max(1,p.x1-p.px);_=Math.round(p.py+(p.y1-p.py)*w)}a.fillStyle=m<=p.px?d:u,a.fillRect(m,_,1,300-_),a.fillStyle="#3b2419",a.fillRect(m,_,1,1)}p.volcano&&(a.fillStyle="#ff6d2e",a.fillRect(p.px-12,p.py+1,24,3),a.fillStyle="#ffe066",a.fillRect(p.px-7,p.py+1,14,2))}let f=oi(i.mountMid,.85),g=[[0,210],[85,180],[175,224],[275,188],[375,218],[480,178]];for(let p=0;p<g.length-1;p++){let[m,_]=g[p],[w,S]=g[p+1],E=S<_;for(let T=m;T<w;T++){let x=(T-m)/(w-m),b=Math.round(_+(S-_)*x);a.fillStyle=E?i.mountMid:f,a.fillRect(T,b,1,300-b),a.fillStyle=oi(i.mountMid,.65),a.fillRect(T,b,1,1)}}let y=oi(i.cliffBg,.72);for(let p=0;p<300;p++){let m=9+(p*7+(p>>3)*3)%4,_=9+(p*5+(p>>2)*3)%4;a.fillStyle=i.cliffBg,a.fillRect(0,p,m,1),a.fillRect(480-_,p,_,1),a.fillStyle=y,a.fillRect(m-1,p,1,1),a.fillRect(480-_,p,1,1),p%28===0&&(a.fillStyle=i.rockTop,a.fillRect(0,p,m+1,2),a.fillRect(480-_-1,p,_+1,2))}return this.backdropCache.set(n,r),r}render(t,e=.016){this.animTime+=e;let n=this.ctx;n.imageSmoothingEnabled=!1;let i=t.level,r=i.biome||"dawn",a=si[r]||si.dawn;n.save(),n.drawImage(this._getBackdropCanvas(r,i),0,0),this._drawClouds(n,i),this._drawWaterfall(n,r,t.waterY),this._drawGeysers(n,t.geysers),this._drawObstacles(n,i.obstacles||[],a),this._drawPlatforms(n,i.platforms,a,t),this._drawStonePiles(n,t.stonePiles),this._drawTrees(n,t.trees,a),this._drawFruits(n,t.fruits),this._drawEnemies(n,t.enemies),this._drawPassengers(n,t.passengers,t),this._drawStones(n,t.stones),this._drawChoppers(n,t.choppers,i.platforms),this._drawWater(n,t.waterY,a,t),this._drawParticles(n,t.particles,t.floatingTexts),this._drawWeather(n,t),this._drawFloodIndicator(n,t),n.restore()}_drawClouds(t,e){for(let n=0;n<4;n++){let i=Math.round((n*135+this.animTime*(5+n*1.5))%570-45),r=26+n%2*18;t.fillStyle="rgba(255,250,235,0.45)",t.fillRect(i-18,r,36,6),t.fillRect(i-12,r-3,24,3),t.fillRect(i-6,r-5,11,2),t.fillStyle="rgba(220,210,195,0.35)",t.fillRect(i-16,r+5,32,2)}if(e.biome==="volcano")for(let n=0;n<4;n++){let i=(this.animTime*.4+n*.25)%1,r=Math.round(345-i*20),a=Math.round(68-i*44),o=Math.round(6+i*10);t.fillStyle=`rgba(95,78,72,${(1-i)*.55})`,t.fillRect(r-(o>>1),a-(o>>1),o,o)}}_drawWaterfall(t,e,n){if(e!=="dawn"&&e!=="jungle"&&e!=="grotto"&&e!=="tropical"&&e!=="deluge")return;let i=e==="grotto"?112:318,r=186,a=Math.min(300,this._px(n)+2);if(a<=r)return;t.fillStyle="rgba(72, 188, 204, 0.55)",t.fillRect(i,r,10,a-r),t.fillStyle="rgba(218, 250, 255, 0.72)";let o=Math.floor(this.animTime*28)%8;for(let h=r+o;h<a-2;h+=8)t.fillRect(i+2,h,2,4),t.fillRect(i+6,h+3,2,3);let l=Math.floor(this.animTime*8)%2;t.fillStyle="#e8ffff",t.fillRect(i-2-l,a-3,14+l*2,2)}_drawGeysers(t,e){for(let n of e){let i=this._px(n.x),r=this._px(n.y);if(t.fillStyle="#242927",t.fillRect(i-12,r-4,24,4),t.fillStyle="#5c6662",t.fillRect(i-10,r-5,20,2),n.active&&n.power>.05){let a=Math.round(n.height*.5*n.power),o=r-a,l=Math.max(4,Math.round(n.width*.2));for(let h=o;h<r;h+=3){let c=(h-o)/Math.max(1,a),d=Math.round(l*(1.5-c*.7));t.fillStyle=h%6===0?"rgba(245,252,255,0.7)":"rgba(195,235,245,0.45)",t.fillRect(i-d,h,d*2,2)}for(let h=0;h<4;h++){let c=(this.animTime*1.9+h*.25)%1,d=Math.round(r-c*a),u=i+Math.round(Math.sin(this.animTime*6+h)*5);t.fillStyle="rgba(255,255,255,0.65)",t.fillRect(u-3,d-2,6,4)}}}}_drawObstacles(t,e,n){let i=oi(n.rockFace,1.25);for(let r of e){let a=this._px(r.x),o=this._px(r.y),l=Math.max(8,this._px(r.w)),h=Math.max(8,this._px(r.h));t.fillStyle="#1e110a",t.fillRect(a,o,l,h),t.fillStyle=n.rockDeep,t.fillRect(a+1,o+1,l-2,h-2),t.fillStyle=n.rockFace,t.fillRect(a+2,o+2,l-4,Math.max(2,h-6)),t.fillStyle=i,t.fillRect(a+2,o+2,l-4,2),t.fillStyle=n.rockDeep;for(let u=a+6;u<a+l-6;u+=11)t.fillRect(u,o+5,1,4),t.fillRect(u+1,o+8,2,1);let c=Math.max(2,Math.floor(l/10)),d=l/c;for(let u=0;u<c;u++){let f=Math.round(a+u*d+d*.5);t.fillStyle="#1e110a",t.fillRect(f-3,o+h,6,2),t.fillRect(f-2,o+h+2,4,2),t.fillRect(f-1,o+h+4,2,2),t.fillStyle=n.rockDeep,t.fillRect(f-2,o+h,4,2),t.fillRect(f-1,o+h+2,2,2)}}}_drawPlatforms(t,e,n,i){let r=new Set(i.choppers.filter(c=>c.alive&&c.passenger).map(c=>c.passenger.toPad)),a=oi(n.rockFace,1.22),o=oi(n.rockTop,1.28),l=`torch${Math.floor(this.animTime*9)%3}`,h=Sn(l,pn.torch);for(let c of e){let d=this._px(c.x),u=this._px(c.y),f=this._px(c.w),g=this._px(c.h);t.fillStyle="#1e110a",t.fillRect(d,u,f,g-2),t.fillRect(d+2,u+g-2,f-4,2),t.fillRect(d+5,u+g,f-10,1),t.fillStyle=n.rockDeep,t.fillRect(d+1,u+1,f-2,g-3),t.fillRect(d+3,u+g-2,f-6,1),t.fillStyle=n.rockFace,t.fillRect(d+2,u+2,f-4,Math.max(4,g-6)),t.fillStyle=a;for(let w=d+5;w<d+f-8;w+=13)t.fillRect(w,u+6,4,1);t.fillStyle=n.rockDeep;for(let w=d+9;w<d+f-6;w+=15)t.fillRect(w,u+9,3,2);t.fillStyle=n.rockTop,t.fillRect(d,u,f,3),t.fillStyle=o,t.fillRect(d+1,u,f-2,1);for(let w=d+2;w<d+f-3;w+=5)t.fillStyle=n.rockTop,t.fillRect(w,u+3,2,w%2+1),w%25===0&&(t.fillStyle=n.foliage,t.fillRect(w,u+4,1,6));let y=d+24,p=f-31;t.fillStyle="#5c3416",t.fillRect(y,u-1,p,3);for(let w=y+1;w<y+p-2;w+=6)t.fillStyle="#d99a52",t.fillRect(w,u-1,5,1),t.fillStyle="#9e622b",t.fillRect(w,u,5,1);if(c.hasCave){let w=d+6;t.fillStyle="#1e110a",t.fillRect(w+3,u-18,12,1),t.fillRect(w+1,u-17,16,2),t.fillRect(w-1,u-15,20,15),t.fillStyle=n.rockFace,t.fillRect(w+3,u-17,12,2),t.fillRect(w+1,u-15,16,15),t.fillStyle=a,t.fillRect(w+4,u-17,4,1),t.fillRect(w+10,u-17,4,1),t.fillStyle="#120a06",t.fillRect(w+4,u-14,10,14),t.fillRect(w+3,u-11,12,11);let S=w+21,E=u-11;for(let T=-6;T<=3;T++)for(let x=-5;x<=5;x++)x*x+T*T<=28&&(S+x+E+T&1)===0&&(t.fillStyle="rgba(255, 175, 55, 0.36)",t.fillRect(S+x,E+2+T,1,1));h&&t.drawImage(h,S-3,E)}let m=d+f-11,_=u-13;if(t.fillStyle="#1e110a",t.fillRect(m-6,_,12,13),t.fillStyle="#7b7467",t.fillRect(m-5,_+1,10,11),t.fillStyle="#a1998a",t.fillRect(m-5,_+1,10,1),t.fillRect(m-5,_+1,1,11),js(t,String(c.padId),m,_+6,r.has(c.padId)?"#ffe066":"#f7eed8","#1e110a"),r.has(c.padId)){let w=Math.round(Math.sin(this.animTime*6)*2.5),S=d+Math.round(f*.55),E=u-22+w;t.fillStyle="#1e110a",t.fillRect(S-2,E-6,4,6),t.fillRect(S-5,E,10,2),t.fillRect(S-3,E+2,6,2),t.fillRect(S-1,E+4,2,2),t.fillStyle="#ffd54f",t.fillRect(S-1,E-5,2,6),t.fillRect(S-4,E+1,8,1),t.fillRect(S-2,E+2,4,1),t.fillRect(S-1,E+3,2,1)}}}_drawStonePiles(t,e){let n=Sn("stonePile",pn.stone);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-8,this._px(i.y)-8)}_drawTrees(t,e,n){let i={k:"#1e110a",d:oi(n.foliage,.72),g:n.foliage,G:oi(n.foliage,1.32)},r=Sn("treeCrown",i),a=Sn("fruit",pn.fruit),o=[{dx:-6,dy:-21},{dx:5,dy:-20},{dx:-1,dy:-25}];for(let l of e){let h=this._px(l.x),c=this._px(l.y),d=l.shakeTimer>0?Math.round(Math.sin(this.animTime*55)*2):0,u=Math.round(Math.sin(this.animTime*2+l.x*.01))+d;if(t.fillStyle="#1e110a",t.fillRect(h-3,c-23,6,23),t.fillStyle="#6e4222",t.fillRect(h-2,c-23,4,23),t.fillStyle="#9c6236",t.fillRect(h-1,c-22,1,21),r&&t.drawImage(r,h-13+u,c-34),a)for(let f=0;f<l.fruits;f++){let g=o[f%3];t.drawImage(a,h+u+g.dx-3,c+g.dy-3)}}}_drawFruits(t,e){let n=Sn("fruit",pn.fruit);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-3,this._px(i.y)-3)}_drawStones(t,e){let n=Sn("stone",pn.stone);if(n)for(let i of e)t.drawImage(n,this._px(i.x)-3,this._px(i.y)-3)}_drawEnemies(t,e){let n=["ptero0","ptero1","ptero2","ptero1"];for(let i of e){let r=this._px(i.x),a=this._px(i.y);if(i.type==="pterodactyl"){let o=i.stunTimer>0?1:Math.floor(i.wingPhase*.45)%4,l=Sn(n[o],pn.ptero,i.dir<0);l&&t.drawImage(l,r-12,a-7)}else if(i.type==="triceratops"){let o=i.stunTimer>0||Math.floor(this.animTime*(i.agitated?10:5))%2===0?"tricera0":"tricera1",l=i.agitated?pn.triceraAngry:pn.triceraCalm,h=Sn(o,l,i.dir<0);h&&t.drawImage(h,r-14,a-15),i.agitated&&i.stunTimer<=0&&js(t,"!",r,a-20,"#ff4d40","#1e110a")}else if(i.type==="sneeze"){let o=i.isSneezing&&i.stunTimer<=0?"sneezeBlast":i.isInhaling?"sneezeInhale":"sneezeIdle",l=Sn(o,pn.sneeze,i.dir<0);if(l&&t.drawImage(l,r-9,a-8),i.isSneezing&&i.stunTimer<=0){let h=this._px(i.range);for(let c=-1;c<=1;c++){let d=Math.round((this.animTime*210+(c+1)*30)%h),u=i.dir>0?r+10+d:r-22-d;t.fillStyle="#e8fbff",t.fillRect(u,a+c*7,14,2),t.fillStyle="rgba(200,242,255,0.65)",t.fillRect(u+3,a+c*7+2,8,1)}}}if(i.stunTimer>0){let o=i.type==="triceratops"?a-19:a-11;for(let l=0;l<3;l++){let h=this.animTime*6+l*Math.PI*2/3,c=r+Math.round(Math.cos(h)*8),d=o+Math.round(Math.sin(h)*3);t.fillStyle="#ffe14d",t.fillRect(c-1,d-1,2,2)}}}}_drawPassengers(t,e,n){for(let i of e){if(i.state==="spawning"||i.state==="delivered"||i.state==="aboard")continue;let r=i.state==="swimming"?Math.round(Math.sin(i.waterBob)*1.5):0,a=this._px(i.x),o=this._px(i.y)+r,l=i.type==="elder"?"passengerElder":i.type==="heavy"?"passengerHeavy":i.type==="kid"?"passengerKid":"passengerNormal",h=pn[l.replace("passenger","").toLowerCase()]||pn.normal,c=(i.state==="waiting"||i.state==="swimming")&&Math.floor(this.animTime*(i.panic?8:4)+i.id)%2===1?"1":"0",d=Sn(l+c,h,!1);if(d&&(i.state==="swimming"?(t.drawImage(d,0,0,12,10,a-6,o-9,12,10),t.fillStyle="#e8ffff",t.fillRect(a-6,o+1,12,1)):t.drawImage(d,a-6,o-16)),i.state==="swimming"){let u=Math.max(0,Math.min(1,i.drownTimer/15));t.fillStyle="#1e110a",t.fillRect(a-9,o-18,18,3),t.fillStyle=u>.4?"#ffbe3d":"#ff4757",t.fillRect(a-8,o-17,Math.round(16*u),1)}if(i.shoutText&&(i.shoutTimer>0||i.state==="waiting"||i.state==="swimming")){let u=i.shoutText||`${n.t("shoutPad")} ${i.toPad}!`,f=Math.max(14,Sl(u)+6),g=Math.max((f>>1)+4,Math.min(480-(f>>1)-4,a)),y=o-24;t.fillStyle=i.panic?"#b02318":"#3a2410",t.fillRect(g-(f>>1)-1,y-5,f+2,11),t.fillRect(a-1,y+6,2,2),t.fillStyle=i.panic?"#ffe0d9":"#fff8e7",t.fillRect(g-(f>>1),y-4,f,9),js(t,u,g,y,i.panic?"#b02318":"#3a2410")}}}_drawChoppers(t,e,n){for(let i of e){if(!i.alive)continue;let r=this._px(i.x),a=this._px(i.y)+Math.round(i.skidCompress*1.5);if(i.rescueRopeLen>4){let f=this._px(i.rescueRopeLen),g=a+this._px(An*.4);for(let y=g;y<a+f;y++)t.fillStyle=y%2===0?"#d8a65a":"#6e4019",t.fillRect(r,y,1,1)}if(!i.landed&&i.vy>10&&n.find(g=>i.x>=g.x-10&&i.x<=g.x+g.w+10&&g.y>i.y&&g.y-i.y<140)){let g="#2ecc71";i.vy>Zi?g="#e74c3c":i.vy>qi&&(g="#f39c12");let y=a+this._px(An*.5)+3;t.fillStyle="#1e110a",t.fillRect(r-9,y,18,3),t.fillStyle=g,t.fillRect(r-8,y+1,Math.round(16*Math.min(1,i.vy/(Zi+40))),1)}i.invulnTimer>0&&Math.floor(i.invulnTimer*14)%2===0&&(t.globalAlpha=.45);let o=Math.floor(i.pedalPhase*.4)%2===0?"chopperFrame0":"chopperFrame1",l=i.playerIndex===0?pn.chopper0:pn.chopper1,h=Sn(o,l,i.facing<0);if(h&&t.drawImage(h,r-16,a-10),i.passenger){let f=i.facing>0?-6:2;t.fillStyle="#1e110a",t.fillRect(r+f-1,a-5,5,6),t.fillStyle=i.passenger.tunicColor,t.fillRect(r+f,a-2,3,3),t.fillStyle="#ebbd94",t.fillRect(r+f,a-4,3,2)}if(i.carryingStone){let f=Sn("stone",pn.stone);f&&t.drawImage(f,r-3,a+6)}let c=Math.floor(i.rotorAngle*.7)%3,d=c===0?16:c===1?9:4,u=a-10;t.fillStyle="rgba(245, 225, 165, 0.38)",t.fillRect(r-16,u,32,1),t.fillStyle="#1e110a",t.fillRect(r-d-1,u-1,d*2+2,3),t.fillStyle="#4f8f33",t.fillRect(r-d,u,d*2,1),t.fillStyle="#9be364",t.fillRect(r-Math.max(1,d>>1),u,Math.max(2,d),1),t.globalAlpha=1}}_drawWater(t,e,n,i){let r=this._px(e);if(r>=300)return;let a=n.waterTop,o=n.waterBot;for(let h=0;h<480;h+=2){let c=Math.round(Math.sin(h*.06+this.animTime*3.2)*1.6+Math.cos(h*.11-this.animTime*2.1)*1),d=r+c;t.fillStyle=n.foam,t.fillRect(h,d,2,1),t.fillStyle=a,t.fillRect(h,d+1,2,10),t.fillStyle=o,t.fillRect(h,d+11,2,Math.max(0,300-(d+11))),(h&2)===0&&(t.fillStyle=a,t.fillRect(h,d+11,2,2)),(h+Math.floor(this.animTime*16))%22===0&&(t.fillStyle="rgba(235, 255, 255, 0.55)",t.fillRect(h,d+4,4,1))}let l=300-r;if(l>12){t.fillStyle="rgba(235, 255, 255, 0.45)";for(let h=0;h<8;h++){let c=(h*63+22)%480,d=300-Math.round((this.animTime*19+h*16)%l);t.fillRect(c,d,2,2)}}if(i.getFloodRatio()>.78&&i.state==="playing"){let h=.08+Math.sin(this.animTime*6)*.05;t.fillStyle=`rgba(255, 70, 50, ${h})`,t.fillRect(0,0,480,4)}}_drawParticles(t,e,n){for(let i of e){t.globalAlpha=Math.max(0,i.life/i.maxLife),t.fillStyle=i.color;let r=Math.max(1,Math.round(i.size*.6));t.fillRect(this._px(i.x),this._px(i.y),r,r)}t.globalAlpha=1;for(let i of n)t.globalAlpha=Math.max(0,i.life/i.maxLife),js(t,i.text,this._px(i.x),this._px(i.y),i.color,"#1e110a");t.globalAlpha=1}_drawWeather(t,e){if(!e.level.rain)return;t.fillStyle="rgba(215, 238, 255, 0.52)";let n=Math.round(e.level.windBase*.04);for(let i of e.rainDrops){let r=this._px(i.x),a=this._px(i.y);t.fillRect(r,a,1,3),t.fillRect(r+Math.sign(n),a+3,1,2)}e.lightningAlpha>0&&(t.fillStyle=`rgba(245, 252, 255, ${e.lightningAlpha})`,t.fillRect(0,0,480,300))}_drawFloodIndicator(t,e){if(e.state!=="playing")return;let n=473,i=this._px(e.level.maxWaterY),r=this._px(e.level.initialWaterY),a=this._px(e.waterY);t.fillStyle="#1e110a",t.fillRect(n-1,i-1,5,r-i+2),t.fillStyle="#38d9e8",t.fillRect(n,a,3,Math.max(0,r-a)),t.fillStyle="#ff6b6b",t.fillRect(n-1,i-1,5,2)}};var Kh=0,jl=1,Qh=2;var Rr=1,ho=2,Os=3,Gi=0,hn=1,un=2,es=0,Gs=1,Pr=2,tc=3,ec=4,jh=5;var ns=100,tu=101,eu=102,nu=103,iu=104,su=200,ru=201,au=202,ou=203,nc=204,ic=205,lu=206,cu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Ia=0,La=1,ka=2,Cs=3,Da=4,Na=5,Ua=6,Fa=7,sc=0,xu=1,_u=2,jn=0,rc=1,ac=2,oc=3,Ir=4,lc=5,cc=6,hc=7;var uc=300,is=301,zs=302,uo=303,fo=304,On=1e3,Jn=1001,Ba=1002,qe=1003,yu=1004;var Lr=1005;var ln=1006,po=1007;var _i=1008;var gn=1009,dc=1010,fc=1011,Vs=1012,mo=1013,Vn=1014,Hn=1015,Wn=1016,go=1017,xo=1018,ss=1020,pc=35902,mc=35899,gc=1021,xc=1022,Xn=1023,pi=1026,yi=1027,_c=1028,_o=1029,zi=1030,yo=1031;var vo=1033,kr=33776,Dr=33777,Nr=33778,Ur=33779,So=35840,Mo=35841,bo=35842,wo=35843,To=36196,Eo=37492,Ao=37496,Co=37488,Ro=37489,Fr=37490,Po=37491,Io=37808,Lo=37809,ko=37810,Do=37811,No=37812,Uo=37813,Fo=37814,Bo=37815,Oo=37816,Go=37817,zo=37818,Vo=37819,Ho=37820,Wo=37821,Xo=36492,Yo=36494,qo=36495,Zo=36283,Jo=36284,Br=36285,$o=36286;var ar=2300,Oa=2301,Ra=2302,Xl=2303,Yl=2400,ql=2401,Zl=2402;var vu=3200;var Ko=0,Su=1,vi="",Be="srgb",or="srgb-linear",lr="linear",oe="srgb";var Pa=7680;var Mu=519,bu=512,wu=513,Tu=514,yc=515,Eu=516,Au=517,vc=518,Sc=519,Cu=35044;var Mc="300 es",Pn=2e3,Rs=2001;function qd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Zd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ru(){let s=cr("canvas");return s.style.display="block",s}var wh={},Ps=null;function bc(...s){let t="THREE."+s.shift();Ps?Ps("log",t,...s):console.log(t,...s)}function Pu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=Pu(s);let t="THREE."+s.shift();if(Ps)Ps("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=Pu(s);let t="THREE."+s.shift();if(Ps)Ps("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function rr(...s){let t=s.join(" ");t in wh||(wh[t]=!0,Dt(...s))}function Iu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lu={[Ia]:Ia,[ka]:Ua,[Da]:Da,[Cs]:Na,[La]:La,[Ua]:ka,[Fa]:Fa,[Na]:Cs},$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,Ga=180/Math.PI;function Or(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function Jd(s,t){return(s%t+t)%t}function bl(s,t,e){return(1-e)*s+e*t}function ku(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(s,t){if(t.constructor===Float32Array)return s;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Kd(s,t){if(t.constructor===Float32Array)return s;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Rc=class Rc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rc.prototype.isVector2=!0;var Zt=Rc,Kn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||h!==f||c!==g){let p=l*u+h*f+c*g+d*y;p<0&&(u=-u,f=-f,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,l=l*m+u*o,h=h*m+f*o,c=c*m+g*o,d=d*m+y*o}else{l=l*m+u*o,h=h*m+f*o,c=c*m+g*o,d=d*m+y*o;let _=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=_,h*=_,c*=_,d*=_}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+c*d+l*f-h*u,t[e+1]=l*g+c*u+h*d-o*f,t[e+2]=h*g+c*f+o*u-l*d,t[e+3]=c*g-o*d-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"YXZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"ZXY":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"ZYX":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"YZX":this._x=u*c*d+h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d-u*f*g;break;case"XZY":this._x=u*c*d-h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d+u*f*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pc=class Pc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),c=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=i+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pc.prototype.isVector3=!0;var O=Pc,wl=new O,Th=new Kn,Ic=class Ic{constructor(t,e,n,i,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h)}set(t,e,n,i,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=i[0],p=i[3],m=i[6],_=i[1],w=i[4],S=i[7],E=i[2],T=i[5],x=i[8];return r[0]=a*y+o*_+l*E,r[3]=a*p+o*w+l*T,r[6]=a*m+o*S+l*x,r[1]=h*y+c*_+d*E,r[4]=h*p+c*w+d*T,r[7]=h*m+c*S+d*x,r[2]=u*y+f*_+g*E,r[5]=u*p+f*w+g*T,r[8]=u*m+f*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,u=o*l-c*r,f=h*r-a*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(i*h-c*n)*y,t[2]=(o*n-i*a)*y,t[3]=u*y,t[4]=(c*e-i*l)*y,t[5]=(i*r-o*e)*y,t[6]=f*y,t[7]=(n*l-h*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ic.prototype.isMatrix3=!0;var zt=Ic,Tl=new zt,Eh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let s={enabled:!0,workingColorSpace:or,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[or]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}var jt=Qd();function fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ps,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ps===void 0&&(ps=cr("canvas")),ps.width=t.width,ps.height=t.height;let i=ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(El(i[a].image)):r.push(El(i[a]))}else r=El(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function El(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var tf=0,Al=new O,cn=class s extends $n{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Jn,i=Jn,r=ln,a=_i,o=Xn,l=gn,h=s.DEFAULT_ANISOTROPY,c=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Or(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case On:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case On:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=uc;cn.DEFAULT_ANISOTROPY=1;var Lc=class Lc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,S=(f+1)/2,E=(m+1)/2,T=(c+u)/4,x=(d+y)/4,b=(g+p)/4;return w>S&&w>E?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=x/n):S>E?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=T/i,r=b/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=x/r,i=b/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-y)/_,this.z=(u-c)/_,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;var we=Lc,Va=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var co=class co{constructor(t,e,n,i,r,a,o,l,h,c,d,u,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h,c,d,u,f,g,y,p)}set(t,e,n,i,r,a,o,l,h,c,d,u,f,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*c,f=a*d,g=o*c,y=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+g*h,e[5]=u-y*h,e[9]=-o*l,e[2]=y-u*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*c,f=l*d,g=h*c,y=h*d;e[0]=u+y*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=f*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*c,f=l*d,g=h*c,y=h*d;e[0]=u-y*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*c,e[9]=y-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*c,f=a*d,g=o*c,y=o*d;e[0]=l*c,e[4]=g*h-f,e[8]=u*h+y,e[1]=l*d,e[5]=y*h+u,e[9]=f*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*h,g=o*l,y=o*h;e[0]=l*c,e[4]=y-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*h,g=o*l,y=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+y,e[5]=a*c,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*c,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ef,t,nf)}lookAt(t,e,n){let i=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ci.crossVectors(n,bn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ci.crossVectors(n,bn)),Ci.normalize(),oa.crossVectors(bn,Ci),i[0]=Ci.x,i[4]=oa.x,i[8]=bn.x,i[1]=Ci.y,i[5]=oa.y,i[9]=bn.y,i[2]=Ci.z,i[6]=oa.z,i[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],_=n[3],w=n[7],S=n[11],E=n[15],T=i[0],x=i[4],b=i[8],L=i[12],C=i[1],N=i[5],F=i[9],X=i[13],P=i[2],$=i[6],et=i[10],Z=i[14],Y=i[3],B=i[7],Q=i[11],nt=i[15];return r[0]=a*T+o*C+l*P+h*Y,r[4]=a*x+o*N+l*$+h*B,r[8]=a*b+o*F+l*et+h*Q,r[12]=a*L+o*X+l*Z+h*nt,r[1]=c*T+d*C+u*P+f*Y,r[5]=c*x+d*N+u*$+f*B,r[9]=c*b+d*F+u*et+f*Q,r[13]=c*L+d*X+u*Z+f*nt,r[2]=g*T+y*C+p*P+m*Y,r[6]=g*x+y*N+p*$+m*B,r[10]=g*b+y*F+p*et+m*Q,r[14]=g*L+y*X+p*Z+m*nt,r[3]=_*T+w*C+S*P+E*Y,r[7]=_*x+w*N+S*$+E*B,r[11]=_*b+w*F+S*et+E*Q,r[15]=_*L+w*X+S*Z+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],g=t[3],y=t[7],p=t[11],m=t[15],_=l*f-h*u,w=o*f-h*d,S=o*u-l*d,E=a*f-h*c,T=a*u-l*c,x=a*d-o*c;return e*(y*_-p*w+m*S)-n*(g*_-p*E+m*T)+i*(g*w-y*E+m*x)-r*(g*S-y*T+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+i*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],g=t[12],y=t[13],p=t[14],m=t[15],_=e*o-n*a,w=e*l-i*a,S=e*h-r*a,E=n*l-i*o,T=n*h-r*o,x=i*h-r*l,b=c*y-d*g,L=c*p-u*g,C=c*m-f*g,N=d*p-u*y,F=d*m-f*y,X=u*m-f*p,P=_*X-w*F+S*N+E*C-T*L+x*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/P;return t[0]=(o*X-l*F+h*N)*$,t[1]=(i*F-n*X-r*N)*$,t[2]=(y*x-p*T+m*E)*$,t[3]=(u*T-d*x-f*E)*$,t[4]=(l*C-a*X-h*L)*$,t[5]=(e*X-i*C+r*L)*$,t[6]=(p*S-g*x-m*w)*$,t[7]=(c*x-u*S+f*w)*$,t[8]=(a*F-o*C+h*b)*$,t[9]=(n*C-e*F-r*b)*$,t[10]=(g*T-y*S+m*_)*$,t[11]=(d*S-c*T-f*_)*$,t[12]=(o*L-a*N-l*b)*$,t[13]=(e*N-n*L+i*b)*$,t[14]=(y*w-g*E-p*_)*$,t[15]=(c*E-d*w+u*_)*$,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,u=r*h,f=r*c,g=r*d,y=a*c,p=a*d,m=o*d,_=l*h,w=l*c,S=l*d,E=n.x,T=n.y,x=n.z;return i[0]=(1-(y+m))*E,i[1]=(f+S)*E,i[2]=(g-w)*E,i[3]=0,i[4]=(f-S)*T,i[5]=(1-(u+m))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(g+w)*x,i[9]=(p-_)*x,i[10]=(1-(u+y))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ms.set(i[0],i[1],i[2]).length(),o=ms.set(i[4],i[5],i[6]).length(),l=ms.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Nn.copy(this);let h=1/a,c=1/o,d=1/l;return Nn.elements[0]*=h,Nn.elements[1]*=h,Nn.elements[2]*=h,Nn.elements[4]*=c,Nn.elements[5]*=c,Nn.elements[6]*=c,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Pn,l=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Rs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Pn,l=!1){let h=this.elements,c=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Pn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Rs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};co.prototype.isMatrix4=!0;var Me=co,ms=new O,Nn=new Me,ef=new O(0,0,0),nf=new O(1,1,1),Ci=new O,oa=new O,bn=new O,Ch=new Me,Rh=new Kn,mi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sf=0,Ph=new O,gs=new Kn,li=new Me,la=new O,tr=new O,rf=new O,af=new Kn,Ih=new O(1,0,0),Lh=new O(0,1,0),kh=new O(0,0,1),Dh={type:"added"},of={type:"removed"},xs={type:"childadded",child:null},Cl={type:"childremoved",child:null},$e=class s extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new mi,n=new Kn,i=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new zt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(tr,la,this.up):li.lookAt(la,tr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),gs.setFromRotationMatrix(li),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dh),xs.child=t,this.dispatchEvent(xs),xs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(of),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dh),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new O(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},lf={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(h,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&u>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Rl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=Jd(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rl(a,r,t+1/3),this.g=Rl(a,r,t),this.b=Rl(a,r,t-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return jt.workingToColorSpace(nn.copy(this),t),Math.round(ee(nn.r*255,0,255))*65536+Math.round(ee(nn.g*255,0,255))*256+Math.round(ee(nn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(nn.copy(this),e);let n=nn.r,i=nn.g,r=nn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Be){jt.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,i=nn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(ca);let n=bl(Ri.h,ca.h,e),i=bl(Ri.s,ca.s,e),r=bl(Ri.l,ca.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Vt;Vt.NAMES=Du;var dr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fr=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new O,ci=new O,Pl=new O,hi=new O,_s=new O,ys=new O,Nh=new O,Il=new O,Ll=new O,kl=new O,Dl=new we,Nl=new we,Ul=new we,ki=class s{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Un.subVectors(t,e),i.cross(Un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Un.subVectors(i,e),ci.subVectors(n,e),Pl.subVectors(t,e);let a=Un.dot(Un),o=Un.dot(ci),l=Un.dot(Pl),h=ci.dot(ci),c=ci.dot(Pl),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,g=(a*c-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Dl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,n),Ul.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Dl,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Ul,r.z),a}static isFrontFacing(t,e,n,i){return Un.subVectors(n,e),ci.subVectors(t,e),Un.cross(ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Un.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;_s.subVectors(i,n),ys.subVectors(r,n),Il.subVectors(t,n);let l=_s.dot(Il),h=ys.dot(Il);if(l<=0&&h<=0)return e.copy(n);Ll.subVectors(t,i);let c=_s.dot(Ll),d=ys.dot(Ll);if(c>=0&&d<=c)return e.copy(i);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(_s,a);kl.subVectors(t,r);let f=_s.dot(kl),g=ys.dot(kl);if(g>=0&&f<=g)return e.copy(r);let y=f*h-l*g;if(y<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(ys,o);let p=c*g-f*d;if(p<=0&&d-c>=0&&f-g>=0)return Nh.subVectors(r,i),o=(d-c)/(d-c+(f-g)),e.copy(i).addScaledVector(Nh,o);let m=1/(p+y+u);return a=y*m,o=u*m,e.copy(n).addScaledVector(_s,a).addScaledVector(ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Di=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),ua.subVectors(this.max,er),vs.subVectors(t.a,er),Ss.subVectors(t.b,er),Ms.subVectors(t.c,er),Pi.subVectors(Ss,vs),Ii.subVectors(Ms,Ss),$i.subVectors(vs,Ms);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];return!Fl(e,vs,Ss,Ms,ua)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,vs,Ss,Ms,ua))?!1:(da.crossVectors(Pi,Ii),e=[da.x,da.y,da.z],Fl(e,vs,Ss,Ms,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new O,new O,new O,new O,new O,new O,new O,new O],Fn=new O,ha=new Di,vs=new O,Ss=new O,Ms=new O,Pi=new O,Ii=new O,$i=new O,er=new O,ua=new O,da=new O,Ki=new O;function Fl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ki.fromArray(s,r);let o=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=t.dot(Ki),h=e.dot(Ki),c=n.dot(Ki);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Ue=new O,fa=new Zt,cf=0,In=class extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cu,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kd(t,this.array)}};var pr=class extends In{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends In{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends In{constructor(t,e,n){super(new Float32Array(t),e,n)}},hf=new Di,nr=new O,Bl=new O,ts=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(nr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Bl)),this.expandByPoint(nr.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},uf=0,Rn=new Me,Ol=new $e,bs=new O,wn=new Di,ir=new Di,Ye=new O,Ke=class s extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qd(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(wn.min,ir.min),wn.expandByPoint(Ye),Ye.addVectors(wn.max,ir.max),wn.expandByPoint(Ye)):(wn.expandByPoint(ir.min),wn.expandByPoint(ir.max))}wn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ye.fromBufferAttribute(o,h),l&&(bs.fromBufferAttribute(t,h),Ye.add(bs)),i=Math.max(i,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new O,l[L]=new O;let c=new O,d=new O,u=new O,f=new Zt,g=new Zt,y=new Zt,p=new O,m=new O;function _(L,C,N){h[L]=h[C]=h[N]=1,c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,N),d.sub(c),u.sub(c),g.sub(f),y.sub(f);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(F),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(F),o[L].add(p),o[C].add(p),o[N].add(p),l[L].add(m),l[C].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,C=w.length;L<C;++L){let N=w[L],F=N.start,X=N.count;for(let P=F,$=F+X;P<$;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new O,E=new O,T=new O,x=new O;function b(L){T.fromBufferAttribute(i,L),x.copy(T);let C=o[L];S.copy(C),S.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(x,C);let F=E.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,F)}for(let L=0,C=n.count;L<C;++L)h[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new O,r=new O,a=new O,o=new O,l=new O,h=new O,c=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),c.subVectors(a,r),d.subVectors(i,r),c.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,p),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),d.subVectors(i,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*c;for(let m=0;m<c;m++)u[g++]=h[f++]}return new In(u,c,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new O,df=new O,ff=new zt,Bn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Gl.subVectors(n,e).cross(df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Gl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ff.getNormalMatrix(t),i=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pf=0,gi=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Gs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new O,zl=new O,pa=new O,ma=new O,gr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zl.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),ma.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pa),o=ma.dot(this.direction),l=-ma.dot(pa),h=ma.lengthSq(),c=Math.abs(1-a*a),d,u,f,g;if(c>0)if(d=a*l-o,u=a*o-l,g=r*c,d>=0)if(u>=-g)if(u<=g){let y=1/c;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(zl).addScaledVector(pa,u),f}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),i=di.dot(di)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,i=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,i=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,w=n.z-a.z,S=Math.abs(l),E=Math.abs(h),T=Math.abs(c),x,b,L,C,N,F,X,P,$,et,Z,Y;if(S>=E&&S>=T?(L=l,F=d,$=g,Y=m,l>=0?(x=h,b=c,C=u,N=f,X=y,P=p,et=_,Z=w):(x=c,b=h,C=f,N=u,X=p,P=y,et=w,Z=_)):E>=T?(L=h,F=u,$=y,Y=_,h>=0?(x=c,b=l,C=f,N=d,X=p,P=g,et=w,Z=m):(x=l,b=c,C=d,N=f,X=g,P=p,et=m,Z=w)):(L=c,F=f,$=p,Y=w,c>=0?(x=l,b=h,C=d,N=u,X=g,P=y,et=m,Z=_):(x=h,b=l,C=u,N=d,X=y,P=g,et=_,Z=m)),L===0)return null;let B=x/L,Q=b/L,nt=1/L,dt=C-B*F,pt=N-Q*F,q=X-B*$,rt=P-Q*$,gt=et-B*Y,Et=Z-Q*Y,ct=gt*rt-Et*q,Nt=dt*Et-pt*gt,ue=q*pt-rt*dt;if(i){if(ct<0||Nt<0||ue<0)return null}else if((ct<0||Nt<0||ue<0)&&(ct>0||Nt>0||ue>0))return null;let It=ct+Nt+ue;if(It===0)return null;let ne=nt*(ct*F+Nt*$+ue*Y);return(It>0?ne<0:ne>0)?null:this.at(ne/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uh=new Me,Qi=new gr,ga=new ts,Fh=new O,xa=new O,_a=new O,ya=new O,Vl=new O,va=new O,Bh=new O,Sa=new O,tt=class extends $e{constructor(t=new Ke,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],d=r[l];c!==0&&(Vl.fromBufferAttribute(d,t),a?va.addScaledVector(Vl,c):va.addScaledVector(Vl.sub(e),c))}e.add(va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(ga.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(ga,Fh)===null||Qi.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Uh.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=_,E=w;S<E;S+=3){let T=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);i=Ma(this,m,t,n,h,c,d,T,x,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let _=o.getX(p),w=o.getX(p+1),S=o.getX(p+2);i=Ma(this,a,t,n,h,c,d,_,w,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=_,E=w;S<E;S+=3){let T=S,x=S+1,b=S+2;i=Ma(this,m,t,n,h,c,d,T,x,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let _=p,w=p+1,S=p+2;i=Ma(this,a,t,n,h,c,d,_,w,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function mf(s,t,e,n,i,r,a,o){let l;if(t.side===hn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Gi,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Sa);return h<e.near||h>e.far?null:{distance:h,point:Sa.clone(),object:s}}function Ma(s,t,e,n,i,r,a,o,l,h){s.getVertexPosition(o,xa),s.getVertexPosition(l,_a),s.getVertexPosition(h,ya);let c=mf(s,t,e,n,xa,_a,ya,Bh);if(c){let d=new O;ki.getBarycoord(Bh,xa,_a,ya,d),i&&(c.uv=ki.getInterpolatedAttribute(i,o,l,h,d,new Zt)),r&&(c.uv1=ki.getInterpolatedAttribute(r,o,l,h,d,new Zt)),a&&(c.normal=ki.getInterpolatedAttribute(a,o,l,h,d,new O),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new O,materialIndex:0};ki.getNormal(xa,_a,ya,u.normal),c.face=u,c.barycoord=d}return c}var Wa=class extends cn{constructor(t=null,e=1,n=1,i,r,a,o,l,h=qe,c=qe,d,u){super(null,a,o,l,h,c,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=new ts,gf=new Zt(.5,.5),ba=new O,Ni=class{constructor(t=new Bn,e=new Bn,n=new Bn,i=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],_=r[12],w=r[13],S=r[14],E=r[15];if(i[0].setComponents(h-a,f-c,m-g,E-_).normalize(),i[1].setComponents(h+a,f+c,m+g,E+_).normalize(),i[2].setComponents(h+o,f+d,m+y,E+w).normalize(),i[3].setComponents(h-o,f-d,m-y,E-w).normalize(),n)i[4].setComponents(l,u,p,S).normalize(),i[5].setComponents(h-l,f-u,m-p,E-S).normalize();else if(i[4].setComponents(h-l,f-u,m-p,E-S).normalize(),e===Pn)i[5].setComponents(h+l,f+u,m+p,E+S).normalize();else if(e===Rs)i[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=gf.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ba.x=i.normal.x>0?t.max.x:t.min.x,ba.y=i.normal.y>0?t.max.y:t.min.y,ba.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oh=new Me,Xa=class s{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ni),n[i].setFromProjectionMatrix(Oh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ni),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ks=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ya=new O,qa=new O,Gh=new Me,sr=new gr,wa=new ts,Hl=new O,zh=new O,Za=class extends $e{constructor(t=new Ke,e=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ya.fromBufferAttribute(e,i-1),qa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ya.distanceTo(qa);t.setAttribute("lineDistance",new se(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(i),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;Gh.copy(i).invert(),sr.copy(t.ray).applyMatrix4(Gh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=h){let m=c.getX(y),_=c.getX(y+1),w=Ta(this,t,sr,l,m,_,y);w&&e.push(w)}if(this.isLineLoop){let y=c.getX(g-1),p=c.getX(f),m=Ta(this,t,sr,l,y,p,g-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=h){let m=Ta(this,t,sr,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=Ta(this,t,sr,l,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ta(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Ya.fromBufferAttribute(o,i),qa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ya,qa,Hl,zh)>n)return;Hl.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(Hl);if(!(h<t.near||h>t.far))return{distance:h,point:zh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Vh=new O,Hh=new O,xr=class extends Za{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Vh.fromBufferAttribute(e,i),Hh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vh.distanceTo(Hh);t.setAttribute("lineDistance",new se(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var _r=class extends cn{constructor(t=[],e=is,n,i,r,a,o,l,h,c){super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends cn{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends cn{constructor(t,e,n=Vn,i,r,a,o=qe,l=qe,h,c=pi,d=1){if(c!==pi&&c!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends xi{constructor(t,e=Vn,n=is,i,r,a=qe,o=qe,l,h=pi){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,i,r,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},te=class s extends Ke{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(d,2));function g(y,p,m,_,w,S,E,T,x,b,L){let C=S/x,N=E/b,F=S/2,X=E/2,P=T/2,$=x+1,et=b+1,Z=0,Y=0,B=new O;for(let Q=0;Q<et;Q++){let nt=Q*N-X;for(let dt=0;dt<$;dt++){let pt=dt*C-F;B[y]=pt*_,B[p]=nt*w,B[m]=P,h.push(B.x,B.y,B.z),B[y]=0,B[p]=0,B[m]=T>0?1:-1,c.push(B.x,B.y,B.z),d.push(dt/x),d.push(1-Q/b),Z+=1}}for(let Q=0;Q<b;Q++)for(let nt=0;nt<x;nt++){let dt=u+nt+$*Q,pt=u+nt+$*(Q+1),q=u+(nt+1)+$*(Q+1),rt=u+(nt+1)+$*Q;l.push(dt,pt,rt),l.push(pt,q,rt),Y+=6}o.addGroup(f,Y,L),f+=Y,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Gn=class s extends Ke{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],c=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=n*2+r,y=i+1,p=new O,m=new O;for(let _=0;_<=g;_++){let w=0,S=0,E=0,T=0;if(_<=n){let L=_/n,C=L*Math.PI/2;S=-c-t*Math.cos(C),E=t*Math.sin(C),T=-t*Math.cos(C),w=L*d}else if(_<=n+r){let L=(_-n)/r;S=-c+L*e,E=t,T=0,w=d+L*u}else{let L=(_-n-r)/n,C=L*Math.PI/2;S=c+t*Math.sin(C),E=t*Math.cos(C),T=t*Math.sin(C),w=d+u+L*d}let x=Math.max(0,Math.min(1,w/f)),b=0;_===0?b=.5/i:_===g&&(b=-.5/i);for(let L=0;L<=i;L++){let C=L/i,N=C*Math.PI*2,F=Math.sin(N),X=Math.cos(N);m.x=-E*X,m.y=S,m.z=E*F,o.push(m.x,m.y,m.z),p.set(-E*X,T,E*F),p.normalize(),l.push(p.x,p.y,p.z),h.push(C+b,x)}if(_>0){let L=(_-1)*y;for(let C=0;C<i;C++){let N=L+C,F=L+C+1,X=_*y+C,P=_*y+C+1;a.push(N,F,X),a.push(F,P,X)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Bt=class s extends Ke{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let c=[],d=[],u=[],f=[],g=0,y=[],p=n/2,m=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function _(){let S=new O,E=new O,T=0,x=(e-t)/n;for(let b=0;b<=r;b++){let L=[],C=b/r,N=C*(e-t)+t;for(let F=0;F<=i;F++){let X=F/i,P=X*l+o,$=Math.sin(P),et=Math.cos(P);E.x=N*$,E.y=-C*n+p,E.z=N*et,d.push(E.x,E.y,E.z),S.set($,x,et).normalize(),u.push(S.x,S.y,S.z),f.push(X,1-C),L.push(g++)}y.push(L)}for(let b=0;b<i;b++)for(let L=0;L<r;L++){let C=y[L][b],N=y[L+1][b],F=y[L+1][b+1],X=y[L][b+1];(t>0||L!==0)&&(c.push(C,N,X),T+=3),(e>0||L!==r-1)&&(c.push(N,F,X),T+=3)}h.addGroup(m,T,0),m+=T}function w(S){let E=g,T=new Zt,x=new O,b=0,L=S===!0?t:e,C=S===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),g++;let N=g;for(let F=0;F<=i;F++){let P=F/i*l+o,$=Math.cos(P),et=Math.sin(P);x.x=L*et,x.y=p*C,x.z=L*$,d.push(x.x,x.y,x.z),u.push(0,C,0),T.x=$*.5+.5,T.y=et*.5*C+.5,f.push(T.x,T.y),g++}for(let F=0;F<i;F++){let X=E+F,P=N+F;S===!0?c.push(P,P+1,X):c.push(P+1,P,X),b+=3}h.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oe=class s extends Bt{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sr=class s extends Ke{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),h(n),c(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new O,S=new O,E=new O;for(let T=0;T<e.length;T+=3)f(e[T+0],w),f(e[T+1],S),f(e[T+2],E),l(w,S,E,_)}function l(_,w,S,E){let T=E+1,x=[];for(let b=0;b<=T;b++){x[b]=[];let L=_.clone().lerp(S,b/T),C=w.clone().lerp(S,b/T),N=T-b;for(let F=0;F<=N;F++)F===0&&b===T?x[b][F]=L:x[b][F]=L.clone().lerp(C,F/N)}for(let b=0;b<T;b++)for(let L=0;L<2*(T-b)-1;L++){let C=Math.floor(L/2);L%2===0?(u(x[b][C+1]),u(x[b+1][C]),u(x[b][C])):(u(x[b][C+1]),u(x[b+1][C+1]),u(x[b+1][C]))}}function h(_){let w=new O;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(_),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function c(){let _=new O;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let S=p(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(S,1-E)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){let w=a[_+0],S=a[_+2],E=a[_+4],T=Math.max(w,S,E),x=Math.min(w,S,E);T>.9&&x<.1&&(w<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,w){let S=_*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function g(){let _=new O,w=new O,S=new O,E=new O,T=new Zt,x=new Zt,b=new Zt;for(let L=0,C=0;L<r.length;L+=9,C+=6){_.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),T.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),E.copy(_).add(w).add(S).divideScalar(3);let N=p(E);y(T,C+0,_,N),y(x,C+2,w,N),y(b,C+4,S,N)}}function y(_,w,S,E){E<0&&_.x===1&&(a[w]=_.x-1),S.x===0&&S.z===0&&(a[w]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},zn=class s extends Sr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Mr=class s extends Sr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Qn=class s extends Ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,d=t/o,u=e/l,f=[],g=[],y=[],p=[];for(let m=0;m<c;m++){let _=m*u-a;for(let w=0;w<h;w++){let S=w*d-r;g.push(S,-_,0),y.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let w=_+h*m,S=_+h*(m+1),E=_+1+h*(m+1),T=_+1+h*m;f.push(w,S,T),f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(y,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ds=class s extends Ke{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],h=[],c=[],d=t,u=(e-t)/i,f=new O,g=new Zt;for(let y=0;y<=i;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}d+=u}for(let y=0;y<i;y++){let p=y*(n+1);for(let m=0;m<n;m++){let _=m+p,w=_,S=_+n+1,E=_+n+2,T=_+1;o.push(w,S,T),o.push(S,E,T)}}this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Te=class s extends Ke{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new O,u=new O,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let _=[],w=m/n,S=a+w*o,E=t*Math.cos(S),T=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let L=b/e,C=i+L*r;d.x=-T*Math.cos(C),d.y=E,d.z=T*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(L+x,1-w),_.push(h++)}c.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let w=c[m][_+1],S=c[m][_],E=c[m+1][_],T=c[m+1][_+1];(m!==0||a>0)&&f.push(w,S,T),(m!==n-1||l<Math.PI)&&f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(y,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ns=class s extends Ke{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],h=[],c=[],d=[],u=new O,f=new O,g=new O;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=i;m++){let _=m/i*r;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),h.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),g.subVectors(f,u).normalize(),c.push(g.x,g.y,g.z),d.push(m/i),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=i;p++){let m=(i+1)*y+p-1,_=(i+1)*(y-1)+p-1,w=(i+1)*(y-1)+p,S=(i+1)*y+p;l.push(m,_,S),l.push(_,w,S)}this.setIndex(l),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Wh(i))i.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Wh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function rn(s){let t={};for(let e=0;e<s.length;e++){let n=rs(s[e]);for(let i in n)t[i]=n[i]}return t}function Wh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function xf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Nu={clone:rs,merge:rn},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new we().fromArray(i.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $a=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ea(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Fi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends Fi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=t,o=2*e-n;break;case Zl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ql:a=t,l=2*n-e;break;case Zl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,_=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,w=(-1-f)*p+(1.5+f)*y+.5*g,S=f*p-f*y;for(let E=0;E!==o;++E)r[E]=m*a[c+E]+_*a[h+E]+w*a[l+E]+S*a[d+E];return r}},ja=class extends Fi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(i-e),d=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[l+u]*c;return r}},to=class extends Fi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},eo=class extends Fi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let g=(n-e)/(i-e),y=1-g;for(let p=0;p!==o;++p)r[p]=a[h+p]*y+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[h+g],p=a[l+g],m=f*u+g*2,_=d[m],w=d[m+1],S=t*u+g*2,E=c[S],T=c[S+1],x=Sf(n,e,_,E,i);r[g]=Uu(x,y,w,T,p)}return r}};function Uu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function vf(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Sf(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Uu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=vf(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ea(t.settings)&&(n.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case Xl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ea(this.settings)&&(Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ea(this.settings)&&(Yh(this.settings.inTangents,t),Yh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Zd(i))for(let o=0,l=i.length;o!==l;++o){let h=i[o];if(isNaN(h)){Gt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ea(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Xh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Yh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Oa;var Bi=class extends En{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ar;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};no.prototype.ValueTypeName="color";var io=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};io.prototype.ValueTypeName="number";var so=class extends Fi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),h=t*o;for(let c=h+o;h!==c;h+=4)Kn.slerpFlat(r,0,a,h-o,a,h,l);return r}},br=class extends En{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends En{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ar;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};ro.prototype.ValueTypeName="vector";var ao=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new ao,oo=class{constructor(t){this.manager=t!==void 0?t:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wr=class extends Us{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wl=new Me,qh=new O,Zh=new O,Tr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,h=i?i.y/r.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Aa=new O,Ca=new Kn,Zn=new O,Er=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ca,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ca,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Aa,Ca,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ca,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new O,Jh=new Zt,$h=new Zt,sn=class extends Er{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,$h),e.subVectors($h,Jh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jl=class extends Tr{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Ar=class extends Us{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Cr=class extends Er{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$l=class extends Tr{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Us{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new $l}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=-90,Es=1,Bs=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Ts,Es,t,e);i.layers=this.layers,this.add(i);let r=new sn(Ts,Es,t,e);r.layers=this.layers,this.add(r);let a=new sn(Ts,Es,t,e);a.layers=this.layers,this.add(a);let o=new sn(Ts,Es,t,e);o.layers=this.layers,this.add(o);let l=new sn(Ts,Es,t,e);l.layers=this.layers,this.add(l);let h=new sn(Ts,Es,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lo=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ec="\\[\\]\\.:\\/",Mf=new RegExp("["+Ec+"]","g"),Ac="[^"+Ec+"]",bf="[^"+Ec.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",Ac),Tf=/(WCOD+)?/.source.replace("WCOD",bf),Ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),Cf=new RegExp("^"+wf+Tf+Ef+Af+"$"),Rf=["material","materials","bones","map"],Kl=class{constructor(t,e,n){let i=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mf,"")}static parseTrackName(t){let e=Cf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[i];if(a===void 0){let h=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Kl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zx=new Float32Array(1);var kc=class kc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};kc.prototype.isMatrix2=!0;var Ql=kc;function Cc(s,t,e,n){let i=Pf(n);switch(e){case gc:return s*t;case _c:return s*t/i.components*i.byteLength;case _o:return s*t/i.components*i.byteLength;case zi:return s*t*2/i.components*i.byteLength;case yo:return s*t*2/i.components*i.byteLength;case xc:return s*t*3/i.components*i.byteLength;case Xn:return s*t*4/i.components*i.byteLength;case vo:return s*t*4/i.components*i.byteLength;case kr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mo:case wo:return Math.max(s,16)*Math.max(t,8)/4;case So:case bo:return Math.max(s,8)*Math.max(t,8)/2;case To:case Eo:case Co:case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Fr:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Xo:case Yo:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zo:case Jo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Br:case $o:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pf(s){switch(s){case gn:case dc:return{byteLength:1,components:1};case Vs:case fc:case Wn:return{byteLength:2,components:1};case go:case xo:return{byteLength:2,components:4};case Vn:case mo:case Hn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Lf(s){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,d=h.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){let c=l.array,d=l.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,c);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];s.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:r,update:a}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Pp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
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
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform float backgroundBlurriness;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:kf,alphahash_pars_fragment:Df,alphamap_fragment:Nf,alphamap_pars_fragment:Uf,alphatest_fragment:Ff,alphatest_pars_fragment:Bf,aomap_fragment:Of,aomap_pars_fragment:Gf,batching_pars_vertex:zf,batching_vertex:Vf,begin_vertex:Hf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:Yf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Kf,color_fragment:Qf,color_pars_fragment:jf,color_pars_vertex:tp,color_vertex:ep,common:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:wp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:xp,fog_pars_fragment:_p,gradientmap_pars_fragment:yp,lightmap_pars_fragment:vp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:Mp,lights_pars_begin:bp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Ap,lights_phong_pars_fragment:Cp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Ip,lights_fragment_maps:Lp,lights_fragment_end:kp,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Bp,map_fragment:Op,map_pars_fragment:Gp,map_particle_fragment:zp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:Yp,morphnormal_vertex:qp,morphtarget_pars_vertex:Zp,morphtarget_vertex:Jp,normal_fragment_begin:$p,normal_fragment_maps:Kp,normal_pars_fragment:Qp,normal_pars_vertex:jp,normal_vertex:tm,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:hm,dithering_pars_fragment:um,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:xm,skinbase_vertex:_m,skinning_pars_vertex:ym,skinning_vertex:vm,skinnormal_vertex:Sm,specularmap_fragment:Mm,specularmap_pars_fragment:bm,tonemapping_fragment:wm,tonemapping_pars_fragment:Tm,transmission_fragment:Em,transmission_pars_fragment:Am,uv_pars_fragment:Cm,uv_pars_vertex:Rm,uv_vertex:Pm,worldpos_vertex:Im,background_vert:Lm,background_frag:km,backgroundCube_vert:Dm,backgroundCube_frag:Nm,cube_vert:Um,cube_frag:Fm,depth_vert:Bm,depth_frag:Om,distance_vert:Gm,distance_frag:zm,equirect_vert:Vm,equirect_frag:Hm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:Ym,meshbasic_frag:qm,meshlambert_vert:Zm,meshlambert_frag:Jm,meshmatcap_vert:$m,meshmatcap_frag:Km,meshnormal_vert:Qm,meshnormal_frag:jm,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:h0,sprite_frag:u0},Mt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ei={basic:{uniforms:rn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:rn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:rn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:rn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:rn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:rn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:rn([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:rn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:rn([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:rn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:rn([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:rn([Mt.common,Mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:rn([Mt.lights,Mt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ei.physical={uniforms:rn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Qo={r:0,b:0,g:0},d0=new Me,ad=new zt;ad.set(-1,0,0,0,1,0,0,0,1);function f0(s,t,e,n,i,r){let a=new Vt(0),o=i===!0?0:1,l,h,c=null,d=0,u=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let S=_.backgroundBlurriness>0;w=t.get(w,S)}return w}function g(_){let w=!1,S=f(_);S===null?p(a,o):S&&S.isColor&&(p(S,1),w=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(_,w){let S=f(w);S&&S.isCubeTexture?(h===void 0&&(h=new tt(new te(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:rs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=S,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(ad),h.material.toneMapped=jt.getTransfer(S.colorSpace)!==oe,(c!==S||d!==S.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,c=S,d=S.version,u=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new tt(new Qn(2,2),new mn({name:"BackgroundMaterial",uniforms:rs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=jt.getTransfer(S.colorSpace)!==oe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||d!==S.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,c=S,d=S.version,u=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,w){_.getRGB(Qo,Tc(s)),e.buffers.color.setClear(Qo.r,Qo.g,Qo.b,w,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:g,addToRenderList:y,dispose:m}}function p0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(N,F,X,P,$){let et=!1,Z=d(N,P,X,F);r!==Z&&(r=Z,h(r.object)),et=f(N,P,X,$),et&&g(N,P,X,$),$!==null&&t.update($,s.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,S(N,F,X,P),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return s.createVertexArray()}function h(N){return s.bindVertexArray(N)}function c(N){return s.deleteVertexArray(N)}function d(N,F,X,P){let $=P.wireframe===!0,et=n[F.id];et===void 0&&(et={},n[F.id]=et);let Z=N.isInstancedMesh===!0?N.id:0,Y=et[Z];Y===void 0&&(Y={},et[Z]=Y);let B=Y[X.id];B===void 0&&(B={},Y[X.id]=B);let Q=B[$];return Q===void 0&&(Q=u(l()),B[$]=Q),Q}function u(N){let F=[],X=[],P=[];for(let $=0;$<e;$++)F[$]=0,X[$]=0,P[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:P,object:N,attributes:{},index:null}}function f(N,F,X,P){let $=r.attributes,et=F.attributes,Z=0,Y=X.getAttributes();for(let B in Y)if(Y[B].location>=0){let nt=$[B],dt=et[B];if(dt===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(dt=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(dt=N.instanceColor)),nt===void 0||nt.attribute!==dt||dt&&nt.data!==dt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function g(N,F,X,P){let $={},et=F.attributes,Z=0,Y=X.getAttributes();for(let B in Y)if(Y[B].location>=0){let nt=et[B];nt===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor));let dt={};dt.attribute=nt,nt&&nt.data&&(dt.data=nt.data),$[B]=dt,Z++}r.attributes=$,r.attributesNum=Z,r.index=P}function y(){let N=r.newAttributes;for(let F=0,X=N.length;F<X;F++)N[F]=0}function p(N){m(N,0)}function m(N,F){let X=r.newAttributes,P=r.enabledAttributes,$=r.attributeDivisors;X[N]=1,P[N]===0&&(s.enableVertexAttribArray(N),P[N]=1),$[N]!==F&&(s.vertexAttribDivisor(N,F),$[N]=F)}function _(){let N=r.newAttributes,F=r.enabledAttributes;for(let X=0,P=F.length;X<P;X++)F[X]!==N[X]&&(s.disableVertexAttribArray(X),F[X]=0)}function w(N,F,X,P,$,et,Z){Z===!0?s.vertexAttribIPointer(N,F,X,$,et):s.vertexAttribPointer(N,F,X,P,$,et)}function S(N,F,X,P){y();let $=P.attributes,et=X.getAttributes(),Z=F.defaultAttributeValues;for(let Y in et){let B=et[Y];if(B.location>=0){let Q=$[Y];if(Q===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let nt=Q.normalized,dt=Q.itemSize,pt=t.get(Q);if(pt===void 0)continue;let q=pt.buffer,rt=pt.type,gt=pt.bytesPerElement,Et=rt===s.INT||rt===s.UNSIGNED_INT||Q.gpuType===mo;if(Q.isInterleavedBufferAttribute){let ct=Q.data,Nt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,ue=Q.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let It=0;It<B.locationSize;It++)m(B.location+It,ct.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let It=0;It<B.locationSize;It++)p(B.location+It);s.bindBuffer(s.ARRAY_BUFFER,q);for(let It=0;It<B.locationSize;It++)w(B.location+It,dt/B.locationSize,rt,nt,Nt*gt,(ue+dt/B.locationSize*It)*gt,Et)}else{if(Q.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)m(B.location+ct,Q.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ct=0;ct<B.locationSize;ct++)p(B.location+ct);s.bindBuffer(s.ARRAY_BUFFER,q);for(let ct=0;ct<B.locationSize;ct++)w(B.location+ct,dt/B.locationSize,rt,nt,dt*gt,dt/B.locationSize*ct*gt,Et)}}else if(Z!==void 0){let nt=Z[Y];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(B.location,nt);break;case 3:s.vertexAttrib3fv(B.location,nt);break;case 4:s.vertexAttrib4fv(B.location,nt);break;default:s.vertexAttrib1fv(B.location,nt)}}}}_()}function E(){L();for(let N in n){let F=n[N];for(let X in F){let P=F[X];for(let $ in P){let et=P[$];for(let Z in et)c(et[Z].object),delete et[Z];delete P[$]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let X in F){let P=F[X];for(let $ in P){let et=P[$];for(let Z in et)c(et[Z].object),delete et[Z];delete P[$]}}delete n[N.id]}function x(N){for(let F in n){let X=n[F];for(let P in X){let $=X[P];if($[N.id]===void 0)continue;let et=$[N.id];for(let Z in et)c(et[Z].object),delete et[Z];delete $[N.id]}}}function b(N){for(let F in n){let X=n[F],P=N.isInstancedMesh===!0?N.id:0,$=X[P];if($!==void 0){for(let et in $){let Z=$[et];for(let Y in Z)c(Z[Y].object),delete Z[Y];delete $[et]}delete X[P],Object.keys(X).length===0&&delete n[F]}}}function L(){C(),a=!0,r!==i&&(r=i,h(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function m0(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(s.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=h[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Xn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==gn&&x!==Hn&&!b&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Dt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:T}}function x0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Bn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?c(null):h();else{let _=r?0:n,w=_*4,S=m.clippingState||null;l.value=S,S=c(g,u,w,f);for(let E=0;E!==w;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,u,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,S=f;w!==y;++w,S+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Vr=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new _r(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:es});r.uniforms.tEquirect.value=e;let a=new tt(i,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=ln),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Bu=256,_0=3,y0=20,od=256,ld=16,v0=3,S0=new O,M0=new Vt,tl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new tt(new te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=S0}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(M0));let p=new Bs(n,i,c);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bu,ku(t))}_fromTexture(t,e){t.mapping===is||t.mapping===zs?this._setSize(t.image.length===0?Bu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ou(t,!1,!1),n=Math.log2(t)-_0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ou(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b0(),this._integrationMaterial=w0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ld);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-v0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(od*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=T0());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ou(s,t,e){return new Vr(s,{minFilter:_i,generateMipmaps:t,type:Wn,colorSpace:or,depthBuffer:e})}function Hr(s,t,e){return new mn({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:hn,blending:es,depthTest:!1,depthWrite:!1})}function b0(){return Hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${od}u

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
	`)}function w0(){return Hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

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
	`)}function T0(){return Hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y0}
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
	`)}function Gu(){return Hr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zu(){return Hr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===uo||f===fo)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Vr(g.height);return y.fromEquirectangularTexture(s,u),t.set(u,y),u.addEventListener("dispose",h),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===uo||f===fo,y=f===is||f===zs;if(g||y){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new tl(s)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new tl(s)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function o(u,f){return f===uo?u.mapping=is:f===fo&&(u.mapping=zs),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function A0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&rr("WebGLRenderer: "+n+" extension not supported."),i}}}function C0(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function h(g,y){return i[y.id]!==void 0||(y.addEventListener("dispose",o),i[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function c(g){let y=g.attributes;for(let p in y)t.update(y[p],s.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=y!==null?y.array.length:p.array.length/3-1,w=p.count>=65535?mr:pr,S=new w(Math.ceil(_/3)*6,1),E=S.array;if(y!==null){let x=y.array;m=y.version;for(let b=0,L=0;b<_;b+=3){let C=x[b+0],N=x[b+1],F=x[b+2];E[L++]=C,E[L++]=N,E[L++]=N,E[L++]=F,E[L++]=F,E[L++]=C}}else{m=p.version;for(let x=0,b=0;x<_;x+=3){let L=x+0,C=x+1,N=x+2;E[b++]=L,E[b++]=C,E[b++]=C,E[b++]=N,E[b++]=N,E[b++]=L}}S.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,S)}function u(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let y=i[g].deref();y!==void 0&&l(y)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function R0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function h(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function c(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];e.update(y,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function P0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function I0(s,t,e){let n=new WeakMap,i=new we;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let S=o.attributes.position.count*w,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*E*4*d),x=new hr(T,S,E,d);x.type=Hn,x.needsUpdate=!0;let b=w*4;for(let C=0;C<d;C++){let N=p[C],F=m[C],X=_[C],P=S*E*4*C;for(let $=0;$<N.count;$++){let et=$*b;f===!0&&(i.fromBufferAttribute(N,$),T[P+et+0]=i.x,T[P+et+1]=i.y,T[P+et+2]=i.z,T[P+et+3]=0),g===!0&&(i.fromBufferAttribute(F,$),T[P+et+4]=i.x,T[P+et+5]=i.y,T[P+et+6]=i.z,T[P+et+7]=0),y===!0&&(i.fromBufferAttribute(X,$),T[P+et+8]=i.x,T[P+et+9]=i.y,T[P+et+10]=i.z,T[P+et+11]=X.itemSize===4?i.w:1)}}u={count:d,texture:x,size:new Zt(S,E)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<h.length;y++)f+=h[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function L0(s,t,e,n,i){let r=new WeakMap;function a(h){let c=i.render.frame,d=h.geometry,u=t.get(h,d);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var k0={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function D0(s,t,e,n,i,r){let a=new Tn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Ke;c.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new se([0,2,0,0,2,0],2));let d=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tt(c,d),f=new Cr(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,_=null,w=[],S=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){w=E,S=w.length>0&&w[0].isRenderPass===!0;let T=a.width,x=a.height;w.length>0&&o===null&&(o=new Tn(T,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(T,x,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&w.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&h===null&&(h=new xi(T,x),r===!0&&(h.format=yi,h.type=ss)),a.dispose(),a.depthTexture=b?h:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<w.length;L++){let C=w[L];C.setSize&&C.setSize(T,x),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(E,T){if(p||E.toneMapping===jn&&w.length===0)return!1;if(_=T,T!==null){let x=T.width,b=T.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=jn,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=m,p=!0;let x=a,b=o;for(let L=0;L<w.length;L++){let C=w[L];C.enabled!==!1&&(C.render(E,b,x,T),C.needsSwap!==!1&&(x=b,b=b===o?l:o))}if(g!==E.outputColorSpace||y!==E.toneMapping){g=E.outputColorSpace,y=E.toneMapping,d.defines={},jt.getTransfer(g)===oe&&(d.defines.SRGB_TRANSFER="");let L=k0[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(_),E.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var cd=new cn,hd=new xi(1,1),ud=new yr(1),dd=new hr,fd=new Ha,pd=new _r,Vu=[],Hu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),Yu=new Float32Array(4);function Ws(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Vu[i];if(r===void 0&&(r=new Float32Array(i),Vu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ge(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function nl(s,t){let e=Hu[t];e===void 0&&(e=new Int32Array(t),Hu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function N0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function U0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function F0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function B0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function O0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Ge(e,n))return;Yu.set(n),s.uniformMatrix2fv(this.addr,!1,Yu),ze(e,n)}}function G0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Ge(e,n))return;Xu.set(n),s.uniformMatrix3fv(this.addr,!1,Xu),ze(e,n)}}function z0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Ge(e,n))return;Wu.set(n),s.uniformMatrix4fv(this.addr,!1,Wu),ze(e,n)}}function V0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function W0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function X0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function Y0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function Z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function J0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function il(s){return s.version===0&&(s.compareFunction=Sc,s.needsUpdate=!0),s}function $0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=il(hd):r=cd,e.setTexture2D(t||r,i)}function K0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||fd,i)}function Q0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=il(ud):r=pd,e.setTextureCube(t||r,i)}function j0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dd,i)}function tg(s){switch(s){case 5126:return N0;case 35664:return U0;case 35665:return F0;case 35666:return B0;case 35674:return O0;case 35675:return G0;case 35676:return z0;case 5124:case 35670:return V0;case 35667:case 35671:return H0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return Y0;case 36294:return q0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return j0}}function eg(s,t){s.uniform1fv(this.addr,t)}function ng(s,t){let e=Ws(t,this.size,2);s.uniform2fv(this.addr,e)}function ig(s,t){let e=Ws(t,this.size,3);s.uniform3fv(this.addr,e)}function sg(s,t){let e=Ws(t,this.size,4);s.uniform4fv(this.addr,e)}function rg(s,t){let e=Ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ag(s,t){let e=Ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function og(s,t){let e=Ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function lg(s,t){s.uniform1iv(this.addr,t)}function cg(s,t){s.uniform2iv(this.addr,t)}function hg(s,t){s.uniform3iv(this.addr,t)}function ug(s,t){s.uniform4iv(this.addr,t)}function dg(s,t){s.uniform1uiv(this.addr,t)}function fg(s,t){s.uniform2uiv(this.addr,t)}function pg(s,t){s.uniform3uiv(this.addr,t)}function mg(s,t){s.uniform4uiv(this.addr,t)}function gg(s,t,e){let n=this.cache,i=t.length,r=nl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=il(hd):a=cd;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function xg(s,t,e){let n=this.cache,i=t.length,r=nl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||fd,r[a])}function _g(s,t,e){let n=this.cache,i=t.length,r=nl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=il(ud):a=pd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function yg(s,t,e){let n=this.cache,i=t.length,r=nl(e,i);Ge(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||dd,r[a])}function vg(s){switch(s){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}var Uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tg(e.type)}},Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vg(e.type)}},Bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function qu(s,t){s.seq.push(t),s.map[t.id]=t}function Sg(s,t,e){let n=s.name,i=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),a=Dc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){qu(e,h===void 0?new Uc(o,s,t):new Fc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Bc(o),qu(e,d)),e=d}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Sg(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Zu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Mg=37297,bg=0;function wg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ju=new zt;function Tg(s){jt._getMatrix(Ju,jt.workingColorSpace,s);let t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case lr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function $u(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wg(s.getShaderSource(t),o)}else return r}function Eg(s,t){let e=Tg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ag={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[Ir]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function Cg(s,t){let e=Ag[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new O;function Rg(){jt.getLuminanceCoefficients(jo);let s=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Ig(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function zr(s){return s!==""}function Ku(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(s){return s.replace(kg,Dg)}function Dg(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oc(e)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(s){return s.replace(Ng,Ug)}function Ug(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function td(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Fg={[Rr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function Bg(s){return Fg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Og={[zs]:"ENVMAP_MODE_REFRACTION"};function Gg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Og[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zg={[sc]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function Vg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":zg[s.combine]||"ENVMAP_BLENDING_NONE"}function Hg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Bg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Gg(e),d=Vg(e),u=Pg(e),f=Ig(r),g=i.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(y=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==jn?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Eg("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=Oc(a),a=Ku(a,e),a=Qu(a,e),o=Oc(o),o=Ku(o,e),o=Qu(o,e),a=ju(a),o=ju(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+y+a,w=m+p+o,S=Zu(i,i.VERTEX_SHADER,_),E=Zu(i,i.FRAGMENT_SHADER,w);i.attachShader(g,S),i.attachShader(g,E),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(C){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(g)||"",F=i.getShaderInfoLog(S)||"",X=i.getShaderInfoLog(E)||"",P=N.trim(),$=F.trim(),et=X.trim(),Z=!0,Y=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,S,E);else{let B=$u(i,S,"vertex"),Q=$u(i,E,"fragment");Gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+B+`
`+Q)}else P!==""?Dt("WebGLProgram: Program Info Log:",P):($===""||et==="")&&(Y=!1);Y&&(C.diagnostics={runnable:Z,programLog:P,vertexShader:{log:$,prefix:y},fragmentShader:{log:et,prefix:p}})}i.deleteShader(S),i.deleteShader(E),x=new Hs(i,g),b=Lg(i,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(g,Mg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var Wg=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zc(t),e.set(t,n)),n}},zc=class{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}};function Xg(s){return s===zi||s===Fr||s===Br}function Yg(s,t,e,n,i,r){let a=new ur,o=new Gc,l=new Set,h=[],c=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,L,C,N,F){let X=C.fog,P=N.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,et=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=t.get(x.envMap||$,et),Y=u[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&Dt("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,nt=Q!==void 0?Q.length:0,dt=0;P.morphAttributes.position!==void 0&&(dt=1),P.morphAttributes.normal!==void 0&&(dt=2),P.morphAttributes.color!==void 0&&(dt=3);let pt,q,rt,gt;if(Y){let St=ei[Y];pt=St.vertexShader,q=St.fragmentShader}else{pt=x.vertexShader,q=x.fragmentShader;let St=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,St,ce),rt=St.id,gt=ce.id}let Et=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,It=!!x.map,ne=!!x.matcap,$t=!!Z,Ut=$t&&Z.isPMREMTexture===!0,fe=!!x.aoMap,ae=!!x.lightMap,pe=!!x.bumpMap&&x.wireframe===!1,le=!!x.normalMap,Ve=!!x.displacementMap,me=!!x.emissiveMap,He=!!x.metalnessMap,Ae=!!x.roughnessMap,Ze=x.anisotropy>0,U=x.clearcoat>0,Pe=x.diffuseRoughness>0,ge=x.dispersion>0,xe=x.retroreflectivity>0,xt=x.iridescence>0,Ie=x.sheen>0,Lt=x.transmission>0,Ft=Ze&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,G=U&&!!x.clearcoatRoughnessMap,at=Pe&&!!x.diffuseRoughnessMap,st=xt&&!!x.iridescenceMap,ht=xt&&!!x.iridescenceThicknessMap,ft=Ie&&!!x.sheenColorMap,V=Ie&&!!x.sheenRoughnessMap,H=!!x.specularMap,ot=!!x.specularColorMap,R=!!x.specularIntensityMap,it=Lt&&!!x.transmissionMap,j=Lt&&!!x.thicknessMap,_t=!!x.gradientMap,ut=!!x.alphaMap,mt=x.alphaTest>0,Pt=!!x.alphaHash,qt=!!x.extensions,lt=jn;x.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(lt=s.toneMapping);let kt=Ut?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Yt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:pt,fragmentShader:q,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:ne,envMap:$t,envMapMode:$t&&Z.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?kt.length-1:null,envMapSize:Ut?kt[0].width:null,aoMap:fe,lightMap:ae,bumpMap:pe,normalMap:le,displacementMap:Ve,emissiveMap:me,normalMapObjectSpace:le&&x.normalMapType===Su,normalMapTangentSpace:le&&x.normalMapType===Ko,packedNormalMap:le&&x.normalMapType===Ko&&Xg(x.normalMap.format),metalnessMap:He,roughnessMap:Ae,anisotropy:Ze,anisotropyMap:Ft,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:Pe,diffuseRoughnessMap:at,dispersion:ge,retroreflection:xe,iridescence:xt,iridescenceMap:st,iridescenceThicknessMap:ht,sheen:Ie,sheenColorMap:ft,sheenRoughnessMap:V,specularMap:H,specularColorMap:ot,specularIntensityMap:R,transmission:Lt,transmissionMap:it,thicknessMap:j,gradientMap:_t,opaque:x.transparent===!1&&x.blending===Gs&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:mt,alphaHash:Pt,combine:x.combine,mapUv:It&&f(x.map.channel),aoMapUv:fe&&f(x.aoMap.channel),lightMapUv:ae&&f(x.lightMap.channel),bumpMapUv:pe&&f(x.bumpMap.channel),normalMapUv:le&&f(x.normalMap.channel),displacementMapUv:Ve&&f(x.displacementMap.channel),emissiveMapUv:me&&f(x.emissiveMap.channel),metalnessMapUv:He&&f(x.metalnessMap.channel),roughnessMapUv:Ae&&f(x.roughnessMap.channel),anisotropyMapUv:Ft&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(x.sheenRoughnessMap.channel),specularMapUv:H&&f(x.specularMap.channel),specularColorMapUv:ot&&f(x.specularColorMap.channel),specularIntensityMapUv:R&&f(x.specularIntensityMap.channel),transmissionMapUv:it&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ut&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(le||Ze),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(It||ut),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:dt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&jt.getTransfer(x.map.colorSpace)===oe,decodeVideoTextureEmissive:me&&x.emissiveMap.isVideoTexture===!0&&jt.getTransfer(x.emissiveMap.colorSpace)===oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&x.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function y(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)b.push(L),b.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=u[x.type],L;if(b){let C=ei[b];L=Nu.clone(C.uniforms)}else L=x.uniforms;return L}function w(x,b){let L=c.get(b);return L!==void 0?++L.usedTimes:(L=new Hg(s,b,x,i),h.push(L),c.set(b,L)),L}function S(x){if(--x.usedTimes===0){let b=h.indexOf(x);h[b]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function qg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Zg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ed(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function nd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,p,m){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},s[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=g,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=p,_.group=m),t++,_}function l(u,f,g,y,p,m,_){_.reversedDepth===!0&&(p=-p);let w=o(u,f,g,y,p,m);g.transmission>0?n.push(w):g.transparent===!0?i.push(w):e.push(w)}function h(u,f,g,y,p,m){let _=o(u,f,g,y,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?i.unshift(_):e.unshift(_)}function c(u,f){e.length>1&&e.sort(u||Zg),n.length>1&&n.sort(f||ed),i.length>1&&i.sort(f||ed)}function d(){for(let u=t,f=s.length;u<f;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:h,finish:d,sort:c}}function Jg(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new nd,s.set(n,[a])):i>=r.length?(a=new nd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function $g(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Vt};break;case"SpotLight":e={position:new O,direction:new O,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function Kg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Qg=0;function jg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function tx(s){let t=new $g,e=Kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new O);let i=new O,r=new Me,a=new Me;function o(h){let c=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,_=0,w=0,S=0,E=0,T=0,x=0,b=0,L=0,C=0;h.sort(jg);for(let F=0,X=h.length;F<X;F++){let P=h[F],$=P.color,et=P.intensity,Z=P.distance,Y=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zi?Y=P.shadow.map.texture:Y=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=$.r*et,d+=$.g*et,u+=$.b*et;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],et);C++}else if(P.isSunLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,nt=e.get(P);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=nt,n.sunShadowMap[g]=Y;let dt=Q.getViewportCount();for(let pt=0;pt<dt;pt++)n.sunShadowMatrix[y+pt]=Q.getMatrix(pt),n.sunShadowCascade[y+pt]=Q._cascadeData[pt];y+=dt,g++}n.sun[f]=B,f++}else if(P.isDirectionalLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,nt=e.get(P);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,n.directionalShadow[p]=nt,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=B,p++}else if(P.isSpotLight){let B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy($).multiplyScalar(et),B.distance=Z,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[_]=B;let Q=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,Q.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[_]=Q.matrix,P.castShadow){let nt=e.get(P);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,n.spotShadow[_]=nt,n.spotShadowMap[_]=Y,x++}_++}else if(P.isRectAreaLight){let B=t.get(P);B.color.copy($).multiplyScalar(et),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=B,w++}else if(P.isPointLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let Q=P.shadow,nt=e.get(P);nt.shadowIntensity=Q.intensity,nt.shadowBias=Q.bias,nt.shadowNormalBias=Q.normalBias,nt.shadowRadius=Q.radius,nt.shadowMapSize=Q.mapSize,nt.shadowCameraNear=Q.camera.near,nt.shadowCameraFar=Q.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=B,m++}else if(P.isHemisphereLight){let B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(et),B.groundColor.copy(P.groundColor).multiplyScalar(et),n.hemi[S]=B,S++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==_||N.rectAreaLength!==w||N.hemiLength!==S||N.numSunShadows!==g||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==x||N.numSpotMaps!==b||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=C,N.sunLength=f,N.directionalLength=p,N.pointLength=m,N.spotLength=_,N.rectAreaLength=w,N.hemiLength=S,N.numSunShadows=g,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=x,N.numSpotMaps=b,N.numLightProbes=C,n.version=Qg++)}function l(h,c){let d=0,u=0,f=0,g=0,y=0,p=0,m=c.matrixWorldInverse;for(let _=0,w=h.length;_<w;_++){let S=h[_];if(S.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),u++}else if(S.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function id(s){let t=new tx(s),e=[],n=[],i=[];function r(d){c.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function ex(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new id(s),t.set(i,[o])):r>=a.length?(o=new id(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`,sx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],rx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],sd=new Me,Gr=new O,Nc=new O;function ax(s,t,e){let n=new Ni,i=new Zt,r=new Zt,a=new we,o=new $a,l=new Ka,h={},c=e.maxTextureSize,d={[Gi]:hn,[hn]:Gi,[un]:un},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new tt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let m=this.type;this.render=function(T,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===ho&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let L=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(es),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=m!==this.type;X&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach($=>$.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,$=T.length;P<$;P++){let et=T[P],Z=et.shadow;if(Z===void 0){Dt("WebGLShadowMap:",et,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let Y=Z.getFrameExtents();i.multiply(Y),r.copy(Z.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/Y.x),i.x=r.x*Y.x,Z.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/Y.y),i.y=r.y*Y.y,Z.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=B,Z.map===null||X===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Os){if(et.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Tn(i.x,i.y,{format:zi,type:Wn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),Z.map.texture.name=et.name+".shadowMap",Z.map.depthTexture=new xi(i.x,i.y,Hn),Z.map.depthTexture.name=et.name+".shadowMapDepth",Z.map.depthTexture.format=pi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=qe,Z.map.depthTexture.magFilter=qe}else et.isPointLight?(Z.map=new Vr(i.x),Z.map.depthTexture=new yr(i.x,Vn)):(Z.map=new Tn(i.x,i.y),Z.map.depthTexture=new xi(i.x,i.y,Vn)),Z.map.depthTexture.name=et.name+".shadowMap",Z.map.depthTexture.format=pi,this.type===Rr?(Z.map.depthTexture.compareFunction=B?vc:yc,Z.map.depthTexture.minFilter=ln,Z.map.depthTexture.magFilter=ln):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=qe,Z.map.depthTexture.magFilter=qe);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==i.x||Z.map.height!==i.y)&&Z.map.setSize(i.x,i.y);let Q=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();et.isPointLight!==!0&&Z.updateMatrices(et,b);let nt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:b.layers;for(let dt=0;dt<Q;dt++){let pt=Z.getCamera(dt);if(et.isPointLight){let q=Z.camera,rt=Z.matrix,gt=et.distance||q.far;gt!==q.far&&(q.far=gt,q.updateProjectionMatrix()),Gr.setFromMatrixPosition(et.matrixWorld),q.position.copy(Gr),Nc.copy(q.position),Nc.add(sx[dt]),q.up.copy(rx[dt]),q.lookAt(Nc),q.updateMatrixWorld(),rt.makeTranslation(-Gr.x,-Gr.y,-Gr.z),sd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(sd,q.coordinateSystem,q.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)s.setRenderTarget(Z.map,dt),s.clear();else{dt===0&&(s.setRenderTarget(Z.map),s.clear());let q=Z.getViewport(dt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),F.viewport(a)}n=Z.getFrustum(dt),S(x,b,pt,et,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===Os&&_(Z,b),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(L,C,N)};function _(T,x){let b=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Tn(i.x,i.y,{format:zi,type:Wn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,b,u,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,b,f,y,null)}function w(T,x,b,L){let C=null,N=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,X=x.uuid,P=h[F];P===void 0&&(P={},h[F]=P);let $=P[X];$===void 0&&($=C.clone(),P[X]=$,x.addEventListener("dispose",E)),C=$}if(C.visible=x.visible,C.wireframe=x.wireframe,L===Os?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=b}return C}function S(T,x,b,L,C,N){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Os)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let P=t.update(T),$=T.material;if(Array.isArray($)){let et=P.groups;for(let Z=0,Y=et.length;Z<Y;Z++){let B=et[Z],Q=$[B.materialIndex];if(Q&&Q.visible){let nt=w(T,Q,L,N);T.onBeforeShadow(s,T,x,b,P,nt,B),s.renderBufferDirect(b,null,P,nt,T,B),T.onAfterShadow(s,T,x,b,P,nt,B)}}}else if($.visible){let et=w(T,$,L,N);T.onBeforeShadow(s,T,x,b,P,et,null),s.renderBufferDirect(b,null,P,et,T,null),T.onAfterShadow(s,T,x,b,P,et,null)}}let X=T.children;for(let P=0,$=X.length;P<$;P++)S(X[P],x,b,L,C,N)}function E(T){T.target.removeEventListener("dispose",E);for(let b in h){let L=h[b],C=T.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function ox(s,t){function e(){let R=!1,it=new we,j=null,_t=new we(0,0,0,0);return{setMask:function(ut){j!==ut&&!R&&(s.colorMask(ut,ut,ut,ut),j=ut)},setLocked:function(ut){R=ut},setClear:function(ut,mt,Pt,qt,lt){lt===!0&&(ut*=qt,mt*=qt,Pt*=qt),it.set(ut,mt,Pt,qt),_t.equals(it)===!1&&(s.clearColor(ut,mt,Pt,qt),_t.copy(it))},reset:function(){R=!1,j=null,_t.set(-1,0,0,0)}}}function n(){let R=!1,it=!1,j=null,_t=null,ut=null;return{setReversed:function(mt){if(it!==mt){let Pt=t.get("EXT_clip_control");mt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),it=mt;let qt=ut;ut=null,this.setClear(qt)}},getReversed:function(){return it},setTest:function(mt){mt?ct(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(mt){j!==mt&&!R&&(s.depthMask(mt),j=mt)},setFunc:function(mt){if(it&&(mt=Lu[mt]),_t!==mt){switch(mt){case Ia:s.depthFunc(s.NEVER);break;case La:s.depthFunc(s.ALWAYS);break;case ka:s.depthFunc(s.LESS);break;case Cs:s.depthFunc(s.LEQUAL);break;case Da:s.depthFunc(s.EQUAL);break;case Na:s.depthFunc(s.GEQUAL);break;case Ua:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_t=mt}},setLocked:function(mt){R=mt},setClear:function(mt){ut!==mt&&(ut=mt,it&&(mt=1-mt),s.clearDepth(mt))},reset:function(){R=!1,j=null,_t=null,ut=null,it=!1}}}function i(){let R=!1,it=null,j=null,_t=null,ut=null,mt=null,Pt=null,qt=null,lt=null;return{setTest:function(kt){R||(kt?ct(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(kt){it!==kt&&!R&&(s.stencilMask(kt),it=kt)},setFunc:function(kt,Yt,St){(j!==kt||_t!==Yt||ut!==St)&&(s.stencilFunc(kt,Yt,St),j=kt,_t=Yt,ut=St)},setOp:function(kt,Yt,St){(mt!==kt||Pt!==Yt||qt!==St)&&(s.stencilOp(kt,Yt,St),mt=kt,Pt=Yt,qt=St)},setLocked:function(kt){R=kt},setClear:function(kt){lt!==kt&&(s.clearStencil(kt),lt=kt)},reset:function(){R=!1,it=null,j=null,_t=null,ut=null,mt=null,Pt=null,qt=null,lt=null}}}let r=new e,a=new n,o=new i,l={},h=new WeakMap,c={},d={},u={},f=new WeakMap,g=[],y=null,p=!1,m=null,_=null,w=null,S=null,E=null,T=null,x=null,b=new Vt(0,0,0),L=0,C=!1,N=null,F=null,X=null,P=null,$=null,et=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Y=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),Z=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),Z=Y>=2);let Q=null,nt={},dt=s.getParameter(s.SCISSOR_BOX),pt=s.getParameter(s.VIEWPORT),q=new we().fromArray(dt),rt=new we().fromArray(pt);function gt(R,it,j,_t){let ut=new Uint8Array(4),mt=s.createTexture();s.bindTexture(R,mt),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<j;Pt++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,_t,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(it+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return mt}let Et={};Et[s.TEXTURE_2D]=gt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=gt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=gt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=gt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(Cs),pe(!1),le(jl),ct(s.CULL_FACE),fe(es);function ct(R){c[R]!==!0&&(s.enable(R),c[R]=!0)}function Nt(R){c[R]!==!1&&(s.disable(R),c[R]=!1)}function ue(R,it){return u[R]!==it?(s.bindFramebuffer(R,it),u[R]=it,R===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=it),R===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=it),!0):!1}function It(R,it){let j=g,_t=!1;if(R){j=f.get(it),j===void 0&&(j=[],f.set(it,j));let ut=R.textures;if(j.length!==ut.length||j[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Pt=ut.length;mt<Pt;mt++)j[mt]=s.COLOR_ATTACHMENT0+mt;j.length=ut.length,_t=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,_t=!0);_t&&s.drawBuffers(j)}function ne(R){return y!==R?(s.useProgram(R),y=R,!0):!1}let $t={[ns]:s.FUNC_ADD,[tu]:s.FUNC_SUBTRACT,[eu]:s.FUNC_REVERSE_SUBTRACT};$t[nu]=s.MIN,$t[iu]=s.MAX;let Ut={[su]:s.ZERO,[ru]:s.ONE,[au]:s.SRC_COLOR,[nc]:s.SRC_ALPHA,[du]:s.SRC_ALPHA_SATURATE,[hu]:s.DST_COLOR,[lu]:s.DST_ALPHA,[ou]:s.ONE_MINUS_SRC_COLOR,[ic]:s.ONE_MINUS_SRC_ALPHA,[uu]:s.ONE_MINUS_DST_COLOR,[cu]:s.ONE_MINUS_DST_ALPHA,[fu]:s.CONSTANT_COLOR,[pu]:s.ONE_MINUS_CONSTANT_COLOR,[mu]:s.CONSTANT_ALPHA,[gu]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(R,it,j,_t,ut,mt,Pt,qt,lt,kt){if(R===es){p===!0&&(Nt(s.BLEND),p=!1);return}if(p===!1&&(ct(s.BLEND),p=!0),R!==jh){if(R!==m||kt!==C){if((_!==ns||E!==ns)&&(s.blendEquation(s.FUNC_ADD),_=ns,E=ns),kt)switch(R){case Gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pr:s.blendFunc(s.ONE,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ec:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",R);break}else switch(R){case Gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tc:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",R);break}w=null,S=null,T=null,x=null,b.set(0,0,0),L=0,m=R,C=kt}return}ut=ut||it,mt=mt||j,Pt=Pt||_t,(it!==_||ut!==E)&&(s.blendEquationSeparate($t[it],$t[ut]),_=it,E=ut),(j!==w||_t!==S||mt!==T||Pt!==x)&&(s.blendFuncSeparate(Ut[j],Ut[_t],Ut[mt],Ut[Pt]),w=j,S=_t,T=mt,x=Pt),(qt.equals(b)===!1||lt!==L)&&(s.blendColor(qt.r,qt.g,qt.b,lt),b.copy(qt),L=lt),m=R,C=!1}function ae(R,it){R.side===un?Nt(s.CULL_FACE):ct(s.CULL_FACE);let j=R.side===hn;it&&(j=!j),pe(j),R.blending===Gs&&R.transparent===!1?fe(es):fe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let _t=R.stencilWrite;o.setTest(_t),_t&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),me(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(R){N!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),N=R)}function le(R){R!==Kh?(ct(s.CULL_FACE),R!==F&&(R===jl?s.cullFace(s.BACK):R===Qh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),F=R}function Ve(R){R!==X&&(Z&&s.lineWidth(R),X=R)}function me(R,it,j){R?(ct(s.POLYGON_OFFSET_FILL),(P!==it||$!==j)&&(P=it,$=j,a.getReversed()&&(it=-it,j=-j),s.polygonOffset(it,j))):Nt(s.POLYGON_OFFSET_FILL)}function He(R){R?ct(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function Ae(R){R===void 0&&(R=s.TEXTURE0+et-1),Q!==R&&(s.activeTexture(R),Q=R)}function Ze(R,it,j){j===void 0&&(Q===null?j=s.TEXTURE0+et-1:j=Q);let _t=nt[j];_t===void 0&&(_t={type:void 0,texture:void 0},nt[j]=_t),(_t.type!==R||_t.texture!==it)&&(Q!==j&&(s.activeTexture(j),Q=j),s.bindTexture(R,it||Et[R]),_t.type=R,_t.texture=it)}function U(){let R=nt[Q];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Pe(){try{s.compressedTexImage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function xe(){try{s.texSubImage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function xt(){try{s.texSubImage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function Ie(){try{s.compressedTexSubImage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function Ft(){try{s.texStorage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function A(){try{s.texStorage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function v(){try{s.texImage2D(...arguments)}catch(R){Gt("WebGLState:",R)}}function G(){try{s.texImage3D(...arguments)}catch(R){Gt("WebGLState:",R)}}function at(R){return d[R]!==void 0?d[R]:s.getParameter(R)}function st(R,it){d[R]!==it&&(s.pixelStorei(R,it),d[R]=it)}function ht(R){q.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),q.copy(R))}function ft(R){rt.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),rt.copy(R))}function V(R,it){let j=h.get(it);j===void 0&&(j=new WeakMap,h.set(it,j));let _t=j.get(R);_t===void 0&&(_t=s.getUniformBlockIndex(it,R.name),s.uniformBlockBinding(it,_t,_t),j.set(R,_t))}function H(R,it,j){let ut=h.get(it).get(R);l[ut]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ut,j),l[ut]=j)}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},d={},Q=null,nt={},u={},l={},f=new WeakMap,g=[],y=null,p=!1,m=null,_=null,w=null,S=null,E=null,T=null,x=null,b=new Vt(0,0,0),L=0,C=!1,N=null,F=null,X=null,P=null,$=null,q.set(0,0,s.canvas.width,s.canvas.height),rt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Nt,bindFramebuffer:ue,drawBuffers:It,useProgram:ne,setBlending:fe,setMaterial:ae,setFlipSided:pe,setCullFace:le,setLineWidth:Ve,setPolygonOffset:me,setScissorTest:He,activeTexture:Ae,bindTexture:Ze,unbindTexture:U,compressedTexImage2D:Pe,compressedTexImage3D:ge,texImage2D:v,texImage3D:G,pixelStorei:st,getParameter:at,updateUBOMapping:V,uniformBlockBinding:H,texStorage2D:Ft,texStorage3D:A,texSubImage2D:xe,texSubImage3D:xt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Lt,scissor:ht,viewport:ft,reset:ot}}function lx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Zt,c=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return p?new OffscreenCanvas(A,v):cr("canvas")}function _(A,v,G){let at=1,st=Ft(A);if((st.width>G||st.height>G)&&(at=G/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ht=Math.floor(at*st.width),ft=Math.floor(at*st.height);u===void 0&&(u=m(ht,ft));let V=v?m(ht,ft):u;return V.width=ht,V.height=ft,V.getContext("2d").drawImage(A,0,0,ht,ft),Dt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ht+"x"+ft+")."),V}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function w(A){return A.generateMipmaps}function S(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(A,v,G,at,st,ht=!1){if(A!==null){if(s[A]!==void 0)return s[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft;at&&(ft=t.get("EXT_texture_norm16"),ft||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=v;if(v===s.RED&&(G===s.FLOAT&&(V=s.R32F),G===s.HALF_FLOAT&&(V=s.R16F),G===s.UNSIGNED_BYTE&&(V=s.R8),G===s.UNSIGNED_SHORT&&ft&&(V=ft.R16_EXT),G===s.SHORT&&ft&&(V=ft.R16_SNORM_EXT)),v===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(V=s.R8UI),G===s.UNSIGNED_SHORT&&(V=s.R16UI),G===s.UNSIGNED_INT&&(V=s.R32UI),G===s.BYTE&&(V=s.R8I),G===s.SHORT&&(V=s.R16I),G===s.INT&&(V=s.R32I)),v===s.RG&&(G===s.FLOAT&&(V=s.RG32F),G===s.HALF_FLOAT&&(V=s.RG16F),G===s.UNSIGNED_BYTE&&(V=s.RG8),G===s.UNSIGNED_SHORT&&ft&&(V=ft.RG16_EXT),G===s.SHORT&&ft&&(V=ft.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(V=s.RG8UI),G===s.UNSIGNED_SHORT&&(V=s.RG16UI),G===s.UNSIGNED_INT&&(V=s.RG32UI),G===s.BYTE&&(V=s.RG8I),G===s.SHORT&&(V=s.RG16I),G===s.INT&&(V=s.RG32I)),v===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(V=s.RGB8UI),G===s.UNSIGNED_SHORT&&(V=s.RGB16UI),G===s.UNSIGNED_INT&&(V=s.RGB32UI),G===s.BYTE&&(V=s.RGB8I),G===s.SHORT&&(V=s.RGB16I),G===s.INT&&(V=s.RGB32I)),v===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),G===s.UNSIGNED_INT&&(V=s.RGBA32UI),G===s.BYTE&&(V=s.RGBA8I),G===s.SHORT&&(V=s.RGBA16I),G===s.INT&&(V=s.RGBA32I)),v===s.RGB&&(G===s.UNSIGNED_SHORT&&ft&&(V=ft.RGB16_EXT),G===s.SHORT&&ft&&(V=ft.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(V=s.R11F_G11F_B10F)),v===s.RGBA){let H=ht?lr:jt.getTransfer(st);G===s.FLOAT&&(V=s.RGBA32F),G===s.HALF_FLOAT&&(V=s.RGBA16F),G===s.UNSIGNED_BYTE&&(V=H===oe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&ft&&(V=ft.RGBA16_EXT),G===s.SHORT&&ft&&(V=ft.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function x(A,v){let G;return A?v===null||v===Vn||v===ss?G=s.DEPTH24_STENCIL8:v===Hn?G=s.DEPTH32F_STENCIL8:v===Vs&&(G=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vn||v===ss?G=s.DEPTH_COMPONENT24:v===Hn?G=s.DEPTH_COMPONENT32F:v===Vs&&(G=s.DEPTH_COMPONENT16),G}function b(A,v){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==ln?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function L(A){let v=new WeakRef(A);n.get(A).__ref=v,g.add(v),y.register(A,v,v)}function C(A){let v=n.get(A).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function N(A){X(A.target)}function F(A){P(A.target)}function X(A){A.removeEventListener("dispose",N),C(A),et(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&d.delete(A)}function P(A){A.removeEventListener("dispose",F),C(A),Y(A)}function $(){for(let A of g){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):X(v))}g.clear(),d.clear()}function et(A){let v=n.get(A);if(v.__webglInit===void 0)return;let G=A.source,at=f.get(G);if(at){let st=at[v.__cacheKey];st.usedTimes--,st.usedTimes===0&&Z(A),Object.keys(at).length===0&&f.delete(G)}n.remove(A)}function Z(A){let v=n.get(A);s.deleteTexture(v.__webglTexture);let G=A.source,at=f.get(G);delete at[v.__cacheKey],a.memory.textures--}function Y(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&X(G),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(v.__webglFramebuffer[st]))for(let ht=0;ht<v.__webglFramebuffer[st].length;ht++)s.deleteFramebuffer(v.__webglFramebuffer[st][ht]);else s.deleteFramebuffer(v.__webglFramebuffer[st]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[st])}else{if(Array.isArray(v.__webglFramebuffer))for(let st=0;st<v.__webglFramebuffer.length;st++)s.deleteFramebuffer(v.__webglFramebuffer[st]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let st=0;st<v.__webglColorRenderbuffer.length;st++)v.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[st]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let at=A.textures;for(let st=0,ht=at.length;st<ht;st++){let ft=n.get(at[st]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(at[st])}n.remove(A)}let B=0;function Q(){B=0}function nt(){return B}function dt(A){B=A}function pt(){let A=B;return A>=i.maxTextures&&Dt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,A}function q(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function rt(A,v){let G=n.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let at=A.image;if(at===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(G,A,v);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+v)}function gt(A,v){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){ae(G,A,v);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+v)}function Et(A,v){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){ae(G,A,v);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+v)}function ct(A,v){let G=n.get(A);if(A.version>0&&G.__version!==A.version){pe(G,A,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+v)}let Nt={[On]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[Ba]:s.MIRRORED_REPEAT},ue={[qe]:s.NEAREST,[yu]:s.NEAREST_MIPMAP_NEAREST,[Lr]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[po]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},It={[bu]:s.NEVER,[Sc]:s.ALWAYS,[wu]:s.LESS,[yc]:s.LEQUAL,[Tu]:s.EQUAL,[vc]:s.GEQUAL,[Eu]:s.GREATER,[Au]:s.NOTEQUAL};function ne(A,v){if(v.type===Hn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ln||v.magFilter===po||v.magFilter===Lr||v.magFilter===_i||v.minFilter===ln||v.minFilter===po||v.minFilter===Lr||v.minFilter===_i)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Nt[v.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Nt[v.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Nt[v.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ue[v.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ue[v.minFilter]),v.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,It[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===qe||v.minFilter!==Lr&&v.minFilter!==_i||v.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function $t(A,v){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",N),L(v));let at=v.source,st=f.get(at);st===void 0&&(st={},f.set(at,st));let ht=q(v);if(ht!==A.__cacheKey){st[ht]===void 0&&(st[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[ht].usedTimes++;let ft=st[A.__cacheKey];ft!==void 0&&(st[A.__cacheKey].usedTimes--,ft.usedTimes===0&&Z(v)),A.__cacheKey=ht,A.__webglTexture=st[ht].texture}return G}function Ut(A,v,G){return Math.floor(Math.floor(A/G)/v)}function fe(A,v,G,at){let ht=A.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,G,at,v.data);else{ht.sort((R,it)=>R.start-it.start);let ft=0;for(let R=1;R<ht.length;R++){let it=ht[ft],j=ht[R],_t=it.start+it.count,ut=Ut(j.start,v.width,4),mt=Ut(it.start,v.width,4);j.start<=_t+1&&ut===mt&&Ut(j.start+j.count-1,v.width,4)===ut?it.count=Math.max(it.count,j.start+j.count-it.start):(++ft,ht[ft]=j)}ht.length=ft+1;let V=e.getParameter(s.UNPACK_ROW_LENGTH),H=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let R=0,it=ht.length;R<it;R++){let j=ht[R],_t=Math.floor(j.start/4),ut=Math.ceil(j.count/4),mt=_t%v.width,Pt=Math.floor(_t/v.width),qt=ut,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(s.TEXTURE_2D,0,mt,Pt,qt,lt,G,at,v.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,V),e.pixelStorei(s.UNPACK_SKIP_PIXELS,H),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function ae(A,v,G){let at=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=s.TEXTURE_3D);let st=$t(A,v),ht=v.source;e.bindTexture(at,A.__webglTexture,s.TEXTURE0+G);let ft=n.get(ht);if(ht.version!==ft.__version||st===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let lt=jt.getPrimaries(jt.workingColorSpace),kt=v.colorSpace===vi?null:jt.getPrimaries(v.colorSpace),Yt=v.colorSpace===vi||lt===kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let H=_(v.image,!1,i.maxTextureSize);H=Lt(v,H);let ot=r.convert(v.format,v.colorSpace),R=r.convert(v.type),it=T(v.internalFormat,ot,R,v.normalized,v.colorSpace,v.isVideoTexture);ne(at,v);let j,_t=v.mipmaps,ut=v.isVideoTexture!==!0,mt=ft.__version===void 0||st===!0,Pt=ht.dataReady,qt=b(v,H);if(v.isDepthTexture)it=x(v.format===yi,v.type),mt&&(ut?e.texStorage2D(s.TEXTURE_2D,1,it,H.width,H.height):e.texImage2D(s.TEXTURE_2D,0,it,H.width,H.height,0,ot,R,null));else if(v.isDataTexture)if(_t.length>0){ut&&mt&&e.texStorage2D(s.TEXTURE_2D,qt,it,_t[0].width,_t[0].height);for(let lt=0,kt=_t.length;lt<kt;lt++)j=_t[lt],ut?Pt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,j.width,j.height,ot,R,j.data):e.texImage2D(s.TEXTURE_2D,lt,it,j.width,j.height,0,ot,R,j.data);v.generateMipmaps=!1}else ut?(mt&&e.texStorage2D(s.TEXTURE_2D,qt,it,H.width,H.height),Pt&&fe(v,H,ot,R)):e.texImage2D(s.TEXTURE_2D,0,it,H.width,H.height,0,ot,R,H.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ut&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,it,_t[0].width,_t[0].height,H.depth);for(let lt=0,kt=_t.length;lt<kt;lt++)if(j=_t[lt],v.format!==Xn)if(ot!==null)if(ut){if(Pt)if(v.layerUpdates.size>0){let Yt=Cc(j.width,j.height,v.format,v.type);for(let St of v.layerUpdates){let ce=j.data.subarray(St*Yt/j.data.BYTES_PER_ELEMENT,(St+1)*Yt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,St,j.width,j.height,1,ot,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,H.depth,ot,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,it,j.width,j.height,H.depth,0,j.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,H.depth,ot,R,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,it,j.width,j.height,H.depth,0,ot,R,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ut&&mt&&e.texStorage2D(s.TEXTURE_2D,qt,it,_t[0].width,_t[0].height);for(let lt=0,kt=_t.length;lt<kt;lt++)j=_t[lt],v.format!==Xn?ot!==null?ut?Pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,j.width,j.height,ot,j.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,it,j.width,j.height,0,j.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Pt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,j.width,j.height,ot,R,j.data):e.texImage2D(s.TEXTURE_2D,lt,it,j.width,j.height,0,ot,R,j.data)}else if(v.isDataArrayTexture)if(ut){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,qt,it,H.width,H.height,H.depth),Pt)if(v.layerUpdates.size>0){let lt=Cc(H.width,H.height,v.format,v.type);for(let kt of v.layerUpdates){let Yt=H.data.subarray(kt*lt/H.data.BYTES_PER_ELEMENT,(kt+1)*lt/H.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,kt,H.width,H.height,1,ot,R,Yt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,ot,R,H.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,it,H.width,H.height,H.depth,0,ot,R,H.data);else if(v.isData3DTexture)ut?(mt&&e.texStorage3D(s.TEXTURE_3D,qt,it,H.width,H.height,H.depth),Pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,ot,R,H.data)):e.texImage3D(s.TEXTURE_3D,0,it,H.width,H.height,H.depth,0,ot,R,H.data);else if(v.isFramebufferTexture){if(mt)if(ut)e.texStorage2D(s.TEXTURE_2D,qt,it,H.width,H.height);else{let lt=H.width,kt=H.height;for(let Yt=0;Yt<qt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,it,lt,kt,0,ot,R,null),lt>>=1,kt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in s){let lt=s.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),H.parentNode!==lt){lt.appendChild(H),d.add(v),lt.onpaint=kt=>{let Yt=kt.changedElements;for(let St of d)Yt.includes(St.image)&&(St.needsUpdate=!0)},lt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,H);else{let Yt=s.RGBA,St=s.RGBA,ce=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Yt,St,ce,H)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_t.length>0){if(ut&&mt){let lt=Ft(_t[0]);e.texStorage2D(s.TEXTURE_2D,qt,it,lt.width,lt.height)}for(let lt=0,kt=_t.length;lt<kt;lt++)j=_t[lt],ut?Pt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,ot,R,j):e.texImage2D(s.TEXTURE_2D,lt,it,ot,R,j);v.generateMipmaps=!1}else if(ut){if(mt){let lt=Ft(H);e.texStorage2D(s.TEXTURE_2D,qt,it,lt.width,lt.height)}Pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,R,H)}else e.texImage2D(s.TEXTURE_2D,0,it,ot,R,H);w(v)&&v.mipmapsAutoUpdate===!0&&S(at),ft.__version=ht.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function pe(A,v,G){if(v.image.length!==6)return;let at=$t(A,v),st=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);let ht=n.get(st);if(st.version!==ht.__version||at===!0){e.activeTexture(s.TEXTURE0+G);let ft=jt.getPrimaries(jt.workingColorSpace),V=v.colorSpace===vi?null:jt.getPrimaries(v.colorSpace),H=v.colorSpace===vi||ft===V?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let ot=v.isCompressedTexture||v.image[0].isCompressedTexture,R=v.image[0]&&v.image[0].isDataTexture,it=[];for(let St=0;St<6;St++)!ot&&!R?it[St]=_(v.image[St],!0,i.maxCubemapSize):it[St]=R?v.image[St].image:v.image[St],it[St]=Lt(v,it[St]);let j=it[0],_t=r.convert(v.format,v.colorSpace),ut=r.convert(v.type),mt=T(v.internalFormat,_t,ut,v.normalized,v.colorSpace),Pt=v.isVideoTexture!==!0,qt=ht.__version===void 0||at===!0,lt=st.dataReady,kt=b(v,j);ne(s.TEXTURE_CUBE_MAP,v);let Yt;if(v.isDepthTexture){if(mt=x(v.format===yi,v.type),qt)if(Pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,j.width,j.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,j.width,j.height,0,_t,ut,null)}else if(ot){Pt&&qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,mt,j.width,j.height);for(let St=0;St<6;St++){Yt=it[St].mipmaps;for(let ce=0;ce<Yt.length;ce++){let We=Yt[ce];v.format!==Xn?_t!==null?Pt?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce,0,0,We.width,We.height,_t,We.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce,mt,We.width,We.height,0,We.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce,0,0,We.width,We.height,_t,ut,We.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce,mt,We.width,We.height,0,_t,ut,We.data)}}}else{if(Yt=v.mipmaps,Pt&&qt){Yt.length>0&&kt++;let St=Ft(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,mt,St.width,St.height)}for(let St=0;St<6;St++)if(R){Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,it[St].width,it[St].height,_t,ut,it[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,it[St].width,it[St].height,0,_t,ut,it[St].data);for(let ce=0;ce<Yt.length;ce++){let bi=Yt[ce].image[St].image;Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce+1,0,0,bi.width,bi.height,_t,ut,bi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce+1,mt,bi.width,bi.height,0,_t,ut,bi.data)}}else{Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,_t,ut,it[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,_t,ut,it[St]);for(let ce=0;ce<Yt.length;ce++){let We=Yt[ce];Pt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce+1,0,0,_t,ut,We.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ce+1,mt,_t,ut,We.image[St])}}}w(v)&&v.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),ht.__version=st.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function le(A,v,G,at,st,ht){let ft=r.convert(G.format,G.colorSpace),V=r.convert(G.type),H=T(G.internalFormat,ft,V,G.normalized,G.colorSpace),ot=n.get(v),R=n.get(G);if(R.__renderTarget=v,!ot.__hasExternalTextures){let it=Math.max(1,v.width>>ht),j=Math.max(1,v.height>>ht);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,ht,H,it,j,v.depth,0,ft,V,null):e.texImage2D(st,ht,H,it,j,0,ft,V,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),xt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,st,R.__webglTexture,0,xe(v)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,st,R.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(A,v,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),v.depthBuffer){let at=v.depthTexture,st=at&&at.isDepthTexture?at.type:null,ht=x(v.stencilBuffer,st),ft=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(v),ht,v.width,v.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(v),ht,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ht,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,A)}else{let at=v.textures;for(let st=0;st<at.length;st++){let ht=at[st],ft=r.convert(ht.format,ht.colorSpace),V=r.convert(ht.type),H=T(ht.internalFormat,ft,V,ht.normalized,ht.colorSpace);xt(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(v),H,v.width,v.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(v),H,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,H,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(A,v,G){let at=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(v.depthTexture);st.__renderTarget=v;let ht=at?v.depthTexture.image[0]:v.depthTexture.image;(!st.__webglTexture||ht.width!==v.width||ht.height!==v.height)&&(ht.width=v.width,ht.height=v.height,v.depthTexture.needsUpdate=!0),at?ct(v.depthTexture,0):rt(v.depthTexture,0);let ft=st.__webglTexture,V=xe(v),H=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ot=v.depthTexture.format===yi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===pi)xt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,H,ft,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,ot,H,ft,0);else if(v.depthTexture.format===yi)xt(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,H,ft,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,ot,H,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(A){let v=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let at=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){let st=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),v.__depthDisposeCallback=st}v.__boundDepthTexture=at}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let at=0;at<6;at++)me(v.__webglFramebuffer[at],A,at);else A.texture.mipmaps.length>0?me(v.__webglFramebuffer[0],A,0):me(v.__webglFramebuffer,A,0);else if(G){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=s.createRenderbuffer(),Ve(v.__webglDepthbuffer[at],A,!1);else{let st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=v.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ht)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Ve(v.__webglDepthbuffer,A,!1);else{let st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(A,v,G){let at=n.get(A);v!==void 0&&le(at.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&He(A)}function Ze(A){let v=A.texture,G=n.get(A),at=n.get(v);A.addEventListener("dispose",F),L(A);let st=A.textures,ht=A.isWebGLCubeRenderTarget===!0,ft=st.length>1;if(ft||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=v.version,a.memory.textures++),ht){G.__webglFramebuffer=[];for(let V=0;V<6;V++)if(v.mipmaps.length>0){G.__webglFramebuffer[V]=[];for(let H=0;H<v.mipmaps.length;H++)G.__webglFramebuffer[V][H]=s.createFramebuffer()}else G.__webglFramebuffer[V]=s.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let V=0;V<v.mipmaps.length;V++)G.__webglFramebuffer[V]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(ft)for(let V=0,H=st.length;V<H;V++){let ot=n.get(st[V]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&xt(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let V=0;V<st.length;V++){let H=st[V];G.__webglColorRenderbuffer[V]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[V]);let ot=r.convert(H.format,H.colorSpace),R=r.convert(H.type),it=T(H.internalFormat,ot,R,H.normalized,H.colorSpace,A.isXRRenderTarget===!0),j=xe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,it,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,G.__webglColorRenderbuffer[V])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ve(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),ne(s.TEXTURE_CUBE_MAP,v);for(let V=0;V<6;V++)if(v.mipmaps.length>0)for(let H=0;H<v.mipmaps.length;H++)le(G.__webglFramebuffer[V][H],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,H);else le(G.__webglFramebuffer[V],A,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);w(v)?S(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let V=0,H=st.length;V<H;V++){let ot=st[V],R=n.get(ot),it=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,R.__webglTexture),ne(it,ot),le(G.__webglFramebuffer,A,ot,s.COLOR_ATTACHMENT0+V,it,0),w(ot)&&S(it)}e.unbindTexture()}else{let V=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(V=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(V,at.__webglTexture),ne(V,v),v.mipmaps.length>0)for(let H=0;H<v.mipmaps.length;H++)le(G.__webglFramebuffer[H],A,v,s.COLOR_ATTACHMENT0,V,H);else le(G.__webglFramebuffer,A,v,s.COLOR_ATTACHMENT0,V,0);w(v)?S(V):v.mipmaps.length>0&&s.texParameteri(V,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&He(A)}function U(A){let v=A.textures;for(let G=0,at=v.length;G<at;G++){let st=v[G];if(w(st)&&st.mipmapsAutoUpdate===!0){let ht=E(A),ft=n.get(st).__webglTexture;e.bindTexture(ht,ft),S(ht),e.unbindTexture()}}}let Pe=[];function ge(A){if(A.samples>0){if(xt(A)===!1){let v=A.textures,G=A.width,at=A.height,st=s.COLOR_BUFFER_BIT,ht=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=n.get(A),V=v.length>1;if(V)for(let ot=0;ot<v.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ot=0;ot<v.length;ot++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),V){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ot]);let R=n.get(v[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,R,0)}s.blitFramebuffer(0,0,G,at,0,0,G,at,st,s.NEAREST),l===!0&&(Pe.length=0,Pe.push(s.COLOR_ATTACHMENT0+ot),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Pe.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),V)for(let ot=0;ot<v.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ot]);let R=n.get(v[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,R,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function xe(A){return Math.min(i.maxSamples,A.samples)}function xt(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ie(A){let v=a.render.frame;c.get(A)!==v&&(c.set(A,v),A.update())}function Lt(A,v){let G=A.colorSpace,at=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==or&&G!==vi&&(jt.getTransfer(G)===oe?(at!==Xn||st!==gn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",G)),v}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=pt,this.resetTextureUnits=Q,this.getTextureUnits=nt,this.setTextureUnits=dt,this.setTexture2D=rt,this.setTexture2DArray=gt,this.setTexture3D=Et,this.setTextureCube=ct,this.rebindTextures=Ae,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=le,this.useMultisampledRTT=xt,this.dispose=$}function cx(s,t){function e(n,i=vi){let r,a=jt.getTransfer(i);if(n===gn)return s.UNSIGNED_BYTE;if(n===go)return s.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===dc)return s.BYTE;if(n===fc)return s.SHORT;if(n===Vs)return s.UNSIGNED_SHORT;if(n===mo)return s.INT;if(n===Vn)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===Wn)return s.HALF_FLOAT;if(n===gc)return s.ALPHA;if(n===xc)return s.RGB;if(n===Xn)return s.RGBA;if(n===pi)return s.DEPTH_COMPONENT;if(n===yi)return s.DEPTH_STENCIL;if(n===_c)return s.RED;if(n===_o)return s.RED_INTEGER;if(n===zi)return s.RG;if(n===yo)return s.RG_INTEGER;if(n===vo)return s.RGBA_INTEGER;if(n===kr||n===Dr||n===Nr||n===Ur)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===Mo||n===bo||n===wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Eo||n===Ao||n===Co||n===Ro||n===Fr||n===Po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Eo)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Co)return r.COMPRESSED_R11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Lo||n===ko||n===Do||n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===Go||n===zo||n===Vo||n===Ho||n===Wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===Yo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zo||n===Jo||n===Br||n===$o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`,Vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tt(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends $n{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new Vc,m={},_=e.getContextAttributes(),w=null,S=null,E=[],T=[],x=new Zt,b=null,L=null,C=new sn;C.viewport=new we;let N=new sn;N.viewport=new we;let F=[C,N],X=new lo,P=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=E[q];return rt===void 0&&(rt=new Ls,E[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=E[q];return rt===void 0&&(rt=new Ls,E[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=E[q];return rt===void 0&&(rt=new Ls,E[q]=rt),rt.getHandSpace()};function et(q){let rt=T.indexOf(q.inputSource);if(rt===-1)return;let gt=E[rt];gt!==void 0&&(gt.update(q.inputSource,q.frame,h||a),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function Z(){i.removeEventListener("select",et),i.removeEventListener("selectstart",et),i.removeEventListener("selectend",et),i.removeEventListener("squeeze",et),i.removeEventListener("squeezestart",et),i.removeEventListener("squeezeend",et),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",Y);for(let q=0;q<E.length;q++){let rt=T[q];rt!==null&&(T[q]=null,E[q].disconnect(rt))}P=null,$=null,p.reset();for(let q in m)delete m[q];if(t.setRenderTarget(w),f=null,u=null,d=null,i=null,S=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),L!==null){let q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",et),i.addEventListener("selectstart",et),i.addEventListener("selectend",et),i.addEventListener("squeeze",et),i.addEventListener("squeezestart",et),i.addEventListener("squeezeend",et),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Et=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?yi:pi,Et=_.stencil?ss:Vn);let Nt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Nt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Tn(u.textureWidth,u.textureHeight,{format:Xn,type:gn,depthTexture:new xi(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),pt.setContext(i),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(q){for(let rt=0;rt<q.removed.length;rt++){let gt=q.removed[rt],Et=T.indexOf(gt);Et>=0&&(T[Et]=null,E[Et].disconnect(gt))}for(let rt=0;rt<q.added.length;rt++){let gt=q.added[rt],Et=T.indexOf(gt);if(Et===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=T.length){T.push(gt),Et=Nt;break}else if(T[Nt]===null){T[Nt]=gt,Et=Nt;break}if(Et===-1)break}let ct=E[Et];ct&&ct.connect(gt)}}function B(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let rt=q.near,gt=q.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(gt=p.depthFar)),X.near=N.near=C.near=rt,X.far=N.far=C.far=gt,(P!==X.near||$!==X.far)&&(i.updateRenderState({depthNear:X.near,depthFar:X.far}),P=X.near,$=X.far),X.layers.mask=q.layers.mask|6,C.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let Et=q.parent,ct=X.cameras;B(X,Et);for(let Nt=0;Nt<ct.length;Nt++)B(ct[Nt],Et);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,X,Et)};function Q(q,rt,gt){gt===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ga*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(q){return m[q]};let nt=null;function dt(q,rt){if(c=rt.getViewerPose(h||a),g=rt,c!==null){let gt=c.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Et=!1;gt.length!==X.cameras.length&&(X.cameras.length=0,Et=!0);for(let It=0;It<gt.length;It++){let ne=gt[It],$t=null;if(f!==null)$t=f.getViewport(ne);else{let fe=d.getViewSubImage(u,ne);$t=fe.viewport,It===0&&(t.setRenderTargetTextures(S,fe.colorTexture,fe.depthStencilTexture),t.setRenderTarget(S))}let Ut=F[It];Ut===void 0&&(Ut=new sn,Ut.layers.enable(It),Ut.viewport=new we,F[It]=Ut),Ut.matrix.fromArray(ne.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(ne.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set($t.x,$t.y,$t.width,$t.height),It===0&&(X.matrix.copy(Ut.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Et===!0&&X.cameras.push(Ut)}let ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let It=d.getDepthInformation(gt[0]);It&&It.isValid&&It.texture&&p.init(It,i.renderState)}if(ct&&ct.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let It=0;It<gt.length;It++){let ne=gt[It].camera;if(ne){let $t=m[ne];$t||($t=new vr,m[ne]=$t);let Ut=d.getCameraImage(ne);$t.sourceTexture=Ut}}}}for(let gt=0;gt<E.length;gt++){let Et=T[gt],ct=E[gt];Et!==null&&ct!==void 0&&ct.update(Et,rt,h||a)}nt&&nt(q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let pt=new rd;pt.setAnimationLoop(dt),this.setAnimationLoop=function(q){nt=q},this.dispose=function(){}}},dx=new Me,md=new zt;md.set(-1,0,0,0,1,0,0,0,1);function fx(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Tc(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,w):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,S=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(md),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function px(s,t,e,n){let i={},r={};function a(_,w){let S=w.program;n.uniformBlockBinding(_,S,i[_.id])}function o(_,w){let S=i[_.id];S===void 0&&(g(_),S=l(_),i[_.id]=S,_.addEventListener("dispose",p));let E=w.program;n.updateUBOMapping(_,E);let T=t.render.frame;r[_.id]!==T&&(h(_),r[_.id]=T)}function l(_){let w=s.createBuffer(),S=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function h(_){let w=i[_.id],S=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,x=S.length;T<x;T++){let b=S[T];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)c(b[L],T,L,E);else c(b,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(_,w,S,E){if(u(_,w,S,E)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let L=0;L<x.length;L++){let C=x[L],N=y(C,!0);d(C,_.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,_.__data)}}function d(_,w,S){typeof _=="number"||typeof _=="boolean"?w[S]=_:_.isMatrix3?(w[S]=_.elements[0],w[S+1]=_.elements[1],w[S+2]=_.elements[2],w[S+3]=0,w[S+4]=_.elements[3],w[S+5]=_.elements[4],w[S+6]=_.elements[5],w[S+7]=0,w[S+8]=_.elements[6],w[S+9]=_.elements[7],w[S+10]=_.elements[8],w[S+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-S),S):_.toArray(w,S)}function u(_,w,S,E){let T=_.value,x=w+"_"+S;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let b=E[x],L=!1;for(let C=0;C<T.length;C++)f(T[C],b,C)===!0&&(L=!0);return L}return f(T,E,x)}function f(_,w,S){if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:ArrayBuffer.isView(_)?w[S]=_.slice():w[S]=_.clone(),!0;{let E=w[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let w=_.uniforms,S=0,E=16;for(let x=0,b=w.length;x<b;x++){let L=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,N=L.length;C<N;C++){let F=L[C],X=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(w[x])||Array.isArray(F.value),$=S;for(let Z=0,Y=X.length;Z<Y;Z++){let B=X[Z],Q=y(B,P),nt=S%E,dt=nt%Q.boundary,pt=nt+dt;S+=dt,pt!==0&&E-pt<Q.storage&&(S+=E-pt),Z===0&&($=S),S+=Q.storage}let et=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new et((S-$)/Float32Array.BYTES_PER_ELEMENT),F.__offset=$}}let T=S%E;return T>0&&(S+=E-T),_.__size=S,_.__cache={},this}function y(_,w){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(_){let w=_.target;w.removeEventListener("dispose",p),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}var mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function gx(){return ti===null&&(ti=new Wa(mx,16,16,zi,Wn),ti.name="DFG_LUT",ti.minFilter=ln,ti.magFilter=ln,ti.wrapS=Jn,ti.wrapT=Jn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var el=class{constructor(t={}){let{canvas:e=Ru(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,p=new Set([vo,yo,_o]),m=new Set([gn,Vn,Vs,ss,go,xo]),_=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,T=null,x=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,F=null,X=null,P=null,$=null;this._outputColorSpace=Be;let et=0,Z=0,Y=null,B=-1,Q=null,nt=new we,dt=new we,pt=null,q=new Vt(0),rt=0,gt=e.width,Et=e.height,ct=1,Nt=null,ue=null,It=new we(0,0,gt,Et),ne=new we(0,0,gt,Et),$t=!1,Ut=new Ni,fe=new Xa,ae=!1,pe=!1,le=new Me,Ve=new O,me=new we,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Ze(){return Y===null?ct:1}let U=n;function Pe(M,D){return e.getContext(M,D)}let ge,xe,xt,Ie,Lt,Ft,A,v,G,at,st,ht,ft,V,H,ot,R,it,j,_t,ut,mt,Pt;try{let M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let D="webgl2";if(U=Pe(D,M),U===null)throw Pe(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(M){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Gt("WebGLRenderer: "+M.message),M}function qt(){ge=new A0(U),ge.init(),ut=new cx(U,ge),xe=new g0(U,ge,t,ut),xt=new ox(U,ge),xe.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),X=U.createFramebuffer(),P=U.createFramebuffer(),$=U.createFramebuffer(),Ie=new P0(U),Lt=new qg,Ft=new lx(U,ge,xt,Lt,xe,ut,Ie),A=new E0(C),v=new Lf(U),mt=new p0(U,v),G=new C0(U,v,Ie,mt),at=new L0(U,G,v,mt,Ie),it=new I0(U,xe,Ft),H=new x0(Lt),st=new Yg(C,A,ge,xe,mt,H),ht=new fx(C,Lt),ft=new Jg,V=new ex(ge),R=new f0(C,A,xt,at,g,l),ot=new ax(C,at,xe),Pt=new px(U,Ie,xe,xt),j=new m0(U,ge,Ie),_t=new R0(U,ge,Ie),Ie.programs=st.programs,C.capabilities=xe,C.extensions=ge,C.properties=Lt,C.renderLists=ft,C.shadowMap=ot,C.state=xt,C.info=Ie}y!==gn&&(L=new D0(y,e.width,e.height,o,i,r));let lt=new Hc(C,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=ge.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ge.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(M){M!==void 0&&(ct=M,this.setSize(gt,Et,!1))},this.getSize=function(M){return M.set(gt,Et)},this.setSize=function(M,D,K=!0){if(lt.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=M,Et=D,e.width=Math.floor(M*ct),e.height=Math.floor(D*ct),K===!0&&(e.style.width=M+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(gt*ct,Et*ct).floor()},this.setDrawingBufferSize=function(M,D,K){gt=M,Et=D,ct=K,e.width=Math.floor(M*K),e.height=Math.floor(D*K),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(y===gn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(nt)},this.getViewport=function(M){return M.copy(It)},this.setViewport=function(M,D,K,z){M.isVector4?It.set(M.x,M.y,M.z,M.w):It.set(M,D,K,z),xt.viewport(nt.copy(It).multiplyScalar(Ze()).round())},this.getScissor=function(M){return M.copy(ne)},this.setScissor=function(M,D,K,z){M.isVector4?ne.set(M.x,M.y,M.z,M.w):ne.set(M,D,K,z),xt.scissor(dt.copy(ne).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(M){xt.setScissorTest($t=M)},this.setOpaqueSort=function(M){Nt=M},this.setTransparentSort=function(M){ue=M},this.getClearColor=function(M){return M.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,K=!0){let z=0;if(M){let W=!1;if(Y!==null){let vt=Y.texture.format;W=p.has(vt)}if(W){let vt=Y.texture.type,Tt=m.has(vt),yt=R.getClearColor(),bt=R.getClearAlpha(),Rt=yt.r,Ht=yt.g,Kt=yt.b;Tt?(_[0]=Rt,_[1]=Ht,_[2]=Kt,_[3]=bt,U.clearBufferuiv(U.COLOR,0,_)):(w[0]=Rt,w[1]=Ht,w[2]=Kt,w[3]=bt,U.clearBufferiv(U.COLOR,0,w))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),R.dispose(),ft.dispose(),V.dispose(),Ft.dispose(),Lt.dispose(),A.dispose(),at.dispose(),G.dispose(),mt.dispose(),Pt.dispose(),st.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",jc),lt.removeEventListener("sessionend",th),Wi.stop()};function kt(M){M.preventDefault(),bc("WebGLRenderer: Context Lost."),N=!0}function Yt(){bc("WebGLRenderer: Context Restored."),N=!1;let M=Ie.autoReset,D=ot.enabled,K=ot.autoUpdate,z=ot.needsUpdate,W=ot.type;qt(),Ie.autoReset=M,ot.enabled=D,ot.autoUpdate=K,ot.needsUpdate=z,ot.type=W}function St(M){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ce(M){let D=M.target;D.removeEventListener("dispose",ce),We(D)}function We(M){bi(M),Lt.remove(M)}function bi(M){let D=Lt.get(M).programs;D!==void 0&&(D.forEach(function(K){st.releaseProgram(K)}),M.isShaderMaterial&&st.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,K,z,W,vt){D===null&&(D=He);let Tt=W.isMesh&&W.matrixWorld.determinantAffine()<0,yt=Od(M,D,K,z,W);xt.setMaterial(z,Tt);let bt=K.index,Rt=1;if(z.wireframe===!0){if(bt=G.getWireframeAttribute(K),bt===void 0)return;Rt=2}let Ht=K.drawRange,Kt=K.attributes.position,At=Ht.start*Rt,Qt=(Ht.start+Ht.count)*Rt;vt!==null&&(At=Math.max(At,vt.start*Rt),Qt=Math.min(Qt,(vt.start+vt.count)*Rt)),bt!==null?(At=Math.max(At,0),Qt=Math.min(Qt,bt.count)):Kt!=null&&(At=Math.max(At,0),Qt=Math.min(Qt,Kt.count));let De=Qt-At;if(De<0||De===1/0)return;mt.setup(W,z,yt,K,bt);let ye,_e=j;if(bt!==null&&(ye=v.get(bt),_e=_t,_e.setIndex(ye)),W.isMesh)z.wireframe===!0?(xt.setLineWidth(z.wireframeLinewidth*Ze()),_e.setMode(U.LINES)):_e.setMode(U.TRIANGLES);else if(W.isLine){let Qe=z.linewidth;Qe===void 0&&(Qe=1),xt.setLineWidth(Qe*Ze()),W.isLineSegments?_e.setMode(U.LINES):W.isLineLoop?_e.setMode(U.LINE_LOOP):_e.setMode(U.LINE_STRIP)}else W.isPoints?_e.setMode(U.POINTS):W.isSprite&&_e.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))_e.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Qe=W._multiDrawStarts,Ct=W._multiDrawCounts,on=W._multiDrawCount,re=bt?v.get(bt).bytesPerElement:1,Xi=Lt.get(z).currentProgram.getUniforms();for(let je=0;je<on;je++)Xi.setValue(U,"_gl_DrawID",je),_e.render(Qe[je]/re,Ct[je])}else if(W.isInstancedMesh)_e.renderInstances(At,De,W.count);else if(K.isInstancedBufferGeometry){let Qe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ct=Math.min(K.instanceCount,Qe);_e.renderInstances(At,De,Ct)}else _e.render(At,De)};function Qc(M,D,K,z){F!==null&&M.isNodeMaterial&&F.setObject(z,M),ae===!0&&H.setState(M,K,!1),M.transparent===!0&&M.side===un&&M.forceSinglePass===!1?(M.side=hn,M.needsUpdate=!0,Ys(M,D,z),M.side=Gi,M.needsUpdate=!0,Ys(M,D,z),M.side=un):Ys(M,D,z)}this.compile=function(M,D,K=null){K===null&&(K=M),F!==null&&F.renderStart(M,D,K),T=V.get(K),T.init(D),b.push(T),K.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),M!==K&&M.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),pe=this.localClippingEnabled,ae=H.init(this.clippingPlanes,pe),ae===!0&&H.setGlobalState(this.clippingPlanes,D),F!==null&&ot.render(T.state.shadowsArray,K,D);let z=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let vt=W.material;if(vt)if(Array.isArray(vt))for(let Tt=0;Tt<vt.length;Tt++){let yt=vt[Tt];Qc(yt,K,D,W),z.add(yt)}else Qc(vt,K,D,W),z.add(vt)}),T=b.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(M,D,K=null){let z=this.compile(M,D,K);return new Promise(W=>{function vt(){if(z.forEach(function(Tt){let bt=Lt.get(Tt).currentProgram;(bt===void 0||bt.isReady())&&z.delete(Tt)}),z.size===0){W(M);return}setTimeout(vt,10)}ge.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let dl=null;function Fd(M){dl&&dl(M)}function jc(){Wi.stop()}function th(){Wi.start()}let Wi=new rd;Wi.setAnimationLoop(Fd),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(M){dl=M,lt.setAnimationLoop(M),M===null?Wi.stop():Wi.start()},lt.addEventListener("sessionstart",jc),lt.addEventListener("sessionend",th),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(M,D);let K=lt.enabled===!0&&lt.isPresenting===!0,z=L!==null&&(Y===null||K)&&L.begin(C,Y);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(D),D=lt.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,D,Y),T=V.get(M,b.length),T.init(D),T.state.textureUnits=Ft.getTextureUnits(),b.push(T),le.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?fe.setFromArrayCamera(D):Ut.setFromProjectionMatrix(le,Pn,D.reversedDepth),pe=this.localClippingEnabled,ae=H.init(this.clippingPlanes,pe),E=ft.get(M,x.length),E.init(),x.push(E),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Tt=C.xr.getDepthSensingMesh();Tt!==null&&fl(Tt,D,-1/0,C.sortObjects)}fl(M,D,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Nt,ue),Ae=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ae&&R.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),ae===!0&&H.beginShadows();let W=T.state.shadowsArray;if(ot.render(W,M,D),ae===!0&&H.endShadows(),(z&&L.hasRenderPass())===!1){let Tt=E.opaque,yt=E.transmissive;if(T.setupLights(),D.isArrayCamera){let bt=D.cameras;if(yt.length>0)for(let Rt=0,Ht=bt.length;Rt<Ht;Rt++){let Kt=bt[Rt];nh(Tt,yt,M,Kt)}Ae&&R.render(M);for(let Rt=0,Ht=bt.length;Rt<Ht;Rt++){let Kt=bt[Rt];eh(E,M,Kt,Kt.viewport)}}else yt.length>0&&nh(Tt,yt,M,D),Ae&&R.render(M),eh(E,M,D)}Y!==null&&Z===0&&(Ft.updateMultisampleRenderTarget(Y),Ft.updateRenderTargetMipmap(Y)),z&&L.end(C),M.isScene===!0&&M.onAfterRender(C,M,D),mt.resetDefaultState(),B=-1,Q=null,b.pop(),b.length>0?(T=b[b.length-1],Ft.setTextureUnits(T.state.textureUnits),ae===!0&&H.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,F!==null&&F.renderEnd()};function fl(M,D,K,z){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Tt=D.isArrayCamera?fe:Ut;if(!M.frustumCulled||M.intersectsFrustum(Tt)){z&&me.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);let yt=at.update(M),bt=M.material;bt.visible&&E.push(M,yt,bt,K,me.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Tt=D.isArrayCamera?fe:Ut;if(!M.frustumCulled||M.intersectsFrustum(Tt)){let yt=at.update(M),bt=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),me.copy(M.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),me.copy(yt.boundingSphere.center)),me.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray(bt)){let Rt=yt.groups;for(let Ht=0,Kt=Rt.length;Ht<Kt;Ht++){let At=Rt[Ht],Qt=bt[At.materialIndex];Qt&&Qt.visible&&E.push(M,yt,Qt,K,me.z,At,D)}}else bt.visible&&E.push(M,yt,bt,K,me.z,null,D)}}}let vt=M.children;for(let Tt=0,yt=vt.length;Tt<yt;Tt++)fl(vt[Tt],D,K,z)}function eh(M,D,K,z){let{opaque:W,transmissive:vt,transparent:Tt}=M;T.setupLightsView(K),ae===!0&&H.setGlobalState(C.clippingPlanes,K),z&&xt.viewport(nt.copy(z)),W.length>0&&Zr(W,D,K),vt.length>0&&Zr(vt,D,K),Tt.length>0&&Zr(Tt,D,K),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function nh(M,D,K,z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let At=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Tn(1,1,{generateMipmaps:!0,type:At?Wn:gn,minFilter:_i,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let vt=T.state.transmissionRenderTarget[z.id],Tt=z.viewport||nt;vt.setSize(Tt.z*C.transmissionResolutionScale,Tt.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),bt=C.getActiveCubeFace(),Rt=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(q),rt=C.getClearAlpha(),rt<1&&C.setClearColor(16777215,.5),C.clear(),Ae&&R.render(K);let Ht=C.toneMapping;C.toneMapping=jn;let Kt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ae===!0&&H.setGlobalState(C.clippingPlanes,z),Zr(M,K,z),Ft.updateMultisampleRenderTarget(vt),Ft.updateRenderTargetMipmap(vt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Qt=0,De=D.length;Qt<De;Qt++){let ye=D[Qt],{object:_e,geometry:Qe,material:Ct,group:on}=ye;if(Ct.side===un&&_e.layers.test(z.layers)){let re=Ct.side;Ct.side=hn,Ct.needsUpdate=!0,ih(_e,K,z,Qe,Ct,on),Ct.side=re,Ct.needsUpdate=!0,At=!0}}At===!0&&(Ft.updateMultisampleRenderTarget(vt),Ft.updateRenderTargetMipmap(vt))}C.setRenderTarget(yt,bt,Rt),C.setClearColor(q,rt),Kt!==void 0&&(z.viewport=Kt),C.toneMapping=Ht}function Zr(M,D,K){let z=D.isScene===!0?D.overrideMaterial:null;for(let W=0,vt=M.length;W<vt;W++){let Tt=M[W],{object:yt,geometry:bt,group:Rt}=Tt,Ht=Tt.material;Ht.allowOverride===!0&&z!==null&&(Ht=z),yt.layers.test(K.layers)&&ih(yt,D,K,bt,Ht,Rt)}}function ih(M,D,K,z,W,vt){F!==null&&W.isNodeMaterial&&F.setObject(M,W),M.onBeforeRender(C,D,K,z,W,vt),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(C,D,K,z,M,vt),W.transparent===!0&&W.side===un&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,C.renderBufferDirect(K,D,z,W,M,vt),W.side=Gi,W.needsUpdate=!0,C.renderBufferDirect(K,D,z,W,M,vt),W.side=un):C.renderBufferDirect(K,D,z,W,M,vt),M.onAfterRender(C,D,K,z,W,vt)}function sh(M){let D=0;for(let K of M)K.texture!==null&&D++;return D}function Ys(M,D,K){D.isScene!==!0&&(D=He);let z=Lt.get(M),W=T.state.lights,vt=T.state.shadowsArray,Tt=W.state.version,yt=st.getParameters(M,W.state,vt,D,K,T.state.lightProbeGridArray),bt=st.getProgramCacheKey(yt),Rt=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=A.get(M.envMap||z.environment,Ht),z.envMapRotation=z.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",ce),Rt=new Map,z.programs=Rt,z.programVariants=new Map);let Kt=Rt.get(bt);if(Kt!==void 0){if(z.currentProgram===Kt&&z.lightsStateVersion===Tt)return ah(M,yt),Kt}else yt.uniforms=st.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,K,yt),M.onBeforeCompile(yt,C),Kt=st.acquireProgram(yt,bt),Rt.set(bt,Kt),z.uniforms=yt.uniforms;let At=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=H.uniform),ah(M,yt),z.needsLights=zd(M),z.lightsStateVersion=Tt,z.needsLights&&(At.ambientLightColor.value=W.state.ambient,At.lightProbe.value=W.state.probe,At.sunLights.value=W.state.sun,At.sunLightShadows.value=W.state.sunShadow,At.directionalLights.value=W.state.directional,At.directionalLightShadows.value=W.state.directionalShadow,At.spotLights.value=W.state.spot,At.spotLightShadows.value=W.state.spotShadow,At.rectAreaLights.value=W.state.rectArea,At.ltc_1.value=W.state.rectAreaLTC1,At.ltc_2.value=W.state.rectAreaLTC2,At.pointLights.value=W.state.point,At.pointLightShadows.value=W.state.pointShadow,At.hemisphereLights.value=W.state.hemi,At.sunShadowMatrix.value=W.state.sunShadowMatrix,At.sunShadowCascade.value=W.state.sunShadowCascade,At.directionalShadowMatrix.value=W.state.directionalShadowMatrix,At.spotLightMatrix.value=W.state.spotLightMatrix,At.spotLightMap.value=W.state.spotLightMap,At.pointShadowMatrix.value=W.state.pointShadowMatrix),z.numLightProbeGrids=sh(T.state.lightProbeGridArray),z.currentProgram=Kt,z.uniformsList=null,Kt}function Bd(M,D,K,z,W){let vt=Lt.get(M),Tt=vt.currentProgram.id+","+z+","+W,yt=vt.programVariants.get(Tt);return yt===void 0?(yt=Ys(M,D,K),vt.programVariants.set(Tt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=z,vt.toneMapping=W),yt}function rh(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Hs.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function ah(M,D){let K=Lt.get(M);K.outputColorSpace=D.outputColorSpace,K.batching=D.batching,K.batchingColor=D.batchingColor,K.instancing=D.instancing,K.instancingColor=D.instancingColor,K.instancingMorph=D.instancingMorph,K.skinning=D.skinning,K.morphTargets=D.morphTargets,K.morphNormals=D.morphNormals,K.morphColors=D.morphColors,K.morphTargetsCount=D.morphTargetsCount,K.numClippingPlanes=D.numClippingPlanes,K.numIntersection=D.numClipIntersection,K.vertexAlphas=D.vertexAlphas,K.vertexTangents=D.vertexTangents,K.toneMapping=D.toneMapping}function Od(M,D,K,z,W){D.isScene!==!0&&(D=He),Ft.resetTextureUnits();let vt=D.fog,Tt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,yt=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:jt.workingColorSpace,bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Rt=A.get(z.envMap||Tt,bt),Ht=z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Kt=!!K.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),At=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,De=!!K.morphAttributes.color,ye=jn;z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ye=C.toneMapping);let _e=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Qe=_e!==void 0?_e.length:0,Ct=Lt.get(z),on=T.state.lights;if(ae===!0&&(pe===!0||M!==Q)){let Ee=M===Q&&z.id===B;H.setState(z,M,Ee)}let re=!1,Xi=!1;z.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==on.state.version||W.isBatchedMesh&&Ct.batching===!1||!W.isBatchedMesh&&Ct.batching===!0||W.isBatchedMesh&&Ct.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ct.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ct.instancing===!1||!W.isInstancedMesh&&Ct.instancing===!0||W.isSkinnedMesh&&Ct.skinning===!1||!W.isSkinnedMesh&&Ct.skinning===!0||W.isInstancedMesh&&Ct.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ct.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ct.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ct.instancingMorph===!1&&W.morphTexture!==null||Ct.envMap!==Rt||z.fog===!0&&Ct.fog!==vt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==H.numPlanes||Ct.numIntersection!==H.numIntersection)||Ct.vertexAlphas!==Ht||Ct.vertexTangents!==Kt||Ct.morphTargets!==At||Ct.morphNormals!==Qt||Ct.morphColors!==De||Ct.morphTargetsCount!==Qe||Ct.numLightProbeGrids!==sh(T.state.lightProbeGridArray)?re=!0:(Ct.outputColorSpace!==yt||Ct.toneMapping!==ye)&&(Xi=!0):(re=!0,Ct.__version=z.version);let je=Ct.currentProgram;(re===!0||Xi===!0)&&(je=Xi===!0?Bd(z,D,W,yt,ye):Ys(z,D,W),F&&z.isNodeMaterial&&F.onUpdateProgram(z,je,Ct));let Jr=!1,wi=!1,Yi=!1,ie=je.getUniforms(),Je=Ct.uniforms;if(xt.useProgram(je.program)&&(Jr=!0,wi=!0,Yi=!0),z.id!==B&&(B=z.id,wi=!0),Jr||Q!==M){xt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ie.setValue(U,"projectionMatrix",M.projectionMatrix),ie.setValue(U,"viewMatrix",M.matrixWorldInverse);let Xe=ie.map.cameraPosition;Xe!==void 0&&Xe.setValue(U,Ve.setFromMatrixPosition(M.matrixWorld)),xe.logarithmicDepthBuffer&&ie.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ie.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,wi=!0,Yi=!0)}if(Ct.needsLights&&(on.state.sunShadowMap.length>0&&ie.setValue(U,"sunShadowMap",on.state.sunShadowMap,Ft),on.state.directionalShadowMap.length>0&&ie.setValue(U,"directionalShadowMap",on.state.directionalShadowMap,Ft),on.state.spotShadowMap.length>0&&ie.setValue(U,"spotShadowMap",on.state.spotShadowMap,Ft),on.state.pointShadowMap.length>0&&ie.setValue(U,"pointShadowMap",on.state.pointShadowMap,Ft)),W.isSkinnedMesh){ie.setOptional(U,W,"bindMatrix"),ie.setOptional(U,W,"bindMatrixInverse");let Ee=W.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ie.setValue(U,"boneTexture",Ee.boneTexture,Ft))}W.isBatchedMesh&&(ie.setOptional(U,W,"batchingTexture"),ie.setValue(U,"batchingTexture",W._matricesTexture,Ft),ie.setOptional(U,W,"batchingIdTexture"),ie.setValue(U,"batchingIdTexture",W._indirectTexture,Ft),ie.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&ie.setValue(U,"batchingColorTexture",W._colorsTexture,Ft));let kn=K.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&it.update(W,K,je),(wi||Ct.receiveShadow!==W.receiveShadow)&&(Ct.receiveShadow=W.receiveShadow,ie.setValue(U,"receiveShadow",W.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(Je.envMapIntensity.value=D.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=gx()),wi){if(ie.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&Gd(Je,Yi),vt&&z.fog===!0&&ht.refreshFogUniforms(Je,vt),ht.refreshMaterialUniforms(Je,z,ct,Et,T.state.transmissionRenderTarget[M.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Ee=S,Xe=0;for(let ii of T.state.lightProbeGridArray)ii.texture!==null&&(Ee.textures[Xe]=ii.texture,Ee.min[Xe]=ii.boundingBox.min,Ee.max[Xe]=ii.boundingBox.max,Ee.resolution[Xe]=ii.resolution,Xe++);for(let ii in Ee)Ee[ii].length=Xe;Je.probesSH.value=Ee.textures,Je.probesMin.value=Ee.min,Je.probesMax.value=Ee.max,Je.probesResolution.value=Ee.resolution}Hs.upload(U,rh(Ct),Je,Ft)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Hs.upload(U,rh(Ct),Je,Ft),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ie.setValue(U,"center",W.center),ie.setValue(U,"modelViewMatrix",W.modelViewMatrix),ie.setValue(U,"normalMatrix",W.normalMatrix),ie.setValue(U,"modelMatrix",W.matrixWorld),z.uniformsGroups!==void 0){let Ee=z.uniformsGroups;for(let Xe=0,ii=Ee.length;Xe<ii;Xe++){let lh=Ee[Xe];Pt.update(lh,je),Pt.bind(lh,je)}}return je}function Gd(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function zd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(M,D,K){let z=Lt.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Lt.get(M.texture).__webglTexture=D,Lt.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:K,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let K=Lt.get(M);K.__webglFramebuffer=D,K.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,K=0){Y=M,et=D,Z=K;let z=null,W=!1,vt=!1;if(M){let yt=Lt.get(M);if(yt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(U.FRAMEBUFFER,yt.__webglFramebuffer),nt.copy(M.viewport),dt.copy(M.scissor),pt=M.scissorTest,xt.viewport(nt),xt.scissor(dt),xt.setScissorTest(pt),B=-1;return}else if(yt.__webglFramebuffer===void 0)Ft.setupRenderTarget(M);else if(yt.__hasExternalTextures)Ft.rebindTextures(M,Lt.get(M.texture).__webglTexture,Lt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ht=M.depthTexture;if(yt.__boundDepthTexture!==Ht){if(Ht!==null&&Lt.has(Ht)&&(M.width!==Ht.image.width||M.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(M)}}let bt=M.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(vt=!0);let Rt=Lt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[D])?z=Rt[D][K]:z=Rt[D],W=!0):M.samples>0&&Ft.useMultisampledRTT(M)===!1?z=Lt.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?z=Rt[K]:z=Rt,nt.copy(M.viewport),dt.copy(M.scissor),pt=M.scissorTest}else nt.copy(It).multiplyScalar(ct).floor(),dt.copy(ne).multiplyScalar(ct).floor(),pt=$t;if(K!==0&&(z=X),xt.bindFramebuffer(U.FRAMEBUFFER,z)&&xt.drawBuffers(M,z),xt.viewport(nt),xt.scissor(dt),xt.setScissorTest(pt),W){let yt=Lt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,yt.__webglTexture,K)}else if(vt){let yt=D;for(let bt=0;bt<M.textures.length;bt++){let Rt=Lt.get(M.textures[bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+bt,Rt.__webglTexture,K,yt)}}else if(M!==null&&K!==0){let yt=Lt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,K)}B=-1};function oh(M){let D=Lt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=xe.textureFormatReadable(M.format),D.__typeReadable=xe.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,K,z,W,vt,Tt,yt=0){if(!(M&&M.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt){xt.bindFramebuffer(U.FRAMEBUFFER,bt);try{let Rt=M.textures[yt],Ht=Rt.format,Kt=Rt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let At=oh(Rt);if(At.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-z&&K>=0&&K<=M.height-W&&U.readPixels(D,K,z,W,ut.convert(Ht),ut.convert(Kt),vt)}finally{let Rt=Y!==null?Lt.get(Y).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,D,K,z,W,vt,Tt,yt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt)if(D>=0&&D<=M.width-z&&K>=0&&K<=M.height-W){xt.bindFramebuffer(U.FRAMEBUFFER,bt);let Rt=M.textures[yt],Ht=Rt.format,Kt=Rt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+yt);let At=oh(Rt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,vt.byteLength,U.STREAM_READ),U.readPixels(D,K,z,W,ut.convert(Ht),ut.convert(Kt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let De=Y!==null?Lt.get(Y).__webglFramebuffer:null;xt.bindFramebuffer(U.FRAMEBUFFER,De);let ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Iu(U,ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,vt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Qt),U.deleteSync(ye),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,K=0){let z=Math.pow(2,-K),W=Math.floor(M.image.width*z),vt=Math.floor(M.image.height*z),Tt=D!==null?D.x:0,yt=D!==null?D.y:0;Ft.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Tt,yt,W,vt),xt.unbindTexture()},this.copyTextureToTexture=function(M,D,K=null,z=null,W=0,vt=0){let Tt,yt,bt,Rt,Ht,Kt,At,Qt,De,ye=M.isCompressedTexture?M.mipmaps[vt]:M.image;if(K!==null)Tt=K.max.x-K.min.x,yt=K.max.y-K.min.y,bt=K.isBox3?K.max.z-K.min.z:1,Rt=K.min.x,Ht=K.min.y,Kt=K.isBox3?K.min.z:0;else{let ie=Math.pow(2,-W);Tt=Math.floor(ye.width*ie),yt=Math.floor(ye.height*ie),M.isDataArrayTexture?bt=ye.depth:M.isData3DTexture?bt=Math.floor(ye.depth*ie):bt=1,Rt=0,Ht=0,Kt=0}z!==null?(At=z.x,Qt=z.y,De=z.z):(At=0,Qt=0,De=0);let _e=ut.convert(D.format),Qe=ut.convert(D.type),Ct;D.isData3DTexture?(Ft.setTexture3D(D,0),Ct=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ft.setTexture2DArray(D,0),Ct=U.TEXTURE_2D_ARRAY):(Ft.setTexture2D(D,0),Ct=U.TEXTURE_2D),xt.activeTexture(U.TEXTURE0),xt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),xt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),xt.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let on=xt.getParameter(U.UNPACK_ROW_LENGTH),re=xt.getParameter(U.UNPACK_IMAGE_HEIGHT),Xi=xt.getParameter(U.UNPACK_SKIP_PIXELS),je=xt.getParameter(U.UNPACK_SKIP_ROWS),Jr=xt.getParameter(U.UNPACK_SKIP_IMAGES);xt.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),xt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),xt.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),xt.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),xt.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt);let wi=M.isDataArrayTexture||M.isData3DTexture,Yi=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let ie=Lt.get(M),Je=Lt.get(D),kn=Lt.get(ie.__renderTarget),Ee=Lt.get(Je.__renderTarget);xt.bindFramebuffer(U.READ_FRAMEBUFFER,kn.__webglFramebuffer),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Xe=0;Xe<bt;Xe++)wi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(M).__webglTexture,W,Kt+Xe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(D).__webglTexture,vt,De+Xe)),U.blitFramebuffer(Rt,Ht,Rt+Tt,Ht+yt,At,Qt,At+Tt,Qt+yt,U.DEPTH_BUFFER_BIT,U.NEAREST);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Lt.has(M)){let ie=Lt.get(M),Je=Lt.get(D);xt.bindFramebuffer(U.READ_FRAMEBUFFER,P),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,$);for(let kn=0;kn<bt;kn++)wi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.__webglTexture,W,Kt+kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ie.__webglTexture,W),Yi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.__webglTexture,vt,De+kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Je.__webglTexture,vt),W!==0?U.blitFramebuffer(Rt,Ht,Rt+Tt,Ht+yt,At,Qt,At+Tt,Qt+yt,U.COLOR_BUFFER_BIT,U.NEAREST):Yi?U.copyTexSubImage3D(Ct,vt,At,Qt,De+kn,Rt,Ht,Tt,yt):U.copyTexSubImage2D(Ct,vt,At,Qt,Rt,Ht,Tt,yt);xt.bindFramebuffer(U.READ_FRAMEBUFFER,null),xt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Yi?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Ct,vt,At,Qt,De,Tt,yt,bt,_e,Qe,ye.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,vt,At,Qt,De,Tt,yt,bt,_e,ye.data):U.texSubImage3D(Ct,vt,At,Qt,De,Tt,yt,bt,_e,Qe,ye):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,vt,At,Qt,Tt,yt,_e,Qe,ye.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,vt,At,Qt,ye.width,ye.height,_e,ye.data):U.texSubImage2D(U.TEXTURE_2D,vt,At,Qt,Tt,yt,_e,Qe,ye);xt.pixelStorei(U.UNPACK_ROW_LENGTH,on),xt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),xt.pixelStorei(U.UNPACK_SKIP_PIXELS,Xi),xt.pixelStorei(U.UNPACK_SKIP_ROWS,je),xt.pixelStorei(U.UNPACK_SKIP_IMAGES,Jr),vt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ct),xt.unbindTexture()},this.initRenderTarget=function(M){Lt.get(M).__webglFramebuffer===void 0&&Ft.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ft.setTextureCube(M,0):M.isData3DTexture?Ft.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ft.setTexture2DArray(M,0):Ft.setTexture2D(M,0),xt.unbindTexture()},this.resetState=function(){et=0,Z=0,Y=null,xt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var xn=.1,xx=960*.5,_x=600*.5;function Re(s){return(s-xx)*xn}function an(s){return(_x-s)*xn}function Yn(s,t,e){return s<t?t:s>e?e:s}function Vi(s){if(!s)return new Vt("#1b6e84");let t=String(s).match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);return t?new Vt(Number(t[1])/255,Number(t[2])/255,Number(t[3])/255):new Vt(s)}function gd(s,t,e,n,i,r){let a=Math.min(r,n*.5,i*.5);s.beginPath(),s.moveTo(t+a,e),s.lineTo(t+n-a,e),s.quadraticCurveTo(t+n,e,t+n,e+a),s.lineTo(t+n,e+i-a),s.quadraticCurveTo(t+n,e+i,t+n-a,e+i),s.lineTo(t+a,e+i),s.quadraticCurveTo(t,e+i,t,e+i-a),s.lineTo(t,e+a),s.quadraticCurveTo(t,e,t+a,e),s.closePath()}var sl=class{constructor(t,e){if(this.canvas3d=t,this.overlayCanvas=e,this.ctx2d=e?e.getContext("2d"):null,this.supported=!1,this.animTime=0,!(!t||typeof window>"u")){try{this.renderer=new el({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch{this.supported=!1;return}this.supported=!0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ho,this.renderer.toneMapping=Ir,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=Be,t.addEventListener("webglcontextlost",n=>{n.preventDefault()}),this.scene=new fr,this.camera=new sn(36,960/600,1,1e3),this.camera.position.set(0,0,108),this.camera.lookAt(0,0,0),this.camX=0,this.camY=0,this.textures={rock:this._createNoiseTexture("#b5aba0","#6d6259",128,3),bamboo:this._createBambooTexture(),grass:this._createNoiseTexture("#86ba5c","#4d782d",128,2),leopardP1:this._createLeopardTexture("#f29b2e","#5a2b0d"),leopardP2:this._createLeopardTexture("#30b9e8","#145073"),pads:new Map},this.sharedGeo={box1:new te(1,1,1),sphere1:new Te(1,14,12),sphereLow:new zn(1,0),cyl1:new Bt(1,1,1,10),cone6:new Oe(1,1,6),capsule:new Gn(.32,.55,4,8),star:new Mr(.28,0),particle:new zn(.25,0)},this.sharedMat={stoneDark:new Ot({color:"#47433e",roughness:.9,flatShading:!0}),stoneMid:new Ot({color:"#78726a",roughness:.85,flatShading:!0}),stoneLight:new Ot({color:"#a59f94",roughness:.8,flatShading:!0}),fruit:new Ot({color:"#e64227",emissive:"#5a1004",emissiveIntensity:.45,roughness:.25,metalness:.1}),leafFruit:new Ot({color:"#5bb83b",roughness:.65}),wood:new Ot({color:"#784824",roughness:.85}),rope:new Ot({color:"#e8d090",roughness:.7}),star:new Ce({color:"#ffe566"})},this.levelGroup=new Xt,this.entityGroup=new Xt,this.scene.add(this.levelGroup),this.scene.add(this.entityGroup),this.currentLevelKey="",this.biome=si.dawn,this.skyMat=null,this.waterSurfaceMat=null,this.waterGroup=null,this.waterfallMat=null,this.waterfallGroup=null,this.waterfallMist=null,this.clouds=[],this.torchLights=[],this.torchFlames=[],this.padSignMeshes=new Map,this.treeFruitGroups=[],this.geyserGroups=[],this.chopperMap=new Map,this.passengerMap=new Map,this.enemyMap=new Map,this.stoneMap=new Map,this.fruitMap=new Map,this.particlePool=[],this.rainLines=null,this.rainPositions=null,this._projVec=new O,this.resize()}}_createNoiseTexture(t,e,n=128,i=3){let r=document.createElement("canvas");r.width=n,r.height=n;let a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,n,n);let o=new Vt(e),l=new Vt(t),h=i;for(let d=0;d<n;d+=h)for(let u=0;u<n;u+=h){let f=Math.abs(Math.sin(u*12.9898+d*78.233)*43758.5453)%1,g=o.clone().lerp(l,f);a.fillStyle=`#${g.getHexString()}`,a.fillRect(u,d,h,h)}let c=new Ui(r);return c.wrapS=On,c.wrapT=On,c.colorSpace=Be,c}_createBambooTexture(){let t=document.createElement("canvas");t.width=128,t.height=64;let e=t.getContext("2d");e.fillStyle="#c58f48",e.fillRect(0,0,128,64);for(let i=0;i<128;i+=16)e.fillStyle="#8e5a23",e.fillRect(i,0,2,64),e.fillStyle="#e5b76d",e.fillRect(i+3,0,3,64);e.fillStyle="#6c4016",e.fillRect(0,30,128,3);let n=new Ui(t);return n.wrapS=On,n.wrapT=On,n.colorSpace=Be,n}_createLeopardTexture(t,e){let n=document.createElement("canvas");n.width=128,n.height=128;let i=n.getContext("2d");i.fillStyle=t,i.fillRect(0,0,128,128),i.fillStyle=e;let r=[[18,22,8,6],[52,16,7,9],[96,26,9,7],[34,52,10,7],[78,48,8,10],[112,62,7,8],[16,84,9,8],[58,88,10,7],[94,92,8,9],[32,114,7,6],[76,118,9,6],[114,110,7,7]];for(let[o,l,h,c]of r)i.beginPath(),i.ellipse(o,l,h,c,(o+l)*.05,0,Math.PI*2),i.fill();let a=new Ui(n);return a.wrapS=On,a.wrapT=On,a.colorSpace=Be,a}_getPadTexture(t){if(this.textures.pads.has(t))return this.textures.pads.get(t);let e=document.createElement("canvas");e.width=128,e.height=128;let n=e.getContext("2d");n.fillStyle="#6b665d",n.fillRect(0,0,128,128),n.strokeStyle="#332e29",n.lineWidth=10,n.strokeRect(5,5,118,118),n.fillStyle="#25190d",n.fillRect(18,18,92,92),n.fillStyle="#ffe585",n.font='bold 74px "Trebuchet MS", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(String(t),64,68);let i=new Ui(e);return i.colorSpace=Be,this.textures.pads.set(t,i),i}resize(){if(!this.supported||!this.canvas3d)return;let t=this.canvas3d.parentElement,e=t&&t.clientWidth>0?t.clientWidth:window.innerWidth||960,n=t&&t.clientHeight>0?t.clientHeight:window.innerHeight||600;this._lastW=e,this._lastH=n;let i=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(i),this.renderer.setSize(e,n,!1);let r=e/Math.max(1,n),a=18*Math.PI/180,o=Math.tan(a),l=33.5/o,h=51/(o*Math.max(.25,r));this.camZ=r<1.15?Yn(Math.max(l,138),104,148):Yn(Math.max(l,h),104,155),this.visibleHalfW=this.camZ*o*r,this.camera&&(this.camera.aspect=r,this.camera.updateProjectionMatrix()),this.overlayWidth=Math.max(1,Math.round(e)),this.overlayHeight=Math.max(1,Math.round(n)),this.overlayCanvas&&(this.overlayCanvas.width!==this.overlayWidth||this.overlayCanvas.height!==this.overlayHeight)&&(this.overlayCanvas.width=this.overlayWidth,this.overlayCanvas.height=this.overlayHeight)}_disposeGroup(t){t.traverse(e=>{if(e.geometry&&!e.userData.sharedGeo&&e.geometry.dispose(),e.material){let n=Array.isArray(e.material)?e.material:[e.material];for(let i of n)i&&!i.userData?.sharedMat&&i.dispose()}}),t.clear()}_rebuildLevel(t){this._disposeGroup(this.levelGroup),this.clouds=[],this.torchLights=[],this.torchFlames=[],this.padSignMeshes.clear(),this.treeFruitGroups=[],this.geyserGroups=[];let e=si[t.biome]||si.dawn;this.biome=e,this.currentLevelKey=`${t.id}:${t.biome}`;let n=Vi(e.skyBot);this.scene.background=n,this.scene.fog=new dr(n.getHex(),9e-4);let i=new wr(e.skyMid,e.cliffBg,1.05);this.levelGroup.add(i);let r=new Fs(e.sunColor,1.85);r.position.set(28,36,42),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.camera.left=-56,r.shadow.camera.right=56,r.shadow.camera.top=36,r.shadow.camera.bottom=-36,r.shadow.camera.near=5,r.shadow.camera.far=140,r.shadow.bias=-8e-4,this.levelGroup.add(r);let a=new Fs("#6ee7f5",.45);a.position.set(-22,-26,28),this.levelGroup.add(a),this.skyMat=new mn({uniforms:{uTop:{value:Vi(e.skyTop)},uMid:{value:Vi(e.skyMid)},uBot:{value:Vi(e.skyBot)},uSun:{value:Vi(e.sunColor)},uFlash:{value:0}},vertexShader:`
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
      `,depthWrite:!1});let o=new tt(new Qn(820,640),this.skyMat);o.position.set(0,0,-110),this.levelGroup.add(o);let l=new Xt;l.position.set(34,24,-68);let h=new tt(new Te(5.8,18,14),new Ce({color:e.sunColor,fog:!1})),c=new tt(new Ds(5.9,10.5,24),new Ce({color:e.sunColor,transparent:!0,opacity:.28,blending:Pr,depthWrite:!1,fog:!1}));l.add(h,c),this.levelGroup.add(l);let d=new Ot({color:"#fff8ea",emissive:e.skyMid,emissiveIntensity:.25,roughness:.9,transparent:!0,opacity:.86});for(let Y=0;Y<6;Y++){let B=new Xt,Q=.75+Y%3*.28,nt=[[0,0,0,2.2],[-2,-.35,.3,1.55],[2.1,-.25,-.2,1.65],[.8,.75,.1,1.45]];for(let[dt,pt,q,rt]of nt){let gt=new tt(new zn(rt*Q,1),d);gt.position.set(dt*Q,pt*Q,q*Q),B.add(gt)}B.position.set(-46+Y*19,14+Y%3*4.5,-24-Y%3*6),B.userData.speed=.65+Y%4*.22,B.userData.baseY=B.position.y,this.clouds.push(B),this.levelGroup.add(B)}let u=new Ot({color:e.mountFar,roughness:.95,flatShading:!0}),f=new Ot({color:e.mountMid,roughness:.92,flatShading:!0}),g=[[-42,-2,22,34,6],[-20,4,24,40,7],[4,2,26,44,6],[27,-1,21,36,5],[44,1,20,34,6]];for(let[Y,B,Q,nt,dt]of g){let pt=new tt(new Oe(Q,nt,dt),u);pt.position.set(Y,B-10,-56),this.levelGroup.add(pt)}let y=[[-36,-6,17,26,6],[-10,-4,19,30,6],[15,-5,18,28,7],[38,-7,17,25,5]];for(let[Y,B,Q,nt,dt]of y){let pt=new tt(new Oe(Q,nt,dt),f);pt.position.set(Y,B-12,-32),pt.receiveShadow=!0,this.levelGroup.add(pt)}if(t.biome==="volcano"||t.biome==="deluge"){let Y=new tt(new Oe(12,22,7,1,!0),new Ot({color:e.cliffBg,roughness:.92,flatShading:!0}));Y.position.set(22,-7,-38);let B=new tt(new Bt(3.4,2.2,1.2,10),new Ce({color:"#ff6d1f"}));B.position.set(22,3.8,-38),this.levelGroup.add(Y,B)}let p=new Ot({color:e.cliffBg,map:this.textures.rock,roughness:.92,flatShading:!0}),m=t.worldWidth||960,_=Re(0)-2.2,w=Re(m)+2.2;for(let[Y,B]of[[-1,_],[1,w]])for(let Q=0;Q<6;Q++){let nt=-25+Q*10.5,dt=4.2+Q*7%3*.65,pt=new tt(new zn(dt,0),p);pt.scale.set(.95,1.9,1.8),pt.position.set(B,nt,-1.5+Q%2*1.2),pt.rotation.set(Q*.3,Q*.6,Y*.15),pt.receiveShadow=!0,this.levelGroup.add(pt)}let S=new Xt;S.position.set(17,2,-20),this.waterfallMat=new mn({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
      `});let E=new tt(new Qn(3.8,48),this.waterfallMat);S.add(E),this.waterfallMist=new tt(new Bt(3.2,4.4,1.2,12),new Ce({color:"#e6fcff",transparent:!0,opacity:.42,depthWrite:!1})),S.add(this.waterfallMist),this.waterfallGroup=S,this.levelGroup.add(S);let T=new Ot({color:e.rockTop,map:this.textures.grass,roughness:.82}),x=new Ot({color:e.rockFace,map:this.textures.rock,roughness:.9,flatShading:!0}),b=new Ot({color:e.rockDeep,roughness:.94,flatShading:!0}),L=new Ot({color:"#d89d54",map:this.textures.bamboo,roughness:.72});for(let Y of t.platforms){let B=Re(Y.x+Y.w*.5),Q=an(Y.y),nt=Y.w*xn,dt=Y.h*xn,pt=new Xt;pt.position.set(B,Q,0);let q=new tt(new te(nt+.3,.52,6.4),T);q.position.set(0,-.26,0),q.castShadow=!0,q.receiveShadow=!0,pt.add(q);let rt=new tt(new te(nt,dt,5.8),x);rt.position.set(0,-.52-dt*.5,0),rt.castShadow=!0,rt.receiveShadow=!0,pt.add(rt);let gt=Math.max(2,Math.floor(nt/4.5));for(let Ut=0;Ut<gt;Ut++){let fe=-nt*.34+(gt>1?Ut/(gt-1)*nt*.68:0),ae=1.6+Ut%2*.4,pe=new tt(new Oe(ae,2.2,5),b);pe.rotation.x=Math.PI,pe.position.set(fe,-dt-1.3,(Ut%2-.5)*1.2),pt.add(pe)}let Et=Math.max(4,nt-7.5),ct=new tt(new te(Et,.14,3.6),L);if(ct.position.set(.5,.05,0),ct.receiveShadow=!0,pt.add(ct),Y.hasCave){let Ut=Re(Y.x+36)-B,fe=new Xt;fe.position.set(Ut,0,-1.35);let ae=new tt(new te(3.4,3.3,2.6),this.sharedMat.stoneDark);ae.position.set(0,1.65,0),ae.castShadow=!0;let pe=new tt(new zn(2.15,0),this.sharedMat.stoneMid);pe.scale.set(1,.72,.85),pe.position.set(0,3.2,0),pe.castShadow=!0;let le=new tt(new te(2.1,2.55,.35),new Ce({color:"#100a06"}));le.position.set(0,1.28,1.22);let Ve=new tt(new Te(.45,8,8),new Ce({color:"#ff6e24"}));Ve.position.set(0,.4,1.05),fe.add(ae,pe,le,Ve),pt.add(fe);let me=new Xt;me.position.set(Ut+2.45,0,-.35);let He=new tt(new Bt(.11,.14,1.65,6),this.sharedMat.wood);He.position.y=.82;let Ae=new tt(new Bt(.24,.14,.25,6),this.sharedMat.stoneDark);Ae.position.y=1.68;let Ze=new Ce({color:"#ffaa2b"}),U=new tt(new Oe(.28,.72,6),Ze);if(U.position.y=2.08,U.userData.phase=Y.padId*1.9,me.add(He,Ae,U),this.torchFlames.push(U),this.torchLights.length<4){let Pe=new Ar("#ff9a36",4.8,18,1.6);Pe.position.set(0,2.25,.8),Pe.userData.phase=Y.padId*1.9,me.add(Pe),this.torchLights.push(Pe)}pt.add(me)}let Nt=Re(Y.x+Y.w-28)-B,ue=new Xt;ue.position.set(Nt,0,-.75);let It=new tt(new te(.28,1.4,.28),this.sharedMat.wood);It.position.y=.7;let ne=new Ot({map:this._getPadTexture(Y.padId),roughness:.65,emissive:new Vt("#f0b143"),emissiveIntensity:0}),$t=new tt(new te(1.8,1.8,.34),ne);$t.position.y=2.15,$t.castShadow=!0,ue.add(It,$t),this.padSignMeshes.set(Y.padId,$t),pt.add(ue),this.levelGroup.add(pt)}for(let Y of t.obstacles||[]){let B=Re(Y.x+Y.w*.5),Q=an(Y.y+Y.h*.5),nt=Y.w*xn,dt=Y.h*xn,pt=new Xt;pt.position.set(B,Q,0);let q=new tt(new te(nt*.92,dt*.88,5.2),x);q.castShadow=!0,q.receiveShadow=!0;let rt=new tt(new te(nt+.25,.45,5.6),T);rt.position.y=dt*.46;let gt=new tt(new Oe(nt*.34,1.8,5),b);gt.rotation.x=Math.PI,gt.position.y=-dt*.55,pt.add(q,rt,gt),this.levelGroup.add(pt)}let C=new Ot({color:e.foliage,roughness:.8,flatShading:!0});for(let Y of t.trees||[]){let B=new Xt;B.position.set(Re(Y.x),an(Y.y),-.9);let Q=new tt(new Bt(.32,.52,5.8,7),this.sharedMat.wood);Q.position.y=2.9,Q.castShadow=!0,B.add(Q);let nt=[[0,6.2,0,2.25],[-1.6,5.5,.4,1.55],[1.65,5.6,-.25,1.6],[.15,7.1,.2,1.45]];for(let[q,rt,gt,Et]of nt){let ct=new tt(new zn(Et,1),C);ct.position.set(q,rt,gt),ct.castShadow=!0,B.add(ct)}let dt=[],pt=[[-1.1,4.9,1.35],[1.05,5.1,1.3],[0,4.5,1.65],[.45,5.6,1.5]];for(let q=0;q<4;q++){let rt=new tt(this.sharedGeo.sphere1,this.sharedMat.fruit);rt.userData.sharedGeo=!0,rt.userData.sharedMat=!0,rt.scale.setScalar(.38),rt.position.set(pt[q][0],pt[q][1],pt[q][2]),B.add(rt),dt.push(rt)}this.treeFruitGroups.push({tree:Y,fruitMeshes:dt}),this.levelGroup.add(B)}for(let Y of t.stonePiles||[]){let B=new Xt;B.position.set(Re(Y.x),an(Y.y),.7);let Q=[[-.55,.38,.2,.55],[.45,.35,-.1,.5],[0,.82,.05,.48],[.95,.25,.25,.38]];for(let[nt,dt,pt,q]of Q){let rt=new tt(this.sharedGeo.sphereLow,this.sharedMat.stoneMid);rt.userData.sharedGeo=!0,rt.userData.sharedMat=!0,rt.scale.setScalar(q),rt.position.set(nt,dt,pt),rt.castShadow=!0,B.add(rt)}this.levelGroup.add(B)}for(let Y of t.geysers||[]){let B=Re(Y.x),Q=an(Y.y),nt=new Xt;nt.position.set(B,Q,-.2);let dt=new tt(new Bt(1.4,2.2,1,10),this.sharedMat.stoneDark);dt.position.y=.5,nt.add(dt);let pt=new Ce({color:"#ebfcff",transparent:!0,opacity:0,depthWrite:!1}),q=new tt(new Bt(Y.width*xn*.42,.9,Y.height*xn,12,1,!0),pt);q.position.y=Y.height*xn*.5,nt.add(q);let rt=[];for(let gt=0;gt<6;gt++){let Et=new Ce({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),ct=new tt(this.sharedGeo.sphereLow,Et);ct.userData.sharedGeo=!0,yx(nt,ct),rt.push(ct)}this.geyserGroups.push({source:Y,group:nt,column:q,columnMat:pt,puffs:rt,maxH:Y.height*xn}),this.levelGroup.add(nt)}let N=new Xt,F=Vi(e.waterTop),X=Vi(e.waterBot),P=Vi(e.foam);this.waterSurfaceMat=new mn({uniforms:{uTime:{value:0},uWaterTop:{value:F},uWaterBot:{value:X},uFoam:{value:P}},transparent:!0,side:un,vertexShader:`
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
      `});let $=new tt(new Qn(220,26,56,10),this.waterSurfaceMat);$.rotation.x=-Math.PI*.5,$.position.set(0,0,-2);let et=new tt(new Qn(220,120),new Ce({color:X,transparent:!0,opacity:.78,depthWrite:!1}));et.position.set(0,-60,8.8);let Z=new tt(new te(220,.32,.5),new Ce({color:P,transparent:!0,opacity:.85}));Z.position.set(0,.08,8.85),N.add($,et,Z),this.waterGroup=N,this.levelGroup.add(N)}_buildChopperMesh(t){let e=new Xt,n=new Xt;n.scale.setScalar(1.16),e.add(n);let i=t===0?"#e63928":"#24d16c",r=new Ot({color:"#dfa960",map:this.textures.bamboo,roughness:.62}),a=new Ot({color:"#a86a2e",roughness:.78}),o=new Ot({color:"#4e2c14",roughness:.88}),l=new Ot({color:"#2b180a",roughness:.95}),h=new Ot({color:"#ebb962",roughness:.55}),c=new Ot({map:t===0?this.textures.leopardP1:this.textures.leopardP2,roughness:.76}),d=new Ot({color:"#ebb78a",roughness:.72}),u=new Ot({color:"#361c0e",roughness:.9}),f=new Ot({color:i,roughness:.55}),g=new Ot({color:"#f5c542",roughness:.45}),y=new Ot({color:"#5cc43e",roughness:.55}),p=new Ot({color:"#9ae854",roughness:.5}),m=new Ot({color:"#ffffff",roughness:.35}),_=new Ot({color:"#140b05",roughness:.5}),w=new Xt;for(let V of[-.88,.88]){let H=new tt(new Bt(.11,.11,3.25,8),a);H.rotation.z=Math.PI*.5,H.position.set(.05,-1.33,V),H.castShadow=!0;let ot=new tt(new Bt(.08,.11,.78,8),a);ot.rotation.z=-.95,ot.position.set(1.88,-1.11,V),ot.castShadow=!0;let R=new tt(new Bt(.08,.11,.45,8),a);R.rotation.z=1.05,R.position.set(-1.68,-1.22,V);let it=new tt(new Bt(.07,.08,.75,6),o);it.position.set(.82,-1.04,V*.9),it.rotation.z=-.32,it.rotation.x=V>0?.22:-.22;let j=new tt(new Bt(.07,.08,.75,6),o);j.position.set(-.78,-1.04,V*.9),j.rotation.z=.28,j.rotation.x=V>0?.22:-.22,w.add(H,ot,R,it,j)}for(let V of[-.78,.82]){let H=new tt(new Bt(.06,.06,1.82,6),o);H.rotation.x=Math.PI*.5,H.position.set(V,-1.32,0),w.add(H)}n.add(w);let S=new tt(new te(2.35,.15,1.46),r);S.position.set(.05,-.8,0),S.castShadow=!0;for(let V of[-.75,.75]){let H=new tt(new Bt(.11,.11,2.55,8),r);H.rotation.z=Math.PI*.5,H.position.set(.08,-.78,V),H.castShadow=!0;let ot=new tt(new Bt(.075,.085,1.15,8),r);ot.position.set(1.26,-.26,V*.82),ot.rotation.z=-.18;let R=new tt(new Bt(.07,.08,1.56,8),r);R.position.set(.62,.8,V*.68),R.rotation.z=.76;let it=new tt(new Bt(.105,.105,.16,8),l);it.position.set(1.18,.28,V*.8),n.add(H,ot,R,it)}let E=new tt(new Bt(.1,.1,1.56,8),o);E.rotation.x=Math.PI*.5,E.position.set(1.36,-.78,0);let T=new tt(new Bt(.065,.065,1.18,8),o);T.rotation.x=Math.PI*.5,T.position.set(.95,.02,0);let x=new tt(new Bt(.065,.08,.82,6),r);x.position.set(1.06,-.38,0),x.rotation.z=.25;let b=new tt(new te(.86,.18,1.24),a);b.position.set(-.74,-.6,0);let L=new tt(new Bt(.065,.065,1.28,8),r);L.rotation.x=Math.PI*.5,L.position.set(-1.12,-.18,0),n.add(S,E,T,x,b,L);let C=new tt(new Bt(.14,.19,2.32,8),r);C.position.set(0,.36,0),C.castShadow=!0;let N=new tt(new Bt(.19,.19,.18,8),l);N.position.set(0,-.58,0);let F=new tt(new Bt(.32,.24,.34,10),o);F.position.set(0,1.38,0);let X=new tt(new Bt(.045,.045,2.08,6),l);X.position.set(.41,.42,.26),X.rotation.z=-.38,n.add(C,N,F,X);let P=new Xt;P.position.set(.76,-.54,0);let $=new tt(new Ns(.38,.065,6,14),h),et=new tt(new Bt(.09,.09,1.06,8),o);et.rotation.x=Math.PI*.5,P.add($,et);for(let V=0;V<4;V++){let H=new tt(new te(.7,.07,.07),a);H.rotation.z=V*Math.PI/4,P.add(H)}for(let[V,H]of[[.52,1],[-.52,-1]]){let ot=new tt(new te(.38,.08,.08),o);ot.position.set(H*.18,0,V);let R=new tt(new te(.24,.08,.18),h);R.position.set(H*.36,0,V+H*.04),P.add(ot,R)}n.add(P);let Z=new tt(new Bt(.07,.1,2.38,8),r);Z.rotation.z=Math.PI*.5-.16,Z.position.set(-1.95,.02,0),Z.castShadow=!0;let Y=new tt(new Bt(.065,.095,2.36,8),r);Y.rotation.z=Math.PI*.5+.14,Y.position.set(-1.95,-.4,0);for(let[V,H]of[[-1.35,.72],[-2.05,.46],[-2.68,.28]]){let ot=new tt(new Bt(.045,.045,H,6),o);ot.position.set(V,-.19,0),n.add(ot)}let B=new tt(new te(.78,1.02,.14),f);B.position.set(-3.04,.28,0),B.rotation.z=.26;let Q=new tt(new te(.62,.22,.16),g);Q.position.set(-3.16,.78,0),Q.rotation.z=.26;let nt=new Xt;nt.position.set(-3.08,.18,.26);let dt=new tt(new Bt(.11,.11,.16,8),o);dt.rotation.x=Math.PI*.5;let pt=new tt(new te(.16,1.05,.06),p),q=new tt(new te(1.05,.16,.06),p);nt.add(dt,pt,q),n.add(Z,Y,B,Q,nt);let rt=new Xt;rt.position.set(.24,-.22,0);let gt=new tt(new Bt(.38,.45,.86,10),c);gt.position.set(0,.06,0),gt.castShadow=!0;let Et=new Xt;Et.position.set(.06,.74,0);let ct=new tt(new Te(.44,14,12),d);ct.castShadow=!0;let Nt=new tt(new Te(.16,10,8),d);Nt.scale.set(1.25,.95,.9),Nt.position.set(.43,-.02,0);let ue=new tt(new Te(.34,10,8),u);ue.scale.set(.95,.72,.95),ue.position.set(.12,-.22,0);for(let V of[-.18,.18]){let H=new tt(new Te(.11,8,8),m);H.position.set(.34,.14,V);let ot=new tt(new Te(.055,6,6),_);ot.position.set(.43,.14,V),Et.add(H,ot)}let It=new tt(new Te(.45,10,8,0,Math.PI*2,0,Math.PI*.54),u);It.position.set(-.05,.06,0);for(let[V,H,ot,R,it]of[[-.36,.36,0,0,.95],[-.22,.46,.18,.3,.5],[-.22,.46,-.18,-.3,.5]]){let j=new tt(new Oe(.16,.42,5),u);j.position.set(V,H,ot),j.rotation.set(R,0,it),Et.add(j)}let ne=new tt(new Bt(.455,.455,.17,14),f);ne.position.set(0,.18,0);let $t=new Xt;$t.position.set(-.42,.18,0);let Ut=new tt(new te(.55,.12,.08),f);Ut.position.set(-.26,.05,.06),Ut.rotation.z=.22;let fe=new tt(new te(.48,.1,.08),f);fe.position.set(-.22,-.06,-.06),fe.rotation.z=-.18,$t.add(Ut,fe),Et.add(ct,Nt,ue,It,ne,$t);for(let V of[-.46,.46]){let H=new tt(new Gn(.095,.48,4,6),d);H.position.set(.36,.2,V),H.rotation.z=-1.18,rt.add(H)}let ae=new Xt;ae.position.set(.28,-.28,.34);let pe=new tt(new Gn(.11,.38,4,6),d);pe.position.set(.14,-.14,0),pe.rotation.z=.65;let le=new tt(new te(.26,.12,.18),d);le.position.set(.32,-.28,0),ae.add(pe,le);let Ve=new Xt;Ve.position.set(.28,-.28,-.34);let me=new tt(new Gn(.11,.38,4,6),d);me.position.set(.14,-.14,0),me.rotation.z=.65;let He=new tt(new te(.26,.12,.18),d);He.position.set(.32,-.28,0),Ve.add(me,He),rt.add(gt,Et,ae,Ve),n.add(rt);let Ae=new Xt;Ae.position.set(-.76,-.2,0);let Ze=new Ot({color:"#e67e22",roughness:.72}),U=new Ot({color:"#3d2415",roughness:.88}),Pe=new tt(new Bt(.32,.38,.72,8),Ze);Pe.position.y=.08,Pe.castShadow=!0;let ge=new tt(new Te(.36,10,8),d);ge.position.y=.66;let xe=new tt(new Te(.37,10,8,0,Math.PI*2,0,Math.PI*.56),U);xe.position.set(-.04,.71,0);for(let V of[-.42,.42]){let H=new tt(new Gn(.08,.36,4,6),d);H.position.set(0,.35,V),H.rotation.x=V>0?2.4:-2.4,Ae.add(H)}Ae.add(Pe,ge,xe),Ae.visible=!1,n.add(Ae);let xt=new Xt;xt.position.set(0,1.62,0);let Ie=new tt(new Bt(.26,.3,.28,8),g),Lt=new tt(new Bt(.07,.07,6.2,6),o);Lt.rotation.z=Math.PI*.5;let Ft=new tt(new te(5.9,.08,.62),y);Ft.rotation.x=.22,Ft.castShadow=!0;let A=new tt(new te(.62,.08,5.9),p);A.rotation.z=-.22,A.castShadow=!0;let v=new Ce({color:"#dcf5b8",transparent:!0,opacity:.18,side:un,depthWrite:!1}),G=new tt(new Ds(.45,3.05,28),v);G.rotation.x=-Math.PI*.5,xt.add(Ie,Lt,Ft,A,G),n.add(xt);let at=new tt(this.sharedGeo.sphereLow,this.sharedMat.stoneMid);at.userData.sharedGeo=!0,at.userData.sharedMat=!0,at.scale.setScalar(.66),at.position.set(.1,-1.78,0),at.visible=!1,n.add(at);let st=new Xt;st.position.set(0,-1.45,0);let ht=new tt(new Bt(.06,.06,1,6),this.sharedMat.rope);ht.position.y=-.5;let ft=new tt(new Ns(.24,.07,6,12),this.sharedMat.wood);return ft.position.y=-1,st.add(ht,ft),st.visible=!1,e.add(st),this.entityGroup.add(e),{root:e,yawPivot:n,yawAngle:.16,skidGroup:w,crankGroup:P,tailRotorHub:nt,bandanaTail:$t,rotorHub:xt,blurMat:v,legL:ae,legR:Ve,seatSlot:Ae,seatMat:Ze,seatHairMat:U,stoneMesh:at,ropeGroup:st,ropeLine:ht,ropeHook:ft}}_buildPassengerMesh(t){let e=Ks[t]||Ks.normal,n=new Xt,i=e.size||1;n.scale.setScalar(i);let r=new Ot({color:e.color,roughness:.72}),a=new Ot({color:e.hair,roughness:.88}),o=new Ot({color:"#ebbd94",roughness:.75}),l=t==="heavy"?.56:.42,h=new tt(new Bt(l*.85,l,1.15,8),r);h.position.y=.85,h.castShadow=!0;let c=new tt(new Te(.45,10,8),o);c.position.y=1.72,c.castShadow=!0;let d=new tt(new Te(.47,10,8,0,Math.PI*2,0,Math.PI*.58),a);d.position.set(-.04,1.78,0);let u=new tt(new Gn(.1,.52,4,6),o);u.position.set(-l-.14,1.15,0);let f=new tt(new Gn(.1,.52,4,6),o);if(f.position.set(l+.14,1.15,0),n.add(h,c,d,u,f),t==="elder"){let g=new tt(new Bt(.06,.06,1.85,6),this.sharedMat.wood);g.position.set(.58,.92,.22),n.add(g)}else if(t==="heavy"){let g=new tt(new Bt(l*.97,l*.97,.2,8),new Ot({color:"#f0c965",roughness:.4}));g.position.y=.75,n.add(g)}return this.entityGroup.add(n),{root:n,armL:u,armR:f}}_buildEnemyMesh(t){let e=new Xt,n=[],i=new Xt;for(let w=0;w<3;w++){let S=new tt(this.sharedGeo.star,this.sharedMat.star);S.userData.sharedGeo=!0,S.userData.sharedMat=!0,i.add(S),n.push(S)}if(i.visible=!1,t.type==="pterodactyl"){let w=new Ot({color:"#8c4c74",roughness:.72,flatShading:!0}),S=new Ot({color:"#b56b96",roughness:.7,side:un}),E=new Ot({color:"#f0b143",roughness:.5}),T=new tt(new Oe(.65,2.6,6),w);T.rotation.z=-Math.PI*.5,T.castShadow=!0;let x=new tt(new Te(.55,8,8),w);x.position.set(1.35,.35,0);let b=new tt(new Oe(.32,1.5,5),w);b.rotation.z=1.15,b.position.set(.85,.85,0);let L=new tt(new Oe(.32,1.65,5),E);L.rotation.z=-Math.PI*.5,L.position.set(2.35,.22,0);let C=new Xt;C.position.set(0,.25,.45);let N=new tt(new te(1.7,.12,2.7),S);N.position.set(-.2,0,1.35),N.castShadow=!0,C.add(N);let F=new Xt;F.position.set(0,.25,-.45);let X=new tt(new te(1.7,.12,2.7),S);return X.position.set(-.2,0,-1.35),X.castShadow=!0,F.add(X),i.position.set(0,1.7,0),e.add(T,x,b,L,C,F,i),this.entityGroup.add(e),{root:e,kind:"pterodactyl",wingL:C,wingR:F,stunGroup:i,stunStars:n}}if(t.type==="triceratops"){let w=new Ot({color:"#5d8a49",roughness:.8,flatShading:!0}),S=new Ot({color:"#f5eedc",roughness:.45}),E=new tt(new Bt(.95,1,2.6,8),w);E.rotation.z=Math.PI*.5,E.position.set(-.1,1.2,0),E.castShadow=!0;let T=new Xt;T.position.set(1.45,1.28,0);let x=new tt(new te(1.25,.95,1.1),w);x.position.set(.35,-.1,0),x.castShadow=!0;let b=new tt(new Bt(1.1,1,.28,7),w);b.rotation.z=Math.PI*.38,b.position.set(-.22,.42,0),b.castShadow=!0;let L=new tt(new Oe(.14,1.05,6),S);L.rotation.z=-1.25,L.position.set(.9,.35,.34);let C=new tt(new Oe(.14,1.05,6),S);C.rotation.z=-1.25,C.position.set(.9,.35,-.34);let N=new tt(new Oe(.12,.55,6),S);N.rotation.z=-.7,N.position.set(1.05,-.05,0),T.add(x,b,L,C,N);let F=[];for(let[P,$]of[[-.85,.62],[-.85,-.62],[.75,.62],[.75,-.62]]){let et=new tt(new Bt(.24,.22,.95,6),w);et.position.set(P,.48,$),e.add(et),F.push(et)}let X=new tt(new Oe(.45,1.4,6),w);return X.rotation.z=1.25,X.position.set(-1.8,1.05,0),i.position.set(0,2.7,0),e.add(E,T,X,i),this.entityGroup.add(e),{root:e,kind:"triceratops",bodyMat:w,headGroup:T,legs:F,stunGroup:i,stunStars:n}}let r=new Ot({color:"#6f9442",roughness:.75,flatShading:!0}),a=new Ot({color:"#8cb852",roughness:.65}),o=new Ce({color:"#ffffff"}),l=new Ce({color:"#1b110a"}),h=new tt(new zn(1.9,1),r);h.scale.set(1.3,1.05,1),h.castShadow=!0;let c=new tt(new Te(.85,10,8),a);c.position.set(.6,-.35,1.15);let d=new tt(new Te(.85,10,8),a);d.position.set(.6,-.35,-1.15);let u=new tt(new Te(.36,8,8),o);u.position.set(.55,1.05,.72);let f=new tt(new Te(.18,6,6),l);f.position.set(.82,1.05,.78);let g=new tt(new Te(.36,8,8),o);g.position.set(.55,1.05,-.72);let y=new tt(new Te(.18,6,6),l);y.position.set(.82,1.05,-.78);let p=new Xt,m=new Ce({color:"#ccf7ff",transparent:!0,opacity:.42,side:un,depthWrite:!1}),_=new tt(new Bt(.7,3.6,Math.max(10,t.range*xn),12,1,!0),m);return _.rotation.z=-Math.PI*.5,_.position.set(Math.max(10,t.range*xn)*.5+1.8,0,0),p.add(_),p.visible=!1,e.add(h,c,d,u,f,g,y,p),this.entityGroup.add(e),{root:e,kind:"sneeze",cheekL:c,cheekR:d,cheekMat:a,blastGroup:p,blastMat:m}}_syncChopper(t,e){let n=this.chopperMap.get(t);if(n||(n=this._buildChopperMesh(t.playerIndex),this.chopperMap.set(t,n)),!t.alive){n.root.visible=!1;return}let i=t.invulnTimer>0&&Math.floor(t.invulnTimer*16)%2===0;n.root.visible=!i,n.root.position.set(Re(t.x),an(t.y),0);let a=(t.facing>=0?-.16:Math.PI+.16)-n.yawAngle;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;n.yawAngle+=a*Math.min(1,e*14),n.yawPivot.rotation.y=n.yawAngle,n.root.rotation.z=-t.tilt,n.rotorHub.rotation.y=t.rotorAngle,n.blurMat.opacity=Yn((t.rotorRpm-.35)*.48,.04,.32),n.tailRotorHub.rotation.z+=(12+t.rotorRpm*28)*e,n.crankGroup.rotation.z=-t.pedalPhase,n.bandanaTail.rotation.z=Math.sin(this.animTime*16+t.rotorAngle)*.25*(.4+t.rotorRpm),n.skidGroup.position.y=t.skidCompress*.14;let o=Math.sin(t.pedalPhase)*.48;if(n.legL.rotation.z=o,n.legR.rotation.z=-o,t.passenger?(n.seatSlot.visible=!0,n.seatMat.color.set(t.passenger.tunicColor||"#e67e22"),n.seatHairMat.color.set(t.passenger.hairColor||"#3d2415")):n.seatSlot.visible=!1,n.stoneMesh.visible=!!t.carryingStone,t.rescueRopeLen>0){let l=t.rescueRopeLen*xn;n.ropeGroup.visible=!0,n.ropeLine.scale.y=l,n.ropeLine.position.y=-l*.5,n.ropeHook.position.y=-l}else n.ropeGroup.visible=!1}_syncDynamicEntities(t,e){let n=new Set(t.choppers);for(let[c,d]of this.chopperMap.entries())n.has(c)||(this._disposeGroup(d.root),this.entityGroup.remove(d.root),this.chopperMap.delete(c));for(let c of t.choppers)this._syncChopper(c,e);let i=new Set(t.passengers);for(let[c,d]of this.passengerMap.entries())i.has(c)||(this._disposeGroup(d.root),this.entityGroup.remove(d.root),this.passengerMap.delete(c));for(let c of t.passengers){let d=this.passengerMap.get(c);d||(d=this._buildPassengerMesh(c.type),this.passengerMap.set(c,d));let u=c.state==="aboard"||c.state==="delivered"||c.state==="spawning";if(d.root.visible=!u,u)continue;let f=c.state==="swimming"?Math.sin(this.animTime*5+c.bobPhase)*.25:Math.abs(Math.sin(this.animTime*4.5+c.bobPhase))*.22,g=c.panic?Math.sin(this.animTime*28)*.14:0;d.root.position.set(Re(c.x)+g,an(c.y)+f,.55);let y=Math.sin(this.animTime*(c.panic?14:6)+c.bobPhase)*.65;d.armL.rotation.z=2.4+y,d.armR.rotation.z=-2.4-y}let r=new Set(t.enemies);for(let[c,d]of this.enemyMap.entries())r.has(c)||(this._disposeGroup(d.root),this.entityGroup.remove(d.root),this.enemyMap.delete(c));for(let c of t.enemies){let d=this.enemyMap.get(c);if(d||(d=this._buildEnemyMesh(c),this.enemyMap.set(c,d)),d.root.position.set(Re(c.x),an(c.y),c.type==="sneeze"?-.4:.2),d.kind==="pterodactyl"){d.root.rotation.y=c.dir>=0?0:Math.PI;let u=c.stunTimer>0?.25:Math.sin(c.wingPhase)*.62;d.wingL.rotation.x=u,d.wingR.rotation.x=-u,d.root.rotation.z=c.stunTimer>0?Math.sin(this.animTime*16)*.18:0}else if(d.kind==="triceratops"){d.root.rotation.y=c.dir>=0?0:Math.PI,c.agitated?(d.bodyMat.color.set("#d44d2a"),d.bodyMat.emissive.set("#661100"),d.bodyMat.emissiveIntensity=.4,d.headGroup.rotation.z=-.22):(d.bodyMat.color.set("#5d8a49"),d.bodyMat.emissiveIntensity=0,d.headGroup.rotation.z=0);let u=c.stunTimer>0?0:Math.sin(this.animTime*(c.agitated?18:10))*.45;d.legs[0].rotation.z=u,d.legs[1].rotation.z=-u,d.legs[2].rotation.z=-u,d.legs[3].rotation.z=u}else d.kind==="sneeze"&&(d.root.rotation.y=c.dir>=0?0:Math.PI,c.isInhaling?(d.cheekL.scale.setScalar(1.52),d.cheekR.scale.setScalar(1.52),d.cheekMat.color.set("#e67367")):(d.cheekL.scale.setScalar(1),d.cheekR.scale.setScalar(1),d.cheekMat.color.set("#8cb852")),d.blastGroup.visible=!!c.isSneezing,c.isSneezing&&(d.blastGroup.rotation.x+=e*10,d.blastMat.opacity=.32+Math.sin(this.animTime*24)*.14));if(d.stunGroup&&(d.stunGroup.visible=c.stunTimer>0,c.stunTimer>0))for(let u=0;u<d.stunStars.length;u++){let f=this.animTime*6+u*Math.PI*2/d.stunStars.length;d.stunStars[u].position.set(Math.cos(f)*1.1,0,Math.sin(f)*.8),d.stunStars[u].rotation.y=f}}let a=new Set(t.stones.filter(c=>c.active));for(let[c,d]of this.stoneMap.entries())a.has(c)||(this.entityGroup.remove(d),this.stoneMap.delete(c));for(let c of a){let d=this.stoneMap.get(c);d||(d=new tt(this.sharedGeo.sphereLow,this.sharedMat.stoneMid),d.scale.setScalar(.68),d.castShadow=!0,this.entityGroup.add(d),this.stoneMap.set(c,d)),d.position.set(Re(c.x),an(c.y),.3),d.rotation.set(c.rotation,c.rotation*.6,0)}let o=new Set(t.fruits.filter(c=>c.active));for(let[c,d]of this.fruitMap.entries())o.has(c)||(this.entityGroup.remove(d),this.fruitMap.delete(c));for(let c of o){let d=this.fruitMap.get(c);d||(d=new tt(this.sharedGeo.sphere1,this.sharedMat.fruit),d.scale.setScalar(.55),d.castShadow=!0,this.entityGroup.add(d),this.fruitMap.set(c,d));let u=c.landed?Math.sin(this.animTime*5+c.bob)*.16:0;d.position.set(Re(c.x),an(c.y)+u,.45)}for(let c of this.treeFruitGroups){let d=c.tree.fruits||0;for(let u=0;u<c.fruitMeshes.length;u++)c.fruitMeshes[u].visible=u<d}let l=Math.min(t.particles.length,120);for(;this.particlePool.length<l;){let c=new Ce({color:"#ffffff",transparent:!0,opacity:1}),d=new tt(this.sharedGeo.particle,c);d.userData.sharedGeo=!0,this.entityGroup.add(d),this.particlePool.push(d)}for(let c=0;c<this.particlePool.length;c++){let d=this.particlePool[c];if(c<l){let u=t.particles[c];d.visible=!0,d.position.set(Re(u.x),an(u.y),.7),d.scale.setScalar(Math.max(.25,u.size*.08)),d.material.color.set(u.color||"#ffffff"),d.material.opacity=Yn(u.life/(u.maxLife||1),0,1)}else d.visible=!1}let h=t.rainDrops||[];if(h.length>0){if(!this.rainLines||this.rainPositions.length!==h.length*6){this.rainLines&&(this.rainLines.geometry.dispose(),this.entityGroup.remove(this.rainLines)),this.rainPositions=new Float32Array(h.length*6);let c=new Ke;c.setAttribute("position",new In(this.rainPositions,3)),this.rainLines=new xr(c,new ks({color:"#bfe6ff",transparent:!0,opacity:.55})),this.entityGroup.add(this.rainLines)}this.rainLines.visible=!0;for(let c=0;c<h.length;c++){let d=h[c],u=c*6,f=Re(d.x),g=an(d.y);this.rainPositions[u]=f,this.rainPositions[u+1]=g,this.rainPositions[u+2]=2,this.rainPositions[u+3]=f-.35,this.rainPositions[u+4]=g-(d.len||12)*xn,this.rainPositions[u+5]=2}this.rainLines.geometry.attributes.position.needsUpdate=!0}else this.rainLines&&(this.rainLines.visible=!1)}_updateEnvironment(t,e){if(this.skyMat&&(this.skyMat.uniforms.uFlash.value=t.lightningAlpha||0),this.waterSurfaceMat&&(this.waterSurfaceMat.uniforms.uTime.value=this.animTime),this.waterGroup&&(this.waterGroup.position.y=an(t.waterY)),this.waterfallMat&&this.waterfallMist){this.waterfallMat.uniforms.uTime.value=this.animTime;let i=an(t.waterY)-this.waterfallGroup.position.y;this.waterfallMist.position.y=i,this.waterfallMist.scale.setScalar(.92+Math.sin(this.animTime*8)*.12)}for(let i of this.clouds)i.position.x+=i.userData.speed*e,i.position.x>62&&(i.position.x=-62),i.position.y=i.userData.baseY+Math.sin(this.animTime*.7+i.position.x*.1)*.45;for(let i of this.torchFlames){let r=.85+Math.sin(this.animTime*16+i.userData.phase)*.25;i.scale.set(.9+r*.15,r,.9+r*.15)}for(let i of this.torchLights)i.intensity=4.2+Math.sin(this.animTime*19+i.userData.phase)*1.1;let n=new Set;for(let i of t.choppers)i.alive&&i.passenger&&n.add(i.passenger.toPad);for(let[i,r]of this.padSignMeshes.entries()){let a=n.has(i);r.material.emissiveIntensity=a?.55+Math.sin(this.animTime*8)*.35:0}for(let i of this.geyserGroups){let r=i.source.power||0;i.columnMat.opacity=r*.36,i.column.scale.set(.6+r*.5,.2+r*.8,.6+r*.5);for(let a=0;a<i.puffs.length;a++){let o=i.puffs[a];if(r<=.04){o.material.opacity=0;continue}let l=(this.animTime*1.4+a/i.puffs.length)%1;o.position.set(Math.sin(l*9+a)*.85,l*i.maxH*r,Math.cos(l*7+a)*.55),o.scale.setScalar(.55+l*1.1),o.material.opacity=(1-l)*r*.55}}}_projectTo2D(t,e,n=0){return this._projVec.set(Re(t),an(e),n),this._projVec.project(this.camera),{x:(this._projVec.x*.5+.5)*960,y:(-this._projVec.y*.5+.5)*600}}_renderOverlay2D(t){let e=this.ctx2d;if(!e)return;e.clearRect(0,0,960,600);let n=new Set;for(let c of t.choppers)c.alive&&c.passenger&&n.add(c.passenger.toPad);for(let c of t.level.platforms){if(!n.has(c.padId))continue;let d=this._projectTo2D(c.x+c.w-28,c.y-46+Math.sin(this.animTime*6)*5,0);e.save(),e.translate(d.x,d.y),e.fillStyle="#ffe066",e.strokeStyle="#3b1e08",e.lineWidth=2.5,e.beginPath(),e.moveTo(0,12),e.lineTo(-10,-2),e.lineTo(-4,-2),e.lineTo(-4,-12),e.lineTo(4,-12),e.lineTo(4,-2),e.lineTo(10,-2),e.closePath(),e.fill(),e.stroke(),e.restore()}e.font='800 13px "Trebuchet MS", sans-serif',e.textAlign="center",e.textBaseline="middle";for(let c of t.passengers){if(c.state==="aboard"||c.state==="delivered"||c.state==="spawning")continue;let d=c.state==="swimming"?"SOS!":c.shoutText||`${t.lang==="en"?"PAD":"PARA"} ${c.toPad}!`,u=this._projectTo2D(c.x,c.y-46,.6),f=e.measureText(d).width+18,g=Yn(u.x-f*.5,8,960-f-8),y=Yn(u.y-14,8,564);e.save(),e.fillStyle=c.panic?"#ffe4df":"#fff8e6",e.strokeStyle=c.panic?"#d93829":"#3d2410",e.lineWidth=2,gd(e,g,y,f,24,8),e.fill(),e.stroke(),e.fillStyle=c.panic?"#b31d12":"#2b1808",e.fillText(d,g+f*.5,y+12.5),e.restore()}for(let c of t.choppers){if(!c.alive||c.landed)continue;let d=this._projectTo2D(c.x,c.y+An*.5+14,.5);if(c.vy>35){let u="#55e070";c.vy>Zi?u="#ff4d3b":c.vy>qi&&(u="#ffc845"),e.save(),e.fillStyle=u,e.strokeStyle="#1f1208",e.lineWidth=1.5,e.beginPath(),e.moveTo(d.x,d.y+8),e.lineTo(d.x-8,d.y-1),e.lineTo(d.x+8,d.y-1),e.closePath(),e.fill(),e.stroke(),e.restore()}if(c.stamina<25){let u=this._projectTo2D(c.x,c.y-34,.5);e.save(),e.fillStyle=Math.floor(this.animTime*8)%2===0?"#ff5242":"#ffd54f",e.font='800 12px "Trebuchet MS", sans-serif',e.fillText(t.lang==="en"?"LOW STAMINA!":"SEM F\xD4LEGO!",u.x,u.y),e.restore()}}for(let c of t.floatingTexts){let d=Yn(c.life/(c.maxLife||1),0,1),u=this._projectTo2D(c.x,c.y,1);e.save(),e.globalAlpha=d,e.font='900 16px "Trebuchet MS", sans-serif',e.strokeStyle="#1c0f06",e.lineWidth=4,e.strokeText(c.text,u.x,u.y),e.fillStyle=c.color||"#fff7d6",e.fillText(c.text,u.x,u.y),e.restore()}let i=946,r=30,a=576,o=a-r,l=Yn((t.level.initialWaterY-t.waterY)/Math.max(1,t.level.initialWaterY-t.level.maxWaterY),0,1);e.save(),e.fillStyle="rgba(18, 12, 8, 0.55)",e.strokeStyle="#8a6842",e.lineWidth=1.5,gd(e,i,r,7,o,3),e.fill(),e.stroke(),e.fillStyle=l>.72?"#ff6248":"#34d4e6";let h=Math.max(4,o*l);e.fillRect(i+1.5,a-h,4,h),e.restore()}render(t,e=1/60){if(!this.supported)return;let n=this.canvas3d&&this.canvas3d.parentElement;n&&(n.clientWidth!==this._lastW||n.clientHeight!==this._lastH)&&this.resize(),this.animTime+=e,`${t.level.id}:${t.level.biome}`!==this.currentLevelKey&&this._rebuildLevel(t.level);let r=t.choppers[0],a=t.level.worldWidth||960,o=Re(0)-2.5,l=Re(a)+2.5,h=(l-o)*.5,c=this.visibleHalfW||52,d=c<h-.5,u=0;if(d){let y=Re(r?r.x:(t.cameraX||0)+960*.5);u=Yn(y,o+c,l-c)}else u=r?Yn(Re(r.x)*.035,-1.5,1.5):0;let f=r?Yn(an(r.y)*.025,-.9,.9):0,g=Math.min(1,e*(d?7:4));this.camX+=(u-this.camX)*g,this.camY+=(f-this.camY)*g,this.camera.position.set(this.camX,this.camY,this.camZ||108),this.camera.lookAt(d?this.camX:this.camX*.35,this.camY*.35,0),this.camera.updateMatrixWorld(),this._updateEnvironment(t,e),this._syncDynamicEntities(t,e),this.renderer.render(this.scene,this.camera),this._renderOverlay2D(t)}dispose(){this.supported&&(this._disposeGroup(this.levelGroup),this._disposeGroup(this.entityGroup),this.renderer.dispose())}};function yx(s,t){s.add(t)}var yd="Xlhoube/Hug",vx=`https://api.github.com/repos/${yd}/releases/latest`,xd=`https://github.com/${yd}/releases/latest`;function _d(s){let e=String(s||"").trim().replace(/^v/i,"").split(".").map(n=>parseInt(n,10));return[e[0]||0,e[1]||0,e[2]||0]}function Sx(s,t){let e=_d(s),n=_d(t);for(let i=0;i<3;i++){if(e[i]>n[i])return!0;if(e[i]<n[i])return!1}return!1}async function vd(s,t=typeof fetch=="function"?fetch:null){if(!t)return{status:"unavailable",currentVersion:s};try{let e=await t(vx,{headers:{Accept:"application/vnd.github+json"},cache:"no-store"});if(!e.ok)return{status:"error",currentVersion:s,httpStatus:e.status};let n=await e.json(),i=n.tag_name||"",r=Array.isArray(n.assets)?n.assets.find(l=>typeof l.name=="string"&&l.name.toLowerCase().endsWith(".apk")):null,a=r&&r.browser_download_url||n.html_url||xd;return{status:Sx(i,s)?"update_available":"up_to_date",currentVersion:s,latestVersion:i.replace(/^v/i,""),downloadUrl:a,releaseUrl:n.html_url||xd}}catch{return{status:"offline",currentVersion:s}}}var Sd="0000ffe0-0000-1000-8000-00805f9b34fb",Mx="0000ffe1-0000-1000-8000-00805f9b34fb";function bx(s){let t=0;return s&&s.up&&(t|=1),s&&s.down&&(t|=2),s&&s.left&&(t|=4),s&&s.right&&(t|=8),s&&s.action&&(t|=16),t}function Xs(s){let t=Number(s)||0;return{up:!!(t&1),down:!!(t&2),left:!!(t&4),right:!!(t&8),action:!!(t&16)}}function Md(s){let t=JSON.stringify({t:s.type,s:s.sdp});return typeof btoa=="function"?btoa(unescape(encodeURIComponent(t))):Buffer.from(t,"utf8").toString("base64")}function bd(s){let t=String(s||"").trim();if(!t)throw new Error("Empty signal code");let e=typeof atob=="function"?decodeURIComponent(escape(atob(t))):Buffer.from(t,"base64").toString("utf8"),n=JSON.parse(e);if(!n||!n.t||!n.s)throw new Error("Invalid signal payload");return{type:n.t,sdp:n.s}}function wx(s){return{type:"state",levelId:s.level.id,state:s.state,waterY:Math.round(s.waterY*10)/10,score:s.score,combo:s.combo,cameraX:Math.round((s.cameraX||0)*10)/10,choppers:s.choppers.map(t=>({x:Math.round(t.x*10)/10,y:Math.round(t.y*10)/10,vx:Math.round(t.vx),vy:Math.round(t.vy),f:t.facing,t:Math.round(t.tilt*100)/100,r:Math.round(t.rotorAngle*10)/10,rpm:Math.round(t.rotorRpm*100)/100,p:Math.round(t.pedalPhase*10)/10,h:t.hull,st:Math.round(t.stamina),a:t.alive?1:0,l:t.landed?1:0,cs:t.carryingStone?1:0,rp:Math.round(t.rescueRopeLen)})),passengers:s.passengers.map(t=>({x:Math.round(t.x),y:Math.round(t.y),s:t.state,pn:t.panic?1:0}))}}function wd(s,t){if(!(!t||t.type!=="state")){if(s.level.id!==t.levelId&&t.state==="playing"&&s.startGame(t.levelId,2),s.waterY=t.waterY,s.score=t.score,s.combo=t.combo,s.cameraX=t.cameraX||0,Array.isArray(t.choppers))for(let e=0;e<t.choppers.length&&e<s.choppers.length;e++){let n=t.choppers[e],i=s.choppers[e];i.x=n.x,i.y=n.y,i.vx=n.vx,i.vy=n.vy,i.facing=n.f,i.tilt=n.t,i.rotorAngle=n.r,i.rotorRpm=n.rpm,i.pedalPhase=n.p,i.hull=n.h,i.stamina=n.st,i.alive=!!n.a,i.landed=!!n.l,i.carryingStone=!!n.cs,i.rescueRopeLen=n.rp}if(Array.isArray(t.passengers))for(let e=0;e<t.passengers.length&&e<s.passengers.length;e++){let n=t.passengers[e],i=s.passengers[e];i.x=n.x,i.y=n.y,i.state=n.s,i.panic=!!n.pn}}}var rl=class{constructor(t={}){this.onStatus=t.onStatus||(()=>{}),this.onRemoteInput=t.onRemoteInput||(()=>{}),this.onStateSnapshot=t.onStateSnapshot||(()=>{}),this.role="none",this.transport="none",this.connected=!1,this.remoteInput=Xs(0),this.pc=null,this.dc=null,this.btDevice=null,this.btChar=null}_setStatus(t){this.onStatus(t,this.connected,this.role,this.transport)}_waitIceGathering(t,e=2500){return new Promise(n=>{if(t.iceGatheringState==="complete"){n();return}let i=setTimeout(n,e),r=()=>{t.iceGatheringState==="complete"&&(clearTimeout(i),t.removeEventListener("icegatheringstatechange",r),n())};t.addEventListener("icegatheringstatechange",r)})}_wireDataChannel(t){this.dc=t,t.onopen=()=>{this.connected=!0,this._setStatus(this.role==="host"?"Ligado (Anfitri\xE3o J1)":"Ligado (Convidado J2)")},t.onclose=()=>{this.connected=!1,this.remoteInput=Xs(0),this._setStatus("Desligado")},t.onmessage=e=>{try{let n=JSON.parse(e.data);n.type==="input"?(this.remoteInput=Xs(n.m),this.onRemoteInput(this.remoteInput)):n.type==="state"&&this.onStateSnapshot(n)}catch{}}}async createLanHostOffer(){if(typeof RTCPeerConnection>"u")throw new Error("WebRTC n\xE3o suportado neste navegador.");this.disconnect(),this.role="host",this.transport="lan",this.pc=new RTCPeerConnection({iceServers:[]});let t=this.pc.createDataChannel("ugh-coop",{ordered:!1,maxRetransmits:0});this._wireDataChannel(t);let e=await this.pc.createOffer();return await this.pc.setLocalDescription(e),await this._waitIceGathering(this.pc),this._setStatus("A aguardar resposta do Jogador 2..."),Md(this.pc.localDescription)}async acceptLanHostAnswer(t){if(!this.pc||this.role!=="host")throw new Error("Cria primeiro uma sala como Anfitri\xE3o.");let e=bd(t);await this.pc.setRemoteDescription(e)}async joinLanAsGuest(t){if(typeof RTCPeerConnection>"u")throw new Error("WebRTC n\xE3o suportado neste navegador.");this.disconnect(),this.role="guest",this.transport="lan",this.pc=new RTCPeerConnection({iceServers:[]}),this.pc.ondatachannel=i=>this._wireDataChannel(i.channel);let e=bd(t);await this.pc.setRemoteDescription(e);let n=await this.pc.createAnswer();return await this.pc.setLocalDescription(n),await this._waitIceGathering(this.pc),this._setStatus("Envia o c\xF3digo de resposta ao Anfitri\xE3o..."),Md(this.pc.localDescription)}async connectBluetooth(t="guest"){if(typeof navigator>"u"||!navigator.bluetooth)throw new Error("Bluetooth Web n\xE3o dispon\xEDvel neste dispositivo. Usa a liga\xE7\xE3o na Mesma Rede (Wi-Fi).");this.disconnect(),this.role=t,this.transport="bluetooth",this._setStatus("A procurar dispositivos Bluetooth...");let e=await navigator.bluetooth.requestDevice({acceptAllDevices:!0,optionalServices:[Sd]});this.btDevice=e,e.addEventListener("gattserverdisconnected",()=>{this.connected=!1,this.remoteInput=Xs(0),this._setStatus("Bluetooth desligado")});let r=await(await(await e.gatt.connect()).getPrimaryService(Sd)).getCharacteristic(Mx);this.btChar=r,r.properties.notify&&(await r.startNotifications(),r.addEventListener("characteristicvaluechanged",a=>{let o=a.target.value;o&&o.byteLength>=1&&(this.remoteInput=Xs(o.getUint8(0)),this.onRemoteInput(this.remoteInput))})),this.connected=!0,this._setStatus(`Bluetooth ligado (${e.name||"UGH! Peer"})`)}sendInput(t){if(!this.connected)return;let e=bx(t);if(this.transport==="lan"&&this.dc&&this.dc.readyState==="open")try{this.dc.send(JSON.stringify({type:"input",m:e}))}catch{}else if(this.transport==="bluetooth"&&this.btChar)try{let n=new Uint8Array([e]);this.btChar.writeValueWithoutResponse?this.btChar.writeValueWithoutResponse(n).catch(()=>{}):this.btChar.writeValue&&this.btChar.writeValue(n).catch(()=>{})}catch{}}sendState(t){if(!(!this.connected||this.role!=="host")&&this.transport==="lan"&&this.dc&&this.dc.readyState==="open")try{this.dc.send(JSON.stringify(wx(t)))}catch{}}disconnect(){if(this.connected=!1,this.role="none",this.transport="none",this.remoteInput=Xs(0),this.dc){try{this.dc.close()}catch{}this.dc=null}if(this.pc){try{this.pc.close()}catch{}this.pc=null}if(this.btDevice&&this.btDevice.gatt&&this.btDevice.gatt.connected)try{this.btDevice.gatt.disconnect()}catch{}this.btDevice=null,this.btChar=null,this._setStatus("Desligado")}};var qc=document.getElementById("game-canvas-3d"),Yr=document.getElementById("game-canvas"),Td=Yr?Yr.parentElement:null,ls=new sl(qc,Yr),ll=new aa(Yr),wt=new jr,I={hudLevelLabel:document.getElementById("hud-level-label"),hudLevelVal:document.getElementById("hud-level-val"),hudRescuedLabel:document.getElementById("hud-rescued-label"),hudRescuedVal:document.getElementById("hud-rescued-val"),hudScoreLabel:document.getElementById("hud-score-label"),hudScoreVal:document.getElementById("hud-score-val"),hudComboBadge:document.getElementById("hud-combo-badge"),hudHullLabel:document.getElementById("hud-hull-label"),hudHullHearts:document.getElementById("hud-hull-hearts"),hudStaminaLabel:document.getElementById("hud-stamina-label"),hudStaminaFill:document.getElementById("hud-stamina-fill"),hudFloodLabel:document.getElementById("hud-flood-label"),hudFloodFill:document.getElementById("hud-flood-fill"),uiHudMenuLbl:document.getElementById("ui-hud-menu-lbl"),btnPause:document.getElementById("btn-pause"),crtOverlay:document.getElementById("crt-overlay"),levelBanner:document.getElementById("level-banner"),overlayTitle:document.getElementById("overlay-title"),overlayMenu:document.getElementById("overlay-menu"),overlayComplete:document.getElementById("overlay-complete"),overlayGameover:document.getElementById("overlay-gameover"),uiGameTitle:document.getElementById("ui-game-title"),uiSubtitle:document.getElementById("ui-subtitle"),uiTagline:document.getElementById("ui-tagline"),btnPlay:document.getElementById("btn-play"),btnOpenMenu:document.getElementById("btn-open-menu"),uiMenuTitle:document.getElementById("ui-menu-title"),btnMenuClose:document.getElementById("btn-menu-close"),tabBtnOptions:document.getElementById("tab-btn-options"),tabBtnLevels:document.getElementById("tab-btn-levels"),tabBtnCoop:document.getElementById("tab-btn-coop"),tabBtnHelp:document.getElementById("tab-btn-help"),tabPanelOptions:document.getElementById("tab-panel-options"),tabPanelLevels:document.getElementById("tab-panel-levels"),tabPanelCoop:document.getElementById("tab-panel-coop"),tabPanelHelp:document.getElementById("tab-panel-help"),coopStatusBadge:document.getElementById("coop-status-badge"),btnLanHost:document.getElementById("btn-lan-host"),btnLanJoin:document.getElementById("btn-lan-join"),btnLanAccept:document.getElementById("btn-lan-accept"),btnCoopCopy:document.getElementById("btn-coop-copy"),coopSignalOut:document.getElementById("coop-signal-out"),coopSignalIn:document.getElementById("coop-signal-in"),btnBtConnect:document.getElementById("btn-bt-connect"),btnCoopDisconnect:document.getElementById("btn-coop-disconnect"),menuGameActions:document.getElementById("menu-game-actions"),btnResume:document.getElementById("btn-resume"),btnPauseRestart:document.getElementById("btn-pause-restart"),btnPauseMenu:document.getElementById("btn-pause-menu"),btnMode1p:document.getElementById("btn-mode-1p"),btnMode2p:document.getElementById("btn-mode-2p"),uiVolumeLabel:document.getElementById("ui-volume-label"),volumeSlider:document.getElementById("volume-slider"),volumeVal:document.getElementById("volume-val"),btnMusic:document.getElementById("btn-music"),btnSfx:document.getElementById("btn-sfx"),btnGfx:document.getElementById("btn-gfx"),btnFullscreen:document.getElementById("btn-fullscreen"),btnCrt:document.getElementById("btn-crt"),btnTouchToggle:document.getElementById("btn-touch-toggle"),btnLang:document.getElementById("btn-lang"),btnUpdateCheck:document.getElementById("btn-update-check"),uiLockedHint:document.getElementById("ui-locked-hint"),levelsGrid:document.getElementById("levels-grid"),passwordForm:document.getElementById("password-form"),passwordInput:document.getElementById("password-input"),btnPasswordGo:document.getElementById("btn-password-go"),passwordFeedback:document.getElementById("password-feedback"),uiP1Label:document.getElementById("ui-p1-label"),uiP1Keys:document.getElementById("ui-p1-keys"),uiP2Label:document.getElementById("ui-p2-label"),uiP2Keys:document.getElementById("ui-p2-keys"),uiPauseHint:document.getElementById("ui-pause-hint"),uiRule1:document.getElementById("ui-rule-1"),uiRule2:document.getElementById("ui-rule-2"),uiRule3:document.getElementById("ui-rule-3"),uiRule4:document.getElementById("ui-rule-4"),uiCompleteTitle:document.getElementById("ui-complete-title"),uiCompleteSub:document.getElementById("ui-complete-sub"),uiStarsDisplay:document.getElementById("ui-stars-display"),statRescuesLbl:document.getElementById("stat-rescues-lbl"),statRescuesVal:document.getElementById("stat-rescues-val"),statTimeLbl:document.getElementById("stat-time-lbl"),statTimeVal:document.getElementById("stat-time-val"),statHullLbl:document.getElementById("stat-hull-lbl"),statHullVal:document.getElementById("stat-hull-val"),statTotalLbl:document.getElementById("stat-total-lbl"),statTotalVal:document.getElementById("stat-total-val"),nextPasswordBox:document.getElementById("next-password-box"),uiNextPwdLbl:document.getElementById("ui-next-pwd-lbl"),uiNextPwdVal:document.getElementById("ui-next-pwd-val"),btnNextLevel:document.getElementById("btn-next-level"),btnCompleteReplay:document.getElementById("btn-complete-replay"),btnCompleteMenu:document.getElementById("btn-complete-menu"),uiGameoverTitle:document.getElementById("ui-gameover-title"),uiGameoverReason:document.getElementById("ui-gameover-reason"),uiGoScoreLbl:document.getElementById("ui-go-score-lbl"),uiGoScoreVal:document.getElementById("ui-go-score-val"),btnRetry:document.getElementById("btn-retry"),btnGoMenu:document.getElementById("btn-go-menu"),touchControls:document.getElementById("touch-controls"),touchDpad:document.getElementById("touch-dpad"),touchLeft:document.getElementById("touch-left"),touchRight:document.getElementById("touch-right"),touchUp:document.getElementById("touch-up"),touchAction:document.getElementById("touch-action")},Si=1,Xr=!1,as=ls.supported?"3d":"2d",ni=!1,Tx="options",os="ontouchstart"in window||navigator.maxTouchPoints>0||!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches),al=0,ke=new Set,Ln={left:!1,right:!1,up:!1,action:!1},J=null;J=new ra({audio:wt,lang:"pt",onStateChange:()=>{J&&Ld()}});function cl(s,t=5.5){I.levelBanner.textContent=s,I.levelBanner.classList.remove("hidden"),al=t}function Rd(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function Mi(){I.btnMusic.textContent=wt.musicEnabled?J.t("musicOn"):J.t("musicOff"),I.btnMusic.classList.toggle("active-toggle",wt.musicEnabled),I.btnMusic.classList.toggle("muted",!wt.musicEnabled),I.btnSfx.textContent=wt.sfxEnabled?J.t("sfxOn"):J.t("sfxOff"),I.btnSfx.classList.toggle("active-toggle",wt.sfxEnabled),I.btnSfx.classList.toggle("muted",!wt.sfxEnabled);let s=as==="2d";I.btnGfx.textContent=s?J.t("gfx2dFull"):J.t("gfx3dFull"),I.btnGfx.classList.toggle("active-toggle",!s),I.btnGfx.disabled=!ls.supported;let t=Rd();I.btnFullscreen.textContent=t?J.t("fullscreenOn"):J.t("fullscreenOff"),I.btnFullscreen.classList.toggle("active-toggle",t),I.btnCrt.textContent=Xr?J.t("crtOn"):J.t("crtOff"),I.btnCrt.classList.toggle("active-toggle",Xr),I.btnTouchToggle.textContent=os?J.t("touchOn"):J.t("touchOff"),I.btnTouchToggle.classList.toggle("active-toggle",os),I.btnLang.textContent=`${J.t("langLabel")}: ${J.lang.toUpperCase()}`}function qr(s){Tx=s;let t=s==="options",e=s==="levels",n=s==="coop",i=s==="help";I.tabBtnOptions.classList.toggle("active",t),I.tabBtnLevels.classList.toggle("active",e),I.tabBtnCoop&&I.tabBtnCoop.classList.toggle("active",n),I.tabBtnHelp.classList.toggle("active",i),I.tabBtnOptions.setAttribute("aria-selected",String(t)),I.tabBtnLevels.setAttribute("aria-selected",String(e)),I.tabBtnCoop&&I.tabBtnCoop.setAttribute("aria-selected",String(n)),I.tabBtnHelp.setAttribute("aria-selected",String(i)),I.tabPanelOptions.classList.toggle("hidden",!t),I.tabPanelLevels.classList.toggle("hidden",!e),I.tabPanelCoop&&I.tabPanelCoop.classList.toggle("hidden",!n),I.tabPanelHelp.classList.toggle("hidden",!i),e&&Zc()}function hl(s="options"){J.state==="playing"&&J.togglePause(),ni=!0,qr(s),I.passwordFeedback.textContent="",I.overlayMenu.classList.remove("hidden"),Pd(),Mi()}function ul(){ni=!1,I.overlayMenu.classList.add("hidden"),J.state==="paused"&&J.togglePause()}function Pd(){let s=J.state==="paused"||J.state==="playing";I.menuGameActions.classList.toggle("hidden",!s)}function Id(){I.hudLevelLabel.textContent=J.t("levelLabel"),I.hudRescuedLabel.textContent=J.t("rescuedLabel"),I.hudScoreLabel.textContent=J.t("scoreLabel"),I.hudHullLabel.textContent=J.t("hullLabel"),I.hudStaminaLabel.textContent=J.t("staminaLabel"),I.hudFloodLabel.textContent=J.t("floodLabel"),I.uiHudMenuLbl.textContent=J.t("menuBtnShort"),I.uiGameTitle.textContent=J.t("gameTitle"),I.uiSubtitle.textContent=J.t("subtitle"),I.uiTagline.textContent=J.t("tagline"),I.btnPlay.textContent=J.t("startGame"),I.btnOpenMenu.textContent=J.t("menuTitle"),I.uiMenuTitle.textContent=J.t("menuTitle"),I.tabBtnOptions.textContent=J.t("tabOptions"),I.tabBtnLevels.textContent=J.t("levelsBtn"),I.tabBtnHelp.textContent=J.t("howToPlayBtn"),I.btnMode1p.textContent=J.t("playSolo"),I.btnMode2p.textContent=J.t("playCoop"),I.uiVolumeLabel.textContent=J.t("volumeLabel"),I.btnResume.textContent=J.t("resumeBtn"),I.btnPauseRestart.textContent=J.t("restartBtn"),I.btnPauseMenu.textContent=J.t("menuBtn"),I.uiLockedHint.textContent=J.t("lockedHint"),I.passwordInput.placeholder=J.t("passwordPlaceholder"),I.btnPasswordGo.textContent=J.t("passwordGo"),I.uiP1Label.textContent=J.t("p1Label"),I.uiP1Keys.textContent=J.t("p1Keys"),I.uiP2Label.textContent=J.t("p2Label"),I.uiP2Keys.textContent=J.t("p2Keys"),I.uiPauseHint.textContent=J.t("pauseKeyHint"),I.uiRule1.textContent=J.t("rule1"),I.uiRule2.textContent=J.t("rule2"),I.uiRule3.textContent=J.t("rule3"),I.uiRule4.textContent=J.t("rule4"),I.statRescuesLbl.textContent=J.t("statRescues"),I.statTimeLbl.textContent=J.t("statTime"),I.statHullLbl.textContent=J.t("statHull"),I.statTotalLbl.textContent=J.t("statTotal"),I.uiNextPwdLbl.textContent=J.t("nextPasswordLabel"),I.btnNextLevel.textContent=J.t("nextLevelBtn"),I.btnCompleteReplay.textContent=J.t("restartBtn"),I.btnCompleteMenu.textContent=J.t("menuBtn"),I.uiGameoverTitle.textContent=J.t("gameOverTitle"),I.uiGoScoreLbl.textContent=J.t("scoreLabel"),I.btnRetry.textContent=J.t("restartBtn"),I.btnGoMenu.textContent=J.t("menuBtn"),document.documentElement.lang=J.lang,document.querySelector('[data-touch="left"]').textContent=J.t("touchLeft"),document.querySelector('[data-touch="right"]').textContent=J.t("touchRight"),document.querySelector('[data-touch="up"]').textContent=J.t("touchUp"),document.querySelector('[data-touch="action"]').textContent=J.t("touchAction"),Mi(),Zc(),Jc()}function Zc(){I.levelsGrid.innerHTML="";for(let s of Cn){let t=!!s.isSpecial||s.id<=J.progress.unlockedLevel,e=J.progress.stars[s.id]||0,n=document.createElement("button");n.type="button",n.className="level-card",n.disabled=!t;let i=J.lang==="en"?s.nameEn:s.namePt,r=t?"\u2605".repeat(e)+"\u2606".repeat(3-e):"\u{1F512}";n.innerHTML=`
      <span class="level-card-num">${J.t("levelLabel")} ${s.id}</span>
      <span class="level-card-name">${i}</span>
      <span class="level-card-stars">${r}</span>
    `,n.addEventListener("click",()=>{wt.unlock(),wt.playUiClick(),ni=!1,I.overlayMenu.classList.add("hidden"),$c(s.id)}),I.levelsGrid.appendChild(n)}}function Ld(){I.overlayTitle.classList.toggle("hidden",J.state!=="title"),I.overlayGameover.classList.toggle("hidden",J.state!=="game_over");let s=J.state==="level_complete"||J.state==="campaign_victory";if(I.overlayComplete.classList.toggle("hidden",!s),J.state==="paused"?(ni=!0,I.overlayMenu.classList.remove("hidden")):ni||I.overlayMenu.classList.add("hidden"),Pd(),s){let t=J.lastStats,e=J.state==="campaign_victory";I.uiCompleteTitle.textContent=e?J.t("campaignVictoryTitle"):J.t("levelCompleteTitle"),I.uiCompleteSub.textContent=J.t("campaignVictorySub"),I.uiCompleteSub.classList.toggle("hidden",!e),I.uiStarsDisplay.textContent="\u2605".repeat(t.stars)+"\u2606".repeat(3-t.stars),I.statRescuesVal.textContent=String(t.rescuesScore),I.statTimeVal.textContent=String(t.timeBonus),I.statHullVal.textContent=String(t.hullBonus),I.statTotalVal.textContent=String(t.totalLevelScore),I.nextPasswordBox.classList.toggle("hidden",!t.nextPassword),I.uiNextPwdVal.textContent=t.nextPassword,I.btnNextLevel.classList.toggle("hidden",e)}J.state==="game_over"&&(I.uiGameoverReason.textContent=J.t(J.gameOverReason||"reasonCrash"),I.uiGoScoreVal.textContent=String(J.score)),J.state!=="playing"&&(I.levelBanner.classList.add("hidden"),I.touchUp.classList.remove("hint-pulse")),Zc(),Jc()}function Jc(){let s=J.level,t=J.lang==="en"?s.nameEn:s.namePt;I.hudLevelVal.textContent=`${s.id} \u2014 ${t}`;let e=J.passengers.length,n=J.getDeliveredCount();I.hudRescuedVal.textContent=`${n} / ${e}`,I.hudScoreVal.textContent=String(J.score),J.combo>1?(I.hudComboBadge.textContent=`x${J.combo}`,I.hudComboBadge.classList.remove("hidden")):I.hudComboBadge.classList.add("hidden");let i=J.choppers[0],r=J.choppers[1];if(i){let l="\u2665".repeat(i.hull)+"\u2661".repeat(Math.max(0,Ji-i.hull));if(r){let c="\u2665".repeat(r.hull)+"\u2661".repeat(Math.max(0,Ji-r.hull));I.hudHullHearts.textContent=`${l} | ${c}`}else I.hudHullHearts.textContent=l;let h=r&&r.alive?Math.min(i.stamina,r.stamina):i.stamina;I.hudStaminaFill.style.width=`${Math.max(0,Math.min(100,h))}%`}let a=Math.round(J.getFloodRatio()*100);I.hudFloodFill.style.width=`${a}%`;let o=J.state==="playing"&&J.levelTime<6&&!!(i&&i.landed);I.touchUp.classList.toggle("hint-pulse",o)}function $c(s){J.startGame(s,Si);let t=J.lang==="en"?J.level.tipEn:J.level.tipPt;cl(`${J.t("levelLabel")} ${J.level.id}: ${t}`,6)}function kd(){let s=as==="2d";Td&&Td.classList.toggle("pixel-mode",s),Mi(),s?ll.resize():ls.resize()}function Kc(s){os=!!s,I.touchControls.classList.toggle("hidden",!os),Mi()}I.btnPlay.addEventListener("click",()=>{wt.unlock(),wt.playUiClick(),$c(1)});I.btnOpenMenu.addEventListener("click",()=>{wt.unlock(),wt.playUiClick(),hl("options")});I.btnPause.addEventListener("click",()=>{wt.unlock(),wt.playUiClick(),ni?ul():hl("options")});I.btnMenuClose.addEventListener("click",()=>{wt.playUiClick(),ul()});I.tabBtnOptions.addEventListener("click",()=>{wt.playUiClick(),qr("options")});I.tabBtnLevels.addEventListener("click",()=>{wt.playUiClick(),qr("levels")});I.tabBtnHelp.addEventListener("click",()=>{wt.playUiClick(),qr("help")});I.tabBtnCoop&&I.tabBtnCoop.addEventListener("click",()=>{wt.playUiClick(),qr("coop")});var dn=new rl({onStatus:(s,t,e)=>{I.coopStatusBadge&&(I.coopStatusBadge.textContent=`Estado: ${s}`),t&&(Si=2,I.btnMode2p.classList.add("active"),I.btnMode1p.classList.remove("active"),e==="host"&&J.state==="playing"&&J.playersCount<2&&J.startGame(J.level.id,2))},onStateSnapshot:s=>{dn.role==="guest"&&wd(J,s)}});I.btnLanHost&&I.btnLanHost.addEventListener("click",async()=>{wt.unlock(),wt.playUiClick();try{let s=await dn.createLanHostOffer();I.coopSignalOut&&(I.coopSignalOut.value=s)}catch(s){I.coopStatusBadge&&(I.coopStatusBadge.textContent=`Erro: ${s.message}`)}});I.btnLanJoin&&I.btnLanJoin.addEventListener("click",async()=>{wt.unlock(),wt.playUiClick();try{let s=I.coopSignalIn?I.coopSignalIn.value:"",t=await dn.joinLanAsGuest(s);I.coopSignalOut&&(I.coopSignalOut.value=t)}catch(s){I.coopStatusBadge&&(I.coopStatusBadge.textContent=`Erro: ${s.message}`)}});I.btnLanAccept&&I.btnLanAccept.addEventListener("click",async()=>{wt.unlock(),wt.playUiClick();try{let s=I.coopSignalIn?I.coopSignalIn.value:"";await dn.acceptLanHostAnswer(s)}catch(s){I.coopStatusBadge&&(I.coopStatusBadge.textContent=`Erro: ${s.message}`)}});I.btnCoopCopy&&I.btnCoopCopy.addEventListener("click",async()=>{wt.playUiClick();let s=I.coopSignalOut?I.coopSignalOut.value:"";if(s)try{navigator.clipboard&&navigator.clipboard.writeText?await navigator.clipboard.writeText(s):I.coopSignalOut&&(I.coopSignalOut.select(),document.execCommand("copy")),I.coopStatusBadge&&(I.coopStatusBadge.textContent="Estado: C\xF3digo copiado!")}catch{}});I.btnBtConnect&&I.btnBtConnect.addEventListener("click",async()=>{wt.unlock(),wt.playUiClick();try{await dn.connectBluetooth("guest")}catch(s){I.coopStatusBadge&&(I.coopStatusBadge.textContent=`Estado: ${s.message}`)}});I.btnCoopDisconnect&&I.btnCoopDisconnect.addEventListener("click",()=>{wt.playUiClick(),dn.disconnect()});I.btnResume.addEventListener("click",()=>{wt.playUiClick(),ul()});I.btnPauseRestart.addEventListener("click",()=>{wt.playUiClick(),ni=!1,I.overlayMenu.classList.add("hidden"),J.restartLevel();let s=J.lang==="en"?J.level.tipEn:J.level.tipPt;cl(s,4.5)});I.btnPauseMenu.addEventListener("click",()=>{wt.playUiClick(),ni=!1,I.overlayMenu.classList.add("hidden"),J.startDemo()});I.btnMode1p.addEventListener("click",()=>{wt.unlock(),wt.playUiClick(),Si=1,I.btnMode1p.classList.add("active"),I.btnMode2p.classList.remove("active")});I.btnMode2p.addEventListener("click",()=>{wt.unlock(),wt.playUiClick(),Si=2,I.btnMode2p.classList.add("active"),I.btnMode1p.classList.remove("active")});I.volumeSlider.addEventListener("input",()=>{wt.unlock();let s=Math.max(0,Math.min(150,Number(I.volumeSlider.value)||0));wt.setMasterVolume(s/100),I.volumeVal.textContent=`${s}%`});I.btnMusic.addEventListener("click",()=>{wt.unlock(),wt.setMusicEnabled(!wt.musicEnabled),Mi()});I.btnSfx.addEventListener("click",()=>{wt.unlock(),wt.setSfxEnabled(!wt.sfxEnabled),Mi()});I.btnGfx.addEventListener("click",()=>{ls.supported&&(wt.unlock(),wt.playUiClick(),as=as==="3d"?"2d":"3d",kd())});I.btnFullscreen.addEventListener("click",()=>{wt.unlock(),wt.playUiClick();try{if(Rd()){let s=document.exitFullscreen||document.webkitExitFullscreen;s&&s.call(document)}else{let s=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;s&&s.call(document.documentElement)}}catch{}Mi()});document.addEventListener("fullscreenchange",()=>{Mi(),as==="3d"?ls.resize():ll.resize()});I.btnCrt.addEventListener("click",()=>{Xr=!Xr,I.crtOverlay.classList.toggle("hidden",!Xr),Mi()});I.btnTouchToggle.addEventListener("click",()=>{wt.unlock(),Kc(!os)});I.btnLang.addEventListener("click",()=>{wt.unlock(),wt.playUiClick(),J.setLang(J.lang==="pt"?"en":"pt"),Id()});var Wr=null;async function Ed(s=!1){if(!I.btnUpdateCheck)return;let t=J.lang==="en";s&&(I.btnUpdateCheck.textContent=t?"Checking...":"A verificar...");let e=await vd(cs);Wr=e,e.status==="update_available"?(I.btnUpdateCheck.textContent=t?`Update APK (v${e.latestVersion})`:`Atualizar APK (v${e.latestVersion})`,I.btnUpdateCheck.classList.add("active-toggle"),cl(t?`New version v${e.latestVersion} available! Open Menu to update.`:`Nova vers\xE3o v${e.latestVersion} dispon\xEDvel! Abre o Menu para atualizar.`,6.5)):e.status==="up_to_date"?(I.btnUpdateCheck.textContent=t?`Up to date (v${cs})`:`Atualizado (v${cs})`,I.btnUpdateCheck.classList.remove("active-toggle")):I.btnUpdateCheck.textContent=t?`Updates (v${cs})`:`Atualiza\xE7\xF5es (v${cs})`}I.btnUpdateCheck&&(I.btnUpdateCheck.addEventListener("click",()=>{if(wt.unlock(),wt.playUiClick(),Wr&&Wr.status==="update_available"&&Wr.downloadUrl){window.open(Wr.downloadUrl,"_blank","noopener,noreferrer");return}Ed(!0)}),setTimeout(()=>Ed(!1),1800));I.passwordForm.addEventListener("submit",s=>{s.preventDefault(),wt.unlock();let t=Sh(I.passwordInput.value);if(!t){I.passwordFeedback.textContent=J.t("passwordInvalid");return}J.unlockLevel(t.id),I.passwordFeedback.textContent=J.t("passwordAccepted"),wt.playBoard(),ni=!1,I.overlayMenu.classList.add("hidden"),$c(t.id)});I.btnNextLevel.addEventListener("click",()=>{wt.unlock(),wt.playUiClick(),J.nextLevel();let s=J.lang==="en"?J.level.tipEn:J.level.tipPt;cl(`${J.t("levelLabel")} ${J.level.id}: ${s}`,6)});I.btnCompleteReplay.addEventListener("click",()=>{wt.playUiClick(),J.restartLevel()});I.btnCompleteMenu.addEventListener("click",()=>{wt.playUiClick(),J.startDemo()});I.btnRetry.addEventListener("click",()=>{wt.unlock(),wt.playUiClick(),J.restartLevel()});I.btnGoMenu.addEventListener("click",()=>{wt.playUiClick(),J.startDemo()});var Ex=()=>wt.unlock();window.addEventListener("pointerdown",Ex,{passive:!0});window.addEventListener("touchstart",()=>{wt.unlock(),os||Kc(!0)},{passive:!0});window.addEventListener("keydown",s=>{wt.unlock(),document.activeElement!==I.passwordInput&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(s.code)&&(J.state==="playing"||J.state==="paused")&&s.preventDefault(),ke.add(s.code),s.code==="KeyP"||s.code==="Escape"?ni?ul():hl("options"):s.code==="KeyR"&&(J.state==="playing"||J.state==="game_over")&&J.restartLevel())});window.addEventListener("keyup",s=>{ke.delete(s.code)});var _n={left:new Set,right:new Set,up:new Set,action:new Set},Hi=new Map;function ol(){Ln.left=_n.left.size>0,Ln.right=_n.right.size>0,Ln.up=_n.up.size>0,Ln.action=_n.action.size>0,I.touchLeft.classList.toggle("pressed",Ln.left),I.touchRight.classList.toggle("pressed",Ln.right),I.touchUp.classList.toggle("pressed",Ln.up),I.touchAction.classList.toggle("pressed",Ln.action)}function Dd(){ke.clear(),_n.left.clear(),_n.right.clear(),_n.up.clear(),_n.action.clear(),Hi.clear(),ol()}window.addEventListener("blur",()=>{Dd()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Dd(),J.state==="playing"&&hl("options"))});window.addEventListener("resize",()=>{as==="3d"?ls.resize():ll.resize()});function Nd(s,t){let e=i=>{i.preventDefault(),wt.unlock(),_n[t].add(i.pointerId);try{s.setPointerCapture(i.pointerId)}catch{}ol()},n=i=>{i.preventDefault(),_n[t].delete(i.pointerId),ol()};s.addEventListener("pointerdown",e),s.addEventListener("pointerup",n),s.addEventListener("pointercancel",n),s.addEventListener("lostpointercapture",n)}function Ad(s){let t=I.touchDpad.getBoundingClientRect();return s<t.left+t.width*.5?"left":"right"}function Wc(){_n.left.clear(),_n.right.clear();for(let[s,t]of Hi.entries())t==="left"?_n.left.add(s):_n.right.add(s);ol()}if(I.touchDpad){I.touchDpad.addEventListener("pointerdown",t=>{t.preventDefault(),wt.unlock(),Hi.set(t.pointerId,Ad(t.clientX));try{I.touchDpad.setPointerCapture(t.pointerId)}catch{}Wc()}),I.touchDpad.addEventListener("pointermove",t=>{if(!Hi.has(t.pointerId))return;t.preventDefault();let e=Ad(t.clientX);Hi.get(t.pointerId)!==e&&(Hi.set(t.pointerId,e),Wc())});let s=t=>{Hi.has(t.pointerId)&&(t.preventDefault(),Hi.delete(t.pointerId),Wc())};I.touchDpad.addEventListener("pointerup",s),I.touchDpad.addEventListener("pointercancel",s),I.touchDpad.addEventListener("lostpointercapture",s)}Nd(I.touchUp,"up");Nd(I.touchAction,"action");I.touchControls.addEventListener("contextmenu",s=>s.preventDefault());Yr.addEventListener("contextmenu",s=>s.preventDefault());qc&&qc.addEventListener("contextmenu",s=>s.preventDefault());Kc(os);kd();function Ax(){let s={up:ke.has("ArrowUp")||Ln.up||Si===1&&ke.has("KeyW"),down:ke.has("ArrowDown")||Si===1&&ke.has("KeyS"),left:ke.has("ArrowLeft")||Ln.left||Si===1&&ke.has("KeyA"),right:ke.has("ArrowRight")||Ln.right||Si===1&&ke.has("KeyD"),action:ke.has("Space")||ke.has("Enter")||ke.has("ShiftRight")||Ln.action||Si===1&&ke.has("KeyE")};dn.connected&&dn.role==="guest"&&dn.sendInput(s);let t=dn.connected&&dn.role==="host"?dn.remoteInput:null;return{p1:s,p2:{up:ke.has("KeyW")||!!(t&&t.up),down:ke.has("KeyS")||!!(t&&t.down),left:ke.has("KeyA")||!!(t&&t.left),right:ke.has("KeyD")||!!(t&&t.right),action:ke.has("KeyE")||ke.has("ShiftLeft")||!!(t&&t.action)}}}var Cd=performance.now(),Xc=0,Yc=0;function Ud(s){let t=Math.min(.1,(s-Cd)/1e3);for(Cd=s,Xc+=t,Yc+=t,al>0&&(al-=t,al<=0&&I.levelBanner.classList.add("hidden"));Xc>=$r;)J.update($r,Ax()),Xc-=$r;dn.connected&&dn.role==="host"&&Yc>=.05&&(Yc=0,dn.sendState(J)),as==="3d"?ls.render(J,t):ll.render(J,t),J.state==="playing"&&Jc(),requestAnimationFrame(Ud)}Id();Ld();requestAnimationFrame(Ud);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
