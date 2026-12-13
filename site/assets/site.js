(function(){
var K="my-goals-lang",T="my-goals-theme",d=document.documentElement,L="en";
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
function s(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function apply(l){
  L=l;d.lang=l;d.dir=l==="ar"?"rtl":"ltr";var A=window.AR||{};
  document.querySelectorAll("[data-i18n]").forEach(function(e){
    if(e.dataset.en===undefined)e.dataset.en=e.innerHTML;
    var k=e.getAttribute("data-i18n");e.innerHTML=(l==="ar"&&A[k]!==undefined)?A[k]:e.dataset.en;});
  document.querySelectorAll("[data-i18n-ph]").forEach(function(e){
    if(e.dataset.phEn===undefined)e.dataset.phEn=e.getAttribute("placeholder")||"";
    var k=e.getAttribute("data-i18n-ph");e.setAttribute("placeholder",(l==="ar"&&A[k]!==undefined)?A[k]:e.dataset.phEn);});
  if(A._title){if(d.dataset.tEn===undefined)d.dataset.tEn=document.title;document.title=l==="ar"?A._title:d.dataset.tEn;}
  var b=document.getElementById("langBtn");if(b){b.textContent=l==="ar"?"EN":"ع";b.setAttribute("aria-label",l==="ar"?"English":"العربية");}
  document.dispatchEvent(new CustomEvent("masar:lang",{detail:l}));
}
window.MasarSite={
  get lang(){return L},
  t:function(k,en){return(L==="ar"&&window.AR&&window.AR[k]!==undefined)?window.AR[k]:en;},
  setLang:function(l){if(l!=="ar"&&l!=="en")return;s(K,l);apply(l);},
  toggleLang:function(){this.setLang(L==="ar"?"en":"ar");},
  toggleTheme:function(){var n=d.getAttribute("data-theme")==="dark"?"light":"dark";d.setAttribute("data-theme",n);s(T,n);
    var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",n==="dark"?"#0F172A":"#F1F5F9");}
};
document.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest("a[href]");
  if(a&&/^\/(app|login|signup|onboarding)(\?|#|$)/.test(a.getAttribute("href")))s(K,L); // keep the chosen language when entering the app
});
apply(document.body.hasAttribute("data-en-only")?"en":(g(K)==="ar"?"ar":"en"));
})();
