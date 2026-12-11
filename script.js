(function(){
  document.documentElement.classList.add("js");
  var mob=document.getElementById("navMobile"),btn=document.getElementById("menuBtn");
  if(btn&&mob){
    btn.addEventListener("click",function(){
      var open=mob.classList.toggle("open");
      btn.setAttribute("aria-expanded",open);
      btn.setAttribute("aria-label",open?"Close menu":"Open menu");
      btn.innerHTML='<i data-lucide="'+(open?"x":"menu")+'"></i>';
      if(window.lucide)lucide.createIcons();
    });
    mob.addEventListener("click",function(e){if(e.target.tagName==="A"){mob.classList.remove("open");}});
  }
  var y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
  if(window.lucide)lucide.createIcons();

  var els=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  }else{els.forEach(function(el){el.classList.add("is-visible");});}

  var form=document.getElementById("contact-form"),sent=document.getElementById("sent");
  if(form){
    var EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var setErr=function(id,msg){var p=document.getElementById(id+"-err"),i=document.getElementById(id);p.textContent=msg||"";p.hidden=!msg;i.setAttribute("aria-invalid",!!msg);};
    var sendErr=document.getElementById("send-err"),btn=form.querySelector('button[type="submit"]');
    form.addEventListener("submit",function(e){
      e.preventDefault();
      var f=form.elements;
      var v={name:f["name"].value.trim(),email:f["email"].value.trim(),message:f["message"].value.trim()};
      setErr("name",v.name?"":"Please enter your name");
      setErr("email",EMAIL.test(v.email)?"":"Please enter a valid email");
      setErr("message",v.message?"":"Please enter a message");
      sent.hidden=true;sendErr.hidden=true;
      if(!v.name||!EMAIL.test(v.email)||!v.message){return;}
      btn.disabled=true;
      fetch(form.getAttribute("action")||"/",{
        method:"POST",
        headers:{"Content-Type":"application/x-www-form-urlencoded"},
        body:new URLSearchParams(new FormData(form)).toString()
      }).then(function(r){
        if(!r.ok)throw new Error("send failed");
        sent.hidden=false;form.reset();
      }).catch(function(){
        sendErr.hidden=false;
      }).then(function(){btn.disabled=false;});
    });
  }
})();

(function(){
  document.querySelectorAll(".gallery").forEach(function(g){
    var track=g.querySelector(".g-track"),cur=g.querySelector(".g-cur"),slides=track.children.length;
    function index(){return Math.min(slides-1,Math.max(0,Math.round(track.scrollLeft/track.clientWidth)));}
    function go(d){
      var i=Math.min(slides-1,Math.max(0,index()+d));
      track.scrollTo({left:i*track.clientWidth,behavior:"smooth"});
    }
    g.querySelector(".g-prev").addEventListener("click",function(){go(-1);});
    g.querySelector(".g-next").addEventListener("click",function(){go(1);});
    track.addEventListener("keydown",function(e){
      if(e.key==="ArrowLeft"){e.preventDefault();go(-1);}
      if(e.key==="ArrowRight"){e.preventDefault();go(1);}
    });
    track.addEventListener("scroll",function(){cur.textContent=index()+1;},{passive:true});
  });
})();
