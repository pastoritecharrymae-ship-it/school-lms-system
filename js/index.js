// Login page logic. Loaded after js/config.js, the supabase-js CDN script and js/supabase-client.js.
(function () {
  const form = document.querySelector('form');
  if (!form) return;

  const msgBox = document.getElementById('msg') || (() => {
    const d = document.createElement('div');
    d.className = 'alert';
    d.style.display = 'none';
    form.insertBefore(d, form.firstChild.nextSibling);
    return d;
  })();
  const showMsg = (t) => { msgBox.textContent = t; msgBox.style.display = t ? 'block' : 'none'; };

  const saved = sessionStorage.lms_msg;
  if (saved) { showMsg(saved); delete sessionStorage.lms_msg; }

  if (!window.LMS_CONFIGURED || !window.sbClient) {
    showMsg('Setup needed: open js/config.js and paste your Supabase URL and anon key.');
    return;
  }

  window.sbClient.auth.getSession().then(({ data }) => {
    if (data.session) location.replace(window.LMS_HOME);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    showMsg('');
    const email = form.querySelector('[type=email], [name=email]').value.trim();
    const password = form.querySelector('[type=password], [name=password]').value;
    const btn = form.querySelector('button[type=submit], .btn');
    if (btn) btn.disabled = true;
    const { error } = await window.sbClient.auth.signInWithPassword({ email, password });
    if (btn) btn.disabled = false;
    if (error) {
      showMsg(error.message === 'Invalid login credentials' ? 'Incorrect email or password.' : error.message);
      return;
    }
    location.replace(window.LMS_HOME);
  });

  // password show/hide
  const eye = form.querySelector('.eye');
  if (eye) eye.addEventListener('click', () => {
    const i = form.querySelector('[type=password], [name=password]');
    i.type = i.type === 'password' ? 'text' : 'password';
  });
})();