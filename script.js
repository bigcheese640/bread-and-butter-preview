// Opening hours from the facts file; [open, close] in 24h, keyed by weekday (0 = Sunday).
var H={0:[9,13],1:[8,15],2:[8,15],3:[8,15],4:[8,15],5:[8,15],6:[9,14]};
var D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function t(h){return(h%12||12)+(h<12?'am':'pm')}
function status(d,mins){
  var o=H[d];
  if(mins>=o[0]*60&&mins<o[1]*60)return['open','Open now until '+t(o[1])];
  if(mins<o[0]*60)return['closed','Closed. Opens '+t(o[0])+' today'];
  var n=(d+1)%7;
  return['closed','Closed. Opens '+t(H[n][0])+' tomorrow'];
}
function update(){
  var p={};
  new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',weekday:'long',hour:'numeric',minute:'numeric',hourCycle:'h23'})
    .formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
  var d=D.indexOf(p.weekday),s=status(d,+p.hour*60+ +p.minute);
  var el=document.getElementById('status');
  el.textContent=s[1];el.className='status '+s[0];
  var row=document.querySelector('#hours tr[data-d="'+d+'"]');
  document.querySelectorAll('#hours tr').forEach(function(r){r.className='';r.removeAttribute('aria-current')});
  if(row){row.className='now';row.setAttribute('aria-current','date')}
}
update();setInterval(update,60000);
