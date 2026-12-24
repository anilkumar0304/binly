"use strict";
Object.assign(TR,{"Starting your ride…":["మీ రైడ్ ప్రారంభమవుతోంది…","आपकी राइड शुरू हो रही है…"]});
var RIDE_BIKE='<svg class="veh vbike" viewBox="0 0 120 70" aria-hidden="true"><g class="bob"><path d="M30 42h34l9-12h10l12 22" fill="none" stroke="#2a7d3f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="28" y="34" width="26" height="6" rx="3" fill="#34413a"/><path d="M24 52l16-10M82 28h10" stroke="#34413a" stroke-width="4" stroke-linecap="round"/><path d="M48 20l-4 15" stroke="#2b6cb0" stroke-width="8" stroke-linecap="round"/><path d="M49 23l33 5" stroke="#2b6cb0" stroke-width="4" stroke-linecap="round"/><path d="M44 36l15 7-1 9" fill="none" stroke="#34413a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="12" r="7" fill="#f2c9a0"/><path d="M43 11a7 7 0 0 1 14 0z" fill="#2a7d3f"/></g><g class="whl"><circle cx="24" cy="52" r="12" fill="#fff" stroke="#34413a" stroke-width="4"/><path d="M24 41v22M13 52h22" stroke="#34413a" stroke-width="2"/></g><g class="whl"><circle cx="96" cy="52" r="12" fill="#fff" stroke="#34413a" stroke-width="4"/><path d="M96 41v22M85 52h22" stroke="#34413a" stroke-width="2"/></g></svg>',RIDE_AUTO='<svg class="veh vauto" viewBox="0 0 150 80" aria-hidden="true"><g class="bob"><path d="M16 58V28Q16 8 56 8h40l8 18 22 20v12z" fill="#f4c430"/><path d="M12 28Q12 6 56 6h42l8 22z" fill="#2a7d3f"/><rect x="24" y="31" width="62" height="17" rx="3" fill="#e3f3e7"/><path d="M96 29h10l14 17H96z" fill="#bfe3c8"/><circle cx="36" cy="41" r="7" fill="#2a7d3f"/><circle cx="53" cy="43" r="6" fill="#1f6330"/><circle cx="78" cy="36" r="6" fill="#f2c9a0"/><path d="M72 31a6 6 0 0 1 12 0z" fill="#34413a"/><circle cx="124" cy="50" r="3" fill="#fff"/></g><g class="whl"><circle cx="38" cy="64" r="12" fill="#fff" stroke="#34413a" stroke-width="4"/><path d="M38 53v22M27 64h22" stroke="#34413a" stroke-width="2"/></g><g class="whl"><circle cx="114" cy="66" r="10" fill="#fff" stroke="#34413a" stroke-width="4"/><path d="M114 57v18M105 66h18" stroke="#34413a" stroke-width="2"/></g></svg>';
// After sign-up or log-in: a bike rides across the screen, then a three-wheeler auto (about 2 seconds in all), then the rider dashboard opens.
function rideThenGo(){
  var rm=false;try{rm=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}catch(e){}
  if(rm){location.href="rider.html";return}
  var b=document.querySelector("#f button");if(b)b.disabled=true;
  var o=document.createElement("div");o.className="rideov";o.setAttribute("role","status");
  o.innerHTML='<p class="ridetxt">Starting your ride…</p><div class="rideroad"></div>'+RIDE_BIKE+RIDE_AUTO;
  document.body.appendChild(o);
  setTimeout(function(){location.href="rider.html"},2000);
}
var VEHICLES=["Bike / scooter","Auto rickshaw","Mini truck","Cart / e-cart"];
function rfield(id,label,type,extra){return'<div class="fl"><input id="'+id+'" type="'+type+'" placeholder=" " required '+(extra||"")+'><label for="'+id+'">'+label+"</label></div>"}
function riderAuth(mode){
  var login=mode==="login";
  $("#app").innerHTML='<div class="split"><div class="side"><span class="logo big"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></span><h1>Earn by moving waste.</h1><p>Accept nearby pickups, collect the fare and drop the waste at the dumping yard or recycling centre.</p></div>'
   +'<div class="form"><div class="fbox"><h2>'+(login?"Rider log in":"Become a Binly rider")+'</h2><p class="muted small">Binly Rider portal</p><form id="f" novalidate>'
   +(login?"":rfield("name","Full name","text",'autocomplete="name"'))
   +rfield("user",login?"Mobile number":"Mobile number (10 digits)","tel",'inputmode="numeric" autocomplete="username"'+(login?"":' maxlength="10"'))
   +(login?"":'<label for="veh">Vehicle</label><select id="veh">'+VEHICLES.map(function(v){return"<option>"+v+"</option>"}).join("")+"</select><div style=\"height:12px\"></div>"+rfield("vno","Vehicle number","text",'autocapitalize="characters"'))
   +rfield("pw","Password","password",'minlength="6" autocomplete="'+(login?"current-password":"new-password")+'"')
   +'<div class="err" id="err" role="alert"></div><button class="btn p w pill">'+(login?"Log in":"Create rider account")+"</button></form>"
   +(login?'<p class="center" style="margin:14px 0"><a href="#" data-act="forgot">Forgot password?</a></p>':"")
   +'<div style="margin-top:22px">'+(login?'<a class="btn w pill" href="rider-register.html">Create a rider account</a>':'<p class="small muted center">Already a rider? <a href="rider-login.html">Log in</a></p>')+'</div>'
   +'<p class="small center" style="margin-top:16px"><a href="login.html">Customer log in</a></p></div></div></div>';
  var fp=$("[data-act='forgot']");if(fp)fp.parentNode.remove();
  otpFlow({role:"collector",signup:!login,
    extra:'<label for="veh">Vehicle</label><select id="veh">'+VEHICLES.map(function(v){return"<option>"+v+"</option>"}).join("")+'</select><div style="height:12px"></div>'+rfield("vno","Vehicle number","text",'autocapitalize="characters"'),
    check:function(d){
      if(!login){
        d.vehicle=$("#veh").value;d.vehicleNo=$("#vno").value.trim().toUpperCase();
        if(d.vehicleNo.length<4)return "Enter your vehicle number.";
      }
      return "";
    },
    done:function(u){db.session=u.id;save();rideThenGo()}});
}
async function riderSubmit(login){
  var err=$("#err"),user=$("#user").value.replace(/\s/g,"").toLowerCase(),pw=$("#pw").value;
  if(pw.length<6){err.textContent="Password must be at least 6 characters.";return}
  var h=await hash(pw);
  if(login){
    if(user.length<3){err.textContent="Enter your mobile number.";return}
    var u=db.users.find(function(x){return x.role==="collector"&&x.user===user&&x.pw===h});
    if(!u){err.textContent="That mobile number and password don’t match any rider account.";return}
    db.session=u.id;save();rideThenGo();return;
  }
  var name=$("#name").value.trim(),vno=$("#vno").value.trim().toUpperCase();
  if(name.length<2){err.textContent="Enter your full name.";return}
  if(!/^[6-9]\d{9}$/.test(user)){err.textContent="Enter a valid 10-digit mobile number.";return}
  if(vno.length<4){err.textContent="Enter your vehicle number.";return}
  if(db.users.some(function(x){return x.user===user})){err.textContent="That mobile number is already registered. Try logging in.";return}
  var nu={id:nid(),role:"collector",name:name,user:user,phone:user,vehicle:$("#veh").value,vehicleNo:vno,pw:h,online:true,joined:Date.now()};
  db.users.push(nu);db.session=nu.id;save();rideThenGo();
}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-act='forgot']");if(!b)return;
  e.preventDefault();toast("For now, ask a Binly administrator to reset your password");
});
function riderPage(mode){
  start(function(){
    var u=me();if(u){location.href=DASH[u.role];return}
    riderAuth(mode);
  });
}
