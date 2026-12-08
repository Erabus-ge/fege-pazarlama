'use strict';

function chooseType(type){document.getElementById("inquiryType").value=type;}
const form = document.getElementById('inquiryForm');
const statusEl = document.getElementById('status');
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async function(event){
event.preventDefault();
const tr = document.documentElement.lang === 'tr';
submitButton.disabled = true;
statusEl.dataset.color = '#eee';
statusEl.textContent = tr ? 'Gönderiliyor...' : 'Sending...';

try {
const response = await fetch(form.action, {
method: 'POST',
body: new FormData(form),
headers: {'Accept': 'application/json'}
});

if(response.ok){
statusEl.dataset.color = '#80df9b';
statusEl.textContent = tr
? 'Talebiniz başarıyla gönderildi. Teşekkür ederiz.'
: 'Your inquiry has been submitted successfully. Thank you.';
form.reset();
} else {
throw new Error('Submission failed');
}
} catch(error){
statusEl.dataset.color = '#ff8888';
statusEl.textContent = tr
? 'Talep gönderilemedi. Lütfen tekrar deneyin.'
: 'Unable to submit your inquiry. Please try again.';
} finally {
submitButton.disabled = false;
}
});

document.querySelectorAll('[data-switch-lang]').forEach(b=>b.addEventListener('click',()=>{document.documentElement.lang=b.dataset.switchLang==='en'?'en':'tr';}));
document.querySelectorAll('[data-inquiry]').forEach(a=>a.addEventListener('click',()=>chooseType(a.dataset.inquiry==='supplier'?'supplier':'buyer')));
