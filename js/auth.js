"use strict";
function chooser(){
  $("#app").innerHTML='<div class="authwrap"><div class="card auth"><h2>Log in to Binly</h2><p class="muted">Choose how you use Binly.</p><div class="roles">'+Object.keys(ROLES).map(function(r){return'<a href="'+(r==="collector"?"rider-login.html":"login.html?role="+r)+'">'+ROLES[r].label+"<span>›</span></a>"}).join("")+"</div></div></div>";
}
function field(id,label,type,extra){return'<label for="'+id+'">'+label+'</label><input id="'+id+'" type="'+type+'" required '+(extra||"")+">"}
function auth(mode,role){
  var login=mode==="login",R=ROLES[role],org=role==="organisation";
  var alt=login?(R.self?'<a class="btn w pill" href="register.html?role='+role+'">Create new account</a>':'<p class="small muted center">Accounts for this role are created by a Binly administrator.</p>'):'<p class="small muted center">Already have an account? <a href="login.html?role='+role+'">Log in</a></p>';
  $("#app").innerHTML='<div class="split"><div class="side"><span class="logo big"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.5 6-7"/></svg></span><h1>Sort your waste the smart way.</h1><p>Request pickups, track them, and report garbage on the road to your city team.</p></div><div class="form"><div class="fbox"><h2>'+(login?"Log into Binly":"Create your Binly account")+'</h2><p class="muted small">'+R.label+'</p><form id="f" novalidate>'+(org&&!login?'<div class="fl"><input id="name" placeholder=" " required autocomplete="organization"><label for="name">School or colony name</label></div>':"")+'<div class="fl"><input id="user" placeholder=" " required autocomplete="username" autocapitalize="none"><label for="user">Mobile number, username or email</label></div><div class="fl"><input id="pw" type="password" placeholder=" " required minlength="6" autocomplete="'+(login?"current-password":"new-password")+'"><label for="pw">Password</label></div><div class="err" id="err" role="alert"></div><button class="btn p w pill">'+(login?"Log in":"Create account")+'</button></form>'+(login?'<p class="center" style="margin:14px 0"><a href="#" data-act="forgot">Forgot password?</a></p>':"")+'<div style="margin-top:22px">'+alt+'</div>'+(role==="admin"?'<p class="hint">Demo administrator: admin / admin123</p>':"")+'<p class="small center" style="margin-top:16px"><a href="login.html">Other roles</a></p></div></div></div>';
  if(!R.self){$("#f").addEventListener("submit",function(e){e.preventDefault();submitAuth(login,role)});return}
  var fp=$("[data-act='forgot']");if(fp)fp.parentNode.remove();
  otpFlow({role:role,signup:!login,nameLabel:org?"School or colony name":"Full name",
    check:function(d){
      return "";
    },
    done:function(u){db.session=u.id;save();location.href=DASH[u.role]}});
}
async function submitAuth(login,role){
  var err=$("#err"),user=$("#user").value.trim().toLowerCase(),pw=$("#pw").value;
  if(user.length<3||/\s/.test(user)){err.textContent="Enter your mobile number, username or email (no spaces).";return}
  if(pw.length<6){err.textContent="Password must be at least 6 characters.";return}
  var h=await hash(pw);
  if(login){
    var u=db.users.find(function(x){return x.user===user&&x.role===role&&x.pw===h});
    if(!u){err.textContent="That login and password don’t match any account for this role.";return}
    db.session=u.id;save();location.href=DASH[u.role];return;
  }
  var name=role==="organisation"?$("#name").value.trim():user;
  if(!name){err.textContent="Enter the name of your school or colony.";return}
  if(db.users.some(function(x){return x.user===user})){err.textContent="That login is already registered. Try logging in.";return}
  var nu={id:nid(),role:role,name:name,user:user,pw:h};db.users.push(nu);db.session=nu.id;save();location.href=DASH[role];
}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-act='forgot']");if(!b)return;
  e.preventDefault();toast("For now, ask a Binly administrator to reset your password");
});
function authPage(mode){
  start(function(){
    var u=me();if(u){location.href=DASH[u.role];return}
    var r=new URLSearchParams(location.search).get("role");
    if(r==="collector"){location.href=mode==="login"?"rider-login.html":"rider-register.html";return}
    if(!ROLES[r]){if(mode==="login")return chooser();location.href="register.html?role=household";return}
    if(mode==="register"&&!ROLES[r].self){location.href="login.html?role="+r;return}
    auth(mode,r);
  });
}
