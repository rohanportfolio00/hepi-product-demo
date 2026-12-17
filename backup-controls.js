/* This is a read-only product-page archive. No order, contact or checkout data is sent. */
const noSend = e => {e.preventDefault(); e.stopImmediatePropagation();};
document.addEventListener('submit', noSend, true);
document.addEventListener('click', e => {
  const a = e.target.closest('a,button,input');
  if (!a) return;
  const label = ((a.getAttribute('aria-label') || '') + ' ' + (a.textContent || '')).trim();
  const target = a.getAttribute('href') || '';
  if (a.matches('[name="add"],[name="checkout"],[data-backup-only]') || /(?:^|\/)(?:checkout|cart|buy|account|search)(?:[/?#]|$)/i.test(target) || /^(?:buy (?:it )?now|add to cart|check ?out|subscribe now|submit now)\s*$/i.test(label)) {
    noSend(e);
    if(!document.querySelector('#hepi-offline-notice')){
      const note = document.createElement('div'); note.id='hepi-offline-notice'; note.setAttribute('role','status');
      note.textContent='Private backup preview. No order or message was sent.';
      Object.assign(note.style,{position:'fixed',bottom:'1rem',left:'1rem',right:'1rem',maxWidth:'32rem',margin:'auto',background:'#201738',color:'white',padding:'12px 16px',borderRadius:'8px',zIndex:'2147483000'});
      document.body.append(note);setTimeout(()=>note.remove(),3500);
    }
  }
},true);
