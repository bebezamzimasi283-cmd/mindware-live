<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MINDWARE LIVE - CEO Mzimasi Bebeza</title>
<meta name="theme-color" content="#ff0000">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="MINDWARE LIVE">
<style>
body{background:#1a0000;color:#fff;font-family:Arial;text-align:center;margin:0;padding:10px}
h1{color:#ff4444;text-shadow:0 0 20px #ff0000}h2{color:#ff6666}
.logoImg{width:180px;height:180px;border-radius:30px;border:4px solid #ff0000;box-shadow:0 0 30px #ff0000;margin:10px auto;display:block}
.logoSmall{width:60px;height:60px;border-radius:15px;border:2px solid #ff0000;vertical-align:middle}
.profilePic{width:100px;height:100px;border-radius:50%;border:4px solid gold;object-fit:cover}
.red{background:#E11D2E;color:#fff;padding:15px;border:none;border-radius:20px;width:100%;font-size:18px;font-weight:bold}
.gold{background:#ff4444;color:#fff;padding:12px;border:none;border-radius:20px;width:100%;font-weight:bold}
.card{background:#330000;padding:15px;border-radius:20px;margin:10px 0;border:2px solid #ff0000}
input{width:90%;padding:12px;margin:8px;border-radius:10px;border:2px solid #ff0000;background:#220000;color:#fff}
.battle{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.player{background:#220000;padding:10px;border-radius:20px;border:2px solid #ff4444}
.safe{background:#001a00;border:2px solid #00ff00;padding:15px;border-radius:20px;margin:10px 0}
.blocked{background:#4d0000;border:2px solid red;padding:15px;border-radius:20px}
.report{background:#ff4444;color:#fff;padding:8px;border:none;border-radius:8px;margin:3px}
.rules{background:#fff;color:#000;padding:15px;border-radius:20px;margin:10px 0;text-align:left}
.rules h2{color:#000;text-align:center}
.colorBtn{width:50px;height:50px;border-radius:50%;border:3px solid white}
.robotBtn{position:fixed;bottom:20px;right:20px;width:70px;height:70px;background:#ff0000;border:3px solid #fff;border-radius:50%;font-size:35px;cursor:pointer;z-index:999}
.robotBox{position:fixed;bottom:100px;right:10px;left:10px;background:#fff;color:#000;border:3px solid #ff0000;border-radius:20px;padding:15px;z-index:999;display:none;text-align:left;max-height:400px;overflow:auto}
.robotMsg{background:#f0f0f0;padding:10px;border-radius:10px;margin:5px 0}
.userMsg{background:#ffcccc;padding:10px;border-radius:10px;margin:5px 0;text-align:right}
.robotOpt{background:#ff0000;color:#fff;padding:8px;border:none;border-radius:8px;margin:3px}
.leaderRow{display:flex;justify-content:space-between;background:#220000;padding:12px;margin:5px 0;border-radius:10px;border:2px solid #ff4444}
.leaderRow.top1{border:3px solid gold;background:#4d3800}
.chatBox{background:#000;padding:10px;border-radius:10px;height:200px;overflow:auto;text-align:left;margin:10px 0;border:2px solid #ff0000}
.chatMsg{margin:5px 0;padding:8px;border-radius:8px;background:#220000}
.chatName{color:#ff4444;font-weight:bold}
.giftBtn{background:#ff00ff;color:#fff;padding:8px;border:none;border-radius:8px;margin:3px}
.installBtn{background:#00c853;color:#fff;padding:15px;border:none;border-radius:20px;width:100%;font-size:18px;font-weight:bold;margin:10px 0}
#liveVideo{width:100%;max-height:400px;border-radius:20px;border:4px solid #ff0000;background:#000;display:none}
.liveBadge{background:#ff0000;color:#fff;padding:5px 15px;border-radius:20px;font-weight:bold;display:none}
.camBtn{background:#00c853;color:#fff;padding:12px;border:none;border-radius:10px;margin:5px;font-weight:bold}
.camBtn.stop{background:#ff0000}
.camBtn.mute{background:#ff9800}
.ceoBtn{background:#330000;color:#fff;padding:10px;border:2px solid #ff0000;border-radius:10px;margin:3px}
.ceoGoldBtn{background:gold;color:#000;padding:12px;border:none;border-radius:10px;width:100%;font-weight:bold;margin-top:5px}
.changePicBtn{background:#000;color:gold;padding:10px;border:2px solid gold;border-radius:10px;font-weight:bold;margin:5px;width:100%}
</style>
</head>
<body>
<img src="logo.png" class="logoImg" alt="MINDWARE LIVE Logo">
<h1>MINDWARE LIVE 🔴🤖</h1>
<p>For Africa - CEO: Mzimasi Bebeza</p>
<button class="installBtn" onclick="installApp()">📱 INSTALL APP NOW</button>
<div style="background:gold;color:#000;padding:15px;border-radius:20px;margin:10px 0;border:4px solid #ff0000;position:sticky;top:0;z-index:100"><h2 style="color:#000;margin:0">👑 CEO MESSAGE - PERMANENT 📌</h2><p id="ceoPermanentMsg" style="font-weight:bold;text-align:left;font-size:14px;line-height:1.5">👑 Welcome to MINDWARE LIVE! 🇿🇦<br>I am your CEO - @Mindware_Official!<br><br><b>MY RULES:</b><br>1. NO NUDITY, NO SEX - INSTANT BAN!<br>2. 18+ ONLY!<br>3. BE NICE! NO HATE! NO BULLYING!<br>4. RESPECT ALL CREATORS!<br>5. WHEEL OF SHAME = CLEAN FUN ONLY!<br><br><b>I CHOOSE WHO BATTLES!</b> Be good, be clean, be fun! I am watching!<br><b>Creator 70% | CEO 30% - Fair for Africa!</b><br><b>Withdraw to Capitec, M-Pesa, Opay, MTN MoMo - Money in 24h!</b><br><br>CEO DECISION IS FINAL! - CEO Mzimasi Bebeza 👑</p><div id="ceoEditBox" style="display:none"><textarea id="newCeoMsg" style="width:90%;height:100px;padding:10px;border-radius:10px" placeholder="Type new CEO message..."></textarea><br><button onclick="updateCeoMessage()" style="background:#000;color:gold;padding:10px;border:none;border-radius:10px;font-weight:bold;width:100%">💾 SAVE NEW PERMANENT MESSAGE - CEO ONLY</button></div><button onclick="showCeoEdit()" style="background:#000;color:gold;padding:8px;border:none;border-radius:8px;font-size:12px">✏️ CEO EDIT MESSAGE</button></div>
<div class="card"><h2><img src="logo.png" class="logoSmall"> 👑 CEO ONLY - CHANGE STYLE 🎨</h2><div id="ceoLogin"><input type="password" id="ceoPass" placeholder="CEO123"><button class="gold" onclick="unlockCEO()">UNLOCK</button></div><div id="ceoColors" style="display:none"><button class="colorBtn" style="background:#ff0000" onclick="setTheme('red')"></button><button class="colorBtn" style="background:#ff00ff" onclick="setTheme('pink')"></button><button class="colorBtn" style="background:#00ffff" onclick="setTheme('blue')"></button><br><br><button class="gold" onclick="saveTheme()">💾 SAVE</button></div></div>
<div class="safe"><h2>🛡️ SAFE APP - NO NUDITY - NO SEX</h2><p>✅ Auto-Block: ON | MINDY Watching</p><p id="safetyStatus">✅ SAFE</p></div>
<div class="card" id="ageCheck"><h2>🔞 AGE 18+</h2><button class="gold" onclick="verifyAge()">YES, I AM 18+</button></div>
<div class="card"><h2>LOGIN</h2><img src="logo.png" style="width:80px;height:80px;border-radius:15px;border:2px solid #ff0000"><br><br><input placeholder="Phone +27..."><input placeholder="Username @..."><input type="password" placeholder="Password"><button class="red">LOGIN</button><p>Google / Facebook / TikTok | NO FREE TOKENS</p></div>
<div class="card" style="border:3px solid #00ffff"><h2>🤖 MEET MINDY!</h2><img src="logo.png" style="width:100px;height:100px;border-radius:20px;border:2px solid #00ffff"><p>Hi! I'm MINDY! I help you 24/7! Click 🤖 button!</p><button class="gold" onclick="openRobot()">🤖 TALK TO MINDY</button></div>
<div class="card" style="border:4px solid #ff0000"><h2>🔴 GO LIVE - CAMERA + MIC</h2><p><span class="liveBadge" id="liveBadge">🔴 LIVE NOW - 0 Watching</span></p><video id="liveVideo" autoplay playsinline muted></video><p id="camStatus">📷 Camera: OFF | 🎤 Mic: OFF</p><button class="camBtn" onclick="startLive()">📷🎤 START LIVE</button><button class="camBtn stop" onclick="stopLive()">⏹️ STOP LIVE</button><br><button class="camBtn" onclick="switchCamera()">🔄 SWITCH CAMERA</button><button class="camBtn mute" id="muteBtn" onclick="toggleMute()">🎤 MUTE MIC</button><p>Balance: <b id="myTokens">0 Tokens</b> | CEO Wallet: <b id="ceoWallet">R0</b></p></div>
<div class="card" style="border:4px solid gold"><h2>👑 CEO - CHOOSE 4 BATTLE PEOPLE!</h2><p>Only CEO can choose!</p><div><button class="ceoBtn" onclick="addToBattle('Thabo SA')">Thabo SA 🇿🇦 - ADD</button><button class="ceoBtn" onclick="addToBattle('Naledi')">Naledi 🇿🇦 - ADD</button><button class="ceoBtn" onclick="addToBattle('Kabelo')">Kabelo 🇿🇦 - ADD</button><button class="ceoBtn" onclick="addToBattle('Zinhle')">Zinhle 🇿🇦 - ADD</button><button class="ceoBtn" onclick="addToBattle('Chidi_NG')">Chidi_NG 🇳🇬 - ADD</button><button class="ceoBtn" onclick="addToBattle('Wanjiru_KE')">Wanjiru_KE 🇰🇪 - ADD</button></div><p>Battle Slots: <b id="battleCount">0 / 4</b></p><button class="red" onclick="clearBattle()">🗑️ CLEAR ALL BATTLE - CEO ONLY</button><button class="ceoGoldBtn" onclick="ceoJoinBattle()">👑 CEO JOIN BATTLE AS GOLD!</button></div>
<div class="card"><h2>⚔️ 4-WAY BATTLE LIVE</h2><div class="battle" id="battleGrid"><p>👑 CEO - Choose 4 people above!</p></div><h3>💬 LIVE CHAT - CEO IS GOLD!</h3><div class="chatBox" id="chatBox"><div class="chatMsg"><span class="chatName">@Thabo_Fan:</span> Thabo you are winning! 🔥</div><div class="chatMsg" style="background:gold;color:#000;border:3px solid #ff0000"><span style="font-weight:bold">👑 CEO @Mindware_Official:</span> <b>Welcome! I am watching! 👑</b></div></div><input id="chatInput" placeholder="Type message... Be nice!"><button class="gold" onclick="sendChat()">💬 SEND CHAT</button><button class="ceoGoldBtn" onclick="sendCeoChat()">👑 SEND AS CEO - GOLD MESSAGE!</button><br><br><button class="giftBtn" onclick="sendGift('🌹 Rose')">🌹 Rose - 5</button><button class="giftBtn" onclick="sendGift('💎 Diamond')">💎 Diamond - 50</button><button class="giftBtn" onclick="sendGift('👑 Crown')">👑 Crown - 100</button></div>
<div class="card" style="border:3px solid gold"><h2>🏆 LEADERBOARD</h2><div class="leaderRow top1"><span>🥇 1. @Mzimasi_CEO 🇿🇦</span><span><b>R45,200</b></span></div><div class="leaderRow"><span>🥈 2. @Naledi_SA 🇿🇦</span><span><b>R32,500</b></span></div><div class="leaderRow"><span>🥉 3. @Chidi_NG 🇳🇬</span><span><b>R28,100</b></span></div><button class="gold" onclick="claimPrize()">🏆 CLAIM TOP PRIZE!</button></div>
<div class="card blocked"><h2>🚫 AUTO-BLOCK</h2><p id="blockMsg">System watching...</p><button class="report" onclick="testBlock()">TEST BLOCK</button><p>Blocked: <span id="blockedList">None - Clean!</span></p></div>
<div class="card"><h2>🎡 WHEEL OF SHAME</h2><p id="punish">Loser must spin...</p><button class="gold" onclick="spin()">SPIN NOW!</button></div>
<div class="card"><h2>💰 TOKEN SHOP - 100 = R150</h2><p>100 = R150 <button onclick="buy(100,150)">BUY</button></p><p>500 = R750 <button onclick="buy(500,750)">BUY</button></p><p>1000 = R1500 <button onclick="buy(1000,1500)">BUY</button></p></div>
<div class="card"><h2>🌍 WITHDRAW - AFRICA</h2><p>Creator: <b id="creatorBal">0 Tokens</b></p><select id="withdrawMethod"><option>South Africa - Capitec</option><option>Kenya - M-Pesa</option><option>Nigeria - Opay</option><option>Ghana - MTN MoMo</option></select><br><br><button class="gold" onclick="doWithdraw()">WITHDRAW 70%</button></div>
<div class="card"><h2>👑 CEO WITHDRAWAL</h2><p>CEO Money: R<span id="ceoCut">0</span></p><button class="gold">WITHDRAW CEO FUNDS</button></div>
<div class="rules"><h2>📜 RULES</h2><ol><li><b>RULE 1 - NO NUDITY, NO SEX - INSTANT BAN!</b></li><li><b>RULE 2 - AGE 18+ ONLY!</b></li><li><b>RULE 3 - NO HATE, NO BULLYING!</b></li><li><b>RULE 4 - NO DRUGS, NO ALCOHOL, NO VIOLENCE!</b></li><li><b>RULE 5 - WHEEL = CLEAN FUN ONLY!</b></li><li><b>RULE 6 - TOKENS:</b> 100 = R150. Creator 70%, CEO 30%.</li><li><b>RULE 7 - RESPECT CREATORS!</b></li><li><b>RULE 8 - REPORT BAD PEOPLE!</b></li><li><b>RULE 9 - PUNISHMENT:</b> Warning, 7 Days, Permanent Ban.</li><li><b>RULE 10 - CEO DECISION IS FINAL!</b></li></ol><button class="gold" style="background:#000;color:#ff4444">✅ I AGREE</button></div>
<div class="card" style="border:4px solid gold"><h2>👤 PROFILE - PRIVATE CEO</h2><img id="ceoProfilePic" src="logo.png" class="profilePic" alt="CEO Profile"><h3>@Mindware_Official</h3><p>CEO - Hidden | 125,400 Followers | 89 Battles Won | Rank #1 🏆</p><p id="profileStatus">🔒 Private - Logo Only - No Face! - When time is right, CEO will show face!</p><button class="changePicBtn" onclick="changeProfilePic()">📷 CHANGE PROFILE PICTURE - CEO ONLY - WHEN TIME IS RIGHT!</button><input type="file" id="picInput" accept="image/*" style="display:none" onchange="uploadProfilePic(event)"><button class="changePicBtn" onclick="backToLogo()" style="background:#330000">🔙 BACK TO LOGO - HIDE FACE AGAIN</button><p style="font-size:12px;color:#ffcccc">👆 Only CEO with password CEO123 can change this!</p></div>
<button class="robotBtn" onclick="openRobot()">🤖</button>
<div class="robotBox" id="robotBox"><h2 style="color:#ff0000">🤖 MINDY</h2><div id="chatArea"><div class="robotMsg">🤖 Hi! I help with withdraw, buy, live, report, rules!</div></div><input id="userInput" placeholder="Type: withdraw, buy, live, report..."><button class="gold" onclick="askMindy()">SEND TO MINDY</button><br><br><button class="robotOpt" onclick="robotHelp('withdraw')">💰 WITHDRAW</button><button class="robotOpt" onclick="robotHelp('buy')">💰 BUY TOKENS</button><button class="robotOpt" onclick="robotHelp('live')">🔴 GO LIVE</button><button class="robotOpt" onclick="robotHelp('report')">🚨 REPORT</button><br><br><button onclick="closeRobot()" style="background:#000;color:#fff;padding:10px;border-radius:10px;width:100%">CLOSE</button></div>
<script>
let myTokens=0, ceoWallet=0, creatorBal=0, blockedUsers=[];
let bannedWords=['nude','naked','sex','porn','xxx','onlyfans','nudes'];
let CEO_PASSWORD='CEO123';
let deferredPrompt=null;
let liveStream=null, isFrontCamera=true, isMuted=false, viewerCount=0, viewerTimer=null;
let battlePeople=[];
window.addEventListener('beforeinstallprompt',(e)=>{e.preventDefault();deferredPrompt=e;});
function installApp(){ if(deferredPrompt){deferredPrompt.prompt();} else { alert('📱 To INSTALL: Click 3 dots > Add to Home Screen > Install!'); } }
function verifyAge(){alert('Age Verified!'); document.getElementById('ageCheck').style.display='none';}
function unlockCEO(){ let p=document.getElementById('ceoPass').value; if(p===CEO_PASSWORD){ document.getElementById('ceoColors').style.display='block'; document.getElementById('ceoLogin').style.display='none'; alert('Welcome CEO!'); } else { alert('🚫 WRONG! Only CEO!'); } }
function setTheme(name){ let themes={red:'#1a0000',pink:'#1a001a',blue:'#000a1a'}; document.body.style.background=themes[name]; }
function saveTheme(){ alert('✅ Style Saved CEO!'); }
window.addEventListener('load', function(){ let savedPic = localStorage.getItem('ceoProfilePic'); if(savedPic){ document.getElementById('ceoProfilePic').src = savedPic; document.getElementById('profileStatus').innerText = '👑 CEO HAS REVEALED HIS FACE!'; } let saved = localStorage.getItem('ceoPermanentMsg'); if(saved){ document.getElementById('ceoPermanentMsg').innerText = saved; } });
function changeProfilePic(){ let pass = prompt('CEO ONLY - Enter CEO Password:'); if(pass !== 'CEO123'){ alert('🚫 WRONG!'); return; } if(confirm('CEO - Is the time RIGHT? Show your face now?')){ document.getElementById('picInput').click(); } else { alert('👍 OK CEO! Keep LOGO!'); } }
function uploadProfilePic(event){ let file = event.target.files[0]; if(!file) return; let reader = new FileReader(); reader.onload = function(e){ document.getElementById('ceoProfilePic').src = e.target.result; localStorage.setItem('ceoProfilePic', e.target.result); document.getElementById('profileStatus').innerText = '👑 CEO HAS REVEALED HIS FACE!'; alert('👑 DONE CEO! Your face is now profile picture!'); }; reader.readAsDataURL(file); }
function backToLogo(){ let pass = prompt('CEO ONLY - Enter password:'); if(pass !== 'CEO123'){ alert('🚫 WRONG!'); return; } document.getElementById('ceoProfilePic').src = 'logo.png'; localStorage.removeItem('ceoProfilePic'); document.getElementById('profileStatus').innerText = '🔒 Private - Logo Only - No Face!'; alert('🔒 Back to LOGO! Hidden again!'); }
function showCeoEdit(){ let pass = prompt('CEO ONLY - Enter CEO Password:'); if(pass === 'CEO123'){ document.getElementById('ceoEditBox').style.display = 'block'; } else { alert('🚫 WRONG!'); } }
function updateCeoMessage(){ let newMsg = document.getElementById('newCeoMsg').value; if(!newMsg) return; localStorage.setItem('ceoPermanentMsg', newMsg); document.getElementById('ceoPermanentMsg').innerText = newMsg; document.getElementById('ceoEditBox').style.display = 'none'; alert('✅ PERMANENT MESSAGE SAVED!'); }
function addToBattle(name){ if(battlePeople.length >= 4){ alert('Battle FULL!'); return; } if(battlePeople.includes(name)){ alert(name+' already in battle!'); return; } battlePeople.push(name); updateBattle(); }
function clearBattle(){ battlePeople=[]; updateBattle(); }
function ceoJoinBattle(){ document.getElementById('battleGrid').innerHTML += '<div style="background:#4d3800;padding:20px;border-radius:20px;border:4px solid gold;box-shadow:0 0 30px gold"><b>👑 CEO</b><br>@Mindware_Official<br>👑 GOLD</div>'; }
function updateBattle(){ let grid=document.getElementById('battleGrid'); document.getElementById('battleCount').innerText=battlePeople.length+' / 4'; if(battlePeople.length===0){ grid.innerHTML='<p>👑 CEO - Choose 4!</p>'; return; } grid.innerHTML=''; battlePeople.forEach(n=>{ grid.innerHTML+='<div style="background:#220000;padding:20px;border-radius:20px;border:2px solid #ff4444">📷 '+n+'<br><button onclick="tip(\''+n+'\',10)">TIP 10</button><br><button onclick="removeFromBattle(\''+n+'\')">❌ REMOVE</button></div>'; }); }
function removeFromBattle(n){ battlePeople=battlePeople.filter(p=>p!==n); updateBattle(); }
async function startLive(){ try{ if(liveStream){ liveStream.getTracks().forEach(t=>t.stop()); } liveStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:isFrontCamera?"user":"environment"},audio:true}); let v=document.getElementById('liveVideo'); v.srcObject=liveStream; v.style.display='block'; v.muted=false; document.getElementById('camStatus').innerText='📷 ON ✅ | 🎤 ON ✅ - LIVE!'; document.getElementById('liveBadge').style.display='inline-block'; } catch(e){ document.getElementById('camStatus').innerText='📷 OFF - Allow in Settings'; } }
function stopLive(){ if(liveStream){ liveStream.getTracks().forEach(t=>t.stop()); liveStream=null; } let v=document.getElementById('liveVideo'); v.srcObject=null; v.style.display='none'; document.getElementById('camStatus').innerText='📷 OFF | 🎤 OFF'; document.getElementById('liveBadge').style.display='none'; }
async function switchCamera(){ isFrontCamera=!isFrontCamera; if(liveStream) startLive(); }
function toggleMute(){ if(!liveStream) return; isMuted=!isMuted; liveStream.getAudioTracks().forEach(t=>t.enabled=!isMuted); document.getElementById('muteBtn').innerText=isMuted?'🔇 UNMUTE':'🎤 MUTE'; }
function buy(t,r){myTokens+=t; ceoWallet+=r; document.getElementById('myTokens').innerText=myTokens+' Tokens'; document.getElementById('ceoWallet').innerText='R'+ceoWallet; document.getElementById('ceoCut').innerText=ceoWallet;}
function tip(n,t){if(myTokens<t){alert('Buy Tokens first!'); return;} myTokens-=t; ceoWallet+=t*0.30*1.5; creatorBal+=t*0.70; document.getElementById('myTokens').innerText=myTokens+' Tokens';}
function spin(){let p=['LEMON BITE 🍋','CHILLI BITE 🌶️','FLOUR FACE 😂','RAW EGG 🥚','DANCE 30 SEC 💃']; document.getElementById('punish').innerText='PUNISHMENT: '+p[Math.floor(Math.random()*p.length)];}
function doWithdraw(){ if(creatorBal<=0){ alert('0 Tokens! Go LIVE!'); return; } alert('✅ Withdrawal Sent! Money in 24h!'); creatorBal=0; }
function reportUser(n){ if(confirm('Report '+n+'?')) blockUser(n); }
function blockUser(n){ blockedUsers.push(n); document.getElementById('blockedList').innerText=blockedUsers.join(', ')+' - BLOCKED!'; }
function testBlock(){ blockUser('TestUser123'); }
function checkContent(t){ let l=t.toLowerCase(); for(let w of bannedWords){ if(l.includes(w)) return true; } return false; }
function sendChat(){ let i=document.getElementById('chatInput'); let t=i.value.trim(); if(!t) return; if(checkContent(t)){ alert('🚫 Bad word!'); i.value=''; return; } document.getElementById('chatBox').innerHTML+='<div class="chatMsg"><span class="chatName">@You:</span> '+t+'</div>'; i.value=''; }
function sendCeoChat(){ let i=document.getElementById('chatInput'); let t=i.value.trim()||'I am CEO! Welcome! 👑'; document.getElementById('chatBox').innerHTML+='<div style="margin:5px 0;padding:10px;border-radius:8px;background:gold;color:#000;border:3px solid #ff0000"><b>👑 CEO:</b> '+t+'</div>'; i.value=''; }
function sendGift(g){ alert('🎁 Sent '+g); }
function claimPrize(){ alert('🏆 Top 1 gets R5,000!'); }
function openRobot(){ document.getElementById('robotBox').style.display='block'; }
function closeRobot(){ document.getElementById('robotBox').style.display='none'; }
function robotHelp(topic){ openRobot(); let c=document.getElementById('chatArea'); c.innerHTML+='<div class="robotMsg">🤖 MINDY: I help with '+topic+'!</div>'; }
function askMindy(){ let i=document.getElementById('userInput').value.toLowerCase(); if(!i) return; document.getElementById('chatArea').innerHTML+='<div class="userMsg">You: '+i+'</div>'; document.getElementById('userInput').value=''; robotHelp(i); }
</script>
</body>
</html>
