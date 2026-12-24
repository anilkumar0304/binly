"use strict";
Object.assign(TR,{"Take photo":["ఫోటో తీయండి","फोटो लें"],"Cancel":["రద్దు","रद्द करें"],"Starting camera…":["కెమెరా ప్రారంభమవుతోంది…","कैमरा शुरू हो रहा है…"],"Camera access was blocked. Allow the camera in your browser, or choose a photo instead.":["కెమెరా అనుమతి నిరాకరించబడింది. బ్రౌజర్‌లో కెమెరాను అనుమతించండి లేదా ఫోటోను ఎంచుకోండి.","कैमरे की अनुमति रोकी गई। ब्राउज़र में कैमरा अनुमति दें या फोटो चुनें।"],"No camera was found. Choose a photo instead.":["కెమెరా కనబడలేదు. బదులుగా ఫోటోను ఎంచుకోండి.","कैमरा नहीं मिला। इसके बजाय फोटो चुनें।"],"The AI service is very busy right now. Please wait a minute and try again.":["AI సేవ ఇప్పుడు చాలా బిజీగా ఉంది. దయచేసి ఒక నిమిషం ఆగి మళ్లీ ప్రయత్నించండి.","AI सेवा अभी बहुत व्यस्त है। कृपया एक मिनट रुककर फिर कोशिश करें।"]});
var BINS={wet:["Green bin","g"],dry:["Blue bin","b"],sanitary:["Red bin","r"],special_care:["Black bin","k"],ewaste:["E-waste point","e"],unclear:["Not sure","u"]};
var CATN={wet:"Wet waste",dry:"Dry waste",sanitary:"Sanitary waste",special_care:"Special care waste",ewaste:"E-waste",unclear:"Not sure"};
var CONF={high:"High",medium:"Medium",low:"Low"};
var ORDER=["wet","dry","sanitary","special_care","ewaste","unclear"];
function setStatus(t,busy){var s=$("#st");s.textContent=t||"";s.className="small muted"+(busy?" spin":"")}
var CAMS=null;
function camClose(){
  var m=$("#cammod");if(m)m.remove();
  if(CAMS){CAMS.getTracks().forEach(function(t){t.stop()});CAMS=null}
  document.removeEventListener("keydown",camKey);
}
function camKey(e){if(e.key==="Escape")camClose()}
function camOpen(){
  var md=navigator.mediaDevices;
  if(!md||!md.getUserMedia||!window.isSecureContext){$("#cam").click();return}
  camClose();setStatus("Starting camera…",true);
  md.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false}).then(function(st){
    CAMS=st;setStatus("");
    var m=document.createElement("div");m.id="cammod";m.className="cammod";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
    m.innerHTML='<div class="camin"><video id="camv" autoplay playsinline muted></video><div class="camb"><button type="button" class="btn" id="camx">Cancel</button><button type="button" class="btn p" id="camc">Take photo</button></div></div>';
    document.body.appendChild(m);
    var v=$("#camv");v.srcObject=st;
    $("#camx").addEventListener("click",camClose);
    $("#camc").addEventListener("click",function(){
      if(!v.videoWidth)return;
      var c=document.createElement("canvas");c.width=v.videoWidth;c.height=v.videoHeight;
      c.getContext("2d").drawImage(v,0,0);
      c.toBlob(function(b){camClose();if(b)handle(new File([b],"photo.jpg",{type:"image/jpeg"}))},"image/jpeg",.9);
    });
    document.addEventListener("keydown",camKey);
    $("#camc").focus();
  }).catch(function(e){
    var n=e&&e.name;
    if(n==="NotFoundError"||n==="OverconstrainedError"){setStatus("No camera was found. Choose a photo instead.")}
    else if(n==="NotAllowedError"||n==="SecurityError"){setStatus("Camera access was blocked. Allow the camera in your browser, or choose a photo instead.")}
    else{setStatus("");$("#cam").click()}
  });
}
function photoInit(){
  $("#camb").addEventListener("click",camOpen);
  loadModel().catch(function(){});
  ["#cam","#gal"].forEach(function(sel){
    $(sel).addEventListener("change",function(e){var f=e.target.files[0];e.target.value="";if(f)handle(f)});
  });
}

/* On-device deep learning: CLIP ViT-B/32 (zero-shot image classification) through Transformers.js.
   The model downloads once, is cached by the browser, and the full item list is then requested from server.py. */
var LIB="https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1",MID="Xenova/clip-vit-base-patch32",MODEL=null;
var TIPS={wet:"Put it in the wet waste bin without plastic wrapping.",dry:"Empty, rinse and keep it dry.",sanitary:"Wrap it securely before binning.",special_care:"Do not mix with other waste. Give it to a collection point.",ewaste:"Take it to an e-waste point.",none:""};
/* [name shown, bin, description the model compares with the photo] */
var LABELS=[];
("wet|Fruit peel=banana or fruit peels;Vegetable scraps=vegetable scraps;Leftover food=leftover cooked food;Eggshells=broken eggshells;Tea or coffee waste=used tea leaves or coffee grounds;Flowers or leaves=dead flowers, leaves and garden waste"
+"#dry|Plastic bottle=an empty plastic bottle;Plastic bag=a plastic carry bag;Food wrapper=a snack wrapper or chips packet;Plastic container=a plastic food container or cup;Cardboard=a cardboard box;Paper=waste paper or newspaper;Metal can=a metal drink can or tin;Glass bottle=a glass bottle or jar;Carton=a milk or juice carton;Old clothes=old clothes or cloth;Footwear=old shoes or slippers;Thermocol=thermocol or foam packaging"
+"#sanitary|Diaper=a used diaper;Sanitary pad=a sanitary pad;Face mask or gloves=a disposable face mask or medical gloves;Tissue=used tissue paper"
+"#special_care|Medicines=medicine tablets, strips or syrup bottles;Syringe=a syringe or needle;Paint or chemical=a paint can or chemical bottle;Spray can=an aerosol spray can;Bulb or tube light=a light bulb or tube light;Razor or blade=a razor blade"
+"#ewaste|Mobile phone=an old mobile phone;Battery=batteries;Charger or cable=a charger or electric cable;Computer part=a keyboard, mouse, laptop or circuit board;Appliance=an electronic appliance or remote control"
+"#none|=a person or a face;=an empty room, wall or floor;=a landscape or building").split("#").forEach(function(g){
  var p=g.split("|");p[1].split(";").forEach(function(x){var k=x.split("=");LABELS.push({name:k[0],cat:p[0],text:"a photo of "+k[1]})});
});
function loadModel(){
  if(MODEL)return MODEL;
  setStatus("Getting the AI model ready (large download the first time)…",true);
  MODEL=import(LIB).then(async function(T){
    var q={dtype:"q8"};
    var a=await Promise.all([T.AutoTokenizer.from_pretrained(MID),T.CLIPTextModelWithProjection.from_pretrained(MID,q),T.AutoProcessor.from_pretrained(MID),T.CLIPVisionModelWithProjection.from_pretrained(MID,q)]);
    var tok=a[0],text=a[1],proc=a[2],vision=a[3];
    var t=await text(tok(LABELS.map(function(l){return l.text}),{padding:true,truncation:true}));
    var m={T:T,proc:proc,vision:vision,text:unit(t.text_embeds)};
    var c=document.createElement("canvas");c.width=c.height=224;await embed(m,c); /* warm-up so the first photo is quick */
    setStatus("AI ready. Take or choose a photo.");return m;
  }).catch(function(e){MODEL=null;console.warn(e);setStatus("Couldn’t load the AI model. Check your internet connection and reload.");throw e});
  return MODEL;
}
function unit(t){var n=t.dims[0],d=t.dims[1],o=[];for(var i=0;i<n;i++){var v=Array.from(t.data.slice(i*d,(i+1)*d)),l=Math.hypot.apply(null,v)||1;o.push(v.map(function(x){return x/l}))}return o}
async function embed(m,canvas){var out=await m.vision(await m.proc(m.T.RawImage.fromCanvas(canvas)));return unit(out.image_embeds)[0]}
function toCanvas(file){
  return new Promise(function(res,rej){
    var url=URL.createObjectURL(file),im=new Image();
    im.onerror=function(){URL.revokeObjectURL(url);rej(new Error("img"))};
    im.onload=function(){
      var s=Math.min(1,2048/Math.max(im.width,im.height)),c=document.createElement("canvas");
      c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
      c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c);
    };
    im.src=url;
  });
}
var JOB=0;
async function handle(file){
  if(!/^image\//.test(file.type)){setStatus("Choose an image file.");return}
  var job=++JOB;$("#res").innerHTML="";
  try{
    var c=await toCanvas(file),pv=$("#pv");pv.src=shrinkTo(c,0,0,c.width,c.height,1280).toDataURL("image/jpeg",.85);pv.hidden=false;
    var t0=performance.now(),done=false;
    setStatus("Finding every item…",true);
    /* 1. instant on-device guess (only once the model is loaded) */
    loadModel().then(async function(m){
      var v=await embed(m,c);if(job!==JOB||done)return;
      var sc=m.text.map(function(t){return 100*t.reduce(function(a,x,i){return a+x*v[i]},0)});
      var max=Math.max.apply(null,sc),ex=sc.map(function(x){return Math.exp(x-max)}),sum=ex.reduce(function(a,b){return a+b},0);
      render(ex.map(function(x,i){return{l:LABELS[i],p:x/sum}}).sort(function(a,b){return b.p-a.p}));
      setStatus("Quick guess shown. Finding every item…",true);
    }).catch(function(){});
    /* 2. full item-by-item list from the vision model on server.py */
    var names={en:"English",te:"Telugu",hi:"Hindi"};
    var lg=names[lang]||"English",show=function(list,note){
      var view=shrinkTo(c,0,0,c.width,c.height,1280);done=true;
      CUR={view:view,items:list,job:job};drawBoxes(pv,view,list);renderAll(list,((performance.now()-t0)/1000).toFixed(1));
      if(note)setStatus(list.length+" items so far. Looking closer…",true);
    };
    /* whole photo + 4 overlapping close-ups, all at the same time */
    var whole=askAI(c,[0,0,1,1],lg),parts=[[0,0],[.42,0],[0,.42],[.42,.42]].map(function(o){return askAI(c,[o[0],o[1],.58,.58],lg).catch(function(e){console.warn(e);return null})});
    var items=await whole;if(job!==JOB)return;
    show(items,true);
    var more=await Promise.all(parts);if(job!==JOB)return;
    more.forEach(function(l){(l||[]).forEach(function(x){if(x.box&&!items.some(function(y){return same(x,y)}))items.push(x)})});
    show(items);
    if(more.indexOf(null)>=0)setStatus(items.length+" items found. Some close-ups failed (the free AI limit may be reached).");
  }catch(e){
    console.warn(e);done=true;if(job===JOB)setTimeout(function(){setStatus("The item list could not be fetched: "+e.message+". Please try again.")});
    if(job===JOB)setStatus("The full item list is unavailable. Run python3 server.py with your Gemini API key, then try again.");
  }
}
/* Draws a named box around each detected object. box = [ymin,xmin,ymax,xmax] on a 0-1000 scale. */
function drawBoxes(pv,src,items){
  var c=document.createElement("canvas"),W=c.width=src.width,H=c.height=src.height,g=c.getContext("2d");
  g.drawImage(src,0,0,W,H);
  var col=["#e53935","#1e88e5","#43a047","#fb8c00","#8e24aa","#00897b","#d81b60","#3949ab"],fs=Math.max(16,Math.round(W/45));
  g.font="bold "+fs+"px sans-serif";g.textBaseline="middle";g.lineWidth=Math.max(3,W/350);
  items.forEach(function(it,n){
    var b=it.box;if(!b)return;
    var x=b[1]/1000*W,y=b[0]/1000*H,w=(b[3]-b[1])/1000*W,h=(b[2]-b[0])/1000*H,color=col[n%col.length];
    var text=(n+1)+". "+it.name,tw=g.measureText(text).width+12,th=fs+8,tx=Math.max(0,Math.min(x,W-tw)),ty=y>=th?y-th:y;
    g.strokeStyle=color;g.strokeRect(x,y,w,h);g.fillStyle=color;g.fillRect(tx,ty,tw,th);g.fillStyle="#fff";g.fillText(text,tx+6,ty+th/2);
  });
  pv.src=c.toDataURL("image/jpeg",.92);
}
function shrinkTo(src,x,y,w,h,max){
  var k=Math.min(1,max/Math.max(w,h)),c=document.createElement("canvas");
  c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext("2d").drawImage(src,x,y,w,h,0,0,c.width,c.height);return c;
}
/* area = [left, top, width, height] as fractions of the photo; boxes come back in whole-photo 0-1000 units */
async function askAI(src,area,language){
  var a=area,part=shrinkTo(src,a[0]*src.width,a[1]*src.height,a[2]*src.width,a[3]*src.height,1024);
  var r=await fetch("/api/sort",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({image:part.toDataURL("image/jpeg",.85).split(",")[1],media_type:"image/jpeg",language:language})});
  var j=await r.json();if(!r.ok)throw new Error(j.error||r.status);
  return (j.items||[]).filter(function(it){
    var b=it.box;if(a[2]===1||!b)return true;
    /* skip objects cut off by a close-up's inner edge */
    return !((a[0]>0&&b[1]<15)||(a[1]>0&&b[0]<15)||(a[0]+a[2]<.99&&b[3]>985)||(a[1]+a[3]<.99&&b[2]>985));
  }).map(function(it){
    var b=it.box;if(b)it.box=[a[1]*1000+b[0]*a[3],a[0]*1000+b[1]*a[2],a[1]*1000+b[2]*a[3],a[0]*1000+b[3]*a[2]];
    return it;
  });
}
function same(p,q){
  if(!p.box||!q.box)return false;
  var a=p.box,b=q.box,i=Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
  var A=(a[2]-a[0])*(a[3]-a[1]),B=(b[2]-b[0])*(b[3]-b[1]);
  var w=p.name.toLowerCase().split(" "),named=w.some(function(x){return x.length>2&&q.name.toLowerCase().indexOf(x)>=0});
  return i/(A+B-i)>.5||(named&&i/Math.min(A,B)>.5);
}
/* Tap a missed object on the photo to add it yourself. */
var CUR=null;
document.addEventListener("click",function(e){
  var pv=e.target;if(pv.id!=="pv"||!CUR||CUR.job!==JOB)return;
  var r=pv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1000,y=(e.clientY-r.top)/r.height*1000;
  var old=$("#addbox");if(old)old.remove();
  var d=document.createElement("div");d.id="addbox";d.className="card";d.style.marginTop="12px";
  var names=LABELS.filter(function(l){return l.name}).concat([["Comb","dry"],["Pen","dry"],["Keys","dry"],["Padlock","dry"],["Hair clip","dry"],["Earphones","ewaste"]].map(function(a){return{name:a[0],cat:a[1]}}));
  d.innerHTML='<label for="an">Name of the missed item</label><input id="an" list="anl" autocomplete="off"><datalist id="anl">'+names.map(function(l){return'<option value="'+l.name+'">'}).join("")+'</datalist><label for="ac">Type of waste</label><select id="ac">'+["wet","dry","sanitary","special_care","ewaste"].map(function(k){return'<option value="'+k+'">'+CATN[k]+"</option>"}).join("")+'</select><p><button type="button" class="btn p sm" id="aok">Add item</button> <button type="button" class="btn sm" id="ano">Cancel</button></p>';
  pv.parentNode.insertBefore(d,pv.nextSibling);
  $("#ac").value="dry";$("#an").focus();
  $("#an").addEventListener("input",function(){var v=this.value.toLowerCase(),m=names.filter(function(l){return l.name.toLowerCase()===v})[0];if(m)$("#ac").value=m.cat});
  $("#ano").onclick=function(){d.remove()};
  $("#aok").onclick=function(){
    var n=$("#an").value.trim();if(!n){$("#an").focus();return}
    CUR.items.push({name:n,category:$("#ac").value,box:[Math.max(0,y-60),Math.max(0,x-60),Math.min(1000,y+60),Math.min(1000,x+60)]});
    d.remove();drawBoxes(pv,CUR.view,CUR.items);renderAll(CUR.items);
  };
});
function renderAll(items,secs){
  items.forEach(function(i){i.tip=TIPS[i.category]||"Check with your collector."});
  if(!items.length){$("#res").innerHTML="";setStatus("No waste found in this photo. Try a clearer, closer photo.");return}
  setStatus(items.length+" items"+(secs?" found in "+secs+" seconds":"")+". Missed something? Tap it on the photo to add it.");
  $("#res").innerHTML='<div class="tw" style="margin-top:14px"><table><thead><tr><th>Item</th><th>Type of waste</th><th>Bin colour</th><th>Tip</th></tr></thead><tbody>'+items.map(function(i,n){var k=BINS[i.category]?i.category:"unclear",b=BINS[k];return"<tr><td>"+(n+1)+". "+esc(i.name)+"</td><td>"+CATN[k]+'</td><td><span class="bd s-'+b[1]+'">'+b[0]+"</span></td><td>"+esc(i.tip)+"</td></tr>"}).join("")+"</tbody></table></div>";
}
function render(r){
  var top=r[0];
  if(top.l.cat==="none")return;
  var sure=top.p>=.25,cat=sure?top.l.cat:"unclear",b=BINS[cat],conf=top.p>=.6?"High":sure?"Medium":"Low";
  var others=r.slice(1,3).filter(function(x){return x.l.cat!=="none"&&x.p>.1}).map(function(x){return x.l.name+" ("+BINS[x.l.cat][0]+")"});
  $("#res").innerHTML='<h2 style="font-size:1.25rem;margin:22px 0 8px">'+(sure?"Quick guess: "+esc(top.l.name):"Not sure")+'</h2><p><span class="bd s-'+b[1]+'">'+b[0]+"</span> "+CATN[cat]+" · Confidence: "+conf+"</p><p>"+(sure?TIPS[cat]:"Try a closer photo of one item, or check with your collector.")+"</p>"
    +(others.length?'<p class="small muted">It could also be: '+others.join(", ")+"</p>":"");
}
