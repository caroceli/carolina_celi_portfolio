fetch('content.json').then(r=>r.json()).then(c=>{
 const set=(id,v)=>document.getElementById(id).textContent=v;
 set('name',c.name); set('tagline',c.tagline); set('hero',c.hero); set('subhero',c.subhero);
 set('bc-dates',c.board_comms.dates); set('bc-org',c.board_comms.organization); set('bc-title',c.board_comms.title); set('bc-summary',c.board_comms.summary); set('contact',c.contact);
 const ul=document.getElementById('bc-bullets'); c.board_comms.bullets.forEach(x=>{const li=document.createElement('li');li.textContent=x;ul.appendChild(li)});
});
