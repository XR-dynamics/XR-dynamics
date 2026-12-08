/* Download request dialog: sends name + email to the site owner, who replies with the link by email. */
(function(){
  var TO='surjit.saikia@outlook.com', ENDPOINT='https://formsubmit.co/ajax/'+TO;
  var css='.rq-ov{position:fixed;inset:0;z-index:200;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(2,4,8,.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}'
  +'.rq-ov.on{display:flex}'
  +'.rq{position:relative;width:100%;max-width:460px;border:1px solid rgba(255,255,255,.16);border-radius:16px;background:#0b0e13;padding:30px 28px 26px;color:#b7bdc4;font-family:Inter,system-ui,sans-serif;font-weight:300;box-shadow:0 30px 90px rgba(0,0,0,.6)}'
  +'.rq h3{margin:0 0 6px;font-size:22px;font-weight:600;letter-spacing:-.01em;color:#f3f5f7}'
  +'.rq p{margin:0 0 18px;font-size:14.5px;line-height:1.55}'
  +'.rq label{display:block;margin:0 0 12px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#7c838b;font-weight:500}'
  +'.rq input[type=text],.rq input[type=email]{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:12px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:#06080c;color:#f3f5f7;font:400 15px Inter,system-ui,sans-serif;letter-spacing:0;text-transform:none;outline:none}'
  +'.rq input:focus{border-color:#6aa8e0;box-shadow:0 0 0 3px rgba(106,168,224,.25)}'
  +'.rq .hp{position:absolute;left:-9999px;opacity:0;height:0;width:0}'
  +'.rq .go{display:inline-flex;align-items:center;justify-content:center;width:100%;margin-top:6px;padding:14px 22px;border-radius:999px;border:0;background:#fff;color:#07090c;font:500 15px Inter,system-ui,sans-serif;cursor:pointer}'
  +'.rq .go[disabled]{opacity:.6;cursor:default}'
  +'.rq .note{margin:14px 0 0;font-size:12.5px;color:#7c838b}'
  +'.rq .msg{margin:14px 0 0;font-size:14px;line-height:1.5}'
  +'.rq .msg.ok{color:#8ee6b4}.rq .msg.err{color:#ff8a8a}.rq .msg a{color:#f3f5f7;text-decoration:underline}'
  +'.rq .x{position:absolute;right:12px;top:10px;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:#aeb4ba;font-size:22px;cursor:pointer}'
  +'.rq .x:hover{color:#fff}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var ov=document.createElement('div');ov.className='rq-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-labelledby','rqT');
  ov.innerHTML='<div class="rq"><button class="x" type="button" aria-label="Close">&times;</button>'
   +'<h3 id="rqT">Request the download</h3><p id="rqP"></p>'
   +'<form id="rqF" novalidate><label>Your name<input type="text" name="name" autocomplete="name" required></label>'
   +'<label>Your email<input type="email" name="email" autocomplete="email" required></label>'
   +'<input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">'
   +'<button class="go" type="submit">Send request</button></form>'
   +'<p class="note">Your email is only used to send you the link.</p><div class="msg" id="rqM" role="status" aria-live="polite"></div></div>';
  document.body.appendChild(ov);

  var f=ov.querySelector('#rqF'),m=ov.querySelector('#rqM'),go=ov.querySelector('.go'),project='';
  function open(p){project=p;ov.querySelector('#rqP').textContent='Send a request for '+p+'. I will email you the download link.';m.textContent='';m.className='msg';f.style.display='';ov.querySelector('.note').style.display='';go.disabled=false;go.textContent='Send request';ov.classList.add('on');setTimeout(function(){f.name.focus()},50)}
  function close(){ov.classList.remove('on')}
  ov.querySelector('.x').onclick=close;
  ov.addEventListener('click',function(e){if(e.target===ov)close()});
  addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  [].forEach.call(document.querySelectorAll('[data-request]'),function(a){a.addEventListener('click',function(e){e.preventDefault();open(a.getAttribute('data-request'))})});

  f.addEventListener('submit',function(e){
    e.preventDefault();
    var name=f.name.value.trim(),email=f.email.value.trim();
    if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){m.className='msg err';m.textContent='Please enter your name and a valid email address.';return}
    go.disabled=true;go.textContent='Sending…';m.className='msg';m.textContent='';
    var body={name:name,email:email,project:project,_subject:'Download request: '+project,_template:'table',_replyto:email,_honey:f._honey.value};
    fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(body)})
     .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
     .then(function(o){
        if(o.ok&&(o.j.success===true||o.j.success==='true')){f.style.display='none';ov.querySelector('.note').style.display='none';m.className='msg ok';m.textContent='Request sent. You will receive the download link by email.'}
        else throw new Error('x')})
     .catch(function(){
        go.disabled=false;go.textContent='Send request';m.className='msg err';
        var mail='mailto:'+TO+'?subject='+encodeURIComponent('Download request: '+project)+'&body='+encodeURIComponent('Hi, please send me the download link for '+project+'.\n\nName: '+name+'\nEmail: '+email);
        m.innerHTML='The request could not be sent. <a href="'+mail+'">Send it by email instead</a>.'});
  });
})();
