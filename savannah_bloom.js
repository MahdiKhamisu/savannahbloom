



















// CONFIG: set FORM_ENDPOINT to a form service URL (e.g. Formspree, Web3Forms) to enable submissions.
const FORM_ENDPOINT = "";

const SERVICES = [[
    "Business Website Development",
    "Professional websites that introduce businesses,showcase services, and help customers get in touch.",
    "M3 5h18v14H3zM3 9h18"
],
 
[
    "E-commerce Website Development",
    "Online stores designed to help businesses showcase products and sell online.",
    "M6 6h15l-2 9H8zM6 6L5 3H2M9 20h.01M18 20h.01"
],

 [
    "Website Redesign",
    "Improve outdated websites with modern layouts, better usability, and responsive design.",
    "M4 4v6h6M20 20v-6h-6M20 10A8 8 0 006 6M4 14a8 8 0 0014 4"
],

 [
    "Landing Page Development",
    "Focused landing pages designed to promote services, products, or campaigns.",
    "M12 3l9 5-9 5-9-5zM3 14l9 5 9-5"
],

 [
    "Website Maintenance and Support",
    "Ongoing website updates, troubleshooting, and technical assistance.",
    "M14 7a4 4 0 01-5 5l-6 6 2 2 6-6a4 4 0 005-5z"
],

 [
    "Custom Web Applications",
    "Tailored web-based solutions for specific business needs.",
    "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"
]
];

const svc=document.getElementById("svc"),
fsvc=document.getElementById("fsvc");

SERVICES.forEach(([t,d,p])=>{
 svc.insertAdjacentHTML(
    "beforeend",
    `<article class="card">
    <div class="ic">

    <svg width="22" 
    height="22"
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor"
    stroke-width="2" 
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true">
    <path d="${p}"/>
    </svg>

    </div>
    
    <h3>
    ${t}
    </h3>
    
    <p>
    ${d}
    </p>
    
    <a class="more" href="#contact">
    Request this service →
    </a>
    
    </article>`);

 fsvc.insertAdjacentHTML("beforeend",

    `<li>
    <a href="#services">
    ${t}
    </a>
    </li>`);
});

document.getElementById("yr").textContent=new Date().getFullYear();

const tog=document.getElementById("tog"),menu=document.getElementById("menu");

tog.addEventListener("click",()=>{const o=menu.classList.toggle("open");

tog.setAttribute("aria-expanded",o)});

menu.addEventListener("click",e=>{if(e.target.closest("a")){menu.classList.remove("open");

tog.setAttribute("aria-expanded","false")}});

document.addEventListener("keydown",e=>{if(e.key==="Escape"){menu.classList.remove("open");
    
tog.setAttribute("aria-expanded","false")}});

const themeBtn=document.getElementById("theme"),mq=matchMedia("(prefers-color-scheme: dark)");

function isDark(){const t=document.documentElement.dataset.theme;
    
return t?t==="dark":mq.matches}

function paintTheme(){const d=isDark();   
themeBtn.textContent=d?"☀":"☾";themeBtn.setAttribute("aria-label",d?"Switch to light mode":"Switch to dark mode")}themeBtn.addEventListener("click",()=>{document.documentElement.dataset.theme=isDark()?"light":"dark";paintTheme()});
mq.addEventListener("change",paintTheme);paintTheme();
const f=document.getElementById("f"),st=document.getElementById("status"),sub=document.getElementById("sub");

function setErr(id,eid,msg){document.getElementById(eid).textContent=msg;
    
document.getElementById(id).setAttribute("aria-invalid",msg?"true":"false");return !msg}

function show(cls,msg){st.className=cls;st.textContent=msg}

f.addEventListener("submit",async e=>{
 e.preventDefault();st.className="";
 const v=n=>f.elements[n].value.trim();

 let ok=true;

 ok=setErr("name","e-name",v("name")?"":"Please enter your name.")&&ok;

 ok=setErr("email","e-email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))?"":"Please enter a valid email address.")&&ok;

 ok=setErr("type","e-type",v("type")?"":"Please select a project type.")&&ok;

 ok=setErr("msg","e-msg",v("message").length>=10?"":"Please describe your project (at least 10 characters).")&&ok;

 if(!ok){f.querySelector("[aria-invalid=true]").focus();return}

 if(!FORM_ENDPOINT){
    show(
        "bad","This form is not connected to a submission service yet, so your message was not sent. The site owner needs to set FORM_ENDPOINT.");return}
 
        sub.disabled=true;sub.textContent="Sending…";

 try{
  const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
  if(!r.ok)throw new Error();
  show("ok","Thank you! Your inquiry has been sent. We will get back to you soon.");f.reset();
 }
 
 catch(_){show("bad","Something went wrong and your message was not sent. Please try again later.")}
 finally{sub.disabled=false;sub.textContent="Send Project Inquiry"}
});

*/