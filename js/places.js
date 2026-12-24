"use strict";
var PBIAS=null,PSEQ=0,PTIMER=0,MAPOBJ=null,MAPSEL=null,MAPFOR="",RSEQ=0,RTIMER=0;
function placeField(id,label,ph){
  return '<label for="'+id+'">'+label+'</label><div class="pf"><input id="'+id+'" type="text" autocomplete="off" placeholder="'+ph+'" required><div class="sug" id="'+id+'-sug" hidden></div><input type="hidden" id="'+id+'-lat"><input type="hidden" id="'+id+'-lon"><div class="pfbtns"><button type="button" class="btn sm" data-act="map" data-for="'+id+'">Select from map</button><button type="button" class="btn sm" data-act="locate" data-for="'+id+'">Use my current location</button></div></div>';
}
function sgLabel(f){
  var p=f.properties||{},main=p.name||p.street||p.city||"",seen={};
  var parts=[p.street&&p.street!==main?(p.housenumber?p.housenumber+" ":"")+p.street:"",p.district||p.suburb||p.locality,p.city||p.county,p.state,p.country].filter(function(x){if(!x||x===main||seen[x])return false;seen[x]=1;return true});
  return{main:main,sub:parts.join(", ")};
}
function suggest(id,q){
  var n=++PSEQ,url="https://photon.komoot.io/api/?limit=6&lang=en&q="+encodeURIComponent(q)+(PBIAS?"&lat="+PBIAS[0]+"&lon="+PBIAS[1]:"");
  fetch(url).then(function(r){return r.json()}).then(function(j){
    var box=$("#"+id+"-sug");if(n!==PSEQ||!box)return;
    var fs=(j.features||[]).filter(function(f){return f.geometry&&f.geometry.coordinates});
    box.innerHTML=fs.length?fs.map(function(f){var l=sgLabel(f),c=f.geometry.coordinates;return'<button type="button" data-sg="'+id+'" data-lat="'+c[1]+'" data-lon="'+c[0]+'" data-text="'+esc([l.main,l.sub].filter(Boolean).join(", "))+'"><b>'+esc(l.main)+"</b><span>"+esc(l.sub)+"</span></button>"}).join(""):'<p class="small muted" style="padding:10px 14px;margin:0">No matching places found</p>';
    box.hidden=false;
  }).catch(function(){});
}
document.addEventListener("input",function(e){
  var t=e.target;if(!t.closest||!t.closest(".pf")||t.type!=="text")return;
  var id=t.id,q=t.value.trim(),box=$("#"+id+"-sug");
  $("#"+id+"-lat").value="";$("#"+id+"-lon").value="";clearTimeout(PTIMER);
  if(q.length<3){box.hidden=true;return}
  PTIMER=setTimeout(function(){suggest(id,q)},350);
});
function reverse(lat,lon,cb){
  var n=++RSEQ;
  fetch("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat="+lat+"&lon="+lon).then(function(r){return r.json()}).then(function(j){if(n===RSEQ)cb(j&&j.display_name?j.display_name:"")}).catch(function(){if(n===RSEQ)cb("")});
}
function locate(id){
  var bad=function(){toast("Couldn’t get your location. Allow location access and try again.")};
  if(!navigator.geolocation){bad();return}
  navigator.geolocation.getCurrentPosition(function(p){
    var la=p.coords.latitude,lo=p.coords.longitude;PBIAS=[la,lo];
    $("#"+id+"-lat").value=la;$("#"+id+"-lon").value=lo;picked(id);
    reverse(la,lo,function(t){$("#"+id).value=t||la.toFixed(5)+", "+lo.toFixed(5);picked(id)});
  },bad,{enableHighAccuracy:true,timeout:10000});
}
function loadLeaflet(){
  if(window.L)return Promise.resolve();
  return new Promise(function(res,rej){
    var l=document.createElement("link");l.rel="stylesheet";l.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";document.head.appendChild(l);
    var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";s.onload=res;s.onerror=rej;document.head.appendChild(s);
  });
}
function openMap(id){
  MAPFOR=id;var m=$("#mm");
  if(!m){m=document.createElement("div");m.id="mm";m.className="mm";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
    m.innerHTML='<div class="mbox"><div class="mh"><h3>Select location</h3><button type="button" class="btn sm" data-act="mclose">Cancel</button></div><div class="mapbox"><div id="map"></div><div class="mpin"></div></div><p id="maddr" class="small muted" style="margin:10px 0">Move the map to place the pin on your address.</p><button type="button" class="btn p w" data-act="mok">Confirm location</button></div>';
    document.body.appendChild(m)}
  m.hidden=false;MAPSEL=null;
  var la=parseFloat($("#"+id+"-lat").value),lo=parseFloat($("#"+id+"-lon").value),has=!isNaN(la)&&!isNaN(lo);
  loadLeaflet().then(function(){
    if(!MAPOBJ){MAPOBJ=L.map("map");L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap contributors"}).addTo(MAPOBJ);MAPOBJ.on("moveend",onMove)}
    MAPOBJ.invalidateSize();
    if(has)MAPOBJ.setView([la,lo],17);
    else if(PBIAS)MAPOBJ.setView(PBIAS,16);
    else{MAPOBJ.setView([22.5,79],5);
      if(navigator.geolocation)navigator.geolocation.getCurrentPosition(function(p){PBIAS=[p.coords.latitude,p.coords.longitude];MAPOBJ.setView(PBIAS,16)},function(){})}
  }).catch(function(){closeMap();toast("Couldn’t load the map. Check your internet connection.")});
}
function onMove(){
  var c=MAPOBJ.getCenter(),z=MAPOBJ.getZoom(),t=$("#maddr");MAPSEL=null;clearTimeout(RTIMER);
  if(z<14){t.textContent="Move the map to place the pin on your address.";return}
  t.textContent="Finding address…";
  RTIMER=setTimeout(function(){reverse(c.lat,c.lng,function(txt){MAPSEL={lat:c.lat,lon:c.lng,text:txt||c.lat.toFixed(5)+", "+c.lng.toFixed(5)};t.textContent=MAPSEL.text})},500);
}
function mapOk(){
  if(!MAPSEL){
    var c=MAPOBJ.getCenter();
    if(MAPOBJ.getZoom()<14){toast("Move the map to place the pin on your address.");return}
    MAPSEL={lat:c.lat,lon:c.lng,text:c.lat.toFixed(5)+", "+c.lng.toFixed(5)};
  }
  $("#"+MAPFOR).value=MAPSEL.text;$("#"+MAPFOR+"-lat").value=MAPSEL.lat;$("#"+MAPFOR+"-lon").value=MAPSEL.lon;
  PBIAS=[MAPSEL.lat,MAPSEL.lon];closeMap();picked(MAPFOR);
}
function closeMap(){var m=$("#mm");if(m)m.hidden=true}
document.addEventListener("click",function(e){
  var s=e.target.closest("[data-sg]");
  if(s){var id=s.dataset.sg;$("#"+id).value=s.dataset.text;$("#"+id+"-lat").value=s.dataset.lat;$("#"+id+"-lon").value=s.dataset.lon;PBIAS=[+s.dataset.lat,+s.dataset.lon];$("#"+id+"-sug").hidden=true;picked(id);return}
  if(!e.target.closest(".pf"))document.querySelectorAll(".sug").forEach(function(b){b.hidden=true});
  var b=e.target.closest("[data-act]");if(!b)return;var a=b.dataset.act;
  if(a==="map")openMap(b.dataset.for);
  if(a==="locate")locate(b.dataset.for);
  if(a==="mclose")closeMap();
  if(a==="mok")mapOk();
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeMap();document.querySelectorAll(".sug").forEach(function(b){b.hidden=true})}});
function picked(id){document.dispatchEvent(new CustomEvent("place-picked",{detail:{id:id}}))}
