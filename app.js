(function () {
  var WA = '34650555606';

  // menú móvil
  var b = document.querySelector('.burger'), nav = document.querySelector('.nav');
  if (b) b.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // antes / después
  document.querySelectorAll('.ba-box').forEach(function (box) {
    var r = box.querySelector('input');
    r.addEventListener('input', function () { box.style.setProperty('--pos', r.value + '%'); });
  });

  // circuito técnico
  var c = document.querySelector('.circuit');
  if (c) {
    var steps = JSON.parse(c.getAttribute('data-steps'));
    var h = c.querySelector('.node-info h3'), p = c.querySelector('.node-info p');
    var show = function (i) {
      c.querySelectorAll('.node').forEach(function (n) { n.classList.toggle('on', +n.dataset.i === i); });
      h.textContent = steps[i].t; p.textContent = steps[i].d;
    };
    c.querySelectorAll('.node').forEach(function (n) {
      n.addEventListener('click', function () { show(+n.dataset.i); });
    });
    show(1);
  }

  // filtro de proyectos
  document.querySelectorAll('.fchip').forEach(function (ch) {
    ch.addEventListener('click', function () {
      document.querySelectorAll('.fchip').forEach(function (x) { x.classList.toggle('on', x === ch); });
      var cat = ch.dataset.c;
      document.querySelectorAll('.proj').forEach(function (pr) { pr.hidden = !(cat === 'Todos' || pr.dataset.c === cat); });
    });
  });

  // formularios de presupuesto
  function datos(f) {
    var t = f.querySelector('input[name=tipo]:checked');
    return {
      tipo: t ? t.value : '', nombre: f.nombre.value.trim(), tel: f.tel.value.trim(),
      cliente: f.cliente.value, municipio: f.municipio.value.trim(), msg: f.msg.value.trim()
    };
  }
  function aviso(f, txt, err) {
    var m = f.querySelector('.form-msg'); m.hidden = false; m.textContent = txt; m.classList.toggle('err', !!err);
  }
  function valida(f, d) {
    if (!d.tipo) { aviso(f, 'Elige el tipo de proyecto.', true); return false; }
    if (!d.nombre || !d.tel) { aviso(f, 'Indica tu nombre y un teléfono de contacto.', true); return false; }
    if (!f.rgpd.checked) { aviso(f, 'Acepta la política de privacidad para continuar.', true); return false; }
    return true;
  }
  document.querySelectorAll('form.quote').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = datos(f); if (!valida(f, d)) return;
      aviso(f, 'Demo: en la web final esta solicitud llegaría al correo de Poolsen, clasificada como «' + d.tipo + '», y se contaría como conversión en Google Analytics.');
    });
    f.querySelector('.js-wa').addEventListener('click', function () {
      var d = datos(f); if (!valida(f, d)) return;
      var txt = 'Hola Poolsen, quiero pedir presupuesto.\n' +
        'Tipo de proyecto: ' + d.tipo + '\nNombre: ' + d.nombre + '\nTeléfono: ' + d.tel +
        '\nCliente: ' + d.cliente + (d.municipio ? '\nMunicipio: ' + d.municipio : '') + (d.msg ? '\n\n' + d.msg : '');
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
    });
  });
})();
