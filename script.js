const $=id=>document.getElementById(id), TOTAL=10, LIMIT=10, KEY="theQuizRoomScores";
const ids=["landing","access-page","rules","quiz","result","ranking-page"];
let name="",questions=[],pos=0,correct=0,points=0,left=LIMIT,timer=null,answered=false,started=0,elapsed=0,review=[],audio=null,soundOn=true,unlocked=false,musicLoop=null,musicMode="",musicStep=0;
const bank=[
["GENERAL KNOWLEDGE","Apa ibu kota Jepang?",["Seoul","Tokyo","Beijing","Bangkok"],1],
["ISLAMIC KNOWLEDGE","Berapa jumlah rukun Islam?",["Tiga","Empat","Lima","Enam"],2],
["SCIENCE","Planet yang dikenal sebagai Planet Merah adalah ...",["Venus","Mars","Jupiter","Merkurius"],1],
["HISTORY","Indonesia memproklamasikan kemerdekaan pada tanggal ...",["1 Juni 1945","17 Agustus 1945","10 November 1945","20 Mei 1908"],1],
["TECHNOLOGY","Kepanjangan CPU adalah ...",["Central Processing Unit","Computer Personal Utility","Central Program User","Control Power Unit"],0],
["GENERAL KNOWLEDGE","Benua terbesar di dunia adalah ...",["Afrika","Eropa","Asia","Australia"],2],
["ISLAMIC KNOWLEDGE","Kitab suci umat Islam adalah ...",["Taurat","Zabur","Injil","Al-Qur'an"],3],
["SCIENCE","Air murni membeku pada suhu berapa Celsius?",["0°C","10°C","50°C","100°C"],0],
["HISTORY","Siapa tokoh yang membacakan teks Proklamasi Indonesia?",["Mohammad Hatta","Soekarno","Ki Hajar Dewantara","Jenderal Sudirman"],1],
["TECHNOLOGY","Bahasa untuk mengatur tampilan halaman web adalah ...",["HTML","CSS","SQL","Python"],1],
["GENERAL KNOWLEDGE","Samudra terluas di bumi adalah ...",["Atlantik","Hindia","Arktik","Pasifik"],3],
["ISLAMIC KNOWLEDGE","Salat wajib dalam sehari semalam berjumlah ...",["Tiga","Empat","Lima","Enam"],2],
["SCIENCE","Organ tubuh yang memompa darah adalah ...",["Paru-paru","Jantung","Hati","Ginjal"],1],
["HISTORY","Hari Pahlawan diperingati setiap tanggal ...",["2 Mei","17 Agustus","10 November","28 Oktober"],2],
["TECHNOLOGY","Ekstensi file JavaScript adalah ...",[".html",".css",".js",".jpg"],2],
["GENERAL KNOWLEDGE","Hewan mamalia terbesar di dunia adalah ...",["Gajah Afrika","Paus biru","Jerapah","Hiu putih"],1],
["ISLAMIC KNOWLEDGE","Puasa wajib dilaksanakan pada bulan ...",["Syawal","Muharam","Ramadan","Rajab"],2],
["SCIENCE","Gas yang dibutuhkan manusia untuk bernapas adalah ...",["Karbon dioksida","Oksigen","Helium","Hidrogen"],1],
["HISTORY","Sumpah Pemuda diperingati setiap tanggal ...",["2 Mei","20 Mei","28 Oktober","10 November"],2],
["TECHNOLOGY","Manakah yang termasuk mesin pencari internet?",["Google","Bluetooth","Windows","WhatsApp"],0],
["GENERAL KNOWLEDGE","Mata uang resmi Indonesia adalah ...",["Ringgit","Rupiah","Baht","Peso"],1],
["ISLAMIC KNOWLEDGE","Arah yang dituju umat Islam ketika salat disebut ...",["Mihrab","Kiblat","Mimbar","Saf"],1],
["SCIENCE","Tumbuhan membuat makanan melalui proses ...",["Evaporasi","Fotosintesis","Fermentasi","Kondensasi"],1],
["HISTORY","Budi Utomo berdiri pada tahun ...",["1908","1928","1945","1949"],0],
["TECHNOLOGY","Perangkat untuk menggerakkan kursor komputer adalah ...",["Printer","Speaker","Mouse","Scanner"],2]
];
function show(id){ids.forEach(x=>$(x).classList.toggle("active",x===id));window.scrollTo({top:0,behavior:"smooth"});if(id==="landing")ambience("tense");if(id==="ranking-page")ambience("win")}
function unlock(){if(unlocked)return;try{audio=new(window.AudioContext||window.webkitAudioContext)();audio.resume();unlocked=true}catch(e){}}
function tone(f,t,d,type="sine",v=.025,end=null){if(!soundOn||!audio)return;let o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(end)o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d+.03)}
function ambience(mode){
 if(!soundOn)return;unlock();if(!audio)return;
 if(musicLoop){clearInterval(musicLoop);musicLoop=null}musicMode=mode;musicStep=0;
 const themes={tense:[110,146.8,174.6,146.8,98,130.8,164.8,130.8],calm:[392,493.9,587.3,493.9,349.2,440,523.3,440],win:[523.3,659.3,784,659.3,587.3,740,880,740]};
 const notes=themes[mode]||themes.calm;
 const play=()=>{if(!soundOn||!audio||musicMode!==mode)return;let t=audio.currentTime+.02,n=notes[musicStep%notes.length];
  if(mode==="tense"){tone(n/2,t,.72,"triangle",.018,n/2*.92);tone(n,t+.08,.28,"sawtooth",.012,n*1.04);if(musicStep%4===0)tone(55,t,.55,"sine",.035,42)}
  else if(mode==="calm"){tone(n,t,.62,"sine",.012,n*1.01);tone(n*1.5,t+.12,.42,"triangle",.008)}
  else {tone(n,t,.48,"triangle",.025,n*1.08);tone(n*1.25,t+.12,.42,"sine",.012)}
  musicStep++;
 };
 play();musicLoop=setInterval(play,mode==="tense"?620:mode==="win"?520:760);
}
function tick(remaining){unlock();if(!audio)return;let f=remaining>=4?620+(5-remaining)*95:1000+(4-remaining)*170;let t=audio.currentTime; tone(f,t,.13,"square",remaining<=2?.055:.035,f*1.18);if(remaining<=2)tone(f*1.35,t+.16,.12,"square",.045,f*1.5)}
function soundText(){$("sound").innerHTML=soundOn?'♫ <span>SUARA AKTIF</span>':'♫ <span>SUARA MATI</span>'}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function board(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return []}}
function save(entry){let b=board();b.push(entry);b.sort((a,b)=>b.score-a.score||b.points-a.points||a.time-b.time);localStorage.setItem(KEY,JSON.stringify(b.slice(0,100)))}
function qr(){if(!location.href.startsWith("http"))return;if(typeof QRCode==="undefined"){$("qr-note").textContent="QR belum termuat. Pastikan internet aktif.";return}$("qr").innerHTML="";new QRCode($("qr"),{text:location.href.split("#")[0],width:100,height:100,colorDark:"#111",colorLight:"#fff",correctLevel:QRCode.CorrectLevel.M});$("qr-note").textContent="Pindai dengan kamera HP untuk membuka website."}
function renderBoard(){let b=board();$("ranking-list").innerHTML=b.length?b.map((x,i)=>`<div class="rank-row"><span class="rank-no">${String(i+1).padStart(2,"0")}</span><span class="rank-name">${esc(x.name)}<small>${esc(x.date)}</small></span><span class="rank-correct">${x.correct}/10</span><b class="rank-score">${x.score}</b></div>`).join(""):'<div class="rank-row"><span>—</span><span>Belum ada peserta</span><span>—</span><span>—</span></div>'}
function enterAccess(){unlock();ambience("tense");show("access-page");qr()}
function nextRules(){let n=$("name").value.trim();if(!n){$("error").textContent="Nama peserta harus diisi.";return}name=n;$("error").textContent="";show("rules")}
function begin(){unlock();ambience("calm");questions=shuffle(bank).slice(0,TOTAL);pos=correct=points=elapsed=0;review=[];$("player").textContent=name.toUpperCase();show("quiz");renderQuestion()}
function renderQuestion(){clearInterval(timer);answered=false;left=LIMIT;let q=questions[pos];$("category").textContent=q[0];$("count").textContent=`QUESTION ${String(pos+1).padStart(2,"0")} / 10`;$("qnum").textContent=String(pos+1).padStart(2,"0");$("question").textContent=q[1];$("points").textContent=points+" PTS";$("progress").style.width=(pos/TOTAL*100)+"%";$("time").textContent=left;$("time").parentElement.classList.remove("urgent");$("feedback").textContent="PILIH SATU JAWABAN";$("feedback").className="";$("dots").textContent=Array.from({length:10},(_,i)=>i<pos?"●":i===pos?"◉":"○").join(" ");$("answers").innerHTML=q[2].map((a,i)=>`<button class="option" data-i="${i}"><span class="option-key">${"ABCD"[i]}</span><span>${esc(a)}</span></button>`).join("");[...$("answers").children].forEach(b=>b.onclick=()=>answer(+b.dataset.i));started=Date.now();timer=setInterval(()=>{left--;$("time").textContent=left;$("time").parentElement.classList.toggle("urgent",left<=5);if(left<=5&&left>0)tick(left);if(left<=0){clearInterval(timer);if(audio)tone(150,audio.currentTime,.42,"sawtooth",.06,65);answer(-1,true)}},1000)}
function answer(choice,expired=false){if(answered)return;answered=true;clearInterval(timer);let q=questions[pos],ok=choice===q[3],used=Math.min(LIMIT,Math.round((Date.now()-started)/1000));elapsed+=used;[...$("answers").children].forEach((b,i)=>{b.disabled=true;if(i===q[3])b.classList.add("correct");if(i===choice&&!ok)b.classList.add("incorrect")});if(ok){correct++;let bonus=10+Math.max(0,left);points+=bonus;unlock();if(audio){tone(660,audio.currentTime,.16,"sine",.03);tone(880,audio.currentTime+.12,.2,"sine",.03)}$("feedback").textContent=`BENAR · +${bonus} POIN`;$("feedback").className="good"}else{if(audio)tone(220,audio.currentTime,.25,"triangle",.03,145);$("feedback").textContent=expired?"WAKTU HABIS · LANJUT KE SOAL BERIKUTNYA":`KURANG TEPAT · JAWABAN ${"ABCD"[q[3]]}`;$("feedback").className="bad"}$("points").textContent=points+" PTS";review.push({q:q[1],your:choice<0?"Tidak menjawab":q[2][choice],right:q[2][q[3]],ok});$("feedback").textContent+=" · LANJUT OTOMATIS";setTimeout(next,expired?700:1500)}
function next(){if(!answered)return;pos++;if(pos===TOTAL)finish();else renderQuestion()}
function finish(){clearInterval(timer);let score=correct*10;$("result-name").textContent=name;$("score").textContent=String(score).padStart(2,"0");$("correct").textContent=correct;$("wrong").textContent=10-correct;$("total-points").textContent=points;$("duration").textContent=elapsed+"s";$("grade").textContent=score>=90?"EXCELLENT PERFORMANCE":score>=70?"A STRONG PERFORMANCE":score>=50?"KEEP IMPROVING":"ROOM TO IMPROVE";$("review-list").innerHTML=review.map((r,i)=>`<div class="review-row"><strong>${String(i+1).padStart(2,"0")}. ${esc(r.q)}</strong><span class="${r.ok?"review-ok":"review-no"}">${r.ok?"BENAR":"SALAH / KOSONG"}</span><br>Jawaban peserta: ${esc(r.your)}<br>Jawaban benar: ${esc(r.right)}</div>`).join("");save({name,score,correct,points,time:elapsed,date:new Date().toLocaleDateString("id-ID")});ambience("win");show("result")}
$("access").onclick=enterAccess;$("continue").onclick=nextRules;$("name").onkeydown=e=>{if(e.key==="Enter")nextRules()};$("start").onclick=begin;$("ranking").onclick=()=>{renderBoard();show("ranking-page")};$("ranking-home").onclick=()=>show("landing");$("again").onclick=()=>{show("access-page");$("name").value=name};$("back").onclick=()=>show("landing");$("review-toggle").onclick=()=>$("review").classList.toggle("hidden");$("sound").onclick=()=>{soundOn=!soundOn;soundText();if(soundOn){unlock();ambience(ids.find(x=>$(x).classList.contains("active"))==="landing"?"tense":"calm")}else if(musicLoop){clearInterval(musicLoop);musicLoop=null}};$("copy").onclick=async()=>{try{await navigator.clipboard.writeText(location.href.split("#")[0]);$("copy").textContent="LINK TERSALIN ✓"}catch(e){$("copy").textContent="SALIN LINK DARI BROWSER"}};
soundText();
