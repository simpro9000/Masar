// Thin wrapper around supabase-js. Loaded only on login.html and onboarding.html (the app itself stays local-only).
(function(){
var C=window.MASAR_CONFIG||{};
var ok=!!(C.url&&C.key&&C.url.indexOf("YOUR_")<0&&C.key.indexOf("YOUR_")<0&&window.supabase);
var sb=ok?window.supabase.createClient(C.url,C.key,{auth:{flowType:"pkce",persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
function fail(m){return Promise.reject(new Error(m))}
window.MasarAuth={
  ready:ok,
  signInWithGoogle:function(){
    if(!sb)return fail("not-configured");
    return sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+"/login"}}).then(function(r){if(r.error)throw r.error;});
  },
  // calls cb(session) once a session exists (initial load, or right after the Google redirect)
  onSession:function(cb){
    if(!sb)return;var fired=false;
    sb.auth.onAuthStateChange(function(ev,session){
      if(session&&!fired&&(ev==="INITIAL_SESSION"||ev==="SIGNED_IN")){fired=true;setTimeout(function(){cb(session)},0);}
      if(!session&&ev==="INITIAL_SESSION")setTimeout(function(){document.dispatchEvent(new CustomEvent("masar:nosession"))},0);
    });
  },
  getProfile:function(uid){
    return sb.from("profiles").select("display_name,lang,min_target,onboarded").eq("id",uid).maybeSingle().then(function(r){if(r.error)throw r.error;return r.data;});
  },
  saveProfile:function(uid,patch){
    patch.id=uid;
    return sb.from("profiles").upsert(patch,{onConflict:"id"}).then(function(r){if(r.error)throw r.error;});
  },
  signOut:function(){return sb?sb.auth.signOut():Promise.resolve();},
  route:function(session){
    return this.getProfile(session.user.id).then(function(p){location.replace(p&&p.onboarded?"/app":"/onboarding");});
  }
};
})();
