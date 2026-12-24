"use strict";
function table(cols,rows){return rows.length?'<div class="tw"><table><thead><tr>'+cols.map(function(c){return"<th>"+c+"</th>"}).join("")+"</tr></thead><tbody>"+rows.join("")+"</tbody></table></div>":'<p class="empty">Nothing here yet.</p>'}
function stat(n,l){return'<div class="card stat"><b>'+n+"</b><span>"+l+"</span></div>"}
function stc(s){return s==="In progress"?"Progress":s}
var FARE={road:1.3,tiers:[[5,30],[8,50]],maxAddon:100};
var LOADS=["Small (1 bag)","Medium (2–4 bags)","Large (5+ bags or a cart load)"];
var DROPS=["Dumping yard","Recycling centre"];
var WQ={"Food waste":"food waste composting centre","Plastic waste":"plastic waste recycling centre","Paper waste":"paper recycling centre","Electronic waste":"e-waste recycling centre","Medical waste":"biomedical waste collection centre","Mixed / unsorted waste":"waste recycling and disposal centre"};
Object.assign(TR,{
"Your name":["మీ పేరు","आपका नाम"],
"Request a rider":["రైడర్‌ను అభ్యర్థించండి","राइडर बुलाएँ"],
"How much waste?":["ఎంత వ్యర్థం ఉంది?","कितना कचरा है?"],
"Mobile number":["మొబైల్ నంబర్","मोबाइल नंबर"],
"Pickup address":["పికప్ చిరునామా","पिकअप का पता"],
"Drop the waste at":["వ్యర్థాన్ని ఎక్కడ వేయాలి","कचरा कहाँ छोड़ना है"],
"Dumping yard":["డంపింగ్ యార్డ్","डंपिंग यार्ड"],
"Recycling centre":["రీసైక్లింగ్ కేంద్రం","रीसाइक्लिंग केंद्र"],
"Payment":["చెల్లింపు","भुगतान"],
"Cash to the rider":["రైడర్‌కు నగదు","राइडर को नकद"],
"UPI to the rider":["రైడర్‌కు UPI","राइडर को UPI"],
"Your current pickup":["మీ ప్రస్తుత పికప్","आपका मौजूदा पिकअप"],
"Finding a rider":["రైడర్ కోసం వెతుకుతోంది","राइडर ढूँढ रहे हैं"],
"Rider on the way":["రైడర్ వస్తున్నారు","राइडर आ रहे हैं"],
"Enter the customer’s OTP":["కస్టమర్ OTP నమోదు చేయండి","ग्राहक का OTP दर्ज करें"],
"Verify OTP and pick up the waste":["OTP ధృవీకరించి వ్యర్థం తీసుకోండి","OTP सत्यापित करें और कचरा उठाएँ"],
"4-digit OTP":["4 అంకెల OTP","4 अंकों का OTP"],
"Waste picked up":["వ్యర్థం తీసుకున్నారు","कचरा उठा लिया गया"],
"Dropped off":["వేశారు","छोड़ दिया गया"],
"Cancel request":["అభ్యర్థన రద్దు చేయండి","अनुरोध रद्द करें"],
"New requests":["కొత్త అభ్యర్థనలు","नए अनुरोध"],
"Accept":["అంగీకరించు","स्वीकार करें"],
"Your current job":["మీ ప్రస్తుత పని","आपका मौजूदा काम"],
"Earnings":["సంపాదన","कमाई"],
"Photo of the waste (optional)":["వ్యర్థం ఫోటో (ఐచ్ఛికం)","कचरे की फ़ोटो (वैकल्पिक)"],
"I’ve collected the trip fare from the customer":["నేను కస్టమర్ నుండి ట్రిప్ ఛార్జీ తీసుకున్నాను","मैंने ग्राहक से यात्रा का किराया ले लिया है"],
"Collect the trip fare from the customer first. You can mark the waste as picked up only after that.":["ముందుగా కస్టమర్ నుండి ట్రిప్ ఛార్జీ తీసుకోండి. ఆ తర్వాతే వ్యర్థం తీసుకున్నట్లు గుర్తించగలరు.","पहले ग्राहक से यात्रा का किराया लें। उसके बाद ही कचरा उठाया हुआ दर्ज कर सकते हैं।"],
"✓ Trip fare collected":["✓ ట్రిప్ ఛార్జీ తీసుకున్నారు","✓ किराया ले लिया गया"],
"Dropped off, trip complete":["వేశాను, ట్రిప్ పూర్తయింది","छोड़ दिया, यात्रा पूरी"],
"Caution: select the waste drop-off location as the exact dumping yard or recycling centre only. Otherwise you will have to pay extra money, and in some sensitive cases you may have to face consequences.":["జాగ్రత్త: వ్యర్థాన్ని వేసే ప్రదేశంగా ఖచ్చితమైన డంపింగ్ యార్డ్ లేదా రీసైక్లింగ్ కేంద్రాన్ని మాత్రమే ఎంచుకోండి. లేకపోతే మీరు అదనపు డబ్బు చెల్లించాలి, కొన్ని సున్నితమైన సందర్భాల్లో పరిణామాలు ఎదుర్కోవాల్సి రావచ్చు.","सावधानी: कचरा छोड़ने की जगह केवल सटीक डंपिंग यार्ड या रीसाइक्लिंग केंद्र ही चुनें। अन्यथा आपको अतिरिक्त पैसे देने होंगे, और कुछ संवेदनशील मामलों में परिणाम भी भुगतने पड़ सकते हैं।"],
"Please try to sort your waste and always select a recycling centre, so that the rider can get the value of your waste as a tip 🙂":["దయచేసి మీ వ్యర్థాన్ని వేరు చేయండి, ఎల్లప్పుడూ రీసైక్లింగ్ కేంద్రాన్ని ఎంచుకోండి, దాంతో రైడర్ మీ వ్యర్థం విలువను టిప్‌గా పొందగలరు 🙂","कृपया अपना कचरा अलग करें और हमेशा रीसाइक्लिंग केंद्र चुनें, ताकि राइडर को आपके कचरे की कीमत टिप के रूप में मिल सके 🙂"],
"Who looks after this area":["ఈ ప్రాంతాన్ని ఎవరు చూసుకుంటారు","इस इलाके की ज़िम्मेदारी किसकी है"],
"Sanitation contractor":["పారిశుద్ధ్య కాంట్రాక్టర్","सफाई ठेकेदार"],
"Local corporator":["స్థానిక కార్పొరేటర్","स्थानीय पार्षद"],
"GHMC head official":["GHMC ప్రధాన అధికారి","GHMC के प्रमुख अधिकारी"],
"GHMC Commissioner’s office":["GHMC కమిషనర్ కార్యాలయం","GHMC आयुक्त कार्यालय"],
"Not added yet":["ఇంకా జోడించలేదు","अभी जोड़ा नहीं गया"],
"GHMC helpline:":["GHMC హెల్ప్‌లైన్:","GHMC हेल्पलाइन:"],
"We don’t have contacts for this exact area yet. Call the GHMC helpline 040-21111111.":["ఈ ప్రాంతానికి సంబంధించిన సంప్రదింపు వివరాలు ఇంకా మా వద్ద లేవు. GHMC హెల్ప్‌లైన్ 040-21111111 కు కాల్ చేయండి.","इस इलाके के संपर्क अभी हमारे पास नहीं हैं। GHMC हेल्पलाइन 040-21111111 पर कॉल करें।"],
"No corporator listed. Hyderabad’s elected councils ended in February 2026, so a special officer may be in charge of this area.":["కార్పొరేటర్ వివరాలు లేవు. హైదరాబాద్‌లో ఎన్నికైన కౌన్సిళ్ల పదవీకాలం 2026 ఫిబ్రవరిలో ముగిసింది, కాబట్టి ఈ ప్రాంతానికి ప్రత్యేక అధికారి బాధ్యత వహించవచ్చు.","पार्षद की जानकारी नहीं है। हैदराबाद में निर्वाचित परिषदों का कार्यकाल फरवरी 2026 में समाप्त हो गया, इसलिए इस इलाके की ज़िम्मेदारी किसी विशेष अधिकारी के पास हो सकती है।"],
"Rider arrived":["రైడర్ చేరుకున్నారు","राइडर पहुँच गए"],
"Navigate to pickup":["పికప్‌కు నావిగేట్ చేయండి","पिकअप तक नेविगेट करें"],
"Navigate to drop-off":["డ్రాప్-ఆఫ్‌కు నావిగేట్ చేయండి","ड्रॉप-ऑफ़ तक नेविगेट करें"],
"I’ve reached the pickup location":["నేను పికప్ ప్రదేశానికి చేరుకున్నాను","मैं पिकअप स्थान पर पहुँच गया हूँ"],
"Call customer":["కస్టమర్‌కు కాల్ చేయండి","ग्राहक को कॉल करें"],
"Message":["సందేశం","संदेश"],
"WhatsApp":["వాట్సాప్","व्हाट्सऐप"],
"Drop-off location":["డ్రాప్-ఆఫ్ ప్రదేశం","ड्रॉप-ऑफ़ स्थान"],
"The customer’s mobile number and messaging unlock when you reach the pickup location.":["పికప్ ప్రదేశానికి చేరుకున్న తర్వాత కస్టమర్ మొబైల్ నంబర్, సందేశం అందుబాటులోకి వస్తాయి.","पिकअप स्थान पर पहुँचने के बाद ग्राहक का मोबाइल नंबर और संदेश विकल्प मिलेंगे।"],
"The drop-off location and route appear after you pick up the waste.":["వ్యర్థం తీసుకున్న తర్వాత డ్రాప్-ఆఫ్ ప్రదేశం, మార్గం కనిపిస్తాయి.","कचरा उठाने के बाद ड्रॉप-ऑफ़ स्थान और रास्ता दिखेगा।"],
"Accept a request to see the customer’s name and pickup address. The mobile number unlocks when you reach them.":["అభ్యర్థనను అంగీకరిస్తే కస్టమర్ పేరు, పికప్ చిరునామా కనిపిస్తాయి. మీరు చేరుకున్నాక మొబైల్ నంబర్ వస్తుంది.","अनुरोध स्वीकार करने पर ग्राहक का नाम और पिकअप का पता दिखेगा। पहुँचने के बाद मोबाइल नंबर मिलेगा।"],
"A photo helps the rider see how much waste there is.":["ఎంత వ్యర్థం ఉందో రైడర్ చూడటానికి ఫోటో సహాయపడుతుంది.","फ़ोटो से राइडर को पता चलता है कि कितना कचरा है।"]
});
function dkm(a,b,c,d){var r=Math.PI/180,x=Math.sin((c-a)*r/2),y=Math.sin((d-b)*r/2),h=x*x+Math.cos(a*r)*Math.cos(c*r)*y*y;return 12742*Math.asin(Math.sqrt(h))}
function fareCalc(la,lo,dl,dn){
  if([la,lo,dl,dn].some(function(n){return isNaN(n)}))return null;
  var km=dkm(la,lo,dl,dn)*FARE.road,t=FARE.tiers.find(function(x){return km<=x[0]});
  return{km:km,fare:t?t[1]:null,far:!t};
}
function tot(p){return(p.fare||0)+(p.addon||0)}
function rupee(n){return n==null||n===""?"—":"₹"+n}
function pdate(p){return p.ts?new Date(p.ts).toLocaleString([],{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):(p.date||"")}
function ensureOtp(p){if(!p.otp){p.otp=String(1000+Math.floor(Math.random()*9000));p.orderNo="BN"+String(Math.floor(10000+Math.random()*90000));save()}return p}
function otpBox(p){ensureOtp(p);return'<div class="addon" style="border-color:var(--brand,#16a34a)"><p class="small" style="margin:0 0 4px">Order ID: <b>'+esc(p.orderNo)+'</b></p><p style="margin:0 0 4px"><b>Your pickup OTP: <span style="font-size:1.5rem;letter-spacing:.2em">'+esc(p.otp)+'</span></b></p><p class="muted small" style="margin:0">Give this OTP to the rider only when they arrive and take the waste. The rider cannot start the trip to the drop-off without it.</p></div>'}
function isDone(p){return p.status==="Completed"||p.status==="Cancelled"}
function stClass(s){return s==="Reached"?"Assigned":String(s).replace(/ /g,"")}
function pk(id){return db.pickups.find(function(x){return x.id===id})}
function contact(u){return u?(u.phone||(/^\d{10}$/.test(u.user)?u.user:"")):""}
function navLink(lat,lon,t){return lat&&lon?' <a class="small" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(lat)+","+encodeURIComponent(lon)+'">'+t+"</a>":""}
function navUrl(lat,lon){return"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(lat)+","+encodeURIComponent(lon)+"&travelmode=driving&dir_action=navigate"}
function navBtn(lat,lon,t){return lat&&lon?'<a class="btn p" target="_blank" rel="noopener" href="'+navUrl(lat,lon)+'">'+t+"</a>":'<span class="muted small">No map location saved</span>'}
function tenDigits(n){return String(n||"").replace(/\D/g,"").slice(-10)}
function contactBtns(cp){var d=tenDigits(cp);return d.length===10?'<a class="btn sm" href="tel:+91'+d+'">Call customer</a> <a class="btn sm" href="sms:+91'+d+'">Message</a> <a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/91'+d+'">WhatsApp</a>':""}
function routeText(p){return esc(p.addr)+'<br><span class="muted small">→ '+esc(p.drop&&p.drop.name||"—")+(p.dropKind?" ("+esc(p.dropKind)+")":"")+"</span>"}
function photoImg(p,big){return'<img class="pthumb'+(big?" big":"")+'" data-zoom="1" alt="Photo of the waste" title="Tap to enlarge" src="'+esc(p.photo)+'">'}
function wasteCell(p){return esc(p.waste)+(p.photo?"<br>"+photoImg(p):"")}
document.addEventListener("click",function(e){
  var t=e.target;
  if(t.matches&&t.matches("img[data-zoom]")){var o=document.createElement("div");o.className="zoom";o.innerHTML='<img alt="Photo of the waste" src="'+t.src+'"><button type="button" class="btn sm">Close</button>';o.addEventListener("click",function(){o.remove()});document.body.appendChild(o)}
});
function track(p){
  var S=[["Requested","Finding a rider"],["Assigned","Rider on the way"],["Reached","Rider arrived"],["Picked up","Waste picked up"],["Completed","Dropped off"]],i=S.findIndex(function(s){return s[0]===p.status});
  return'<div class="trk">'+S.map(function(s,k){return'<span class="'+(k<=i?"on":"")+'">'+s[1]+"</span>"}).join("")+"</div>";
}
function activeCard(p){
  var col=db.users.find(function(x){return x.id===p.col}),cp=contact(col);
  return'<div class="card mb"><h3>Your current pickup</h3>'+track(p)+'<p style="margin:0"><b>'+esc(p.waste)+"</b>"+(p.load?" · "+esc(p.load):"")+'</p>'+(p.photo?'<p style="margin:8px 0">'+photoImg(p,1)+"</p>":"")+'<p class="small" style="margin:4px 0 10px">'+routeText(p)+"</p>"
   +(col?'<p style="margin:0 0 6px"><b>Rider:</b> '+esc(col.name)+(col.vehicle?" · "+esc(col.vehicle)+(col.vehicleNo?" "+esc(col.vehicleNo):""):"")+(cp?' · <a href="tel:'+esc(cp)+'">'+esc(cp)+"</a>":"")+"</p>":'<p class="muted" style="margin:0 0 6px">Looking for a rider nearby…</p>')
   +'<p style="margin:0 0 12px"><b>Fare:</b> '+rupee(tot(p))+(p.addon?" (₹"+p.fare+" + ₹"+p.addon+" add-on)":"")+" · "+esc(p.pay||"Cash")+" · pay the rider when they arrive, before pickup</p>"+(!isDone(p)&&p.status!=="Picked up"?otpBox(p):"")
   +(p.status==="Requested"?'<div class="addon"><p class="small" style="margin:0 0 8px"><b>No rider yet?</b> Add a tip to get picked up faster.</p><div class="row"><button class="btn sm" data-act="addon" data-id="'+p.id+'" data-amt="10">+₹10</button><button class="btn sm" data-act="addon" data-id="'+p.id+'" data-amt="20">+₹20</button><input id="addon-amt" type="number" inputmode="numeric" min="1" max="'+FARE.maxAddon+'" placeholder="Other ₹" aria-label="Other amount in rupees" style="width:110px"><button class="btn sm" data-act="addon" data-id="'+p.id+'" data-amt="custom">Add</button></div></div>':"")
   +(p.status==="Requested"||p.status==="Assigned"?'<button class="btn sm" data-act="cancel" data-id="'+p.id+'">Cancel request</button>':"")+"</div>";
}
function gmUrl(k,w,la,lo){
  var q=k==="Dumping yard"?"waste dumping yard":(WQ[w]||"waste recycling centre");
  return"https://www.google.com/maps/search/"+encodeURIComponent(isNaN(la)||isNaN(lo)?q+" near me":q)+(isNaN(la)||isNaN(lo)?"":"/@"+la+","+lo+",13z");
}
var CITY={head:{name:"GHMC Commissioner’s office",phone:"040-23224564"},help:"040-21111111"},WARD={};
function telOf(p){return String(p||"").replace(/[^\d+]/g,"")}
function wkey(la,lo){return la.toFixed(4)+","+lo.toFixed(4)}
function hasC(o){return!!(o&&(o.name||o.phone))}
function ctFind(text){
  var t=" "+String(text||"").toLowerCase().replace(/\s+/g," ")+" ",best=null,sc=0;
  (db.contacts||[]).forEach(function(e){(e.keys||[]).forEach(function(k){
    k=String(k).toLowerCase().trim();if(!k)return;
    var re=new RegExp("(^|[^a-z0-9])"+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\s+/g,"\\s+")+"($|[^a-z0-9])");
    if(re.test(t)&&k.length>sc){best=e;sc=k.length}
  })});
  return best;
}
function ctRow(l,o){
  return'<div><span class="muted small">'+l+"</span><b>"+(hasC(o)?(o.name?"<span>"+esc(o.name)+"</span>":"")+(o.name&&o.phone?" · ":"")+(o.phone?'<a href="tel:'+esc(telOf(o.phone))+'">'+esc(o.phone)+"</a>":""):'<span class="muted">Not added yet</span>')+"</b></div>";
}
function ctCard(e){
  var hd=e&&hasC(e.head)?e.head:CITY.head;
  return'<div class="card" style="margin:14px 0"><h3 style="font-size:1rem;margin:0 0 4px">Who looks after this area</h3>'
    +(e?'<p class="small muted" style="margin:0 0 10px">'+esc(e.area)+"</p>":'<p class="small muted" style="margin:0 0 10px">We don’t have contacts for this exact area yet. Call the GHMC helpline 040-21111111.</p>')
    +'<div class="kv">'+ctRow("Sanitation contractor",e&&e.contractor)+ctRow("Local corporator",e&&e.corporator)+ctRow("GHMC head official",hd)+"</div>"
    +(e&&hasC(e.corporator)?"":'<p class="small muted" style="margin:10px 0 0">No corporator listed. Hyderabad’s elected councils ended in February 2026, so a special officer may be in charge of this area.</p>')
    +'<p class="small" style="margin:10px 0 0"><span class="muted">GHMC helpline:</span> <a href="tel:04021111111">040-21111111</a></p></div>';
}
function ctSnap(e){return e?{area:e.area,contractor:e.contractor||null,corporator:e.corporator||null,head:e.head||null}:null}
function ctMini(ct){
  if(!ct)return"";
  var one=function(l,o){return hasC(o)?'<div class="small"><span class="muted">'+l+"</span> "+esc(o.name||"")+(o.name&&o.phone?" · ":"")+(o.phone?'<a href="tel:'+esc(telOf(o.phone))+'">'+esc(o.phone)+"</a>":"")+"</div>":""};
  return'<div style="margin-top:6px">'+one("Sanitation contractor",ct.contractor)+one("Local corporator",ct.corporator)+one("GHMC head official",hasC(ct.head)?ct.head:CITY.head)+"</div>";
}
function showContacts(){
  var box=$("#rc");if(!box)return;
  var txt=($("#loc").value||"").trim(),la=parseFloat($("#loc-lat").value),lo=parseFloat($("#loc-lon").value);
  if(!txt||isNaN(la)||isNaN(lo)){box.innerHTML="";return}
  var k=wkey(la,lo);
  box.innerHTML=ctCard(ctFind(txt+" "+(WARD[k]||"")));
  if(WARD[k]===undefined){
    WARD[k]="";
    fetch("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat="+la+"&lon="+lo).then(function(r){return r.json()}).then(function(j){WARD[k]=j&&j.display_name?j.display_name:"";showContacts()}).catch(function(){});
  }
}
document.addEventListener("place-picked",showContacts);
document.addEventListener("input",function(e){if(e.target&&e.target.id==="loc")setTimeout(showContacts,0)});
function pers(o){return hasC(o)?esc(o.name||"")+(o.phone?"<br>"+esc(o.phone):""):"—"}
function ctDirCard(){
  var cs=db.contacts||[],f=function(id,l,ph,t){return'<label for="'+id+'">'+l+'</label><input id="'+id+'"'+(t?' type="'+t+'"':"")+' placeholder="'+ph+'" autocomplete="off">'};
  return'<div class="card" style="margin-top:16px"><h3>Area contacts for garbage reports</h3><p class="muted small" style="margin-top:0">Add the sanitation contractor, corporator and GHMC official for each ward or area. When someone reports garbage at a place that matches your match words, these contacts are shown to them. Only add numbers that are officially published or that the person agreed to share.</p><form id="ctf"><input type="hidden" id="ctid">'
    +f("cta","Area name","Ward 102 Rahmath Nagar")+f("ctk","Match words (comma separated)","ward 102, rahmath nagar")
    +f("ctcn","Sanitation contractor name","Name")+f("ctcp","Sanitation contractor number","Phone","tel")
    +f("ctpn","Local corporator name","Name")+f("ctpp","Local corporator number","Phone","tel")
    +f("cthn","GHMC head official name (optional)","Name")+f("cthp","GHMC head official number (optional)","Phone","tel")
    +'<div class="err" id="cterr" role="alert"></div><button class="btn p w" style="margin-top:14px">Save area contacts</button></form><div style="margin-top:16px">'
    +table(["Area","Match words","Sanitation contractor","Corporator","GHMC head",""],cs.map(function(e){return"<tr><td>"+esc(e.area)+"</td><td>"+esc((e.keys||[]).join(", "))+"</td><td>"+pers(e.contractor)+"</td><td>"+pers(e.corporator)+"</td><td>"+pers(e.head)+'</td><td><button class="btn sm" data-act="editct" data-id="'+e.id+'">Edit</button> <button class="btn sm" data-act="rmct" data-id="'+e.id+'">Remove</button></td></tr>'}))+"</div></div>";
}
document.addEventListener("submit",function(e){
  if(e.target.id!=="ctf")return;e.preventDefault();
  var g=function(id){return $("#"+id).value.trim()},er=$("#cterr"),ph=/^\+?\d[\d\s-]{4,14}$/;
  var area=g("cta"),keys=g("ctk").split(",").map(function(x){return x.trim().toLowerCase()}).filter(Boolean);
  var c={name:g("ctcn"),phone:g("ctcp")},o={name:g("ctpn"),phone:g("ctpp")},h={name:g("cthn"),phone:g("cthp")};
  if(!area||!keys.length){er.textContent="Enter the area name and at least one match word, such as a ward number or an area name.";return}
  if(!hasC(c)&&!hasC(o)&&!hasC(h)){er.textContent="Add at least one name or number.";return}
  if([c,o,h].some(function(x){return x.phone&&!ph.test(x.phone)})){er.textContent="Enter phone numbers with digits only. A landline can include the STD code.";return}
  db.contacts=db.contacts||[];
  var id=g("ctid"),ex=id?db.contacts.find(function(x){return x.id===id}):null,rec={id:id||nid(),area:area,keys:keys,contractor:c,corporator:o,head:h};
  if(ex)Object.assign(ex,rec);else db.contacts.unshift(rec);
  save();route();toast("Area contacts saved");
});
var PUUPD=null;
document.addEventListener("place-picked",function(){if(PUUPD)PUUPD()});
function pickupInit(){
  var f=$("#pf");if(!f)return;
  var val=function(n){return f.querySelector("input[name="+n+"]:checked").value},num=function(id){return parseFloat($(id).value)};
  function upd(){
    var w=$("#waste").value,k=val("dk"),la=num("#addr-lat"),lo=num("#addr-lon"),c=fareCalc(la,lo,num("#drop-lat"),num("#drop-lon"));
    $("#wwarn").textContent=w==="Medical waste"?"Pack medicines and needles in a sealed container. The rider may decline items that are unsafe to carry.":"";
    $("#dlwrap").hidden=!(k==="Recycling centre"&&(db.points||[]).length);
    $("#fare").textContent=!c?"Choose the pickup and drop-off addresses to see the fare.":(c.far?"The drop-off is about "+c.km.toFixed(1)+" km away. Pickups work up to "+FARE.tiers[FARE.tiers.length-1][0]+" km, so choose a closer place.":"Fare: ₹"+c.fare+" for about "+c.km.toFixed(1)+" km (₹30 up to 5 km, ₹50 for 5 to 8 km). Pay the rider by "+val("pay").toLowerCase()+" when the rider arrives, before the pickup.");
    $("#dfind").href=gmUrl(k,w,la,lo);
  }
  PUUPD=upd;
  f.addEventListener("change",function(e){
    if(e.target.id==="dlist"){var p=(db.points||[]).find(function(x){return x.id===e.target.value});if(p){$("#drop").value=p.name+(p.addr?", "+p.addr:"");$("#drop-lat").value=p.lat;$("#drop-lon").value=p.lon}}
    upd();
  });
  f.addEventListener("input",function(){setTimeout(upd,0)});
  upd();
}
function dash(u){
  var fn={household:resDash,organisation:resDash,collector:colDash,city:cityDash,admin:adminDash}[u.role];
  $("#app").innerHTML='<section class="dash"><div class="c"><span class="tag">'+ROLES[u.role].label+"</span><h1 style=\"margin-top:10px\">Hello, "+esc(u.name.split(" ")[0])+'</h1><p class="muted">Signed in as '+esc(u.user)+"</p>"+fn(u)+"</div></section>";
  var pf=$("#pf");if(pf)pf.addEventListener("submit",function(e){e.preventDefault();addPickup(u)});
  var ag=$("#agree");if(ag){var go=pf.querySelector("button:not([type=button])");go.disabled=!ag.checked;ag.addEventListener("change",function(){go.disabled=!ag.checked;$("#perr").textContent=""})}
  if(u.role==="admin")helpSection(u);
  pickupInit();var rf=$("#rf");if(rf)rf.addEventListener("submit",function(e){e.preventDefault();addReport(u)});
}
function resDash(u){
  var mp=db.pickups.filter(function(p){return p.cust===u.id}),mr=db.reports.filter(function(r){return r.cust===u.id}),cur=mp.filter(function(p){return !isDone(p)})[0];
  var ph=u.phone||(/^\d{10}$/.test(u.user)?u.user:""),opt=function(w){return"<option>"+w+"</option>"};
  return'<div class="stats">'+stat(mp.length,"Pickups requested")+stat(mp.filter(function(p){return p.status==="Completed"}).length,"Pickups completed")+stat(mr.length,"Reports sent")+"</div>"+(cur?activeCard(cur):"")
  +'<div class="two"><div class="card"><h3>Request a pickup</h3><p class="small muted" style="margin-top:0">A nearby rider collects your waste and takes it to the dumping yard or recycling centre you choose.</p><form id="pf" novalidate>'
  +'<label for="waste">Waste type</label><select id="waste">'+WASTE.map(opt).join("")+'</select><p id="wwarn" class="small muted" style="margin:6px 0 0"></p>'
  +'<label for="load">How much waste?</label><select id="load">'+LOADS.map(opt).join("")+"</select>"
  +'<label for="wphoto">Photo of the waste (optional)</label><input id="wphoto" type="file" accept="image/*"><p class="small muted" style="margin:6px 0 0">A photo helps the rider see how much waste there is.</p>'
  +'<label for="cname">Your name</label><input id="cname" autocomplete="name" placeholder="Name the rider can ask for" value="'+esc(u.name)+'">'
  +'<label for="phone">Mobile number</label><input id="phone" type="tel" inputmode="numeric" maxlength="10" autocomplete="tel" placeholder="10-digit mobile number" value="'+esc(ph)+'">'
  +placeField("addr","Pickup address","Search address")
  +"<label>Drop the waste at</label><div>"+DROPS.map(function(d,i){return'<label class="cb"><input type="radio" name="dk" value="'+d+'"'+(i?"":" checked")+">"+d+"</label>"}).join("")+"</div>"
  +'<div id="dlwrap" hidden><label for="dlist">Places listed on Binly</label><select id="dlist"><option value="">Choose a place…</option>'+(db.points||[]).map(function(p){return'<option value="'+p.id+'">'+esc(p.name)+"</option>"}).join("")+"</select></div>"
  +placeField("drop","Drop-off address","Search dumping yard or recycling centre")
  +'<p class="small" style="margin:10px 0 0;padding:10px 12px;border-left:4px solid var(--amber);font-weight:600;background:var(--tint);border-radius:8px">Caution: select the waste drop-off location as the exact dumping yard or recycling centre only. Otherwise you will have to pay extra money, and in some sensitive cases you may have to face consequences.</p>'
  +'<p class="small" style="margin:8px 0 0;padding:10px 12px;border-left:4px solid var(--brand);background:var(--tint);border-radius:8px">Please try to sort your waste and always select a recycling centre, so that the rider can get the value of your waste as a tip 🙂</p>'
  +'<label class="small" style="display:flex;gap:10px;align-items:flex-start;margin:12px 0 0;font-weight:600"><input type="checkbox" id="agree" style="width:18px;height:18px;flex:none;margin:2px 0 0;padding:0"><span>I have read the caution and the note above, and I agree.</span></label>'
  +'<p class="small" style="margin:8px 0 0"><a id="dfind" target="_blank" rel="noopener" href="#">Find nearby on Google Maps</a></p>'
  +'<label>Payment</label><div><label class="cb"><input type="radio" name="pay" value="Cash" checked>Cash to the rider</label><label class="cb"><input type="radio" name="pay" value="UPI">UPI to the rider</label></div>'
  +'<p class="note fare" id="fare"></p><div class="err" id="perr" role="alert"></div><button class="btn p w">Request a rider</button></form></div>'
  +'<div class="card"><h3>Report roadside garbage</h3><form id="rf"><label for="photo">Photo</label><input id="photo" type="file" accept="image/*" required>'+placeField("loc","Location","Street, landmark or area")+'<div id="rc" aria-live="polite"></div>'+'<label for="note">Details (optional)</label><textarea id="note"></textarea><button class="btn p w" style="margin-top:14px">Send to city team</button></form></div></div>'
  +'<div class="card mb"><h3>My pickups</h3>'+table(["Requested","Waste","Route","Fare","Rider","Status",""],mp.map(function(p){return"<tr><td>"+esc(pdate(p))+"</td><td>"+wasteCell(p)+(p.orderNo?'<br><span class="muted small">Order '+esc(p.orderNo)+(!isDone(p)&&p.status!=="Picked up"?" · OTP "+esc(p.otp):"")+"</span>":"")+"</td><td>"+routeText(p)+"</td><td>"+rupee(tot(p))+(p.pay?'<br><span class="muted small">'+esc(p.pay)+(p.paid?" · paid":"")+"</span>":"")+"</td><td>"+esc(uname(p.col))+'</td><td class="st '+stClass(p.status)+'">'+p.status+"</td><td>"+(p.status==="Requested"?'<button class="btn sm" data-act="cancel" data-id="'+p.id+'">Cancel</button>':"")+"</td></tr>"}))+"</div>"
  +'<div class="card mb"><h3>My reports</h3>'+table(["Photo","Location","Status"],mr.map(function(r){return'<tr><td><img class="thumb" alt="Reported garbage" src="'+r.photo+'"></td><td>'+esc(r.loc)+mapLink(r)+ctMini(r.ct)+'</td><td class="st '+stc(r.status)+'">'+r.status+"</td></tr>"}))+"</div>";
}
function kv(k,v){return'<div><span class="muted small">'+k+"</span><b>"+v+"</b></div>"}
function colDash(u){
  var on=u.online!==false,mine=db.pickups.filter(function(p){return p.col===u.id}),act=mine.filter(function(p){return !isDone(p)}),hist=mine.filter(isDone);
  var open=on&&!act.length?db.pickups.filter(function(p){return p.status==="Requested"&&!p.col}):[];
  var done=mine.filter(function(p){return p.status==="Completed"}),earn=done.reduce(function(s,p){return s+tot(p)},0);
  var jobs=act.map(function(p){
    var c=db.users.find(function(x){return x.id===p.cust}),cp=p.phone||contact(c),dr=p.drop||{},st=p.status;
    var fare=kv("Trip fare",'<span style="font-size:1.2rem">'+rupee(tot(p))+"</span>"+(p.addon?'<span class="muted small"> (₹'+p.fare+" + ₹"+p.addon+" add-on)</span>":"")+'<br><span class="muted small">'+(p.paid?"Fare collected":"Collect by "+esc((p.pay||"Cash").toLowerCase())+" before pickup")+"</span>");
    var body="",btns="";
    if(st==="Assigned"){
      body=kv("Customer name",esc(p.cname||(c?c.name:"")))+kv("Pickup address",esc(p.addr))+kv("Waste type",esc(p.waste)+(p.load?" · "+esc(p.load):""))+fare;
      btns=navBtn(p.lat,p.lon,"Navigate to pickup")+' <button class="btn p" data-act="reached" data-id="'+p.id+'">I’ve reached the pickup location</button> <button class="btn sm" data-act="release" data-id="'+p.id+'">Release job</button>'
        +'<p class="muted small" style="margin:10px 0 0">The customer’s mobile number and messaging unlock when you reach the pickup location.</p>';
    }else if(st==="Reached"){
      body=kv("Customer name",esc(p.cname||(c?c.name:"")))+kv("Mobile number",cp?'<a href="tel:+91'+esc(tenDigits(cp))+'">'+esc(cp)+"</a>":"—")+kv("Pickup address",esc(p.addr))+kv("Waste type",esc(p.waste)+(p.load?" · "+esc(p.load):""))+fare;
      if(p.paid){
        btns=contactBtns(cp)+'<div style="flex-basis:100%"><label for="otp-'+p.id+'" class="small"><b>Enter the customer’s OTP</b></label><div class="row"><input id="otp-'+p.id+'" type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="4-digit OTP" style="width:140px"> <button class="btn p" data-act="picked" data-id="'+p.id+'">Verify OTP and pick up the waste</button></div></div>'
          +'<p class="small" style="margin:10px 0 0;font-weight:600">✓ Trip fare collected</p><p class="muted small" style="margin:4px 0 0">Ask the customer for the OTP shown in their app (Order '+esc(p.orderNo||"")+'). The drop-off location and route appear only after the correct OTP is entered.</p>';
      }else{
        btns=contactBtns(cp)+' <button class="btn p" data-act="collect" data-id="'+p.id+'">I’ve collected the trip fare from the customer</button>'
          +'<p class="muted small" style="margin:10px 0 0">Collect the trip fare from the customer first. You can mark the waste as picked up only after that.</p>';
      }
    }else{
      body=kv("Customer name",esc(p.cname||(c?c.name:"")))+kv("Mobile number",cp?'<a href="tel:+91'+esc(tenDigits(cp))+'">'+esc(cp)+"</a>":"—")+kv("Drop-off location",esc(dr.name||"—")+'<br><span class="muted small">'+esc(p.dropKind||"")+"</span>")+fare;
      btns=navBtn(dr.lat,dr.lon,"Navigate to drop-off")+" "+contactBtns(cp)+' <button class="btn p" data-act="done" data-id="'+p.id+'">Dropped off, trip complete</button>';
    }
    return'<div class="card mb"><h3>Your current job</h3>'+track(p)+'<div class="kv">'+body+"</div>"+(p.photo?'<p style="margin:12px 0 0">'+photoImg(p,1)+"</p>":"")
      +'<div style="display:flex;margin-top:14px;gap:8px;flex-wrap:wrap;align-items:center">'+btns+"</div></div>";
  }).join("");
  var reqs=on?(act.length?'<p class="muted">Finish your current job to see new requests.</p>':table(["Requested","Waste","Route","Distance","Fare",""],open.map(function(p){return"<tr><td>"+esc(pdate(p))+"</td><td>"+esc(p.waste)+(p.load?'<br><span class="muted small">'+esc(p.load)+"</span>":"")+(p.photo?photoImg(p):"")+"</td><td>"+routeText(p)+"</td><td>"+(p.km?p.km.toFixed(1)+" km":"—")+"</td><td><b>"+rupee(tot(p))+'</b></td><td><button class="btn sm p" data-act="accept" data-id="'+p.id+'">Accept</button></td></tr>'}))):'<p class="muted">Go online to see new requests.</p>';
  return'<div class="stats">'+stat(act.length,"Active job")+stat(done.length,"Completed")+stat(rupee(earn),"Earnings")+'</div><p class="muted small" style="margin:0 0 10px">'+esc(u.vehicle||"Vehicle")+(u.vehicleNo?" · "+esc(u.vehicleNo):"")+(contact(u)?" · "+esc(contact(u)):"")+'</p><p><button class="btn sm'+(on?" p":"")+'" data-act="online">'+(on?"You are online. Tap to go offline":"You are offline. Tap to go online")+"</button></p>"+jobs
   +'<div class="card mb"><h3>New requests</h3><p class="muted small" style="margin-top:0">Accept a request to see the customer’s name and pickup address. The mobile number unlocks when you reach them.</p>'+reqs+'</div><div class="card"><h3>My past jobs</h3>'+table(["Date","Customer","Waste","Route","Fare","Status"],hist.map(function(p){return"<tr><td>"+esc(pdate(p))+"</td><td>"+esc(uname(p.cust))+"</td><td>"+wasteCell(p)+"</td><td>"+routeText(p)+"</td><td>"+rupee(tot(p))+'</td><td class="st '+stClass(p.status)+'">'+p.status+"</td></tr>"}))+"</div>";
}
function repTable(canEdit){
  var RS=["Reported","In progress","Cleared"];
  return table(["Photo","Location","Reported by","Status"],db.reports.map(function(r){return'<tr><td><img class="thumb" alt="Reported garbage" src="'+r.photo+'"></td><td>'+esc(r.loc)+mapLink(r)+ctMini(r.ct)+(r.note?'<br><span class="muted small">'+esc(r.note)+"</span>":"")+"</td><td>"+esc(uname(r.cust))+"</td><td>"+(canEdit?'<select data-act="rstatus" data-id="'+r.id+'" aria-label="Report status">'+RS.map(function(s){return"<option"+(s===r.status?" selected":"")+">"+s+"</option>"}).join("")+"</select>":'<span class="st '+stc(r.status)+'">'+r.status+"</span>")+"</td></tr>"}));
}
function cityDash(){
  return'<div class="stats">'+stat(db.reports.filter(function(r){return r.status==="Reported"}).length,"New reports")+stat(db.reports.filter(function(r){return r.status==="In progress"}).length,"In progress")+stat(db.reports.filter(function(r){return r.status==="Cleared"}).length,"Cleared")+stat(db.pickups.length,"Pickups in the area")+'</div><div class="card"><h3>Garbage reports</h3>'+repTable(1)+"</div>"+ptCard()+ctDirCard();
}
function adminDash(u){
  var cols=db.users.filter(function(x){return x.role==="collector"});
  var opt=function(s){return'<option value="">Unassigned</option>'+cols.map(function(c){return'<option value="'+c.id+'"'+(c.id===s?" selected":"")+">"+esc(c.name)+"</option>"}).join("")};
  return'<div class="stats">'+stat(db.users.filter(function(x){return x.role==="household"||x.role==="organisation"}).length,"Households and organisations")+stat(cols.length,"Riders")+stat(db.pickups.filter(function(p){return !isDone(p)}).length,"Open pickups")+stat(db.reports.filter(function(r){return r.status!=="Cleared"}).length,"Open reports")+'</div><div class="two"><div class="card"><h3>Create a collector or city team account</h3><form id="af"><label for="arole">Role</label><select id="arole"><option value="collector">Rider</option><option value="city">City team</option></select><label for="auser">Mobile number, username or email</label><input id="auser" required autocapitalize="none"><label for="apw">Temporary password</label><input id="apw" type="text" minlength="6" required><div class="err" id="aerr" role="alert"></div><button class="btn p w">Create account</button></form></div><div class="card"><h3>Accounts</h3>'+table(["Login","Email","Role",""],db.users.map(function(x){return"<tr><td>"+esc(x.user)+"</td><td>"+esc(x.email||"—")+"</td><td>"+ROLES[x.role].label+"</td><td>"+(x.id===u.id?"":x.phone&&x.email?'<span class="small muted">Remove under Registered accounts</span>':'<button class="btn sm" data-act="rm" data-id="'+x.id+'">Remove</button>')+"</td></tr>"}))+'</div></div><div class="card mb"><h3>Registered accounts</h3><p class="small muted" style="margin-top:0">Everyone who registered on any device. Enter the admin key set on the server.</p><form id="kf" class="row"><input id="akey" type="password" autocomplete="off" aria-label="Admin key" style="max-width:260px" value="'+esc(ADMINKEY)+'"><button class="btn p">Show accounts</button></form><p class="err" id="kerr" role="alert"></p><div id="klist"></div></div><div class="card mb"><h3>Pickups</h3>'+table(["Requested","Customer","Waste","Route","Fare","Status","Rider"],db.pickups.map(function(p){return"<tr><td>"+esc(pdate(p))+"</td><td>"+esc(uname(p.cust))+(p.phone?'<br><span class="muted small">'+esc(p.phone)+"</span>":"")+"</td><td>"+wasteCell(p)+"</td><td>"+routeText(p)+"</td><td>"+rupee(tot(p))+'</td><td class="st '+stClass(p.status)+'">'+p.status+'</td><td><select data-act="assign" data-id="'+p.id+'" aria-label="Assign rider">'+opt(p.col)+"</select></td></tr>"}))+'</div><div class="card"><h3>Garbage reports</h3>'+repTable(1)+"</div>"+ptCard()+ctDirCard();
}
async function addPickup(u){
  if(!$("#agree").checked){$("#perr").textContent="Please tick the box to accept the caution and note before requesting a pickup.";return}
  var er=$("#perr"),f=$("#pf"),phone=$("#phone").value.replace(/\D/g,"").replace(/^91(?=\d{10}$)/,""),n=function(id){return parseFloat($(id).value)};
  var la=n("#addr-lat"),lo=n("#addr-lon"),dl=n("#drop-lat"),dn=n("#drop-lon");
  if(!$("#cname").value.trim()){er.textContent="Enter your name so the rider knows who to ask for.";return}
  if(!/^[6-9]\d{9}$/.test(phone)){er.textContent="Enter a valid 10-digit mobile number.";return}
  if(!$("#addr").value.trim()||isNaN(la)||isNaN(lo)){er.textContent="Choose the pickup address from the suggestions, the map or your current location, so the rider can find you.";return}
  if(!$("#drop").value.trim()||isNaN(dl)||isNaN(dn)){er.textContent="Choose the drop-off address from the suggestions or the map.";return}
  var c=fareCalc(la,lo,dl,dn);
  if(c.far){er.textContent="The drop-off is too far. Pickups work up to "+FARE.tiers[FARE.tiers.length-1][0]+" km. Choose a closer place.";return}
  er.textContent="";u.phone=phone;
  var photo="",wf=$("#wphoto").files&&$("#wphoto").files[0];
  if(wf){try{photo=await shrink(wf)}catch(x){er.textContent="That photo couldn’t be read. Try another photo or send the request without one.";return}}
  db.pickups.unshift({id:nid(),cust:u.id,cname:$("#cname").value.trim(),waste:$("#waste").value,load:$("#load").value,phone:phone,addr:$("#addr").value.trim(),lat:la,lon:lo,dropKind:f.querySelector("input[name=dk]:checked").value,drop:{name:$("#drop").value.trim(),lat:dl,lon:dn},km:c.km,fare:c.fare,addon:0,photo:photo,pay:f.querySelector("input[name=pay]:checked").value,paid:false,status:"Requested",col:"",ts:Date.now(),otp:String(1000+Math.floor(Math.random()*9000)),orderNo:"BN"+String(Math.floor(10000+Math.random()*90000))});
  save();dash(u);toast("Looking for a rider near you");
}
function shrink(f){return new Promise(function(res,rej){var r=new FileReader();r.onerror=rej;r.onload=function(){var im=new Image();im.onerror=rej;im.onload=function(){var s=Math.min(1,640/im.width),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.6))};im.src=r.result};r.readAsDataURL(f)})}
async function addReport(u){
  var f=$("#photo").files[0];if(!f)return;var p;
  try{p=await shrink(f)}catch(e){toast("That image couldn’t be read. Try another photo.");return}
  var lt=$("#loc").value.trim(),ca=parseFloat($("#loc-lat").value),co=parseFloat($("#loc-lon").value),ct=ctSnap(ctFind(lt+" "+(isNaN(ca)||isNaN(co)?"":WARD[wkey(ca,co)]||"")));
  db.reports.unshift({id:nid(),cust:u.id,ct:ct,photo:p,loc:$("#loc").value.trim(),lat:$("#loc-lat").value,lon:$("#loc-lon").value,note:$("#note").value.trim(),status:"Reported"});save();dash(u);toast("Report sent");
}
document.addEventListener("submit",async function(e){
  if(e.target.id!=="af")return;e.preventDefault();
  var user=$("#auser").value.trim().toLowerCase(),pw=$("#apw").value,name=user,er=$("#aerr");
  if(user.length<3||/\s/.test(user)||pw.length<6){er.textContent="Enter a login (no spaces) and a password of 6+ characters.";return}
  if(byPhone(user)||byEmail(user)){er.textContent="That username is taken.";return}
  db.users.push({id:nid(),role:$("#arole").value,name:name,user:user,pw:await hash(pw)});save();route();toast("Account created");
});
var armed="";
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-act]");if(!b||b.tagName==="SELECT")return;var a=b.dataset.act,id=b.dataset.id;
  if(a==="forgot"){e.preventDefault();toast("For now, ask a Binly administrator to reset your password");return}
  if(a==="logout"){db.session=null;save();location.href="index.html";return}
  if(a==="accept"){var p1=pk(id),u1=me();if(p1&&u1&&p1.status==="Requested"&&!p1.col&&!db.pickups.some(function(x){return x.col===u1.id&&!isDone(x)})){p1.col=u1.id;p1.status="Assigned";save();route();toast("Request accepted")}else{route();toast("This request is no longer available")}}
  if(a==="addon"){var p6=pk(id),amt=b.dataset.amt==="custom"?parseInt(($("#addon-amt")||{}).value,10):parseInt(b.dataset.amt,10);
    if(p6&&p6.status==="Requested"){
      if(!(amt>0)){toast("Enter an amount in rupees")}
      else if((p6.addon||0)+amt>FARE.maxAddon){toast("Add-ons can be up to ₹"+FARE.maxAddon+" in total")}
      else{p6.addon=(p6.addon||0)+amt;save();route();toast("₹"+amt+" added. Riders now see ₹"+tot(p6))}
    }}
  if(a==="reached"){var p7=pk(id);if(p7&&p7.status==="Assigned"){p7.status="Reached";p7.reachedAt=Date.now();save();route();toast("Marked as reached")}}
  if(a==="collect"){var p8=pk(id);if(p8&&p8.status==="Reached"&&!p8.paid){p8.paid=true;p8.paidAt=Date.now();save();route();toast("Trip fare recorded as collected")}}
  if(a==="picked"){var p2=pk(id);if(p2&&p2.status==="Reached"&&!p2.paid){toast("Collect the trip fare from the customer first")}else if(p2&&p2.status==="Reached"){ensureOtp(p2);var inp=document.getElementById("otp-"+id),code=inp?inp.value.trim():"";if(!code){toast("Enter the customer’s OTP")}else if(code!==String(p2.otp)){toast("Wrong OTP. Ask the customer to check their app");if(inp){inp.value="";inp.focus()}}else{p2.status="Picked up";p2.otpOk=Date.now();save();route();toast("OTP verified. Drop-off unlocked")}}}
  if(a==="done"){var p3=pk(id);if(p3){p3.status="Completed";p3.paid=true;p3.doneAt=Date.now();save();route();toast("Trip completed")}}
  if(a==="release"){var p4=pk(id);if(p4){p4.col="";p4.status="Requested";save();route();toast("Job released")}}
  if(a==="cancel"){var p5=pk(id);if(p5&&!isDone(p5)){p5.status="Cancelled";save();route();toast("Request cancelled")}}
  if(a==="online"){var u2=me();if(u2){u2.online=u2.online===false;save();route()}}
  if(a==="rm"){var m=me();if(!m||m.role!=="admin"||id===m.id)return;
    if(armed!==id){armed=id;b.textContent="Click again to confirm";setTimeout(function(){if(armed===id){armed="";b.textContent="Remove"}},4000);return}
    armed="";removeAccount(id);save();route();toast("Account removed")}
  if(a==="rmct"){db.contacts=(db.contacts||[]).filter(function(x){return x.id!==id});save();route();toast("Area contacts removed")}
  if(a==="editct"){var e0=(db.contacts||[]).find(function(x){return x.id===id});if(e0){$("#ctid").value=e0.id;$("#cta").value=e0.area;$("#ctk").value=(e0.keys||[]).join(", ");$("#ctcn").value=(e0.contractor||{}).name||"";$("#ctcp").value=(e0.contractor||{}).phone||"";$("#ctpn").value=(e0.corporator||{}).name||"";$("#ctpp").value=(e0.corporator||{}).phone||"";$("#cthn").value=(e0.head||{}).name||"";$("#cthp").value=(e0.head||{}).phone||"";$("#cta").scrollIntoView({behavior:"smooth",block:"center"});$("#cta").focus()}}
  if(a==="rmpt"){db.points=(db.points||[]).filter(function(x){return x.id!==id});save();route();toast("Recycling point removed")}
});
document.addEventListener("change",function(e){
  var s=e.target;if(s.tagName!=="SELECT"||!s.dataset.act)return;
  if(s.dataset.act==="assign"){var p=db.pickups.find(function(x){return x.id===s.dataset.id});p.col=s.value;if(p.status==="Requested"||p.status==="Assigned")p.status=s.value?"Assigned":"Requested";save();route();toast("Pickup updated")}
  if(s.dataset.act==="rstatus"){db.reports.find(function(x){return x.id===s.dataset.id}).status=s.value;save();route();toast("Report updated")}
});
function route(){var u=me();if(u)dash(u)}
/* Only the administrator removes accounts. Their pickups, reports and messages go too; a removed rider's open jobs go back to the queue. */
function removeAccount(id){
  var not=function(k){return function(x){return x[k]!==id}};
  db.users=db.users.filter(not("id"));db.pickups=db.pickups.filter(not("cust"));db.reports=db.reports.filter(not("cust"));db.feedback=(db.feedback||[]).filter(not("uid"));
  db.pickups.forEach(function(p){if(p.col===id&&!isDone(p)){p.col="";p.status="Requested"}});
}
function guardDash(allow){
  start(function(){
    var u=me();
    if(!u){location.href="login.html";return}
    if(allow.indexOf(u.role)<0){location.href=DASH[u.role];return}
    dash(u);
  });
}
function mapLink(o){return o.lat&&o.lon?' <a class="small" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat='+encodeURIComponent(o.lat)+'&mlon='+encodeURIComponent(o.lon)+'#map=17/'+encodeURIComponent(o.lat)+'/'+encodeURIComponent(o.lon)+'">View on map</a>':""}
var PTY=[["ewaste","E-waste"],["scrap","Scrap and metal"],["compost","Compost and garden waste"],["dry","Dry waste"]];
function ptCard(){
  var pts=db.points||[];
  return'<div class="card" style="margin-top:16px"><h3>Recycling points</h3><form id="ptf"><label for="ptn">Name</label><input id="ptn" required>'+placeField("pt","Address","Search address")+'<label for="ptp">Phone (optional)</label><input id="ptp" type="tel"><label for="pth">Opening hours (optional)</label><input id="pth" placeholder="Mon–Sat 9am–6pm"><label>What they accept</label><div>'+PTY.map(function(t){return'<label class="cb"><input type="checkbox" name="pty" value="'+t[0]+'">'+t[1]+"</label>"}).join("")+'</div><div class="err" id="pterr" role="alert"></div><button class="btn p w">Add recycling point</button></form><div style="margin-top:16px">'+table(["Name","Address","Accepts",""],pts.map(function(p){return"<tr><td>"+esc(p.name)+"</td><td>"+esc(p.addr)+mapLink(p)+"</td><td>"+p.types.map(function(t){return'<span class="tag">'+(PTY.filter(function(x){return x[0]===t})[0]||[0,t])[1]+"</span> "}).join("")+'</td><td><button class="btn sm" data-act="rmpt" data-id="'+p.id+'">Remove</button></td></tr>'}))+"</div></div>";
}
document.addEventListener("submit",function(e){
  if(e.target.id!=="ptf")return;e.preventDefault();
  var n=$("#ptn").value.trim(),a=$("#pt").value.trim(),la=parseFloat($("#pt-lat").value),lo=parseFloat($("#pt-lon").value),er=$("#pterr");
  var ty=Array.prototype.map.call(document.querySelectorAll("input[name=pty]:checked"),function(x){return x.value});
  if(!n||!a||!ty.length){er.textContent="Enter a name and address and choose at least one type.";return}
  if(isNaN(la)||isNaN(lo)){er.textContent="Choose the address from the suggestions or the map so people can find it.";return}
  db.points=db.points||[];db.points.unshift({id:nid(),name:n,addr:a,lat:la,lon:lo,phone:$("#ptp").value.trim(),hours:$("#pth").value.trim(),types:ty});
  save();route();toast("Recycling point added");
});

/* Feedback and help (saved in this browser; the administrator sees it on the dashboard). */
var FAQ={
  user:[["I did not get the login OTP.","Check your spam folder and the email you registered with, then tap Resend OTP."],["I cannot request a pickup.","Fill in both addresses and tick the box under the caution and note."],["Something is wrong with my pickup or payment.","Send us a message below with the date and what happened."]],
  rider:[["I did not get the login OTP.","Check your spam folder and the email you registered with, then tap Resend OTP."],["There is a problem with a pickup, customer or payment.","Send us a message below with the date and what happened."]]
};
function helpSection(u){
  var box=$("#hbox")||$("#app .dash .c");if(!box)return;
  var list=db.feedback||[],d=document.createElement("div");d.className="card";d.id="help";d.style.marginTop="18px";
  if(u&&u.role==="admin"){
    d.innerHTML="<h3>Feedback and help requests</h3>"+(list.length?list.slice().reverse().map(function(x){return'<p><b>'+esc(x.name)+"</b> · "+esc(x.role)+" · "+esc(x.phone||"")+" · "+esc(x.type)+'<br><span class="muted">'+esc(x.text)+'</span><br><span class="small muted">'+new Date(x.at).toLocaleString()+"</span></p>"}).join(""):'<p class="muted">No messages yet.</p>');
    box.appendChild(d);return;
  }
  var rider=!!u&&u.role==="collector",mine=u?list.filter(function(x){return x.uid===u.id}):[];
  d.innerHTML='<h3>Feedback and help</h3>'+FAQ[rider?"rider":"user"].map(function(q){return"<details><summary>"+q[0]+'</summary><p class="small muted">'+q[1]+"</p></details>"}).join("")
    +'<form id="hf" novalidate'+(u?"":" hidden")+'><label for="htype">Type</label><select id="htype"><option>Problem</option><option>Question</option><option>Feedback</option></select><label for="htext">Your message</label><textarea id="htext" rows="3" maxlength="500"></textarea><p class="err" id="herr" role="alert"></p><button class="btn p">Send</button></form>'
    +(u?"":'<p><a class="btn p" href="login.html">Log in to send a message</a></p>')+'<p class="small muted">You can also email <a class="l" href="mailto:anilkumary49424@gmail.com">anilkumary49424@gmail.com</a>.'+(mine.length?" Messages you have sent: "+mine.length+".":"")+"</p>";
  box.appendChild(d);
  $("#hf").addEventListener("submit",function(e){
    e.preventDefault();var t=$("#htext").value.trim();
    if(t.length<5){$("#herr").textContent="Please write a short message.";return}
    (db.feedback=db.feedback||[]).push({uid:u.id,name:u.name,phone:u.phone||"",role:rider?"Rider":"User",type:$("#htype").value,text:t,at:Date.now()});
    save();d.remove();helpSection(u);toast("Message sent. Thank you!");
  });
}

/* Help page translations */
Object.assign(TR,{"Help & feedback": ["సహాయం, అభిప్రాయం", "सहायता और सुझाव"], "Help and feedback": ["సహాయం మరియు అభిప్రాయం", "सहायता और सुझाव"], "Find answers or send us a message.": ["సమాధానాలు చూడండి లేదా మాకు సందేశం పంపండి.", "जवाब देखें या हमें संदेश भेजें।"], "Feedback and help": ["అభిప్రాయం మరియు సహాయం", "सुझाव और सहायता"], "I did not get the login OTP.": ["నాకు లాగిన్ OTP రాలేదు.", "मुझे लॉग इन OTP नहीं मिला।"], "Check your spam folder and the email you registered with, then tap Resend OTP.": ["మీ స్పామ్ ఫోల్డర్, నమోదు చేసిన ఈమెయిల్ చూసి, Resend OTP నొక్కండి.", "अपना स्पैम फ़ोल्डर और पंजीकृत ईमेल देखें, फिर Resend OTP दबाएँ।"], "I cannot request a pickup.": ["నేను పికప్ అభ్యర్థించలేకపోతున్నాను.", "मैं पिकअप का अनुरोध नहीं कर पा रहा हूँ।"], "Fill in both addresses and tick the box under the caution and note.": ["రెండు చిరునామాలు నింపి, హెచ్చరిక కింద ఉన్న బాక్స్ టిక్ చేయండి.", "दोनों पते भरें और चेतावनी के नीचे वाला बॉक्स टिक करें।"], "Something is wrong with my pickup or payment.": ["నా పికప్ లేదా చెల్లింపులో సమస్య ఉంది.", "मेरे पिकअप या भुगतान में कुछ गड़बड़ है।"], "There is a problem with a pickup, customer or payment.": ["పికప్, కస్టమర్ లేదా చెల్లింపులో సమస్య ఉంది.", "पिकअप, ग्राहक या भुगतान में समस्या है।"], "Send us a message below with the date and what happened.": ["తేదీ, ఏం జరిగిందో కింద మాకు సందేశం పంపండి.", "तारीख और क्या हुआ, नीचे संदेश में लिखकर भेजें।"], "Type": ["రకం", "प्रकार"], "Problem": ["సమస్య", "समस्या"], "Question": ["ప్రశ్న", "सवाल"], "Feedback": ["అభిప్రాయం", "सुझाव"], "Your message": ["మీ సందేశం", "आपका संदेश"], "Send": ["పంపండి", "भेजें"], "Log in to send a message": ["సందేశం పంపడానికి లాగిన్ అవ్వండి", "संदेश भेजने के लिए लॉग इन करें"], "You can also email": ["మీరు ఈమెయిల్ కూడా చేయవచ్చు", "आप ईमेल भी कर सकते हैं"]});

/* Accounts stored on the server. The admin key is kept only while this page is open. */
var ADMINKEY="";
async function showAccounts(){
  var r=await api("accounts/list",{key:ADMINKEY}),box=$("#klist");if(!box)return;
  $("#kerr").textContent=r.error||"";
  box.innerHTML=r.error?"":table(["Name","Mobile number","Email","Role",""],r.accounts.map(function(a){return"<tr><td>"+esc(a.name)+"</td><td>"+esc(a.phone)+"</td><td>"+esc(a.email)+"</td><td>"+ROLES[a.role].label+'</td><td><button class="btn sm" data-srv="'+esc(a.phone)+'">Remove</button></td></tr>'}));
}
document.addEventListener("submit",function(e){
  if(e.target.id!=="kf")return;e.preventDefault();ADMINKEY=$("#akey").value.trim();showAccounts();
});
document.addEventListener("click",async function(e){
  var b=e.target.closest("[data-srv]");if(!b)return;
  if(b.textContent!=="Click again to confirm"){b.textContent="Click again to confirm";setTimeout(function(){b.textContent="Remove"},4000);return}
  var phone=b.dataset.srv,r=await api("accounts/remove",{key:ADMINKEY,phone:phone});
  if(r.error){$("#kerr").textContent=r.error;return}
  var u=byPhone(phone);if(u&&u.role!=="admin"){removeAccount(u.id);save();route()}
  toast("Account removed");showAccounts();
});
