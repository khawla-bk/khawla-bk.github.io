// Loads an engraving only when it is needed. Each one lives in plates/<name>.js as image data,
// so WebGL may read it even when the site is opened straight from a folder.
const Plates = (() => {
  const wait = {}, done = {};
  // Phones get lighter copies: the same pictures with fewer pixels
  const from = Math.min(screen.width, screen.height) < 700 || navigator.connection?.saveData ? 'plates/phone/' : 'plates/';
  const got = (name, w, h, src) => { const i = new Image(); i.onload = () => done[name](i); i.src = src; };
  const get = name => wait[name] ||= new Promise((ok, no) => {
    done[name] = ok;
    document.head.append(Object.assign(document.createElement('script'), { src: `${from}${name}.js`, onerror: no }));
  });
  // A plate cut into layers with depth, for the walk through the gate
  const deep = (name, layers) => done[name + '-deep'](layers);
  const near = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; near.unobserve(e.target);
    get(e.target.dataset.plate).then(i => { e.target.src = i.src; e.target.classList.add('in'); }, () => {});
  }), { rootMargin: '900px' });
  document.querySelectorAll('img[data-plate]').forEach(i => near.observe(i));
  return { get, got, deep };
})();
