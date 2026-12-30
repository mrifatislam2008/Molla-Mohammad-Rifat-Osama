(() => {
  "use strict";
  const roleNames = [
    "Android App Developer",
    "Website Developer",
    "Technology Enthusiast",
    "Cybersecurity Learner",
    "API & Software Projects"
  ];
  const roleElement = document.getElementById("roleText");
  if (roleElement) {
    let index=0;
    window.setInterval(()=>{
      roleElement.classList.add("role-changing");
      window.setTimeout(()=>{
        index=(index+1)%roleNames.length;
        roleElement.textContent=roleNames[index];
        roleElement.classList.remove("role-changing");
      },220);
    },2600);
  }

  const menuToggle=document.getElementById("menuToggle");
  const siteNav=document.getElementById("siteNav");
  if(menuToggle && siteNav){
    menuToggle.addEventListener("click",()=>{
      const open=siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded",String(open));
      menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
    });
    siteNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded","false");
    }));
  }

  const groupsRoot=document.getElementById("socialGroups");
  const socialGroups=window.RIFAT_SOCIAL_LINKS||[];
  const iconMap={Facebook:"f",Telegram:"➤",GitHub:"⌘",YouTube:"▶",TikTok:"♪",Discord:"◉","X (Twitter)":"𝕏",Instagram:"◎"};
  if(groupsRoot){
    socialGroups.forEach(group=>{
      const section=document.createElement("section");
      section.className="social-group reveal";
      const heading=document.createElement("h3");
      const label=document.createElement("span");
      label.textContent=String(group.links.length).padStart(2,"0")+" LINKS";
      heading.textContent=(iconMap[group.title]||"↗")+"  "+group.title;
      heading.appendChild(label);
      const links=document.createElement("div");
      links.className="social-links";
      group.links.forEach(item=>{
        const a=document.createElement("a");
        a.className="social-link";
        const left=document.createElement("span");
        const strong=document.createElement("strong");
        strong.textContent=item.label;
        const small=document.createElement("small");
        small.textContent=item.url && item.url!=="#" ? new URL(item.url).hostname : "Add your public profile URL";
        left.append(strong,small);
        const arrow=document.createElement("span");
        arrow.className="out";
        arrow.textContent="↗";
        a.append(left,arrow);
        if(item.url && item.url!=="#"){
          a.href=item.url;a.target="_blank";a.rel="noopener noreferrer";
        }else{
          a.href="#";a.classList.add("placeholder");
          a.title="Replace # with your real public URL in js/links.js";
          a.addEventListener("click",e=>e.preventDefault());
        }
        links.appendChild(a);
      });
      section.append(heading,links);
      groupsRoot.appendChild(section);
    });
  }

  const year=document.getElementById("year");
  if(year) year.textContent=new Date().getFullYear();

  const progress=document.getElementById("scrollProgress");
  const backTop=document.getElementById("backTop");
  const updateScroll=()=>{
    const max=document.documentElement.scrollHeight-window.innerHeight;
    if(progress) progress.style.width=(max>0?window.scrollY/max*100:0)+"%";
    if(backTop) backTop.classList.toggle("show",window.scrollY>420);
  };
  window.addEventListener("scroll",updateScroll,{passive:true});
  updateScroll();
  backTop?.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

  const revealEls=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
    }),{threshold:.12});
    revealEls.forEach(el=>observer.observe(el));
  }else revealEls.forEach(el=>el.classList.add("visible"));

  // Subtle pointer glow for desktop, disabled for touch/reduced-motion users.
  if(matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches){
    document.addEventListener("pointermove",e=>{
      document.documentElement.style.setProperty("--pointer-x",e.clientX+"px");
      document.documentElement.style.setProperty("--pointer-y",e.clientY+"px");
    },{passive:true});
  }
})();