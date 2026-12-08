"use strict";
load();
route();
if(ACCT)pullCloud();
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){navigator.serviceWorker.register("sw.js").catch(()=>{})}

function syncThemeBtns(){document.querySelectorAll("[data-theme-toggle]").forEach(b=>b.textContent=S.profile.theme==="dark"?"☀️":"🌙");const m=document.querySelector('meta[name=theme-color]');if(m)m.content=S.profile.theme==="dark"?"#0e1224":"#4f46e5"}
document.addEventListener("click",e=>{if(e.target.closest("[data-theme-toggle]")){S.profile.theme=S.profile.theme==="dark"?"light":"dark";save();applyTheme();syncThemeBtns()}});
syncThemeBtns();
