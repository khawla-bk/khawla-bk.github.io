// On smaller screens the links in the header fold into a parchment
{
const $ = q => document.querySelector(q), sheet = $('#chart-of'), list = sheet.querySelector('ol'), tune = $('#tune'), sound = $('#sound');
for (const a of document.querySelectorAll('nav a[href^="#"]')) { const li = document.createElement('li'); li.append(a.cloneNode(true)); list.append(li); }
$('#menu').onclick = () => { tune.textContent = sound.getAttribute('aria-pressed') === 'true' ? 'Stop the music' : 'Play the music'; sheet.showModal(); };
tune.onclick = () => { sound.click(); sheet.close(); };
$('#chart-shut').onclick = () => sheet.close();
// A link, or a touch outside the sheet, folds it away
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('a')) sheet.close(); });
}
