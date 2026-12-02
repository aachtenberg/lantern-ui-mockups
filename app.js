function mount(state, vals) {
  function set(patch) { Object.assign(state, patch); render(); }
  function render() {
    var v = vals(state, set);
    document.querySelectorAll('[data-if]').forEach(function (e) { e.style.display = v[e.dataset.if] ? 'contents' : 'none'; });
    document.querySelectorAll('[data-text]').forEach(function (e) { e.textContent = v[e.dataset.text]; });
    document.querySelectorAll('[data-style-tpl]').forEach(function (e) {
      e.setAttribute('style', e.dataset.styleTpl.replace(/\{\{\s*(\w+)\s*\}\}/g, function (_, k) { return v[k]; }));
    });
    document.querySelectorAll('[data-on]').forEach(function (e) { e.onclick = v[e.dataset.on]; });
  }
  render();
}
