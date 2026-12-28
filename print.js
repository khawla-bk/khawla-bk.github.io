// The print button only appears where printing is allowed
{ const b = document.getElementById('print'); if (self === top) { b.hidden = false; b.onclick = () => print(); } }
