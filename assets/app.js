(function(){
  function $(sel, root){ return (root||document).querySelector(sel); }
  function $all(sel, root){ return Array.from((root||document).querySelectorAll(sel)); }

  // Tabs
  const tabs = $all('.tab');
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.tab;
      $all('.panel').forEach(p => p.classList.remove('active'));
      const panel = document.getElementById(`panel-${target}`);
      if (panel) panel.classList.add('active');
    })
  });

  // Copy & Download
  function copyCodeById(id){
    const el = document.getElementById(id);
    if (!el) return;
    const text = el.textContent;
    navigator.clipboard.writeText(text).then(() => {
      toast('Copied to clipboard');
    }).catch(() => {
      fallbackCopy(text);
    });
  }

  function fallbackCopy(text){
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Copied to clipboard'); }
    catch (e) { toast('Copy failed'); }
    finally { document.body.removeChild(ta); }
  }

  function downloadCodeById(id, filename){
    const el = document.getElementById(id);
    if (!el) return;
    const blob = new Blob([el.textContent], { type: 'text/x-lua;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename || 'script.lua';
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 0);
  }

  $all('button[data-action="copy"]').forEach(btn => {
    btn.addEventListener('click', () => copyCodeById(btn.dataset.target));
  })

  $all('button[data-action="download"]').forEach(btn => {
    btn.addEventListener('click', () => downloadCodeById(btn.dataset.target, btn.dataset.filename));
  })

  // Toast
  let toastTimer = null;
  function toast(msg){
    let t = $('#toast');
    if (!t){
      t = document.createElement('div');
      t.id = 'toast';
      t.style.position = 'fixed';
      t.style.bottom = '24px';
      t.style.left = '50%';
      t.style.transform = 'translateX(-50%)';
      t.style.background = 'rgba(10,14,24,0.9)';
      t.style.color = '#d7ecff';
      t.style.border = '1px solid #1e2233';
      t.style.padding = '10px 14px';
      t.style.borderRadius = '10px';
      t.style.boxShadow = '0 6px 20px rgba(0,0,0,0.4)';
      t.style.zIndex = '9999';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = '1';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.style.opacity = '0'; }, 1500);
  }
})();
