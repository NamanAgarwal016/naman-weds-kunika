const events=[
{id:"rang",title:"रंग तरंग",first:"रंग",second:"तरंग",kind:"हल्दी की मस्ती",date:"सोमवार, 8 फ़रवरी",short:"8 फ़रवरी",time:"सुबह 11:15 बजे",start:"20270208T054500Z",end:"20270208T094500Z",art:"carnival.webp",alt:"Pastel poolside Haldi celebration with floral arched panels, brass urlis, sunflowers and carnival carts",heading:"हल्दी के रंग, खुशियों के संग",desc:"हल्दी की महक, रंगों की बहार और मेले जैसी मस्ती! फूलों, खेलों और हँसी-ठिठोली के बीच हमारे साथ इन खुशियों की शुरुआत कीजिए।",place:"पैलेस पूलसाइड · Haut Monde Rajputana Palace",bg:"#f8efd9",ink:"#3b462e",accent:"#855c30",deep:"#634520"},
{id:"sangeet",title:"संगीत संध्या",first:"संगीत",second:"संध्या",kind:"सुर, ताल और नृत्य",date:"सोमवार, 8 फ़रवरी",short:"8 फ़रवरी",time:"शाम 6:15 बजे",start:"20270208T124500Z",end:"20270208T174500Z",art:"sangeet-gala-final.webp",alt:"Bollywood dance night illustration inspired by the decor plan, with mirrored disco balls, illuminated stage and the couple in embroidered midnight navy tuxedo and champagne lehenga",heading:"आज की रात, संगीत के नाम!",desc:"सज-धजकर आइए और फ़िल्मी गानों पर जमकर थिरकिए। शानदार परफॉर्मेंस, नाच-गाना और ढेर सारी मस्ती — आज रात कदम रुकने नहीं चाहिए!",place:"पैलेस लॉन · Haut Monde Rajputana Palace",bg:"#182d51",ink:"#fff4df",accent:"#f4d39b",deep:"#53351e"},
{id:"wedding",title:"गोधूलि बेला के फेरे",first:"गोधूलि बेला",second:"के फेरे",kind:"शुभ विवाह",date:"मंगलवार, 9 फ़रवरी",short:"9 फ़रवरी",time:"शाम 5:00 बजे",start:"20270209T113000Z",end:"20270209T134500Z",art:"wedding.webp",alt:"Champagne-gold fan-canopy wedding stage with ivory florals, hanging foliage and a mirror aisle on the palace lawn at sunset",heading:"सात फेरे, सात जन्मों का साथ",desc:"ढलते सूरज की सुनहरी किरणों और फूलों की छाँव में नमन संग कुनिका सात पावन फेरे लेंगे। इस मंगल मिलन के साक्षी बनकर हमें अपना आशीर्वाद दीजिए।",place:"पैलेस लॉन · Haut Monde Rajputana Palace",bg:"#fff4e3",ink:"#3e462f",accent:"#855c30",deep:"#6a4934"},
{id:"dinner",title:"विवाह प्रीतिभोज",first:"विवाह",second:"प्रीतिभोज",kind:"स्वागत एवं सत्कार",date:"मंगलवार, 9 फ़रवरी",short:"9 फ़रवरी",time:"शाम 7:15 बजे",start:"20270209T134500Z",end:"20270209T174500Z",art:"dinner.webp",alt:"Gilded royal dinner courtyard illuminated by candlelight and chandeliers",heading:"स्वाद, स्नेह और साथ",desc:"स्वादिष्ट व्यंजनों, आत्मीय मुलाकातों और अपनों के साथ विवाह उत्सव की इस खूबसूरत शाम का आनंद लीजिए।",bg:"#f1e5d0",ink:"#3b442f",accent:"#855c30",deep:"#533e2e",place:"पैलेस लॉन · Haut Monde Rajputana Palace"}
];
const ghudchadi={id:"ghudchadi",title:"घुड़चढ़ी",kind:"मंगल सवारी",date:"मंगलवार, 9 फ़रवरी",time:"दोपहर 2:00 बजे",start:"20270209T083000Z",place:"महल परिसर · Haut Monde Rajputana Palace"};
const nikasi={id:"nikasi",title:"निकासी",kind:"बारात प्रस्थान",date:"मंगलवार, 9 फ़रवरी",time:"दोपहर 3:30 बजे",start:"20270209T100000Z",place:"महल परिसर · Haut Monde Rajputana Palace"};
const itineraryEvents=[...events.slice(0,2),ghudchadi,nikasi,...events.slice(2)];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const venue="Haut Monde Rajputana Palace, Neemrana, Rajasthan, India";
document.documentElement.classList.add("js");
function eventTiming(e){
 if(e.id!=="wedding")return '<div class="event-time">'+e.date+'<span></span>'+e.time+'</div>';
 const rows=[ghudchadi,nikasi,{title:"फेरे",time:e.time}];
 return '<div class="event-time wedding-date">'+e.date+'</div><dl class="wedding-timings" aria-label="विवाह की रस्में">'+rows.map(r=>'<div class="wedding-timing-row"><dt>'+r.title+'</dt><dd>'+r.time+'</dd></div>').join("")+'</dl>';
}
const eventRoot=$("#events");
events.forEach((e,i)=>{
if(i===2)eventRoot.insertAdjacentHTML("beforeend",'<section class="day-intro day-two paper"><div class="reveal"><div class="tiny-ornament">❋</div><p class="eyebrow">मंगलवार, 9 फ़रवरी 2027</p><h2>वह शुभ दिन<br><em>जिसका इंतज़ार था</em></h2><p>दूसरा दिन · मंगल फेरे और अपनों का साथ</p></div></section>');
eventRoot.insertAdjacentHTML("beforeend",'<section class="event" id="'+e.id+'" style="--event-bg:'+e.bg+';--event-ink:'+e.ink+';--event-accent:'+e.accent+';--event-deep:'+e.deep+'"><div class="event-art"><div class="event-image parallax"><img src="../assets/'+e.art+'" alt="'+e.alt+'" loading="lazy"></div><div class="scene-title">'+(e.subline?"":'<p class="eyebrow">'+e.kind+'</p>')+'<h2>'+e.first+'<em>'+e.second+'</em></h2>'+(e.subline?'<p class="scene-subline hindi">'+e.subline+'</p>':"")+'</div></div><div class="event-content"><div class="reveal"><div class="event-ornament">'+"✦"+'</div><p class="eyebrow">'+e.kind+'</p><h3>'+e.heading+'</h3><p class="event-description">'+e.desc+'</p>'+eventTiming(e)+'<p class="event-place">'+(e.place||"Haut Monde Rajputana Palace")+'</p></div></div></section>');
});
let list=$("#scheduleList");
itineraryEvents.forEach((e,i)=>{
 if(i===0||i===2)list.insertAdjacentHTML("beforeend",'<div class="schedule-day">'+(i===0?"सोमवार · 8 फ़रवरी":"मंगलवार · 9 फ़रवरी")+'</div>');
 const shortVenue=e.place.split(" · ")[0];
 list.insertAdjacentHTML("beforeend",'<a class="schedule-row" href="#'+(["ghudchadi","nikasi"].includes(e.id)?"wedding":e.id)+'"><div class="schedule-event"><strong>'+e.title+'</strong>'+(e.kind?'<span>'+e.kind+'</span>':"")+'</div><div class="schedule-meta"><time>'+e.time+'</time><span>'+shortVenue+'</span></div></a>');
});
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver" in window&&!reduced){
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");obs.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -25px 0px"});
$$(".reveal").forEach(el=>obs.observe(el));
const sceneObs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("inview")}),{threshold:.17});
$$(".event").forEach(el=>sceneObs.observe(el));
}else{$$(".reveal").forEach(el=>el.classList.add("visible"));$$(".event").forEach(el=>el.classList.add("inview"))}
for(let i=0;i<24;i++){let p=document.createElement("span");p.className="spark";p.style.left=(7+((i*37)%88))+"%";p.style.top=(14+((i*23)%76))+"%";p.style.setProperty("--dur",(4+i%6)+"s");p.style.setProperty("--delay",-(i%9)/2+"s");$(".sparks").append(p)}
let ticking=false;const layers=$$(".parallax");
function paintScroll(){const y=window.scrollY||0;$("#topbar").classList.toggle("scrolled",y>50);if(!reduced)layers.forEach(el=>{let rect=el.parentElement.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight){let offset=el.classList.contains("hero-art")?Math.min(y*.18,110):Math.max(-45,Math.min(45,(rect.top+rect.height/2-innerHeight/2)*.12));el.style.transform="translate3d(0,"+offset+"px,0)"}});ticking=false}
function onScroll(){if(!ticking){requestAnimationFrame(paintScroll);ticking=true}}window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",onScroll);paintScroll();
$("#openStory").addEventListener("click",()=>$("#blessings").scrollIntoView({behavior:reduced?"auto":"smooth"}));
const menu=$("#menu"), menuButton=$("#menuButton");function setMenu(open){menu.hidden=!open;menuButton.setAttribute("aria-expanded",String(open));if(open)$("#closeMenu").focus()}
menuButton.addEventListener("click",()=>setMenu(menu.hidden));$("#closeMenu").addEventListener("click",()=>{setMenu(false);menuButton.focus()});$$(".menu a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!menu.hidden){setMenu(false);menuButton.focus()}});document.addEventListener("click",e=>{if(!menu.hidden&&!menu.contains(e.target)&&!menuButton.contains(e.target))setMenu(false)});
function countdown(){let diff=Math.max(0,new Date("2027-02-08T11:15:00+05:30")-Date.now());let s=Math.floor(diff/1000);for(let [id,num] of [["days",Math.floor(s/86400)],["hours",Math.floor(s/3600)%24],["mins",Math.floor(s/60)%60],["secs",s%60]])$("#"+id).textContent=String(num).padStart(2,"0")}countdown();setInterval(countdown,1000);
let toastTimer;function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),3000)}
async function copy(text){try{await navigator.clipboard.writeText(text);toast("कॉपी हो गया")}catch{window.prompt("यह टेक्स्ट कॉपी करें:",text)}}
$("#copyVenue").addEventListener("click",()=>copy(venue));
const [rsvpTitle,nameLabel,attendanceLabel,guestLabel,wishesLabel,rsvpDeclined,rsvpAttending,removeLabel,sendLabel,mixedFallback,shareUnavailable,singleFallback]=["विवाह उपस्थिति — नमन संग कुनिका 💐", "नाम", "उपस्थिति", "अतिथि", "शुभकामनाएँ", "क्षमा करें, नहीं आ पाएँगे", "सानंद पधारेंगे", "फ़ाइल हटाएँ", "भेजें", "सभी फ़ाइलें एक साथ साझा नहीं हो सकीं। नीचे से एक-एक करके भेजें या परिवार की निजी WhatsApp चैट में संलग्न करें।", "इस डिवाइस पर सीधे फ़ाइल भेजना संभव नहीं है। कृपया परिवार की उसी निजी WhatsApp चैट में फ़ाइलें संलग्न करें।", "फ़ाइल साझा नहीं हो सकी। कृपया उसी निजी WhatsApp चैट में संलग्न करें।"];

const rsvpForm=$("#rsvpForm"), guestIds=$("#guestIds"), guestIdStatus=$("#guestIdStatus"), guestIdArea=$("#guestIdArea"), guestIdNote=$("#guestIdNote"), guestIdList=$("#guestIdList"), sendGuestIds=$("#sendGuestIds"), guestSelect=rsvpForm.querySelector("select");
let selectedGuestFiles=[],individualFallback=false,sharingGuestFiles=false;
function isDeclining(){return rsvpForm.querySelector("input[name=attendance]:checked")?.value==="Regretfully unable to attend"}
function fileKey(f){return JSON.stringify([f.name,f.size,f.lastModified,f.type])}
function canShareFiles(files){try{return !!(files.length&&navigator.share&&navigator.canShare&&navigator.canShare({files}))}catch{return false}}
function shareStatus(message){guestIdStatus.textContent=message}
function renderGuestFiles(){
 guestIdList.replaceChildren();guestIdList.hidden=selectedGuestFiles.length===0;
 selectedGuestFiles.forEach((file,index)=>{
  const li=document.createElement("li"),name=document.createElement("span"),remove=document.createElement("button");
  name.textContent=file.name;name.className="guest-id-filename";li.append(name);
  if(individualFallback&&canShareFiles([file])){
   const single=document.createElement("button");single.type="button";single.className="guest-id-file-action";single.textContent=sendLabel;single.disabled=sharingGuestFiles;
   single.addEventListener("click",()=>shareSingle(file));li.append(single);
  }
  remove.type="button";remove.className="guest-id-file-action";remove.textContent="×";remove.setAttribute("aria-label",removeLabel+" "+file.name);remove.disabled=sharingGuestFiles;
  remove.addEventListener("click",()=>{selectedGuestFiles.splice(index,1);individualFallback=false;shareStatus("");renderGuestFiles()});li.append(remove);guestIdList.append(li);
 });
 sendGuestIds.disabled=sharingGuestFiles;
}
function updateAttendance(){
 const decline=isDeclining();guestIdArea.hidden=decline;guestIdNote.hidden=decline;guestIds.disabled=decline;guestSelect.disabled=decline;
 if(decline){selectedGuestFiles=[];guestIds.value="";individualFallback=false;shareStatus("");}
 renderGuestFiles();
}
guestIds.addEventListener("change",()=>{
 const seen=new Set(selectedGuestFiles.map(fileKey));
 for(const file of Array.from(guestIds.files||[])){const key=fileKey(file);if(!seen.has(key)){selectedGuestFiles.push(file);seen.add(key)}}
 guestIds.value="";individualFallback=false;shareStatus("");renderGuestFiles();
 if(selectedGuestFiles.length)shareSelectedFiles();
});
rsvpForm.addEventListener("change",e=>{if(e.target.name==="attendance")updateAttendance()});
function showShareFallback(){
 individualFallback=selectedGuestFiles.some(file=>canShareFiles([file]));
 shareStatus(individualFallback?mixedFallback:shareUnavailable);renderGuestFiles();
}
function shareSingle(file){
 if(sharingGuestFiles||isDeclining())return;
 if(!canShareFiles([file])){shareStatus(singleFallback);return}
 sharingGuestFiles=true;renderGuestFiles();
 try{Promise.resolve(navigator.share({files:[file]})).catch(err=>{if(err.name!=="AbortError")shareStatus(singleFallback)}).finally(()=>{sharingGuestFiles=false;renderGuestFiles()})}
 catch(err){sharingGuestFiles=false;shareStatus(singleFallback);renderGuestFiles()}
}
function shareSelectedFiles(){
 if(sharingGuestFiles||isDeclining()||!selectedGuestFiles.length)return;
 const files=selectedGuestFiles.slice();
 if(!canShareFiles(files)){showShareFallback();return}
 sharingGuestFiles=true;shareStatus("");renderGuestFiles();
 try{Promise.resolve(navigator.share({files})).then(()=>{selectedGuestFiles=[];individualFallback=false;shareStatus("")}).catch(err=>{if(err.name==="NotAllowedError")shareStatus("फिर से साझा करने के लिए ऊपर का बटन दबाएँ।");else if(err.name!=="AbortError")showShareFallback()}).finally(()=>{sharingGuestFiles=false;renderGuestFiles()})}
 catch(err){sharingGuestFiles=false;if(err.name==="NotAllowedError")shareStatus("फिर से साझा करने के लिए ऊपर का बटन दबाएँ।");else showShareFallback();renderGuestFiles()}
}
sendGuestIds.addEventListener("click",()=>{
 if(sharingGuestFiles||isDeclining())return;
 if(selectedGuestFiles.length)shareSelectedFiles();else guestIds.click();
});
rsvpForm.addEventListener("submit",e=>{
 e.preventDefault();const f=new FormData(rsvpForm),decline=isDeclining();
 const lines=[rsvpTitle,"",nameLabel+": "+String(f.get("name")||"").trim(),attendanceLabel+": "+(decline?rsvpDeclined:rsvpAttending),guestLabel+": "+(decline?"0":f.get("guests")||"1")];
 const wishes=String(f.get("message")||"").trim();if(wishes)lines.push(wishesLabel+": "+wishes);
 const url="https://wa.me/?text="+encodeURIComponent(lines.join("\n"));
 const target=window.open(url,"_blank");if(target){try{target.opener=null}catch{}}else window.location.href=url;
});
updateAttendance();
$("#shareButton").addEventListener("click",async()=>{let data={title:"नमन संग कुनिका",text:"नमन संग कुनिका के शुभ विवाह में सपरिवार सादर आमंत्रित हैं। 8 व 9 फ़रवरी 2027, नीमराणा।",url:location.href.split("#")[0]};if(navigator.share){try{await navigator.share(data)}catch(e){if(e.name!=="AbortError")copy(data.url)}}else copy(data.url)});
const particleColors={rang:["#f0cc62","#e7a7b3","#e4b798","#f5e4ba"],sangeet:["#ffe4a1","#ffcb69","#f7c38b","#d5e3f8"],wedding:["#f8bdbe","#ffc7a0","#e49292","#f6e2b8"],dinner:["#ffd283","#f6e0a0","#e8aa54"]};
events.forEach(e=>{const layer=document.createElement("div");layer.className="scene-atmosphere";layer.setAttribute("aria-hidden","true");const colors=particleColors[e.id];for(let i=0;i<25;i++){const m=document.createElement("span");m.className="scene-mote";m.style.setProperty("--x",((i*47+11)%95)+"%");m.style.setProperty("--y",((i*31+7)%85)+"%");m.style.setProperty("--s",(e.id==="wedding"?5+i%6:2+i%4)+"px");m.style.setProperty("--c",colors[i%colors.length]);m.style.setProperty("--d",(4+i%6)+"s");m.style.setProperty("--l",-(i%9)/1.2+"s");layer.append(m)}document.querySelector("#"+e.id+" .event-art").append(layer)});
$("#openStory").addEventListener("click",()=>{if(!reduced){$(".hero").classList.add("opening");setTimeout(()=>$(".hero").classList.remove("opening"),950)}});

// Standalone portrait viewer; Hindi edition has no photo album.
const viewer=$("#photoViewer");
let priorFocus=null;
$(".photo-feature").addEventListener("click",e=>{priorFocus=e.currentTarget;viewer.classList.add("single-photo");const im=$("#viewerImage");im.src=e.currentTarget.querySelector("img").src;im.alt=e.currentTarget.querySelector("img").alt;$("#viewerTitle").textContent="नमन संग कुनिका";$("#viewerCount").textContent="";viewer.showModal();document.body.style.overflow="hidden";$("#closePhoto").focus()});
$("#closePhoto").addEventListener("click",()=>viewer.close());
viewer.addEventListener("close",()=>{document.body.style.overflow="";priorFocus?.focus()});
function burst(el,kind="petal"){if(reduced)return;let r=el.getBoundingClientRect();const symbols=kind==="heart"?["♥","♡","✦"]:["✦","✧","❋","♥"];const colors=["#cf9e56","#f2caa7","#e9989a","#eac778","#dac0a1"];for(let i=0;i<30;i++){const s=document.createElement("span");s.className="burst-piece";s.setAttribute("aria-hidden","true");s.textContent=symbols[i%symbols.length];const angle=i*2.399,dist=45+Math.random()*145;s.style.setProperty("--bx",(r.left+r.width/2)+"px");s.style.setProperty("--by",(r.top+r.height/2)+"px");s.style.setProperty("--dx",Math.cos(angle)*dist+"px");s.style.setProperty("--dy",(Math.sin(angle)*dist-75)+"px");s.style.setProperty("--bs",(11+Math.random()*17)+"px");s.style.setProperty("--bc",colors[i%colors.length]);s.style.setProperty("--br",(i*43)+"deg");document.body.append(s);setTimeout(()=>s.remove(),1250)}}
$("#loveButton").setAttribute("aria-pressed","false");
$("#loveButton").addEventListener("click",e=>{const b=e.currentTarget;const liked=b.getAttribute("aria-pressed")==="true";b.setAttribute("aria-pressed",String(!liked));b.textContent=liked?"♡ अपना प्यार दें":"♥ स्नेह के लिए धन्यवाद";$("#loveFeedback").textContent=liked?"":"आपके स्नेह और आशीर्वाद के लिए धन्यवाद!";if(!liked)burst(b,"heart")});
// A touch-friendly, scroll-snapping celebration carousel with keyboard navigation.
const moodTrack=$("#moodTrack"), moodCards=$$(".mood-card"), moodDots=$("#moodDots");
const moodMessages=["हल्दी के रंग और मस्ती के लिए तैयार हो जाइए!","नाचने के लिए तैयार हो जाइए — डांस फ्लोर आपका इंतज़ार कर रहा है!","गोधूलि बेला में हमारे सबसे खास पल के साक्षी बनिए।","स्वादिष्ट व्यंजनों और अपनों के संग एक यादगार शाम के लिए तैयार रहिए!"];
let activeMood=0, moodFrame=0, moodChosen=-1;
const moodNames=["रंग तरंग","संगीत संध्या","गोधूलि बेला के फेरे","विवाह प्रीतिभोज"];
const dotEls=moodCards.map((_,i)=>{const b=document.createElement("button");b.type="button";b.setAttribute("aria-label","देखें: "+moodNames[i]);b.addEventListener("click",()=>goMood(i));moodDots.append(b);return b});
function setMood(i){activeMood=i;moodCards.forEach((card,j)=>card.classList.toggle("is-current",j===i));dotEls.forEach((dot,j)=>{dot.classList.toggle("is-current",j===i);if(j===i)dot.setAttribute("aria-current","true");else dot.removeAttribute("aria-current")});$("#moodPrev").disabled=i===0;$("#moodNext").disabled=i===moodCards.length-1}
function goMood(i,instant=false){i=Math.max(0,Math.min(moodCards.length-1,i));const card=moodCards[i], tr=moodTrack.getBoundingClientRect(), cr=card.getBoundingClientRect();const delta=(cr.left+cr.width/2)-(tr.left+tr.width/2);moodTrack.scrollTo({left:moodTrack.scrollLeft+delta,behavior:instant||reduced?"instant":"smooth"});setMood(i)}
function nearestMood(){const tr=moodTrack.getBoundingClientRect(), center=tr.left+tr.width/2;return moodCards.reduce((best,c,i)=>{const a=c.getBoundingClientRect(),b=moodCards[best].getBoundingClientRect();return Math.abs(a.left+a.width/2-center)<Math.abs(b.left+b.width/2-center)?i:best},0)}
moodTrack.addEventListener("scroll",()=>{if(moodFrame)return;moodFrame=requestAnimationFrame(()=>{moodFrame=0;setMood(nearestMood())})},{passive:true});
$("#moodPrev").addEventListener("click",()=>goMood(activeMood-1));$("#moodNext").addEventListener("click",()=>goMood(activeMood+1));
moodTrack.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){e.preventDefault();goMood(e.key==="Home"?0:e.key==="End"?moodCards.length-1:activeMood+(e.key==="ArrowRight"?1:-1));}});
moodCards.forEach((card,i)=>card.addEventListener("click",()=>{moodChosen=i;goMood(i);moodCards.forEach((c,j)=>{c.setAttribute("aria-pressed",String(j===i));c.querySelector(".mood-heart").textContent=j===i?"♥":"♡"});$("#cheerFeedback").textContent=moodMessages[i];burst(card,"heart")}));
setMood(1);requestAnimationFrame(()=>goMood(1,true));


$("#openStory").addEventListener("click",e=>burst(e.currentTarget));

// Rajasthan Riff: supplied by the couple. Audio is quiet and fades at the file level,
 // so mobile browsers that ignore HTML audio volume still receive a gentle soundtrack.
const weddingMusic=$("#weddingMusic"), musicButton=$("#musicButton");
let musicMuted=false, musicStarting=false;
try{musicMuted=sessionStorage.getItem("kn-music-muted")==="1"}catch{}
function updateMusic(){const playing=!weddingMusic.paused&&!weddingMusic.ended;musicButton.setAttribute("aria-pressed",String(playing));musicButton.setAttribute("aria-label",playing?"संगीत रोकें":"संगीत चलाएँ");musicButton.classList.toggle("is-playing",playing)}
function saveMusicPref(){try{sessionStorage.setItem("kn-music-muted",musicMuted?"1":"0")}catch{}}
function startMusic(explicit=false){
  if(explicit){musicMuted=false;saveMusicPref()}
  if(musicMuted||!weddingMusic.paused||musicStarting)return;
  musicStarting=true;
  const play=weddingMusic.play();
  Promise.resolve(play).catch(()=>{if(explicit)toast("संगीत चलाने के लिए बटन फिर से दबाएँ।")}).finally(()=>{musicStarting=false;updateMusic()});
}
musicButton.addEventListener("click",()=>{
  if(!weddingMusic.paused||musicStarting){musicMuted=true;saveMusicPref();weddingMusic.pause();updateMusic()}
  else startMusic(true);
});
for(const event of ["play","playing","pause","ended","error"])weddingMusic.addEventListener(event,updateMusic);
updateMusic();
// If a returning guest skips the curtain, the invitation button can begin playback.
$("#openStory").addEventListener("click",()=>startMusic());

// Final pre-photo draft: a tactile, optional curtain opening with keyboard and touch support.
const entrance=$("#entrance"), drawButton=$("#drawCurtains"), replayButton=$("#replayEntrance");
let entered=false, opening=false, dragStart=null;
const entranceSeen=()=>{try{return sessionStorage.getItem("kn-opened")==="1"}catch{return entered}};
function rememberEntrance(){entered=true;try{sessionStorage.setItem("kn-opened","1")}catch{}}
function showEntrance(){
  if(!entrance.showModal||entrance.open)return;
  opening=false;dragStart=null;entrance.classList.remove("opening","dragging");entrance.style.removeProperty("--draw");
  document.body.classList.add("entrance-lock");entrance.showModal();
  drawButton.focus({preventScroll:true});
}
function finishEntrance(){
  if(opening||!entrance.open)return;
  startMusic();opening=true;dragStart=null;rememberEntrance();entrance.classList.remove("dragging");
  entrance.classList.add("opening");entrance.style.setProperty("--draw","110%");
  setTimeout(()=>{if(entrance.open)entrance.close()},reduced?0:1050);
}
entrance.addEventListener("close",()=>{
  rememberEntrance();document.body.classList.remove("entrance-lock");entrance.classList.remove("opening","dragging");
  opening=false;$("#heroTitle").setAttribute("tabindex","-1");$("#heroTitle").focus({preventScroll:true});
});
entrance.addEventListener("cancel",e=>{e.preventDefault();finishEntrance()});
drawButton.addEventListener("click",finishEntrance);
replayButton.addEventListener("click",()=>{setMenu(false);window.scrollTo({top:0,behavior:"instant"});showEntrance()});
$$("[data-curtain]").forEach(panel=>{
  panel.addEventListener("pointerdown",e=>{
    if(opening||e.button!==0)return;
    dragStart={x:e.clientX,side:panel.dataset.curtain,id:e.pointerId};panel.setPointerCapture(e.pointerId);
    entrance.classList.add("dragging");
  });
  panel.addEventListener("pointermove",e=>{
    if(!dragStart||dragStart.id!==e.pointerId)return;
    const distance=(e.clientX-dragStart.x)*(dragStart.side==="left"?-1:1);
    const percent=Math.max(0,Math.min(100,distance/(innerWidth/2)*100));
    entrance.style.setProperty("--draw",percent+"%");
    if(percent>40)finishEntrance();
  });
  const release=()=>{if(!dragStart)return;dragStart=null;entrance.classList.remove("dragging");entrance.style.setProperty("--draw","0%")};
  panel.addEventListener("pointerup",()=>{if(opening||entered)startMusic();release()});panel.addEventListener("pointercancel",release);
});
// Show the original welcome curtain on each full invitation visit.
// Deep links remain accessible; reduced motion still controls opening animation.
if(!location.hash)showEntrance();

// The illustrated event scenes open like small theatre stages on arrival. The
// actual event content is always available, including for reduced-motion users.
if(!reduced && "IntersectionObserver" in window){
  const stageObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("stage-open");stageObserver.unobserve(entry.target)}
  }),{threshold:.16});
  $$(".event-art").forEach(art=>{
    const curtains=document.createElement("div");curtains.className="scene-curtains";curtains.setAttribute("aria-hidden","true");
    curtains.innerHTML='<span></span><span></span>';art.append(curtains);stageObserver.observe(art);
  });
  const fineObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("detail-visible");fineObserver.unobserve(entry.target)}
  }),{threshold:.08});
  $$(".ornament,.timer,.schedule-row,.venue-visual,.ganesha-symbol,.day-intro .tiny-ornament").forEach((el,i)=>{
    el.classList.add("detail-motion");el.style.setProperty("--detail-delay",Math.min(i%4,3)*75+"ms");fineObserver.observe(el);
  });
}





