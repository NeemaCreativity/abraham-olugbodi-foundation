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
    form.addEventListener("submit",function(e){
      e.preventDefault();
      var v={name:form.name.value.trim(),email:form.email.value.trim(),message:form.message.value.trim()};
      setErr("name",v.name?"":"Please enter your name");
      setErr("email",EMAIL.test(v.email)?"":"Please enter a valid email");
      setErr("message",v.message?"":"Please enter a message");
      if(!v.name||!EMAIL.test(v.email)||!v.message){sent.hidden=true;return;}
      // Demo only: connect this to a form service or backend to deliver messages.
      sent.hidden=false;form.reset();
    });
  }
})();
