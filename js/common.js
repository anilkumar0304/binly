"use strict";
var KEY="binly-v1",db=null,n0=0;
var IC={camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',truck:'<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',pin:'<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',chart:'<path d="M3 3v18h18M8 17v-5M13 17V8M18 17v-9"/>',bldg:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01"/>',flag:'<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>'};
function ic(k){return'<div class="ic"><svg viewBox="0 0 24 24">'+IC[k]+'</svg></div>'}
var ROLES={household:{label:"Household",self:1},organisation:{label:"School or colony",self:1},collector:{label:"Rider"},city:{label:"City team"},admin:{label:"Administrator"}};
var WASTE=["Food waste","Plastic waste","Paper waste","Electronic waste","Medical waste","Mixed / unsorted waste"];
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nid(){return Date.now().toString(36)+(n0++)}
function hash(s){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")})}
function save(){try{localStorage.setItem(KEY,JSON.stringify(db,function(k,v){return k==="session"?undefined:v}))}catch(e){}try{if(db.session)sessionStorage.setItem("binly-sess",db.session);else sessionStorage.removeItem("binly-sess")}catch(e){}}
function me(){return db.users.find(function(u){return u.id===db.session})}
function uname(id){var u=db.users.find(function(x){return x.id===id});return u?u.name:"Unassigned"}
function toast(m){var t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2400)}
var DASH={household:"household.html",organisation:"household.html",collector:"rider.html",city:"city.html",admin:"admin.html"};
var PAGES=[["how-it-works.html","How it works"],["photo-sorting.html","Photo sorting"],["features.html","Features"],["recycling.html","Recycling points"],["contacts.html","Contacts"],["help.html","Help & feedback"],["who-its-for.html","Who it’s for"],["privacy.html","Privacy"]];
var LEAF='<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.5 6-7"/></svg>';
var ready=(async function(){
  var d=null;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  db=d||{users:[{id:"u0",role:"admin",name:"P.Anil Kumar",user:"admin",pw:await hash("admin123")}],pickups:[],reports:[],session:null};
  try{db.session=sessionStorage.getItem("binly-sess")||null}catch(e){db.session=null}
  if(!Array.isArray(db.users))db.users=[];
  db.users.forEach(function(u){if(u.role==="admin"&&u.name==="Binly Admin")u.name="P.Anil Kumar"}); /* rename the admin saved in older data */
  if(!db.users.some(function(u){return u.role==="admin"}))db.users.unshift({id:"u0",role:"admin",name:"P.Anil Kumar",user:"admin",pw:await hash("admin123")});
  save();
  window.addEventListener("storage",function(e){
    if(e.key!==KEY||!e.newValue||!window.route)return;
    var a=document.activeElement,t=a&&a.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")return;
    try{var nd=JSON.parse(e.newValue);nd.session=db.session;db=nd;route()}catch(x){}
  });
})();
function layout(){
  var u=me(),cur=location.pathname.split("/").pop()||"index.html";
  $("#hdr").innerHTML='<header><div class="c"><a class="brand" href="index.html"><span class="logo">'+LEAF+'</span>Binly</a><nav class="links">'+PAGES.map(function(p){return'<a href="'+p[0]+'"'+(p[0]===cur?' class="on"':"")+">"+p[1]+"</a>"}).join("")+'</nav><div class="right"><select class="lang" id="lang" aria-label="Language"><option>English</option><option>తెలుగు</option><option>हिन्दी</option></select><span class="right">'+(u?'<a class="btn" href="'+DASH[u.role]+'">Dashboard</a><button class="btn p" data-act="logout">Log out</button>':'<a class="btn" href="login.html">Log in</a><a class="btn p" href="register.html?role=household">Get started</a>')+"</span></div></div></header>";
  $("#ftr").innerHTML='<footer><div class="c"><span>Binly · Demo version.</span><span><a href="rider-login.html">Rider portal</a> · <a href="login.html?role=admin">Administrator log in</a></span></div></footer>';
  document.querySelectorAll("[data-ic]").forEach(function(el){el.outerHTML=ic(el.dataset.ic)});
}
var TR={
"How it works":["ఇది ఎలా పనిచేస్తుంది","यह कैसे काम करता है"],"Features":["ఫీచర్లు","सुविधाएँ"],"Recycling points":["రీసైక్లింగ్ కేంద్రాలు","रीसाइक्लिंग केंद्र"],"Who it’s for":["ఇది ఎవరి కోసం","यह किसके लिए है"],"Privacy":["గోప్యత","गोपनीयता"],
"Log in":["లాగిన్","लॉग इन"],"Get started":["ప్రారంభించండి","शुरू करें"],"Dashboard":["డాష్‌బోర్డ్","डैशबोर्ड"],"Log out":["లాగ్ అవుట్","लॉग आउट"],
"Binly · Demo version. Data stays in this browser.":["Binly · డెమో వెర్షన్. డేటా ఈ బ్రౌజర్‌లోనే ఉంటుంది.","Binly · डेमो संस्करण। डेटा इसी ब्राउज़र में रहता है।"],"Administrator log in":["అడ్మినిస్ట్రేటర్ లాగిన్","एडमिनिस्ट्रेटर लॉग इन"],
"Sort your waste the smart way.":["మీ వ్యర్థాలను స్మార్ట్‌గా వేరు చేయండి.","अपने कचरे को स्मार्ट तरीके से अलग करें।"],
"Book pickups for your home, school or colony, and send photos of roadside garbage straight to your city team.":["మీ ఇల్లు, పాఠశాల లేదా కాలనీ కోసం పికప్‌లు బుక్ చేయండి, రోడ్డుపై చెత్త ఫోటోలను నేరుగా సిటీ టీమ్‌కు పంపండి.","अपने घर, स्कूल या कॉलोनी के लिए पिकअप बुक करें और सड़क पर पड़े कचरे की तस्वीरें सीधे सिटी टीम को भेजें।"],
"Create a household account":["గృహ ఖాతా సృష్టించండి","घरेलू खाता बनाएँ"],"See how it works":["ఇది ఎలా పనిచేస్తుందో చూడండి","देखें यह कैसे काम करता है"],
"Three steps from a full bin to a clean street.":["నిండిన చెత్తబుట్ట నుండి శుభ్రమైన వీధి వరకు మూడు దశలు.","भरे डिब्बे से साफ़ सड़क तक तीन कदम।"],
"Sort at home":["ఇంట్లో వేరు చేయండి","घर पर अलग करें"],"Keep wet, dry and e-waste apart so more of it can be recycled or composted.":["తడి, పొడి, ఈ-వ్యర్థాలను వేర్వేరుగా ఉంచితే ఎక్కువ రీసైకిల్ లేదా కంపోస్ట్ అవుతుంది.","गीला, सूखा और ई-कचरा अलग रखें ताकि ज़्यादा रीसायकल या कंपोस्ट हो सके।"],
"Request a pickup":["పికప్ అభ్యర్థించండి","पिकअप का अनुरोध करें"],"Choose the waste type, date and address. A collector is assigned to it.":["వ్యర్థాల రకం, తేదీ, చిరునామా ఎంచుకోండి. కలెక్టర్‌ను కేటాయిస్తారు.","कचरे का प्रकार, तारीख और पता चुनें। एक कलेक्टर नियुक्त होगा।"],
"See it cleared":["శుభ్రపడటం చూడండి","सफ़ाई होते देखें"],"Track the status, and report garbage on the road so the city team can clear it.":["స్థితిని ట్రాక్ చేయండి, రోడ్డుపై చెత్తను రిపోర్ట్ చేయండి, సిటీ టీమ్ తొలగిస్తుంది.","स्थिति ट्रैक करें और सड़क पर कचरे की रिपोर्ट करें, सिटी टीम उसे साफ़ करेगी।"],
"Everything you need to sort smarter":["తెలివిగా వేరు చేయడానికి కావలసినవన్నీ","समझदारी से कचरा अलग करने के लिए सब कुछ"],
"Features are being added step by step. Those marked “Coming soon” are not live yet.":["ఫీచర్లు దశలవారీగా జోడిస్తున్నాం. “త్వరలో” అని ఉన్నవి ఇంకా అందుబాటులో లేవు.","सुविधाएँ चरणबद्ध तरीके से जुड़ रही हैं। “जल्द आ रहा है” वाली अभी उपलब्ध नहीं हैं।"],
"Photo sorting":["ఫోటోతో వేరు చేయడం","फ़ोटो से छँटाई"],"Point your camera at an item and see which bin it belongs in.":["వస్తువుపై కెమెరా చూపి అది ఏ బిన్‌కు చెందుతుందో చూడండి.","वस्तु पर कैमरा दिखाएँ और देखें वह किस डिब्बे में जाएगी।"],
"Report roadside garbage":["రోడ్డు పక్క చెత్తను రిపోర్ట్ చేయండి","सड़क किनारे कचरे की रिपोर्ट करें"],"Send a photo and location to your city team and follow its status.":["ఫోటో, స్థానాన్ని సిటీ టీమ్‌కు పంపి స్థితిని అనుసరించండి.","सिटी टीम को फ़ोटो और स्थान भेजें और स्थिति देखें।"],
"Pickup requests":["పికప్ అభ్యర్థనలు","पिकअप अनुरोध"],"Ask for a collection and let collectors see and update the request.":["కలెక్షన్ అడగండి, కలెక్టర్లు అభ్యర్థనను చూసి అప్‌డేట్ చేస్తారు.","कलेक्शन माँगें, कलेक्टर अनुरोध देखकर अपडेट करेंगे।"],
"Local contacts and drop-offs":["స్థానిక సంప్రదింపులు, డ్రాప్-ఆఫ్‌లు","स्थानीय संपर्क और ड्रॉप-ऑफ़"],"City helpline numbers and places to take e-waste, scrap and compost.":["నగర హెల్ప్‌లైన్ నంబర్లు, ఈ-వ్యర్థాలు, తుక్కు, కంపోస్ట్ ఇచ్చే చోట్లు.","शहर के हेल्पलाइन नंबर और ई-कचरा, कबाड़, कंपोस्ट देने की जगहें।"],
"English, Telugu and Hindi":["ఇంగ్లీష్, తెలుగు, హిందీ","अंग्रेज़ी, तेलुगु और हिंदी"],"Use Binly in the language you are most comfortable with.":["మీకు సౌకర్యమైన భాషలో Binly వాడండి.","अपनी सहज भाषा में Binly का उपयोग करें।"],
"Private by design":["డిజైన్ నుంచే ప్రైవేట్","डिज़ाइन से ही निजी"],"Your password is kept only as a hash. To close your account, ask the administrator.":["మీ పాస్‌వర్డ్ హాష్‌గా మాత్రమే నిల్వ అవుతుంది. ఖాతా మూసివేయడానికి నిర్వాహకుడిని అడగండి.", "आपका पासवर्ड केवल हैश के रूप में रखा जाता है। खाता बंद करने के लिए प्रशासक से कहें।"],
"Live":["లైవ్","उपलब्ध"],"Coming soon":["త్వరలో","जल्द आ रहा है"],
"Nearby drop-off places for e-waste, scrap and compost will be listed here.":["ఈ-వ్యర్థాలు, తుక్కు, కంపోస్ట్ కోసం సమీప డ్రాప్-ఆఫ్ చోట్లు ఇక్కడ చూపిస్తాం.","ई-कचरा, कबाड़ और कंपोस्ट के नज़दीकी ड्रॉप-ऑफ़ स्थान यहाँ दिखेंगे।"],
"One platform, four dashboards":["ఒకే ప్లాట్‌ఫారమ్, నాలుగు డాష్‌బోర్డ్‌లు","एक प्लेटफ़ॉर्म, चार डैशबोर्ड"],"Everyone sees the tools that matter for their role.":["ప్రతి ఒక్కరికి వారి పాత్రకు అవసరమైన సాధనాలు కనిపిస్తాయి.","हर किसी को उसकी भूमिका के ज़रूरी टूल दिखते हैं।"],
"Households":["గృహాలు","घर"],"Sort at home, request pickups and track your progress.":["ఇంట్లో వేరు చేయండి, పికప్‌లు అడగండి, పురోగతి చూడండి.","घर पर अलग करें, पिकअप माँगें, प्रगति देखें।"],
"Waste collectors":["వ్యర్థ సేకరణదారులు","कचरा संग्राहक"],"See assigned pickups and update their status.":["కేటాయించిన పికప్‌లు చూసి స్థితి అప్‌డేట్ చేయండి.","सौंपे गए पिकअप देखें और स्थिति अपडेट करें।"],
"Accounts are created by a Binly administrator.":["ఖాతాలను Binly అడ్మినిస్ట్రేటర్ సృష్టిస్తారు.","खाते Binly एडमिनिस्ट्रेटर बनाते हैं।"],
"City teams":["సిటీ టీమ్‌లు","सिटी टीम"],"Follow activity and reports across the area.":["ప్రాంతంలోని కార్యకలాపాలు, రిపోర్ట్‌లు చూడండి.","पूरे क्षेत्र की गतिविधि और रिपोर्ट देखें।"],
"Schools and colonies":["పాఠశాలలు, కాలనీలు","स्कूल और कॉलोनियाँ"],"Run waste sorting for a whole community.":["మొత్తం సమాజానికి వ్యర్థాల విభజన నిర్వహించండి.","पूरे समुदाय के लिए कचरा छँटाई चलाएँ।"],"Create an organisation account":["సంస్థ ఖాతా సృష్టించండి","संगठन खाता बनाएँ"],
"Binly stores a login (mobile number, username or email), a password (kept as a hash) and the pickups and reports you create. Only the administrator can remove an account. To close yours, send a request from Help & feedback.":["Binly మీ లాగిన్ (మొబైల్ నంబర్, యూజర్‌నేమ్ లేదా ఈమెయిల్), పాస్‌వర్డ్ (హాష్‌గా), మీరు సృష్టించిన పికప్‌లు, రిపోర్ట్‌లను నిల్వ చేస్తుంది. ఖాతాను నిర్వాహకుడు మాత్రమే తొలగించగలరు. మీ ఖాతా మూసివేయడానికి సహాయం, అభిప్రాయం పేజీ నుండి అభ్యర్థన పంపండి.", "Binly आपका लॉग इन (मोबाइल नंबर, यूज़रनेम या ईमेल), पासवर्ड (हैश के रूप में) और आपके बनाए पिकअप व रिपोर्ट रखता है। खाता केवल प्रशासक हटा सकता है। अपना खाता बंद करने के लिए सहायता और सुझाव पेज से अनुरोध भेजें।"],
"Ready to sort smarter?":["తెలివిగా వేరు చేయడానికి సిద్ధమా?","समझदारी से कचरा अलग करने को तैयार हैं?"],"Create a free account and book your first pickup.":["ఉచిత ఖాతా సృష్టించి మొదటి పికప్ బుక్ చేయండి.","मुफ़्त खाता बनाएँ और पहला पिकअप बुक करें।"],
"Log in to Binly":["Binlyకి లాగిన్ అవ్వండి","Binly में लॉग इन करें"],"Choose how you use Binly.":["మీరు Binly ఎలా వాడతారో ఎంచుకోండి.","चुनें आप Binly कैसे उपयोग करते हैं।"],
"Household":["గృహం","घर"],"School or colony":["పాఠశాల లేదా కాలనీ","स्कूल या कॉलोनी"],"Waste collector":["వ్యర్థ సేకరణదారు","कचरा संग्राहक"],"City team":["సిటీ టీమ్","सिटी टीम"],"Administrator":["అడ్మినిస్ట్రేటర్","एडमिनिस्ट्रेटर"],
"Log into Binly":["Binlyలో లాగిన్ అవ్వండి","Binly में लॉग इन करें"],"Create your Binly account":["మీ Binly ఖాతా సృష్టించండి","अपना Binly खाता बनाएँ"],"School or colony name":["పాఠశాల లేదా కాలనీ పేరు","स्कूल या कॉलोनी का नाम"],
"Mobile number, username or email":["మొబైల్ నంబర్, యూజర్‌నేమ్ లేదా ఈమెయిల్","मोबाइल नंबर, यूज़रनेम या ईमेल"],"Password":["పాస్‌వర్డ్","पासवर्ड"],"Create account":["ఖాతా సృష్టించండి","खाता बनाएँ"],"Forgot password?":["పాస్‌వర్డ్ మర్చిపోయారా?","पासवर्ड भूल गए?"],"Create new account":["కొత్త ఖాతా సృష్టించండి","नया खाता बनाएँ"],
"Accounts for this role are created by a Binly administrator.":["ఈ పాత్ర ఖాతాలను Binly అడ్మినిస్ట్రేటర్ సృష్టిస్తారు.","इस भूमिका के खाते Binly एडमिनिस्ट्रेटर बनाते हैं।"],"Already have an account?":["ఇప్పటికే ఖాతా ఉందా?","पहले से खाता है?"],
"Demo administrator: admin / admin123":["డెమో అడ్మినిస్ట్రేటర్: admin / admin123","डेमो एडमिनिस्ट्रेटर: admin / admin123"],"Other roles":["ఇతర పాత్రలు","अन्य भूमिकाएँ"],
"Request pickups, track them, and report garbage on the road to your city team.":["పికప్‌లు అడగండి, ట్రాక్ చేయండి, రోడ్డుపై చెత్తను సిటీ టీమ్‌కు రిపోర్ట్ చేయండి.","पिकअप माँगें, ट्रैक करें और सड़क के कचरे की रिपोर्ट सिटी टीम को दें।"],
"Enter your mobile number, username or email (no spaces).":["మొబైల్ నంబర్, యూజర్‌నేమ్ లేదా ఈమెయిల్ నమోదు చేయండి (ఖాళీలు వద్దు).","मोबाइल नंबर, यूज़रनेम या ईमेल दर्ज करें (स्पेस के बिना)।"],"Password must be at least 6 characters.":["పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి.","पासवर्ड कम से कम 6 अक्षर का होना चाहिए।"],
"That login and password don’t match any account for this role.":["ఈ లాగిన్, పాస్‌వర్డ్ ఈ పాత్ర ఖాతాకు సరిపోలలేదు.","यह लॉगिन और पासवर्ड इस भूमिका के किसी खाते से मेल नहीं खाते।"],"Enter the name of your school or colony.":["మీ పాఠశాల లేదా కాలనీ పేరు నమోదు చేయండి.","अपने स्कूल या कॉलोनी का नाम दर्ज करें।"],
"That login is already registered. Try logging in.":["ఈ లాగిన్ ఇప్పటికే నమోదైంది. లాగిన్ చేయండి.","यह लॉगिन पहले से पंजीकृत है। लॉग इन करें।"],"Welcome to Binly":["Binlyకి స్వాగతం","Binly में आपका स्वागत है"],
"Pickups requested":["అభ్యర్థించిన పికప్‌లు","अनुरोधित पिकअप"],"Pickups completed":["పూర్తయిన పికప్‌లు","पूरे हुए पिकअप"],"Reports sent":["పంపిన రిపోర్ట్‌లు","भेजी गई रिपोर्ट"],
"Waste type":["వ్యర్థాల రకం","कचरे का प्रकार"],"Wet waste":["తడి వ్యర్థాలు","गीला कचरा"],"Dry waste":["పొడి వ్యర్థాలు","सूखा कचरा"],"Mixed waste":["మిశ్రమ వ్యర్థాలు","मिश्रित कचरा"],"E-waste":["ఈ-వ్యర్థాలు","ई-कचरा"],"Scrap":["తుక్కు","कबाड़"],
"Pickup date":["పికప్ తేదీ","पिकअप की तारीख"],"Address":["చిరునామా","पता"],"Keep wet and dry waste in separate bags.":["తడి, పొడి వ్యర్థాలను వేర్వేరు సంచుల్లో ఉంచండి.","गीले और सूखे कचरे को अलग थैलों में रखें।"],"Request pickup":["పికప్ అభ్యర్థించండి","पिकअप का अनुरोध करें"],
"Photo":["ఫోటో","फ़ोटो"],"Location":["స్థానం","स्थान"],"Street, landmark or area":["వీధి, ల్యాండ్‌మార్క్ లేదా ప్రాంతం","गली, लैंडमार्क या इलाका"],"Details (optional)":["వివరాలు (ఐచ్ఛికం)","विवरण (वैकल्पिक)"],"Send to city team":["సిటీ టీమ్‌కు పంపండి","सिटी टीम को भेजें"],
"My pickups":["నా పికప్‌లు","मेरे पिकअप"],"My reports":["నా రిపోర్ట్‌లు","मेरी रिपोर्ट"],"Delete my account":["నా ఖాతాను తొలగించండి","मेरा खाता हटाएँ"],"This removes your account, pickups and reports from Binly.":["ఇది Binly నుంచి మీ ఖాతా, పికప్‌లు, రిపోర్ట్‌లను తొలగిస్తుంది.","यह Binly से आपका खाता, पिकअप और रिपोर्ट हटा देगा।"],
"Delete account":["ఖాతా తొలగించండి","खाता हटाएँ"],"Click again to confirm":["నిర్ధారించడానికి మళ్లీ క్లిక్ చేయండి","पुष्टि के लिए फिर क्लिक करें"],"Nothing here yet.":["ఇక్కడ ఇంకా ఏమీ లేదు.","यहाँ अभी कुछ नहीं है।"],
"Date":["తేదీ","तारीख"],"Waste":["వ్యర్థాలు","कचरा"],"Collector":["కలెక్టర్","कलेक्टर"],"Status":["స్థితి","स्थिति"],"Customer":["కస్టమర్","ग्राहक"],"Reported by":["రిపోర్ట్ చేసినవారు","रिपोर्ट करने वाला"],"Login":["లాగిన్ ఐడీ","लॉगिन"],"Role":["పాత్ర","भूमिका"],
"Requested":["అభ్యర్థించబడింది","अनुरोधित"],"Assigned":["కేటాయించబడింది","सौंपा गया"],"Completed":["పూర్తయింది","पूरा हुआ"],"Reported":["రిపోర్ట్ చేయబడింది","रिपोर्ट किया गया"],"In progress":["జరుగుతోంది","प्रगति में"],"Cleared":["తొలగించబడింది","साफ़ किया गया"],"Unassigned":["కేటాయించలేదు","असौंपा"],
"Open pickups":["తెరిచి ఉన్న పికప్‌లు","खुले पिकअप"],"My assigned pickups":["నాకు కేటాయించిన పికప్‌లు","मुझे सौंपे गए पिकअप"],"Mark completed":["పూర్తయినట్లు గుర్తించండి","पूरा हुआ चिह्नित करें"],
"New reports":["కొత్త రిపోర్ట్‌లు","नई रिपोर्ट"],"Pickups in the area":["ప్రాంతంలోని పికప్‌లు","क्षेत्र में पिकअप"],"Garbage reports":["చెత్త రిపోర్ట్‌లు","कचरा रिपोर्ट"],
"Households and organisations":["గృహాలు, సంస్థలు","घर और संगठन"],"Collectors":["కలెక్టర్లు","कलेक्टर"],"Open reports":["తెరిచి ఉన్న రిపోర్ట్‌లు","खुली रिपोर्ट"],
"Create a collector or city team account":["కలెక్టర్ లేదా సిటీ టీమ్ ఖాతా సృష్టించండి","कलेक्टर या सिटी टीम खाता बनाएँ"],"Temporary password":["తాత్కాలిక పాస్‌వర్డ్","अस्थायी पासवर्ड"],"Accounts":["ఖాతాలు","खाते"],"Pickups":["పికప్‌లు","पिकअप"],"Remove":["తొలగించండి","हटाएँ"],
"Enter a login (no spaces) and a password of 6+ characters.":["లాగిన్ (ఖాళీలు లేకుండా), 6+ అక్షరాల పాస్‌వర్డ్ నమోదు చేయండి.","लॉगिन (स्पेस के बिना) और 6+ अक्षर का पासवर्ड दर्ज करें।"],"That username is taken.":["ఆ యూజర్‌నేమ్ ఇప్పటికే ఉంది.","वह यूज़रनेम पहले से लिया जा चुका है।"],
"Pickup requested":["పికప్ అభ్యర్థించబడింది","पिकअप का अनुरोध हुआ"],"Report sent":["రిపోర్ట్ పంపబడింది","रिपोर्ट भेजी गई"],"That image couldn’t be read. Try another photo.":["ఆ చిత్రం చదవలేకపోయాం. మరో ఫోటో ప్రయత్నించండి.","वह छवि पढ़ी नहीं जा सकी। दूसरी फ़ोटो आज़माएँ।"],
"Your account was deleted":["మీ ఖాతా తొలగించబడింది","आपका खाता हटा दिया गया"],"Account removed":["ఖాతా తొలగించబడింది","खाता हटा दिया गया"],"Marked completed":["పూర్తయినట్లు గుర్తించబడింది","पूरा हुआ चिह्नित किया गया"],"Pickup updated":["పికప్ అప్‌డేట్ అయింది","पिकअप अपडेट हुआ"],"Report updated":["రిపోర్ట్ అప్‌డేట్ అయింది","रिपोर्ट अपडेट हुई"],"Account created":["ఖాతా సృష్టించబడింది","खाता बन गया"],
"For now, ask a Binly administrator to reset your password":["ప్రస్తుతం పాస్‌వర్డ్ రీసెట్ కోసం Binly అడ్మినిస్ట్రేటర్‌ను అడగండి","फ़िलहाल पासवर्ड रीसेट के लिए Binly एडमिनिस्ट्रेटर से कहें"],
"Report status":["రిపోర్ట్ స్థితి","रिपोर्ट की स्थिति"],"Assign collector":["కలెక్టర్‌ను కేటాయించండి","कलेक्टर नियुक्त करें"],"Reported garbage":["రిపోర్ట్ చేసిన చెత్త","रिपोर्ट किया गया कचरा"],
"Search address":["చిరునామా వెతకండి","पता खोजें"],"Select from map":["మ్యాప్ నుంచి ఎంచుకోండి","मानचित्र से चुनें"],"Use my current location":["నా ప్రస్తుత స్థానం వాడండి","मेरा वर्तमान स्थान उपयोग करें"],"Select location":["స్థానాన్ని ఎంచుకోండి","स्थान चुनें"],"Cancel":["రద్దు చేయండి","रद्द करें"],"Confirm location":["స్థానాన్ని నిర్ధారించండి","स्थान की पुष्टि करें"],
"Move the map to place the pin on your address.":["మ్యాప్‌ను కదిలించి పిన్‌ను మీ చిరునామాపై ఉంచండి.","मानचित्र खिसकाकर पिन अपने पते पर रखें।"],"Finding address…":["చిరునామా కనుగొంటున్నాం…","पता खोजा जा रहा है…"],
"Couldn’t load the map. Check your internet connection.":["మ్యాప్ లోడ్ కాలేదు. ఇంటర్నెట్ కనెక్షన్ చూడండి.","मानचित्र लोड नहीं हो सका। इंटरनेट कनेक्शन जाँचें।"],"Couldn’t get your location. Allow location access and try again.":["మీ స్థానం తెలియలేదు. లొకేషన్ అనుమతి ఇచ్చి మళ్లీ ప్రయత్నించండి.","आपका स्थान नहीं मिला। लोकेशन की अनुमति दें और फिर कोशिश करें।"],
"No matching places found":["సరిపోయే స్థలాలు కనబడలేదు","कोई मिलता-जुलता स्थान नहीं मिला"],"View on map":["మ్యాప్‌లో చూడండి","मानचित्र पर देखें"],
"Sort your waste with a photo":["ఫోటోతో మీ వ్యర్థాలను వేరు చేయండి","फ़ोटो से अपना कचरा अलग करें"],"Take or choose a photo of your waste. Binly finds each item and tells you which bin it belongs in.":["మీ వ్యర్థాల ఫోటో తీయండి లేదా ఎంచుకోండి. Binly ప్రతి వస్తువును గుర్తించి అది ఏ బిన్‌లో వేయాలో చెబుతుంది.","अपने कचरे की फ़ोटो लें या चुनें। Binly हर वस्तु पहचानकर बताता है कि वह किस डिब्बे में जाएगी।"],
"Take a photo":["ఫోటో తీయండి","फ़ोटो लें"],"Choose a photo":["ఫోటో ఎంచుకోండి","फ़ोटो चुनें"],"Analysing your photo…":["మీ ఫోటోను విశ్లేషిస్తున్నాం…","आपकी फ़ोटो का विश्लेषण हो रहा है…"],"What Binly found":["Binly కనుగొన్నవి","Binly ने क्या पाया"],"Breakdown by waste type":["వ్యర్థాల రకం వారీగా వివరాలు","कचरे के प्रकार के अनुसार विवरण"],
"Item":["వస్తువు","वस्तु"],"Bin":["బిన్","डिब्बा"],"Share":["వాటా","हिस्सा"],"Confidence":["నమ్మకం","भरोसा"],"Tip":["సూచన","सुझाव"],"High":["ఎక్కువ","ऊँचा"],"Medium":["మధ్యస్థం","मध्यम"],"Low":["తక్కువ","कम"],
"Green bin":["ఆకుపచ్చ బిన్","हरा डिब्बा"],"Blue bin":["నీలం బిన్","नीला डिब्बा"],"Red bin":["ఎరుపు బిన్","लाल डिब्बा"],"Black bin":["నలుపు బిన్","काला डिब्बा"],"E-waste point":["ఈ-వ్యర్థాల కేంద్రం","ई-कचरा केंद्र"],"Not sure":["ఖచ్చితంగా తెలియదు","पक्का नहीं"],"Sanitary waste":["పారిశుద్ధ్య వ్యర్థాలు","सैनिटरी कचरा"],"Special care waste":["ప్రత్యేక జాగ్రత్త వ్యర్థాలు","विशेष देखभाल वाला कचरा"],
"Some items are uncertain. Please check them before you throw them away.":["కొన్ని వస్తువులపై సందేహం ఉంది. పారవేయడానికి ముందు దయచేసి సరిచూడండి.","कुछ वस्तुओं के बारे में पक्का नहीं है। फेंकने से पहले कृपया जाँच लें।"],
"Special care waste, e-waste and sanitary waste must not go in the green or blue bin. Wrap sanitary items securely and give special care waste and e-waste to a collection point.":["ప్రత్యేక జాగ్రత్త వ్యర్థాలు, ఈ-వ్యర్థాలు, పారిశుద్ధ్య వ్యర్థాలను ఆకుపచ్చ లేదా నీలం బిన్‌లో వేయకూడదు. పారిశుద్ధ్య వస్తువులను సురక్షితంగా చుట్టండి; ప్రత్యేక జాగ్రత్త, ఈ-వ్యర్థాలను సేకరణ కేంద్రంలో ఇవ్వండి.","विशेष देखभाल वाला कचरा, ई-कचरा और सैनिटरी कचरा हरे या नीले डिब्बे में न डालें। सैनिटरी चीज़ें सुरक्षित लपेटें; विशेष देखभाल वाला और ई-कचरा संग्रह केंद्र में दें।"],
"Percentages are visual estimates of how much space each type takes, not weight. Bin colours follow the common Indian colour code. Your city may use different colours.":["శాతాలు ప్రతి రకం ఎంత స్థలం తీసుకుంటుందో దృశ్య అంచనాలు, బరువు కాదు. బిన్ రంగులు భారతదేశ సాధారణ రంగు కోడ్‌ను అనుసరిస్తాయి. మీ నగరంలో రంగులు వేరుగా ఉండవచ్చు.","प्रतिशत यह दृश्य अनुमान हैं कि हर प्रकार कितनी जगह घेरता है, वज़न नहीं। डिब्बे के रंग भारत के सामान्य रंग कोड के अनुसार हैं। आपके शहर में रंग अलग हो सकते हैं।"],
"Binly uses AI to recognise waste. It can make mistakes, especially with dirty, hidden or unusual items. When it says “Not sure”, check with your collector.":["Binly వ్యర్థాలను గుర్తించడానికి AI వాడుతుంది. మురికిగా, దాగి ఉన్న లేదా అసాధారణ వస్తువుల్లో తప్పులు చేయవచ్చు. “ఖచ్చితంగా తెలియదు” అని చెబితే మీ కలెక్టర్‌ను అడగండి.","Binly कचरा पहचानने के लिए AI का उपयोग करता है। गंदी, छिपी या असामान्य चीज़ों में गलती हो सकती है। “पक्का नहीं” कहे तो अपने कलेक्टर से पूछें।"],
"No waste found in this photo. Try a clearer, closer photo.":["ఈ ఫోటోలో వ్యర్థాలు కనబడలేదు. మరింత స్పష్టమైన, దగ్గరి ఫోటో ప్రయత్నించండి.","इस फ़ोटो में कचरा नहीं दिखा। ज़्यादा साफ़, नज़दीकी फ़ोटो आज़माएँ।"],
"Photo sorting is not set up yet. Start Binly with server.py and add your API key, as described in the README.":["ఫోటో సార్టింగ్ ఇంకా సెటప్ కాలేదు. README ప్రకారం server.py తో Binly ప్రారంభించి మీ API కీ జోడించండి.","फ़ोटो सॉर्टिंग अभी सेट नहीं है। README के अनुसार server.py से Binly चलाएँ और अपनी API कुंजी जोड़ें।"],
"Couldn’t analyse the photo. Please try again.":["ఫోటోను విశ్లేషించలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.","फ़ोटो का विश्लेषण नहीं हो सका। कृपया फिर कोशिश करें।"],
"Photo sorting needs the Binly server. Start it with python3 server.py instead of http.server.":["ఫోటో సార్టింగ్‌కు Binly సర్వర్ అవసరం. http.server బదులు python3 server.py తో ప్రారంభించండి.","फ़ोटो सॉर्टिंग के लिए Binly सर्वर चाहिए। http.server की जगह python3 server.py से शुरू करें।"],
"Too many photos right now. Please wait a minute and try again.":["ఇప్పుడు చాలా ఫోటోలు వచ్చాయి. దయచేసి ఒక నిమిషం ఆగి మళ్లీ ప్రయత్నించండి.","अभी बहुत ज़्यादा फ़ोटो आ गई हैं। कृपया एक मिनट रुककर फिर कोशिश करें।"],"Binly couldn’t sign in with your API key. Check the key and restart the server.":["మీ API కీతో Binly సైన్ ఇన్ కాలేకపోయింది. కీని చూసి సర్వర్‌ను మళ్లీ ప్రారంభించండి.","Binly आपकी API कुंजी से साइन इन नहीं कर सका। कुंजी जाँचें और सर्वर फिर से शुरू करें।"],"The AI model name isn’t available. See the README to choose another model.":["AI మోడల్ పేరు అందుబాటులో లేదు. మరో మోడల్ ఎంచుకోవడానికి README చూడండి.","AI मॉडल का नाम उपलब्ध नहीं है। दूसरा मॉडल चुनने के लिए README देखें।"],"Find places near you that take e-waste, scrap and compost.":["ఈ-వ్యర్థాలు, తుక్కు, కంపోస్ట్ తీసుకునే మీ దగ్గరి చోట్లను కనుగొనండి.","अपने पास ऐसी जगहें खोजें जहाँ ई-कचरा, कबाड़ और कंपोस्ट लिया जाता है।"],"Where are you?":["మీరు ఎక్కడ ఉన్నారు?","आप कहाँ हैं?"],"Search distance":["శోధన దూరం","खोज की दूरी"],"All":["అన్నీ","सभी"],"Scrap and metal":["తుక్కు మరియు లోహం","कबाड़ और धातु"],"Compost and garden waste":["కంపోస్ట్ మరియు తోట వ్యర్థాలు","कंपोस्ट और बगीचे का कचरा"],"Recycling point":["రీసైక్లింగ్ కేంద్రం","रीसाइक्लिंग केंद्र"],
"Choose where you are to see places near you.":["మీ దగ్గరి చోట్లను చూడటానికి మీరు ఎక్కడ ఉన్నారో ఎంచుకోండి.","अपने पास की जगहें देखने के लिए चुनें कि आप कहाँ हैं।"],"Searching nearby places…":["సమీప చోట్లను వెతుకుతున్నాం…","आस-पास की जगहें खोजी जा रही हैं…"],"No places found. Try a wider search distance.":["ఏ చోట్లూ కనబడలేదు. శోధన దూరం పెంచి చూడండి.","कोई जगह नहीं मिली। खोज की दूरी बढ़ाकर देखें।"],
"Couldn’t load nearby places. Check your internet connection and try again.":["సమీప చోట్లను లోడ్ చేయలేకపోయాం. ఇంటర్నెట్ కనెక్షన్ చూసి మళ్లీ ప్రయత్నించండి.","आस-पास की जगहें लोड नहीं हो सकीं। इंटरनेट कनेक्शन जाँचकर फिर कोशिश करें।"],"Listed by Binly":["Binly జాబితాలో ఉంది","Binly द्वारा सूचीबद्ध"],"Directions":["దారి చూపు","रास्ता देखें"],
"Places come from OpenStreetMap and from points added by city teams on Binly. Maps can be incomplete, so call or check before you travel.":["ఈ చోట్లు OpenStreetMap నుండి మరియు Binly లో సిటీ టీమ్‌లు జోడించిన వాటి నుండి వస్తాయి. మ్యాప్‌లు అసంపూర్ణంగా ఉండవచ్చు, కాబట్టి వెళ్లే ముందు ఫోన్ చేసి లేదా చూసి నిర్ధారించుకోండి.","ये जगहें OpenStreetMap और Binly पर सिटी टीम द्वारा जोड़े गए स्थानों से आती हैं। मानचित्र अधूरे हो सकते हैं, इसलिए जाने से पहले फ़ोन करें या जाँच लें।"],
"Accepts":["అంగీకరించేవి","क्या लेते हैं"],"Add recycling point":["రీసైక్లింగ్ కేంద్రం జోడించండి","रीसाइक्लिंग केंद्र जोड़ें"],"Phone (optional)":["ఫోన్ (ఐచ్ఛికం)","फ़ोन (वैकल्पिक)"],"Opening hours (optional)":["తెరిచే సమయాలు (ఐచ్ఛికం)","खुलने का समय (वैकल्पिक)"],"What they accept":["వారు ఏమి తీసుకుంటారు","वे क्या लेते हैं"],"Name":["పేరు","नाम"],
"Enter a name and address and choose at least one type.":["పేరు, చిరునామా నమోదు చేసి కనీసం ఒక రకాన్ని ఎంచుకోండి.","नाम और पता दर्ज करें और कम से कम एक प्रकार चुनें।"],"Choose the address from the suggestions or the map so people can find it.":["ప్రజలు కనుగొనగలిగేలా సూచనల నుండి లేదా మ్యాప్ నుండి చిరునామాను ఎంచుకోండి.","लोग ढूँढ सकें इसलिए सुझावों या मानचित्र से पता चुनें।"],"Recycling point added":["రీసైక్లింగ్ కేంద్రం జోడించబడింది","रीसाइक्लिंग केंद्र जोड़ा गया"],"Recycling point removed":["రీసైక్లింగ్ కేంద్రం తొలగించబడింది","रीसाइक्लिंग केंद्र हटाया गया"],
"Choose an image file.":["ఇమేజ్ ఫైల్ ఎంచుకోండి.","इमेज फ़ाइल चुनें।"],"Open contacts and drop-offs":["సంప్రదింపులు, డ్రాప్-ఆఫ్‌లు తెరవండి","संपर्क और ड्रॉप-ऑफ़ खोलें"],"Try photo sorting":["ఫోటో సార్టింగ్ ప్రయత్నించండి","फ़ोटो सॉर्टिंग आज़माएँ"],
"Binly · Sort your waste the smart way":["Binly · మీ వ్యర్థాలను స్మార్ట్‌గా వేరు చేయండి","Binly · अपने कचरे को स्मार्ट तरीके से अलग करें"]
};
Object.assign(TR,{"Administrator: P.Anil Kumar":["నిర్వాహకుడు: P.Anil Kumar","प्रशासक: P.Anil Kumar"]});
Object.assign(TR,{"That email is already registered. Use a different email or log in.": ["ఈ ఈమెయిల్ ఇప్పటికే నమోదైంది. వేరే ఈమెయిల్ వాడండి లేదా లాగిన్ అవ్వండి.", "यह ईमेल पहले से पंजीकृत है। दूसरा ईमेल इस्तेमाल करें या लॉग इन करें।"], "That mobile number and email don’t match any Household account.": ["ఈ మొబైల్ నంబర్, ఈమెయిల్ ఏ గృహ ఖాతాకూ సరిపోలడం లేదు.", "यह मोबाइल नंबर और ईमेल किसी घरेलू खाते से मेल नहीं खाते।"], "That mobile number and email don’t match any School or colony account.": ["ఈ మొబైల్ నంబర్, ఈమెయిల్ ఏ పాఠశాల లేదా కాలనీ ఖాతాకూ సరిపోలడం లేదు.", "यह मोबाइल नंबर और ईमेल किसी स्कूल या कॉलोनी खाते से मेल नहीं खाते।"], "That mobile number and email don’t match any rider account.": ["ఈ మొబైల్ నంబర్, ఈమెయిల్ ఏ రైడర్ ఖాతాకూ సరిపోలడం లేదు.", "यह मोबाइल नंबर और ईमेल किसी राइडर खाते से मेल नहीं खाते।"]});
Object.assign(TR,{"Binly · Demo version.": ["Binly · డెమో వెర్షన్.", "Binly · डेमो संस्करण।"], "Your account details are stored securely on our server. To close your account, ask the administrator.": ["మీ ఖాతా వివరాలు మా సర్వర్‌లో నిల్వ అవుతాయి. ఖాతా మూసివేయడానికి నిర్వాహకుడిని అడగండి.", "आपके खाते का विवरण हमारे सर्वर पर रखा जाता है। खाता बंद करने के लिए प्रशासक से कहें।"], "Binly stores your mobile number, email and name (and vehicle details for riders) on its server. Pickups and reports stay in your browser. Only the administrator can remove an account. To close yours, send a request from Help & feedback.": ["Binly మీ మొబైల్ నంబర్, ఈమెయిల్, పేరు (రైడర్లకు వాహన వివరాలు) తన సర్వర్‌లో నిల్వ చేస్తుంది. పికప్‌లు, రిపోర్ట్‌లు మీ బ్రౌజర్‌లోనే ఉంటాయి. ఖాతాను నిర్వాహకుడు మాత్రమే తొలగించగలరు. మీ ఖాతా మూసివేయడానికి సహాయం, అభిప్రాయం పేజీ నుండి అభ్యర్థన పంపండి.", "Binly आपका मोबाइल नंबर, ईमेल और नाम (राइडर के लिए वाहन विवरण) अपने सर्वर पर रखता है। पिकअप और रिपोर्ट आपके ब्राउज़र में रहते हैं। खाता केवल प्रशासक हटा सकता है। अपना खाता बंद करने के लिए सहायता और सुझाव पेज से अनुरोध भेजें।"], "That mobile number and email don’t match any account. Check both or register first.": ["ఈ మొబైల్ నంబర్, ఈమెయిల్ ఏ ఖాతాకూ సరిపోలడం లేదు. రెండూ సరిచూడండి లేదా ముందుగా నమోదు చేసుకోండి.", "यह मोबाइल नंबर और ईमेल किसी खाते से मेल नहीं खाते। दोनों जाँचें या पहले पंजीकरण करें।"], "Please wait 30 seconds before asking for another OTP.": ["మరో OTP అడిగే ముందు 30 సెకన్లు ఆగండి.", "दूसरा OTP माँगने से पहले 30 सेकंड रुकें।"]});
var PRE={"Hello, ":["నమస్తే, ","नमस्ते, "],"Signed in as ":["ఇలా లాగిన్ అయ్యారు: ","इस रूप में लॉग इन: "]};
var LANGS=["en","te","hi"],lang="en",ORIG="Binly · Sort your waste the smart way";
function tx(k){var i=LANGS.indexOf(lang)-1,e=TR[k];if(e)return e[i];for(var p in PRE){if(k.indexOf(p)===0)return PRE[p][i]+k.slice(p.length)}return null}
function trText(n){
  var p=n.parentNode;if(!p||(p.closest&&p.closest("#lang,script,style")))return;
  if(n.__o===undefined)n.__o=n.nodeValue;
  var o=n.__o,k=o.trim();if(!k)return;
  if(p.tagName==="OPTION"&&!p.hasAttribute("value"))p.setAttribute("value",k);
  var r=lang==="en"?null:tx(k);n.nodeValue=r?o.replace(k,function(){return r}):o;
}
function trEl(root){
  if(root.nodeType===3)return trText(root);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),a=[],n;while(n=w.nextNode())a.push(n);a.forEach(trText);
  var els=Array.prototype.slice.call(root.querySelectorAll("[aria-label],[placeholder],[alt]"));els.push(root);
  els.forEach(function(el){if(el.id==="lang"||!el.hasAttribute)return;["aria-label","placeholder","alt"].forEach(function(at){
    if(!el.hasAttribute(at))return;var key="__"+at;if(el[key]===undefined)el[key]=el.getAttribute(at);
    var o=el[key],r=lang==="en"?null:tx(o);el.setAttribute(at,r||o)})});
}
var mo=new MutationObserver(function(ms){
  mo.disconnect();
  if(lang!=="en")ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===3||n.nodeType===1)trEl(n)})});
  mo.takeRecords();attach();
});
function attach(){mo.observe(document.body,{childList:true,subtree:true})}
function setLang(l){
  lang=l;try{localStorage.setItem("binly-lang",l)}catch(e){}
  mo.disconnect();document.documentElement.lang=l;trEl(document.body);mo.takeRecords();attach();
}
function start(fn){
  ready.then(function(){
    layout();if(fn)fn();
    var sv="en";try{sv=localStorage.getItem("binly-lang")||"en"}catch(e){}
    if(LANGS.indexOf(sv)<0)sv="en";
    $("#lang").selectedIndex=LANGS.indexOf(sv);
    $("#lang").addEventListener("change",function(e){setLang(LANGS[e.target.selectedIndex])});
    setLang(sv);
  });
}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-act='logout']");if(!b)return;
  db.session=null;save();location.href="index.html";
});

async function api(path,body){
  try{
    var res=await fetch("/api/"+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}),j=await res.json();
    return res.ok?j:{error:j.error||"Something went wrong. Please try again."};
  }catch(e){return{error:"Can’t reach the Binly server. Start it with python3 server.py."}}
}
/* Copy the server account into this browser. An older local account with the same number keeps its pickups. */
function adopt(a){
  var u=byPhone(a.phone);
  if(!u){u={id:a.id};db.users.push(u)}
  Object.assign(u,{role:a.role,name:a.name,user:a.phone,phone:a.phone,email:a.email});delete u.pw;
  if(a.role==="collector")Object.assign(u,{vehicle:a.vehicle,vehicleNo:a.vehicle_no,online:u.online!==false,joined:u.joined||Date.now()});
  return u;
}
/* Mobile number + email + OTP. The server (accounts.py) sends and checks the OTP, so the code never reaches the browser. */
function otpFlow(o){
  var f=$("#f"),sent=null,busy=false;
  function box(id,label,type,extra){return'<div class="fl"><input id="'+id+'" type="'+type+'" placeholder=" " '+(extra||"")+'><label for="'+id+'">'+label+"</label></div>"}
  f.innerHTML=box("ph","Mobile number (+91)","tel",'inputmode="numeric" maxlength="10" autocomplete="tel-national"')
    +(o.signup?box("name",o.nameLabel||"Full name","text",'autocomplete="name"'):"")+box("email","Email","email",'autocomplete="email"')+(o.signup?o.extra||"":"")
    +'<div id="otpbox" hidden><p class="hint" id="otphint"></p>'+box("otp","6-digit OTP","text",'inputmode="numeric" maxlength="6" autocomplete="one-time-code"')+'<p class="small center"><a href="#" id="resend">Resend OTP</a> · <a href="#" id="edit">Edit details</a></p></div>'
    +'<div class="err" id="err" role="alert"></div><button class="btn p w pill" id="obtn">Continue</button>';
  var val=function(id){var e=$("#"+id);return e?e.value.trim():""};
  function lock(on){Array.prototype.forEach.call(f.querySelectorAll("input:not(#otp),select"),function(e){e.disabled=on})}
  async function send(){
    if(busy)return false;busy=true;$("#obtn").disabled=true;$("#err").textContent="";$("#obtn").textContent="Sending OTP…";
    var d=f.data,r=await api("otp/send",{mode:o.signup?"signup":"login",role:o.role,phone:d.phone,email:d.email,name:d.name,vehicle:d.vehicle,vehicleNo:d.vehicleNo});
    busy=false;$("#obtn").disabled=false;$("#obtn").textContent=sent||!r.error?"Verify OTP":"Continue";
    if(r.error){$("#err").textContent=r.error;return false}
    sent=r.token;$("#otp").value="";$("#otphint").textContent="OTP sent to "+d.email.replace(/^(.{1,2})[^@]*/,"$1***")+". Check your inbox and spam folder.";return true;
  }
  f.onsubmit=async function(e){
    e.preventDefault();$("#err").textContent="";
    if(busy)return;
    if(!sent){
      var p=val("ph"),d={phone:p,name:val("name"),email:val("email").toLowerCase()},m="";
      if(!/^[6-9]\d{9}$/.test(p))m="Enter a valid 10-digit mobile number.";
      else if(o.signup&&d.name.length<2)m="Enter your name.";
      else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))m="Enter a valid email address.";
      else m=o.check(d)||"";
      if(m){$("#err").textContent=m;return}
      f.data=d;lock(true);if(!await send()){lock(false);return}$("#otpbox").hidden=false;$("#otp").focus();return;
    }
    busy=true;$("#obtn").disabled=true;
    var r=await api("otp/verify",{token:sent,otp:val("otp")});
    busy=false;$("#obtn").disabled=false;
    if(r.error){$("#err").textContent=r.error;return}
    /* Read the latest saved data first, so changes made in another tab are kept. */
    try{var s=JSON.parse(localStorage.getItem(KEY));if(s){s.session=db.session;db=s}}catch(x){}
    o.done(adopt(r.user));
  };
  f.onclick=function(e){
    if(e.target.id==="resend"){e.preventDefault();send()}
    if(e.target.id==="edit"){e.preventDefault();sent=null;lock(false);$("#otpbox").hidden=true;$("#obtn").textContent="Continue";$("#err").textContent=""}
  };
}
/* One account per mobile number; also finds older accounts that used the number as the login. */
function byPhone(p){return db.users.find(function(u){return u.phone===p||u.user===p})}
/* Every account needs its own mobile number and email. */
function byEmail(m){return db.users.find(function(u){return String(u.email||"").toLowerCase()===m||String(u.user||"").toLowerCase()===m})}
