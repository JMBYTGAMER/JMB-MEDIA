/* JMB MEDIA — signature motion system. Event-driven cursor particles; no idle animation loop. */
(function(){
  "use strict";
  var body=document.body;
  if(!body||body.dataset.jmbMotionReady==="true")return;
  body.dataset.jmbMotionReady="true";
  body.classList.add("jmb-motion-enabled");
  var reduced=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* TV has its own cinematic light field; other pages get the shared ambient backdrop. */
  if(!document.querySelector(".jmb-cinema-bg")){
    var scene=document.createElement("div");
    scene.className="jmb-motion-scene";
    scene.setAttribute("aria-hidden","true");
    scene.innerHTML='<span class="jmb-motion-orb jmb-motion-orb--coral"></span><span class="jmb-motion-orb jmb-motion-orb--cyan"></span><span class="jmb-motion-orb jmb-motion-orb--lilac"></span><span class="jmb-motion-glide"></span>';
    body.insertBefore(scene,body.firstChild);
  }

  /* Floating outlined squares appear on every page, including the TV experience. */
  if(!reduced){
    var field=document.createElement("div");
    field.className="jmb-motion-squares";
    field.setAttribute("aria-hidden","true");
    var squares=[
      ["7%","72%","34px","0s","19s","-12deg"],["17%","29%","22px","-6s","23s","18deg"],
      ["31%","86%","48px","-11s","28s","-21deg"],["55%","17%","28px","-3s","20s","12deg"],
      ["69%","74%","38px","-14s","26s","-9deg"],["84%","32%","24px","-8s","21s","22deg"],
      ["93%","82%","46px","-17s","29s","-17deg"],["43%","49%","18px","-4s","18s","30deg"]
    ];
    squares.forEach(function(s){
      var node=document.createElement("span");
      node.className="jmb-motion-square";
      node.style.setProperty("--x",s[0]);node.style.setProperty("--y",s[1]);
      node.style.setProperty("--size",s[2]);node.style.setProperty("--delay",s[3]);
      node.style.setProperty("--duration",s[4]);node.style.setProperty("--tilt",s[5]);
      field.appendChild(node);
    });
    body.insertBefore(field,body.firstChild);
  }

  var header=document.querySelector(".site-header,.tv-topbar");
  if(header&&!reduced)header.classList.add("jmb-motion-header");
  var hero=document.querySelector("main > .hero,main > .page-hero,main > .tv-seo-intro");
  if(hero&&!reduced&&!hero.classList.contains("jmb-reveal"))hero.classList.add("jmb-motion-hero");

  /* Only desktop mouse/trackpad: touch screens do not get a cursor overlay. */
  var finePointer=window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  if(!reduced&&finePointer){
    var canvas=document.createElement("canvas");
    canvas.className="jmb-motion-canvas";
    canvas.setAttribute("aria-hidden","true");
    body.appendChild(canvas);
    var ctx=canvas.getContext&&canvas.getContext("2d");
    if(ctx){
      var particles=[],raf=0,lastFrame=0,lastMove=0;
      var pointer={x:-1000,y:-1000,lastX:-1000,lastY:-1000};
      var dpr=1,maxParticles=46;
      function resize(){
        dpr=Math.min(window.devicePixelRatio||1,1.35);
        canvas.width=Math.round(window.innerWidth*dpr);
        canvas.height=Math.round(window.innerHeight*dpr);
        canvas.style.width=window.innerWidth+"px";
        canvas.style.height=window.innerHeight+"px";
        ctx.setTransform(dpr,0,0,dpr,0,0);
      }
      function addParticle(x,y,vx,vy,size,life,hue){
        if(particles.length>=maxParticles)particles.shift();
        particles.push({x:x,y:y,vx:vx,vy:vy,size:size,life:life,maxLife:life,hue:hue});
      }
      function requestFrame(){if(!raf)raf=window.requestAnimationFrame(draw);}
      function draw(now){
        raf=0;
        var dt=lastFrame?Math.min(32,now-lastFrame):16;
        lastFrame=now;
        ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
        var keep=[];
        for(var i=0;i<particles.length;i++){
          var p=particles[i];p.life-=dt;
          if(p.life<=0)continue;
          var dx=pointer.x-p.x,dy=pointer.y-p.y,dist=Math.sqrt(dx*dx+dy*dy);
          if(now-lastMove<650&&dist>2&&dist<150){p.vx+=dx*.000035*dt;p.vy+=dy*.000035*dt;}
          p.x+=p.vx*dt*.06;p.y+=p.vy*dt*.06;
          p.vx*=.986;p.vy*=.986;
          var alpha=Math.max(0,p.life/p.maxLife);
          ctx.globalAlpha=alpha*.84;
          ctx.fillStyle="hsl("+p.hue+" 100% 76%)";
          ctx.shadowColor="hsla("+p.hue+",100%,65%,.8)";
          ctx.shadowBlur=7;
          ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
          keep.push(p);
        }
        ctx.globalAlpha=1;ctx.shadowBlur=0;
        particles=keep;
        if(particles.length){requestFrame();}else{lastFrame=0;}
      }
      function onMove(e){
        if(e.pointerType==="touch")return;
        var x=e.clientX,y=e.clientY,dx=x-pointer.lastX,dy=y-pointer.lastY;
        pointer.x=x;pointer.y=y;lastMove=performance.now();
        var distance=Math.sqrt(dx*dx+dy*dy);
        if(distance>3){
          var count=Math.min(3,Math.max(1,Math.floor(distance/22)+1));
          for(var i=0;i<count;i++){
            var spread=(Math.random()-.5)*12;
            addParticle(x+spread,y+spread,(Math.random()-.5)*.9,(Math.random()-.5)*.9,.8+Math.random()*1.65,480+Math.random()*260,190+Math.random()*35);
          }
        }
        pointer.lastX=x;pointer.lastY=y;
        if(particles.length)requestFrame();
      }
      function onPress(e){
        if(e.pointerType==="touch"||e.button!==0)return;
        pointer.x=e.clientX;pointer.y=e.clientY;lastMove=performance.now();
        for(var i=0;i<particles.length;i++){
          var p=particles[i],dx=p.x-pointer.x,dy=p.y-pointer.y,dist=Math.sqrt(dx*dx+dy*dy);
          if(dist<165&&dist>1){var push=(165-dist)/165*3;p.vx+=(dx/dist)*push;p.vy+=(dy/dist)*push;}
        }
        var total=19;
        for(var n=0;n<total;n++){
          var angle=(Math.PI*2*n/total)+(Math.random()-.5)*.22;
          var speed=1.5+Math.random()*3.2;
          addParticle(pointer.x,pointer.y,Math.cos(angle)*speed,Math.sin(angle)*speed,.9+Math.random()*1.8,520+Math.random()*340,195+Math.random()*28);
        }
        requestFrame();
      }
      function clearParticles(){
        particles.length=0;ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
        if(raf)window.cancelAnimationFrame(raf);raf=0;lastFrame=0;
      }
      resize();
      window.addEventListener("resize",resize,{passive:true});
      window.addEventListener("pointermove",onMove,{passive:true});
      window.addEventListener("pointerdown",onPress,{passive:true});
      window.addEventListener("blur",clearParticles);
      document.addEventListener("visibilitychange",function(){if(document.hidden)clearParticles();});
    }
  }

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
      entry.target.classList.add("is-visible");observer.unobserve(entry.target);
    });
  },{threshold:.04,rootMargin:"0px 0px -22px 0px"});
  targets.forEach(function(el){el.classList.add("jmb-motion-section");observer.observe(el);});
  window.setTimeout(function(){
    targets.forEach(function(el){if(el.classList.contains("jmb-motion-section"))el.classList.add("is-visible");});
    observer.disconnect();
  },2600);
})();
