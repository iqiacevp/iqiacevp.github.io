(function(){var f=document.getElementById('enq');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){var x=f.elements[n];return x?x.value.trim():''};
if(!g('lead_name')||!g('lead_whatsapp')||!g('lead_state')){alert('Please fill in your name, phone and state.');return;}
var lines=['Hello IQI ACE VP Team,','Interest: '+g('lead_interest'),'Name: '+g('lead_name'),'Phone: '+g('lead_whatsapp')];
if(g('lead_email'))lines.push('Email: '+g('lead_email'));
lines.push('State: '+g('lead_state'));
if(g('lead_why'))lines.push('Message: '+g('lead_why'));
location.href='https://wa.me/60107715714?text='+encodeURIComponent(lines.join('\n'));});})();