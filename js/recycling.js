"use strict";
var RTY={ewaste:"E-waste",scrap:"Scrap and metal",compost:"Compost and garden waste",dry:"Dry waste",other:"Recycling point"};
var RFILTER="all",RRES=[],RLOC=null,RMAP=null,RGROUP=null;
function recStatus(t,busy){var s=$("#rst");s.textContent=t||"";s.className="small muted"+(busy?" spin":"")}
function km(a,b,c,d){var r=Math.PI/180,x=Math.sin((c-a)*r/2),y=Math.sin((d-b)*r/2),h=x*x+Math.cos(a*r)*Math.cos(c*r)*y*y;return 12742*Math.asin(Math.sqrt(h))}
function osmTypes(t,name){
  var ty=[],y=function(k){return t[k]==="yes"};
  if(y("recycling:electrical_items")||y("recycling:small_electrical_appliances")||y("recycling:batteries")||y("recycling:computers")||y("recycling:mobile_phones")||/e-?waste|electronic/i.test(name))ty.push("ewaste");
  if(y("recycling:scrap_metal")||y("recycling:metal")||y("recycling:cans")||t.industrial==="scrap_yard"||t.shop==="scrap_yard"||/scrap|kabad|metal/i.test(name))ty.push("scrap");
  if(y("recycling:green_waste")||y("recycling:garden_waste")||y("recycling:organic")||y("recycling:biowaste")||/compost|bio.?gas|organic/i.test(name))ty.push("compost");
  if(y("recycling:paper")||y("recycling:cardboard")||y("recycling:plastic")||y("recycling:plastic_bottles")||y("recycling:glass")||y("recycling:glass_bottles")||y("recycling:clothes")||y("recycling:paper_packaging"))ty.push("dry");
  if(!ty.length)ty.push("other");
  return ty;
}
function osmPlace(el){
  var la=el.lat!==undefined?el.lat:(el.center&&el.center.lat),lo=el.lon!==undefined?el.lon:(el.center&&el.center.lon);
  if(la===undefined||lo===undefined)return null;
  var t=el.tags||{},name=t.name||t["name:en"]||"";
  return{id:"o"+el.id,name:name,lat:la,lon:lo,types:osmTypes(t,name),
    addr:[t["addr:housenumber"],t["addr:street"],t["addr:suburb"]||t["addr:city"]].filter(Boolean).join(", "),
    phone:t.phone||t["contact:phone"]||"",hours:t.opening_hours||""};
}
var WT=[
  ["food","Food waste","food waste composting centre","compost"],
  ["plastic","Plastic waste","plastic waste recycling centre","dry"],
  ["ewaste","Electronic waste","e-waste recycling centre","ewaste"],
  ["medical","Medical waste","biomedical waste collection centre","all"],
  ["paper","Paper waste","paper recycling centre","dry"],
  ["unsorted","Unsorted waste","waste recycling and disposal centre","all"]
],WSEL=null;
Object.assign(TR,{
"Pick your waste type and see nearby places on Google Maps.":["మీ వ్యర్థ రకాన్ని ఎంచుకుని Google Mapsలో దగ్గరలోని చోట్లను చూడండి.","अपना कचरा प्रकार चुनें और Google Maps पर पास की जगहें देखें।"],
"What waste do you have?":["మీ దగ్గర ఏ వ్యర్థం ఉంది?","आपके पास कौन सा कचरा है?"],
"Food waste":["ఆహార వ్యర్థాలు","खाद्य कचरा"],"Plastic waste":["ప్లాస్టిక్ వ్యర్థాలు","प्लास्टिक कचरा"],
"Electronic waste":["ఎలక్ట్రానిక్ వ్యర్థాలు","इलेक्ट्रॉनिक कचरा"],"Medical waste":["వైద్య వ్యర్థాలు","चिकित्सा कचरा"],
"Paper waste":["కాగిత వ్యర్థాలు","कागज़ का कचरा"],"Unsorted waste":["వేరు చేయని వ్యర్థాలు","बिना छाँटा कचरा"],
"Find on Google Maps":["Google Mapsలో వెతకండి","Google Maps पर खोजें"],
"Leave the address empty to use your device location in Google Maps.":["చిరునామా ఖాళీగా ఉంచితే Google Maps మీ పరికరం స్థానాన్ని ఉపయోగిస్తుంది.","पता खाली छोड़ें तो Google Maps आपके डिवाइस की लोकेशन इस्तेमाल करेगा।"],
"Choose a waste type first.":["ముందుగా వ్యర్థ రకాన్ని ఎంచుకోండి.","पहले कचरे का प्रकार चुनें।"],
"Keep needles and medicines separate from other waste, and call the centre before you go.":["సూదులు, మందులను ఇతర వ్యర్థాల నుండి వేరుగా ఉంచండి, వెళ్లే ముందు కేంద్రానికి ఫోన్ చేయండి.","सुइयों और दवाओं को दूसरे कचरे से अलग रखें और जाने से पहले केंद्र को फोन करें।"],
"Nearby places from OpenStreetMap and Binly":["OpenStreetMap, Binly నుండి దగ్గరి చోట్లు","OpenStreetMap और Binly से पास की जगहें"]
});
function wNote(t){$("#wnote").textContent=t||""}
function openGoogleMaps(){
  if(!WSEL){wNote("Choose a waste type first.");return}
  var q=WSEL[2],la=parseFloat($("#rp-lat").value),lo=parseFloat($("#rp-lon").value),txt=$("#rp").value.trim();
  var R=parseInt($("#rad").value,10),z=R<=5000?14:(R<=10000?13:12),url;
  if(!isNaN(la)&&!isNaN(lo))url="https://www.google.com/maps/search/"+encodeURIComponent(q)+"/@"+la+","+lo+","+z+"z";
  else if(txt)url="https://www.google.com/maps/search/"+encodeURIComponent(q+" near "+txt);
  else url="https://www.google.com/maps/search/"+encodeURIComponent(q+" near me");
  window.open(url,"_blank","noopener");
}
function recInit(){
  $("#rpf").innerHTML=placeField("rp","Where are you?","Search address");
  document.addEventListener("place-picked",function(e){if(e.detail.id==="rp")recSearch()});
  $("#rad").addEventListener("change",function(){if(RLOC)recSearch()});
  $("#wt").innerHTML=WT.map(function(w){return'<button type="button" class="chip" aria-pressed="false" data-w="'+w[0]+'">'+w[1]+"</button>"}).join("");
  $("#wt").addEventListener("click",function(e){
    var b=e.target.closest("[data-w]");if(!b)return;
    WSEL=WT.filter(function(w){return w[0]===b.dataset.w})[0];RFILTER=WSEL[3];
    document.querySelectorAll("#wt .chip").forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)});
    wNote(WSEL[0]==="medical"?"Keep needles and medicines separate from other waste, and call the centre before you go.":"");
    if(RRES.length)recShow();
  });
  $("#gm").addEventListener("click",openGoogleMaps);
  $("#rp").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();openGoogleMaps()}});
}
function recSearch(){
  var la=parseFloat($("#rp-lat").value),lo=parseFloat($("#rp-lon").value);
  if(isNaN(la)||isNaN(lo))return;
  RLOC=[la,lo];var R=parseInt($("#rad").value,10),a="(around:"+R+","+la+","+lo+")";
  recStatus("Searching nearby places…",true);$("#rlist").innerHTML="";
  var q='[out:json][timeout:25];(nwr["amenity"="recycling"]'+a+';nwr["amenity"="waste_transfer_station"]'+a+';nwr["amenity"="waste_disposal"]'+a+';nwr["industrial"="scrap_yard"]'+a+';nwr["shop"="scrap_yard"]'+a+');out center tags 80;';
  fetch("https://overpass-api.de/api/interpreter",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"data="+encodeURIComponent(q)})
  .then(function(r){if(!r.ok)throw new Error("overpass");return r.json()})
  .then(function(j){
    RRES=(j.elements||[]).map(osmPlace).filter(Boolean);
    (db.points||[]).forEach(function(p){RRES.push({id:p.id,name:p.name,lat:p.lat,lon:p.lon,types:p.types,addr:p.addr,phone:p.phone,hours:p.hours,binly:true})});
    RRES.forEach(function(p){p.km=km(la,lo,p.lat,p.lon)});
    RRES=RRES.filter(function(p){return p.km<=R/1000}).sort(function(a,b){return a.km-b.km});
    recShow();
  }).catch(function(){recStatus("Couldn’t load nearby places. Check your internet connection and try again.")});
}
function recShow(){
  var list=RRES.filter(function(p){return RFILTER==="all"||p.types.indexOf(RFILTER)>=0}).slice(0,40);
  if(!list.length){recStatus("No places found. Try a wider search distance.");$("#rlist").innerHTML="";recMap([]);return}
  recStatus("");
  $("#rlist").innerHTML=list.map(function(p){
    var tags=p.types.map(function(t){return'<span class="tag">'+RTY[t]+"</span>"}).join("");
    var meta=[p.addr?esc(p.addr):"",p.phone?'<a href="tel:'+esc(String(p.phone).replace(/[^0-9+]/g,""))+'">'+esc(p.phone)+"</a>":"",p.hours?esc(p.hours):""].filter(Boolean).join(" · ");
    return'<div class="rp"><div><b>'+(p.name?esc(p.name):"Recycling point")+"</b>"+(p.binly?' <span class="bd s-g">Listed by Binly</span>':"")+'<div class="tags">'+tags+'</div><p class="small muted" style="margin:0">'+meta+'</p></div><div class="side"><b>'+p.km.toFixed(1)+' km</b><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='+p.lat+","+p.lon+'">Directions</a><a target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat='+p.lat+"&mlon="+p.lon+"#map=18/"+p.lat+"/"+p.lon+'">View on map</a></div></div>';
  }).join("");
  recMap(list);
}
function recMap(list){
  var box=$("#rmap");
  if(!list.length||!RLOC){box.hidden=true;return}
  loadLeaflet().then(function(){
    box.hidden=false;
    if(!RMAP){RMAP=L.map("rmap");L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap contributors"}).addTo(RMAP);RGROUP=L.layerGroup().addTo(RMAP)}
    RGROUP.clearLayers();RMAP.invalidateSize();
    var pts=[RLOC];
    L.circleMarker(RLOC,{radius:8,color:"#fff",weight:2,fillColor:"#2b6cb0",fillOpacity:1}).addTo(RGROUP);
    list.forEach(function(p){
      var d=document.createElement("div");d.textContent=p.name||"Recycling point";pts.push([p.lat,p.lon]);
      L.circleMarker([p.lat,p.lon],{radius:8,color:"#fff",weight:2,fillColor:"#2a7d3f",fillOpacity:1}).bindPopup(d).addTo(RGROUP);
    });
    RMAP.fitBounds(L.latLngBounds(pts).pad(.2));
  }).catch(function(){box.hidden=true});
}
