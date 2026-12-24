(function(){var f=document.getElementById('enq');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){var x=f.elements[n];return x?x.value.trim():''};
if(!g('lead_name')||!g('lead_whatsapp')||!g('lead_state')){alert('Please fill in your name, phone and state.');return;}
var body='Interest: '+g('lead_interest')+'\nName: '+g('lead_name')+'\nPhone: '+g('lead_whatsapp')+'\nEmail: '+g('lead_email')+'\nState: '+g('lead_state')+'\nMessage: '+g('lead_why');
location.href='mailto:info@iqiglobal.com?subject='+encodeURIComponent('Enquiry: '+g('lead_interest'))+'&body='+encodeURIComponent(body);});})();