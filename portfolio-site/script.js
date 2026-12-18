const scene=document.getElementById("scene"),hero=document.getElementById("hero"),sls=[...scene.children],bar=document.getElementById("bar");
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let px=0,py=0;
function draw(){
 const r=hero.getBoundingClientRect(),span=hero.offsetHeight-innerHeight;
 const p=reduce?.6:Math.min(1,Math.max(0,-r.top/Math.max(1,span)));
 scene.style.transform="rotateX("+(-8-py*8-p*14)+"deg) rotateY("+(-18+px*14+p*10)+"deg)";
 sls.forEach((el,i)=>{el.style.transform="translate3d("+(i*p*32)+"px,"+(-i*p*12)+"px,"+(i*p*100-130*p)+"px)"});
 bar.style.width=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+"%";
}
addEventListener("scroll",draw,{passive:true});addEventListener("resize",draw);
addEventListener("pointermove",e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;draw()});
draw();
document.querySelectorAll(".card").forEach(c=>{
 c.addEventListener("pointermove",e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
  c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%");
  if(!reduce)c.style.transform="rotateY("+((x-.5)*10)+"deg) rotateX("+(-(y-.5)*10)+"deg) translateZ(8px)"});
 c.addEventListener("pointerleave",()=>c.style.transform="");
});

const root=document.documentElement;root.classList.add("js");
const roles=["Web developer","Video editor","Software engineer"],rl=document.getElementById("role");
let ri=0,ci=0,del=false;
function type(){const w=roles[ri];ci+=del?-1:1;rl.textContent=w.slice(0,ci);let d=del?45:85;
 if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=300}setTimeout(type,d)}
if(reduce)rl.textContent=roles.join(", ");else{ci=0;type()}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);setTimeout(()=>e.target.style.transitionDelay="",900)}}),{threshold:.12});
document.querySelectorAll(".card,h2,.lead,.shot,.facts li,.ph").forEach((el,i)=>{el.classList.add("rv");el.style.transitionDelay=(i%3)*90+"ms";io.observe(el)});
const glow=document.querySelector(".glow");
addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"});
document.querySelectorAll(".cta,.ghost").forEach(b=>{
 b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18)+"px,"+((e.clientY-r.top-r.height/2)*.25)+"px)"});
 b.addEventListener("pointerleave",()=>b.style.transform="")});
const tb=document.getElementById("theme");
let mode=matchMedia("(prefers-color-scheme:light)").matches?"light":"dark";
tb.onclick=()=>{mode=mode==="dark"?"light":"dark";root.setAttribute("data-theme",mode);tb.querySelector("use").setAttribute("href",mode==="dark"?"#i-moon":"#i-sun")};
const cp=document.getElementById("copy"),cs=cp.querySelector("span");
cp.onclick=async()=>{try{await navigator.clipboard.writeText("mosesmking818@gmail.com");cs.textContent="Copied"}catch(e){cs.textContent="Copy failed"}setTimeout(()=>cs.textContent="Copy email",2000)};
const tt=document.getElementById("totop");
addEventListener("scroll",()=>tt.classList.toggle("show",scrollY>600),{passive:true});

// ---- Contact form (Web3Forms) ----
// 1) Get a free access key at https://web3forms.com (enter your email, key is emailed to you)
// 2) Paste it between the quotes below
const FORM_KEY="003ea305-63ca-4d70-bcc3-bbee9edbefe0";
const form=document.getElementById("cform"),fst=document.getElementById("fstatus"),fsend=document.getElementById("fsend");
const rules={
 name:v=>v.trim().length>=2||"Please enter your name.",
 email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())||"Please enter a valid email address.",
 message:v=>v.trim().length>=10||"Please write at least 10 characters."
};
function check(el){
 const ok=rules[el.name](el.value);
 document.getElementById("e-"+el.name).textContent=ok===true?"":ok;
 el.setAttribute("aria-invalid",ok===true?"false":"true");
 return ok===true;
}
function say(t,c){fst.textContent=t;fst.className=c}
form.addEventListener("input",e=>{if(e.target.getAttribute("aria-invalid")==="true")check(e.target)});
form.addEventListener("submit",async e=>{
 e.preventDefault();say("","");
 const fields=["name","email","message"].map(n=>form.elements[n]);
 const results=fields.map(check);
 if(results.includes(false)){fields[results.indexOf(false)].focus();return}
 if(form.elements.botcheck.checked){form.reset();say("Thank you, your message was sent.","ok");return}
 if(FORM_KEY.startsWith("YOUR_")){say("This form is not connected yet. Please use WhatsApp, call or email instead.","bad");return}
 fsend.disabled=true;fsend.classList.add("loading");fsend.querySelector("span").textContent="Sending...";
 const f=form.elements;
 try{
  const res=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
   body:JSON.stringify({access_key:FORM_KEY,subject:"New portfolio enquiry from "+f.name.value.trim(),name:f.name.value.trim(),email:f.email.value.trim(),phone:f.phone.value.trim(),service:f.service.value,message:f.message.value.trim(),botcheck:""})});
  const data=await res.json();
  if(res.ok&&data.success){form.reset();say("Thank you, your message was sent.","ok")}
  else throw new Error(data.message||"Send failed");
 }catch(err){say("Sorry, your message could not be sent. Please try WhatsApp, call or email.","bad")}
 finally{fsend.disabled=false;fsend.classList.remove("loading");fsend.querySelector("span").textContent="Send message"}
});
