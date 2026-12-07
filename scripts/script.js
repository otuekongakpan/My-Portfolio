(function(){
  var modes=["developer","annotation"],btns=document.querySelectorAll(".seg button"),seg=document.querySelector(".seg");
  // split headlines into words for the reveal
  document.querySelectorAll("h1[data-for]").forEach(function(h){
    var words=h.textContent.trim().split(/\s+/);
    h.setAttribute("aria-label",h.textContent.trim());
    h.innerHTML=words.map(function(w,i){return '<span class="w" aria-hidden="true"><span style="--i:'+i+'">'+w+'</span></span> '}).join("");
  });
  // scroll reveal
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if("IntersectionObserver" in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll(".proj,.scan>div,.card").forEach(function(el){el.classList.add("rv");io.observe(el)});
  }
  function set(m,push){
    if(modes.indexOf(m)<0)m="developer";
    seg.dataset.mode=m;
    document.querySelectorAll("[data-for]").forEach(function(e){e.classList.toggle("on",e.dataset["for"]===m)});
    btns.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.mode===m))});
    document.title="Otuekong Akpan | "+(m==="developer"?"Web Developer":"Data Annotation Specialist");
    if(push)history.replaceState(null,"","#"+m);
  }
  btns.forEach(function(b){b.addEventListener("click",function(){set(b.dataset.mode,true)})});
  window.addEventListener("hashchange",function(){set(location.hash.slice(1),false)});
  set(location.hash.slice(1),false);
})();
