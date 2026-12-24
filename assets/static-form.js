(function(){var f=document.getElementById('enq');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){var x=f.elements[n];return x?x.value.trim():''},ms=document.documentElement.lang==='ms';
if(!g('lead_name')||!g('lead_whatsapp')||!g('lead_state')){alert(ms?'Sila isi nama penuh, nombor telefon dan negeri anda.':'Please fill in your name, phone and state.');return;}
var sel=f.elements['lead_interest'],interest=sel&&sel.selectedIndex>=0?sel.options[sel.selectedIndex].text:g('lead_interest');
var lines=ms?['Salam IQI ACE VP Team,','Tujuan: '+interest,'Nama: '+g('lead_name'),'Telefon: '+g('lead_whatsapp')]:['Hello IQI ACE VP Team,','Interest: '+interest,'Name: '+g('lead_name'),'Phone: '+g('lead_whatsapp')];
if(g('lead_email'))lines.push((ms?'E-mel: ':'Email: ')+g('lead_email'));
lines.push((ms?'Negeri: ':'State: ')+g('lead_state'));
if(g('lead_why'))lines.push((ms?'Mesej: ':'Message: ')+g('lead_why'));
location.href='https://wa.me/60107715714?text='+encodeURIComponent(lines.join('\n'));});})();