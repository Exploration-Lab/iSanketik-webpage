/* Draws the tables and charts from data.js. Adds the pose frames, copy buttons and links that open a task. */
(function(){
  var D = window.ISANKETIK, $ = function(s,r){return (r||document).querySelector(s)}, $$ = function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var esc = function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var fmt = function(n){return n==null?"–":n.toLocaleString("en-US")};
  var fill = function(id,html){var e=document.getElementById(id); if(e) e.innerHTML=html};
  var LEVEL = {lexical:"Lexical level",sentence:"Sentence level",contextual:"Contextual level",cross:"Cross-lingual and auxiliary"};

  function grouped(rows,cols,draw){
    var last="", out="";
    rows.forEach(function(r){ if(r.level!==last){ out+='<tr class="grp"><td colspan="'+cols+'">'+LEVEL[r.level]+'</td></tr>'; last=r.level } out+=draw(r) });
    return out;
  }
  fill("t-tasks", grouped(D.tasks,6,function(t){return '<tr><td class="name"><a href="#task-'+t.id+'">'+esc(t.name)+'</a></td><td>'+t.type+'</td><td class="n">'+fmt(t.train)+'</td><td class="n">'+fmt(t.val)+'</td><td class="n">'+fmt(t.test)+'</td><td class="n">'+t.hours+'</td></tr>'}));
  fill("t-results", grouped(D.results,3,function(r){return '<tr><td class="name"><a href="#task-'+r.id+'">'+esc(r.task)+'</a></td><td>'+esc(r.model)+'</td><td>'+r.scores.map(function(s){return '<span class="score"><small>'+s[0]+'</small> <b>'+s[1]+'</b></span>'}).join("")+'</td></tr>'}));

  fill("t-datasets", D.datasets.map(function(d){return '<tr'+(d[8]?' class="ours"':'')+'><td class="name">'+d[0]+'</td><td>'+d[1]+'</td><td>'+d[2]+'</td><td class="n">'+d[3]+'</td><td class="n">'+d[5]+'</td><td class="n">'+d[6]+'</td><td class="n">'+esc(d[7])+'</td></tr>'}).join(""));

  function bars(rows,max,opt){ return rows.map(function(r){return '<span>'+esc(r[0])+(r[2]?' <small>'+esc(r[2])+'</small>':'')+'</span><i style="width:'+(100*r[1]/max)+'%"'+(r[3]?' class="dim"':'')+'></i><span>'+(opt&&opt.f?opt.f(r[1]):fmt(r[1]))+'</span>'}).join("") }
  var isl=D.datasets.filter(function(d){return d[2].indexOf("Indian")===0&&d[4]&&d[0].indexOf("combined")<0});
  fill("c-hours", bars(isl.map(function(d){return [d[0],d[4],"",!d[8]]}),444,{f:function(v){return v===252?"252 h":v+"+ h"}}));
  fill("c-oov", bars(D.oov.map(function(o){return [o[0],o[2],o[1],o[1]==="iSign"]}),12,{f:function(v){return v.toFixed(2)+"%"}}));
  fill("c-emotion", bars(D.emotions,43293));
  fill("c-topics", bars(D.topicGroups.map(function(t){return [t[0],t[1],t[2],t[0].indexOf("Not")===0]}),5523));
  fill("t-topics", D.topics.map(function(t,i){return '<tr><td class="n">'+i+'</td><td class="name">'+esc(t[0])+'</td><td class="n">'+fmt(t[1])+'</td></tr>'}).join(""));

  var plain = function(rows,names){return rows.map(function(r){return '<tr'+(/iSanketik/.test(r[0])?' class="ours"':'')+'>'+r.map(function(c,i){return '<td class="'+(i===0?'name':(i>=names?'n':''))+'">'+esc(c)+'</td>'}).join("")+'</tr>'}).join("")};
  fill("t-translation", plain(D.translation,2)); fill("t-generation", plain(D.generation,1)); fill("t-class", plain(D.classification,1));
  fill("t-examples", D.examples.map(function(e){return '<tr><td>'+esc(e[0])+'</td><td>'+esc(e[1])+'</td></tr>'}).join(""));

  /* Sign languages */
  var recall = function(code){var c=D.confusion.sli,i=c.labels.indexOf(code),r=c.rows[i];return 100*r[i]/r.reduce(function(a,b){return a+b},0)};
  fill("sls", D.signLanguages.map(function(l){return '<tr id="lang-'+l.code.toLowerCase()+'"><td class="name">'+l.name+' ('+l.code+')</td><td>'+esc(l.source)+'</td><td class="n">'+fmt(l.train)+'</td><td class="n">'+fmt(l.val)+'</td><td class="n">'+fmt(l.test)+'</td><td class="n">'+fmt(l.total)+'</td><td class="cellbar"><i style="width:'+(100*l.total/100217)+'%"></i></td><td class="n">'+recall(l.code).toFixed(1)+'%</td></tr>'}).join(""));
  fill("sls-notes", D.signLanguages.map(function(l){return '<li><b>'+l.code+'.</b> '+esc(l.note)+'</li>'}).join(""));

  /* Confusion matrices: colour shows the share of each true class */
  function heat(id,c){
    var e=document.getElementById(id); if(!e) return; var n=c.labels.length, h='<span></span>'+c.labels.map(function(l){return '<span class="h">'+l+'</span>'}).join("");
    c.rows.forEach(function(r,i){ var s=r.reduce(function(a,b){return a+b},0); h+='<span class="l">'+c.labels[i]+'</span>';
      r.forEach(function(v,j){ var p=v/s; h+='<span title="True '+c.labels[i]+', predicted '+c.labels[j]+': '+fmt(v)+' ('+(100*p).toFixed(1)+'%)" style="background:color-mix(in srgb,#17545c '+(2+98*Math.pow(p,.6)).toFixed(0)+'%,#fff);color:'+(p>.25?'#fff':'#1b2427')+'">'+(100*p<.05?'0':(100*p).toFixed(1))+'</span>' }) });
    e.style.gridTemplateColumns='max-content repeat('+n+',minmax(0,1fr))'; e.innerHTML=h;
  }
  heat("h-sli",D.confusion.sli); heat("h-emotion",D.confusion.emotion);

  /* Pose frames */
  var FR=[0,21,43,64,86,107,129,151];
  [["film-pose","gt",FR],["film-gt","gt",FR],["film-gen","gen",[0,21,43,64,86,107,129,139]]].forEach(function(f){fill(f[0],f[2].map(function(n,i){return '<div><img '+(f[1]==="gt"?'width="592" height="482"':'width="461" height="440"')+' loading="lazy" src="assets/img/pose-'+f[1]+'-'+i+'.png" alt="'+(f[1]==="gt"?"Reference":"Generated")+' pose, frame '+n+'"><span>'+n+'</span></div>'}).join(""))});

  /* Copy buttons */
  $$(".copy").forEach(function(b){var t=b.textContent; b.onclick=function(){
    var pre=$("pre",b.parentNode), done=function(m){b.textContent=m;setTimeout(function(){b.textContent=t},1800)};
    var pick=function(){var r=document.createRange();r.selectNodeContents(pre);var s=getSelection();s.removeAllRanges();s.addRange(r);done("Selected, press Ctrl+C")};
    navigator.clipboard?navigator.clipboard.writeText(pre.textContent).then(function(){done("Copied")},pick):pick();
  }});

  /* Highlight the current section in the navigation */
  if("IntersectionObserver" in window){
    var links={}; $$(".nav a[href^='#']").forEach(function(a){links[a.getAttribute("href").slice(1)]=a});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].classList.toggle("on",k===e.target.id&&k!=="top")})}})},{rootMargin:"-20% 0px -75% 0px"});
    $$("section[id]").forEach(function(s){io.observe(s)});
  }
  /* A link to a task opens its row first */
  function reveal(){ var t=location.hash.length>1&&document.getElementById(location.hash.slice(1)); if(!t) return;
    for(var d=t;d;d=d.parentElement) if(d.tagName==="DETAILS") d.open=true;
    t.scrollIntoView({behavior:"instant"}); }
  $$('a[href^="#"]').forEach(function(a){a.addEventListener("click",function(){ if(a.getAttribute("href")===location.hash) reveal() })});
  addEventListener("hashchange",reveal); reveal();
})();
