// Sealed letters along the journey.
{
const $ = q => document.querySelector(q), box = $('#letter');
const L = {
  1: ['The library', '2015 to 2019', ['A bachelor’s degree in English.', 'Arabic is my native language, I’m fluent in French and English, and I’m a beginner in German.', 'What stayed with me: every text has a reader, and so does every screen.']],
  2: ['The workshop', '2021 to 2022, GOGeo Engineering, Tunisia', ['Finished a full-stack JavaScript bootcamp in 2021.', 'Built an employee services dashboard on MongoDB, Express, React and Node.js.', 'Built an e-commerce site for selling services, and the REST APIs behind both.']],
  3: ['The shops', '2022 to 2023, Pulp Ground, Tunisia', ['Web and e-commerce applications with secure payments.', 'Custom WordPress plugins, made to each client’s needs.', 'Technical SEO, and close work with designers on every interface.']],
  4: ['The telegraph', '2023 to 2024, Irwise, Tunisia', ['Serverless Node.js on AWS, with MongoDB and PostgreSQL.', 'A Raspberry Pi gateway in Python and Django, sending live data over MQTT.', 'Internal dashboards in TypeScript and Angular.', 'Docker, Jenkins and GitHub Actions, with unit tests in the pipeline. A DevOps bootcamp in 2024, too.']],
  6: ['The tower', 'December 2024 to today', ['Joined as a frontend developer, and built a React platform that lets new pages live inside an old system. It’s the work I’m proudest of.', 'Built a public status page with its console, and a place where clients try new ideas and vote for them.', 'Software development lead since the end of July 2026, with a team of seven.']]
};
document.querySelectorAll('.seal').forEach(b => b.onclick = () => {
  const [t, w, p] = L[b.dataset.l];
  $('#letter-title').textContent = t; $('#letter-when').textContent = w;
  $('#letter-body').replaceChildren(...p.map(x => Object.assign(document.createElement('li'), { textContent: x })));
  b.classList.add('broken'); b.lastChild.textContent = 'Read it again'; box.showModal();
});
box.onclick = e => { if (e.target === box) box.close(); };
}
