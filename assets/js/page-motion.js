/* JMB MEDIA — shared page motion. No libraries, network calls, or continuous JS loops. */
(function(){
  "use strict";
  var body=document.body;
  if(!body||body.dataset.jmbMotionReady==="true")return;
  body.dataset.jmbMotionReady="true";
  body.classList.add("jmb-motion-enabled");
  var reduced=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* TV already has its own cinematic ambient background; avoid stacking duplicate effects there. */
  if(!document.querySelector(".jmb-cinema-bg")){
    var scene=document.createElement("div");
    scene.className="jmb-motion-scene";
    scene.setAttribute("aria-hidden","true");
    scene.innerHTML='<span class="jmb-motion-orb jmb-motion-orb--coral"></span><span class="jmb-motion-orb jmb-motion-orb--cyan"></span><span class="jmb-motion-orb jmb-motion-orb--lilac"></span><span class="jmb-motion-glide"></span>';
    body.insertBefore(scene,body.firstChild);
  }

  var header=document.querySelector(".site-header,.tv-topbar");
  if(header&&!reduced)header.classList.add("jmb-motion-header");

  var hero=document.querySelector("main > .hero,main > .page-hero,main > .tv-seo-intro");
  if(hero&&!reduced&&!hero.classList.contains("jmb-reveal"))hero.classList.add("jmb-motion-hero");

  if(reduced)return;
  var targets=Array.prototype.slice.call(document.querySelectorAll("main > section,.copyright-content > section"));
  targets=targets.filter(function(el){
    if(el===hero||el.classList.contains("jmb-reveal")||el.hasAttribute("hidden"))return false;
    if(el.classList.contains("hidden")||el.closest("[hidden]"))return false;
    if(el.getAttribute("aria-hidden")==="true")return false;
    try{return window.getComputedStyle(el).display!=="none";}catch(e){return true;}
  });
  if(!targets.length)return;
  if(!("IntersectionObserver" in window)){
    targets.forEach(function(el){el.classList.add("jmb-motion-section","is-visible");});
    return;
  }
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting)return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },{threshold:0.04,rootMargin:"0px 0px -22px 0px"});
  targets.forEach(function(el){el.classList.add("jmb-motion-section");observer.observe(el);});
  /* Fail open: content never stays hidden if an observer is interrupted. */
  window.setTimeout(function(){
    targets.forEach(function(el){
      if(el.classList.contains("jmb-motion-section"))el.classList.add("is-visible");
    });
    observer.disconnect();
  },2600);
})();
