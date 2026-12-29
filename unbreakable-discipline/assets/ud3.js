/* Unbreakable Discipline page: hero depth, swing ridges, 7-day check. Added Dec 28 2026. */
(function(){
 var st=document.createElement('style');st.textContent=".hero .hgrid.hg3d{perspective:1400px;transform-style:preserve-3d}\n.loaded .hgrid.hg3d figure{transform:translate3d(var(--tx,0px),var(--ty,0px),0) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));will-change:transform}\n.hgrid.hg3d.hglive figure{transition:transform .25s ease-out,box-shadow .4s}\n.hgrid.hg3d img{transform:scale(1.1) translate3d(var(--ix,0px),var(--iy,0px),0)}\n.hgrid.hg3d.hglive img{transition:transform .25s ease-out}\n.hgrid.hg3d figure:hover img{transform:scale(1.14) translate3d(var(--ix,0px),var(--iy,0px),0)}\n#sw3d{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.swplot svg{position:relative}\n.wk7{margin-top:clamp(44px,6vw,80px);padding:clamp(22px,3.4vw,48px);background:#F3F2EE;box-shadow:inset 0 0 0 1px var(--line)}\n.wk7 h3{font:900 clamp(34px,4.4vw,60px)/.92 var(--hf);text-transform:uppercase;margin:8px 0 0}\n.wk7l{font-size:clamp(17px,1.5vw,20px);line-height:1.45;max-width:46ch;margin:14px 0 0;color:#3b3f3c}\n.wk7g{margin-top:clamp(22px,3vw,34px);border-top:1px solid var(--line)}\n.wk7r{display:grid;grid-template-columns:minmax(150px,1.1fr) auto minmax(64px,auto);align-items:center;gap:clamp(12px,2.4vw,34px);padding:16px 0;border-bottom:1px solid var(--line)}\n.wk7n{font-size:17px;line-height:1.3;color:#3b3f3c}.wk7n b{display:block;font:900 clamp(22px,2.2vw,28px)/1 var(--hf);text-transform:uppercase;color:var(--k);margin-bottom:4px}\n.wk7p{display:grid;grid-template-columns:repeat(7,clamp(30px,3.6vw,46px));gap:clamp(4px,.7vw,8px)}\n.wk7p button{all:unset;cursor:pointer;box-sizing:border-box;height:clamp(30px,3.6vw,46px);box-shadow:inset 0 0 0 2px #bdbbb3;background:#fff;transition:background .18s,box-shadow .18s,transform .18s}\n.wk7p button.on{background:var(--sage);box-shadow:inset 0 0 0 2px var(--sage)}\n.wk7p button:hover{transform:translateY(-2px)}.wk7p button:focus-visible{outline:2px solid var(--k);outline-offset:2px}\n.wk7c{font:900 clamp(20px,2vw,26px)/1 var(--hf);text-transform:uppercase;text-align:right;white-space:nowrap;color:var(--k)}\n.wk7o{display:flex;align-items:flex-end;gap:clamp(16px,3vw,44px);margin-top:clamp(22px,3vw,34px)}\n#wk7big{font:900 clamp(64px,8vw,120px)/.82 var(--hf);color:var(--k);white-space:nowrap}#wk7big i{font-style:normal;font-size:.36em;color:#6c716d;text-transform:uppercase}\n#wk7t{font-size:clamp(17px,1.6vw,21px);line-height:1.45;max-width:44ch;margin:0;padding-bottom:6px;color:#232624}\n#wk7t b{color:var(--sage)}#wk7t em{font-style:normal;color:var(--ox);font-weight:600}\n@media (max-width:760px){.wk7r{grid-template-columns:1fr auto;row-gap:10px}.wk7n{grid-column:1 / -1}.wk7p{grid-template-columns:repeat(7,minmax(0,38px))}.wk7o{flex-direction:column;align-items:flex-start;gap:10px}}\n@media (prefers-reduced-motion:reduce){.loaded .hgrid.hg3d figure{transform:none}.hgrid.hg3d img{transform:none}}\n";document.head.appendChild(st);
 var g0=document.querySelector('.hero .hgrid');if(g0&&!g0.id)g0.id='hgrid';
 var p0=document.getElementById('swplot');if(p0&&!document.getElementById('sw3d')){var c0=document.createElement('canvas');c0.id='sw3d';c0.setAttribute('aria-hidden','true');p0.insertBefore(c0,p0.firstChild)}
 var t0=document.getElementById('tcta');if(t0&&!document.getElementById('wk7')){var h0=document.createElement('div');h0.innerHTML="<div class=\"wk7\" id=\"wk7\">\n  <p class=\"eb\">Check your own week</p>\n  <h3>Count your last 7 days.</h3>\n  <p class=\"wk7l\">Tap how many of the last 7 days you did each one.</p>\n  <div class=\"wk7g\">\n   <div class=\"wk7r\" data-a=\"Faith\"><span class=\"wk7n\"><b>Faith</b>In the Word</span><span class=\"wk7p\" role=\"group\" aria-label=\"Faith, days out of 7\"></span><span class=\"wk7c\">0 of 7</span></div>\n   <div class=\"wk7r\" data-a=\"Family\"><span class=\"wk7n\"><b>Family</b>Home with your phone put away</span><span class=\"wk7p\" role=\"group\" aria-label=\"Family, days out of 7\"></span><span class=\"wk7c\">0 of 7</span></div>\n   <div class=\"wk7r\" data-a=\"Fitness\"><span class=\"wk7n\"><b>Fitness</b>Trained</span><span class=\"wk7p\" role=\"group\" aria-label=\"Fitness, days out of 7\"></span><span class=\"wk7c\">0 of 7</span></div>\n   <div class=\"wk7r\" data-a=\"Business\"><span class=\"wk7n\"><b>Business</b>Did the one task that moves the business</span><span class=\"wk7p\" role=\"group\" aria-label=\"Business, days out of 7\"></span><span class=\"wk7c\">0 of 7</span></div>\n  </div>\n  <div class=\"wk7o\" aria-live=\"polite\"><b id=\"wk7big\">0 <i>of 28</i></b><p id=\"wk7t\">Tap a day in each row to see your week.</p></div>\n </div>";t0.parentNode.insertBefore(h0.firstChild,t0)}
 var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* hero photos with depth */
 var hg=document.getElementById('hgrid');
 if(hg&&!reduce){hg.classList.add("hg3d");var figs=[].slice.call(hg.querySelectorAll('figure')),dep=[.55,1,1.35,.8,1.15],mx=0,my=0,cx=0,cy=0,sy=0,on=false;
  setTimeout(function(){hg.classList.add("hglive")},1500);
  function hp(){cx+=(mx-cx)*.12;cy+=(my-cy)*.12;var r=hg.getBoundingClientRect(),vis=r.bottom>0&&r.top<innerHeight;
   if(vis)figs.forEach(function(f,i){var d=dep[i]||1;f.style.setProperty('--tx',(cx*14*d).toFixed(1)+'px');f.style.setProperty('--ty',(cy*10*d-sy*(innerWidth<760?.015:.05)*d).toFixed(1)+'px');f.style.setProperty('--ry',(cx*5).toFixed(2)+'deg');f.style.setProperty('--rx',(-cy*4).toFixed(2)+'deg');f.style.setProperty('--ix',(-cx*10*d).toFixed(1)+'px');f.style.setProperty('--iy',(-cy*8*d+sy*.03*d).toFixed(1)+'px')});
   if(Math.abs(mx-cx)>.002||Math.abs(my-cy)>.002)requestAnimationFrame(hp);else on=false}
  function kick(){if(!on){on=true;requestAnimationFrame(hp)}}
  var hero=document.getElementById('top');
  hero.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1;kick()});
  hero.addEventListener('pointerleave',function(){mx=0;my=0;kick()});
  addEventListener('scroll',function(){sy=Math.min(scrollY,900);kick()},{passive:true});
 }
 /* swing: ridges in depth behind the line, and the weeks advance as you scroll past */
 var cv=document.getElementById('sw3d'),plot=document.getElementById('swplot'),bs=[].slice.call(document.querySelectorAll('.wkbar button'));
 if(cv&&plot&&bs.length===7){var c=cv.getContext('2d'),k=0,ph=0,W=0,H=0,dpr=1,seen=false;
  function size(){var r=plot.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  function mix(a,b,t){return Math.round(a+(b-a)*t)}
  function wk(){for(var i=0;i<7;i++)if(bs[i].classList.contains('on'))return i;return 0}
  function yAt(u,A,p){return -A*.383*Math.sin(u*Math.PI*2*3.2-p)*(.75+.25*Math.sin(u*9+p*.5))}
  function draw(){var t=wk()/6;k+=(t-k)*.08;if(!reduce)ph+=.035;var A=Math.pow(1-k,1.6)*.95+.03,N=16;
   c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
   for(var j=N;j>=1;j--){var z=j/N,s=1-z*.62,by=H*.5-z*H*.44,x0=W*.5-W*.5*s,a=(1-z)*.55+.05;
    c.beginPath();for(var i=0;i<=120;i++){var u=i/120,x=x0+u*W*s,y=by+yAt(u,A,ph-j*.42)*H*s;if(i)c.lineTo(x,y);else c.moveTo(x,y)}
    c.lineTo(x0+W*s,by+H);c.lineTo(x0,by+H);c.closePath();c.fillStyle='#141614';c.fill();
    c.beginPath();for(i=0;i<=120;i++){u=i/120;x=x0+u*W*s;y=by+yAt(u,A,ph-j*.42)*H*s;if(i)c.lineTo(x,y);else c.moveTo(x,y)}
    c.strokeStyle='rgba('+mix(201,156,k)+','+mix(115,194,k)+','+mix(122,175,k)+','+a.toFixed(2)+')';c.lineWidth=1.4;c.stroke()}
   if(seen)requestAnimationFrame(draw)}
  size();addEventListener('resize',size);
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!seen){seen=true;size();requestAnimationFrame(draw)}else if(!v)seen=false},{rootMargin:'100px'}).observe(plot)}else{seen=true;draw()}
  var auto=true,last=-1,byScript=false;
  bs.forEach(function(b){b.addEventListener('click',function(){if(!byScript)auto=false})});
  plot.addEventListener('pointerdown',function(){auto=false});
  addEventListener('scroll',function(){if(!auto)return;var r=plot.getBoundingClientRect(),p=(innerHeight*.78-r.top)/(innerHeight*.62);p=Math.max(0,Math.min(1,p));var i=Math.round(p*6);if(i!==last){last=i;byScript=true;bs[i].click();byScript=false}},{passive:true});
 }
 /* count your last 7 days */
 var box=document.getElementById('wk7');
 if(box){var rows=[].slice.call(box.querySelectorAll('.wk7r')),vals=[0,0,0,0],big=document.getElementById('wk7big'),txt=document.getElementById('wk7t'),touched=[0,0,0,0];
  rows.forEach(function(r,ri){var p=r.querySelector('.wk7p'),cn=r.querySelector('.wk7c');
   for(var d=1;d<=7;d++){(function(d){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',d+(d===1?' day':' days'));b.addEventListener('click',function(){vals[ri]=(vals[ri]===d)?d-1:d;touched[ri]=1;paint()});p.appendChild(b)})(d)}
   r._p=p;r._c=cn});
  function paint(){var tot=0,lo=0;rows.forEach(function(r,ri){tot+=vals[ri];if(vals[ri]<vals[lo])lo=ri;[].forEach.call(r._p.children,function(b,i){b.classList.toggle('on',i<vals[ri]);b.setAttribute('aria-pressed',i<vals[ri])});r._c.textContent=vals[ri]+' of 7'});
   big.firstChild.nodeValue=tot+' ';var done=touched[0]+touched[1]+touched[2]+touched[3];
   if(done<4){txt.textContent='Tap a day in each row to see your week. '+(4-done)+(4-done===1?' row':' rows')+' to go.';return}
   var name=rows[lo].getAttribute('data-a'),gap=23-tot;
   txt.innerHTML='You kept <b>'+tot+' of 28</b> this week. Inside the program the goal is to keep 80% of your daily habits. For these four, that\'s 23 of 28. '+(gap>0?'You\'re <em>'+gap+(gap===1?' day':' days')+' short</em>, and your lowest row is '+name+' at '+vals[lo]+' of 7. The 6 weeks are built to close that.':'You\'re there this week. The 6 weeks are built to help you hold it in a hard week too.')}
 }
})();

/* Dec 28 2026: remember he came from this page, so the thank-you page after checkout says Unbreakable Discipline. */
document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href*="mysamcart.com"]');if(!a)return;try{document.cookie='ud_src=1;domain=.manonmission.ca;path=/;max-age=7200;SameSite=Lax'}catch(_){}} ,true);
