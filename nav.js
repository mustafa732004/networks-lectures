(function(){
var s=document.currentScript, cur=s.getAttribute('data-cur')||'';
var LEC=[['01','Networks Introduction','lecture-01.html','quiz-01.html'],['02','The Internet','lecture-02.html','quiz-02.html'],['03','Switching','lecture-03.html','quiz-03.html'],['04','Layered Network Architecture','lecture-04.html','quiz-04.html'],['05','TCP/IP Network Architecture','lecture-05.html','quiz-05.html'],['06','Network Performance Metrics','lecture-06.html','quiz-06.html'],['08','Signal Encoding','lecture-08.html','quiz-08.html'],['09','Signal Encoding (2)','lecture-09.html','quiz-09.html'],['09','Data Link Layer (I)','lecture-10.html','quiz-10.html']];
var css='#navtoggle{position:fixed;top:10px;left:10px;z-index:40;display:none;background:#151b24;color:#d8dee7;border:1px solid #222b37;border-radius:8px;padding:8px 12px;font-size:16px}'+
'#sidenav{position:fixed;top:0;left:0;bottom:0;width:250px;overflow-y:auto;background:#0b0f15;border-right:1px solid #222b37;padding:18px 14px 40px;z-index:30;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}'+
'#sidenav .brand{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#5b6878;margin:0 0 4px}#sidenav .brand b{display:block;color:#d8dee7;font-size:13px;letter-spacing:.06em;margin-top:3px}'+
'#sidenav .grp{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#3f4a57;margin:20px 0 8px}'+
'#sidenav .row{display:flex;align-items:center;gap:6px}#sidenav a.item{display:flex;gap:8px;align-items:baseline;padding:7px 6px;border-radius:7px;text-decoration:none;font-size:13px;color:#8b98a9;flex:1;min-width:0}'+
'#sidenav a.item:hover{background:#131a23;color:#d8dee7}#sidenav a.item.on{background:#16211c;color:#7ee0a2}#sidenav a.item .n{font-family:ui-monospace,Consolas,monospace;font-size:11px;color:#46525f;min-width:16px}'+
'#sidenav a.q{font-size:10px;letter-spacing:.08em;border:1px solid #222b37;border-radius:5px;padding:2px 6px;color:#6f7d8d;text-decoration:none}#sidenav a.q:hover{color:#d8dee7;border-color:#33414f}'+
'@media(min-width:821px){body{margin-left:250px!important}}'+
'@media(max-width:820px){#navtoggle{display:block}#sidenav{transform:translateX(-100%);transition:transform .2s;width:82vw;max-width:300px}#sidenav.open{transform:none;box-shadow:0 0 40px #000}.wrap{padding-top:44px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var h='<p class="brand">COMPUTER NETWORKS<b>LECTURE NOTES</b></p><div class="row"><a class="item'+(cur==='home'?' on':'')+'" href="index.html"><span class="n">&#8962;</span> Home</a></div><p class="grp">Lectures (notes and Q)</p>';
LEC.forEach(function(l,i){h+='<div class="row"><a class="item'+(cur===String(i)?' on':'')+'" href="'+l[2]+'"><span class="n">'+l[0]+'</span><span>'+l[1]+'</span></a><a class="q" href="'+l[3].replace('quiz','study')+'">S</a><a class="q" href="'+l[3]+'">Q</a></div>';});
h+='<p class="grp">Performance</p><div class="row"><a class="item" href="summary.html"><span class="n">&#9679;</span> All lectures</a></div>';
var nav=document.createElement('aside');nav.id='sidenav';nav.innerHTML=h;
var b=document.createElement('button');b.id='navtoggle';b.setAttribute('aria-label','Menu');b.innerHTML='&#9776;';
b.onclick=function(){nav.classList.toggle('open')};
document.body.appendChild(nav);document.body.appendChild(b);
})();
