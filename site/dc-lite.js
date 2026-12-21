/* 堺トレーニングセンター 新HP案：ページを組み立てる小さな仕組み
 * src/export_site.py が各ページに入れる「ページの設計図（JSON）」と「ページの動き（Component）」から画面を作る。
 * 状態が変わったら作り直し、morphdom で差分だけ画面に反映する（入力中の文字やフォーカスを保つため）。 */
(function () {
  'use strict';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var next = typeof patch === 'function' ? patch(this.state) : patch;
    this.state = Object.assign({}, this.state, next);
    schedule();
  };
  DCLogic.prototype.renderVals = function () { return {}; };

  var comp, tree, root, handlers = [], pending = false;

  function lookup(expr, scopes) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    var parts = expr.split('.');
    for (var i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i] && Object.prototype.hasOwnProperty.call(scopes[i], parts[0])) {
        var v = scopes[i][parts[0]];
        for (var j = 1; j < parts.length && v != null; j++) v = v[parts[j]];
        return v;
      }
    }
    return undefined;
  }
  var WHOLE = /^\{\{([^{}]+)\}\}$/;
  function text(s, scopes) {
    return s.replace(/\{\{([^{}]+)\}\}/g, function (_, e) { var v = lookup(e, scopes); return v == null || v === false ? '' : String(v); });
  }

  function build(node, parent, scopes, svg) {
    if (typeof node === 'string') { parent.appendChild(document.createTextNode(text(node, scopes))); return; }
    var tag = node[0], attrs = node[1] || {}, kids = node[2] || [];
    var m;
    if (tag === 'sc-if') {
      m = WHOLE.exec(attrs.value || '');
      if (m && lookup(m[1], scopes)) kids.forEach(function (k) { build(k, parent, scopes, svg); });
      return;
    }
    if (tag === 'sc-for') {
      m = WHOLE.exec(attrs.list || '');
      var list = (m && lookup(m[1], scopes)) || [];
      var as = attrs.as || 'item';
      Array.prototype.forEach.call(list, function (item, i) {
        var sc = {}; sc[as] = item; sc[as + 'Index'] = i;
        kids.forEach(function (k) { build(k, parent, scopes.concat([sc]), svg); });
      });
      return;
    }
    var inSvg = svg || tag === 'svg';
    var el = inSvg ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
    var props = {};
    Object.keys(attrs).forEach(function (name) {
      var raw = attrs[name], low = name.toLowerCase();
      if (low.indexOf('hint-') === 0) return;
      var whole = WHOLE.exec(raw);
      if (low.slice(0, 2) === 'on' && whole) {
        var fn = lookup(whole[1], scopes);
        if (typeof fn === 'function') {
          var ev = low.slice(2);
          if (ev === 'change' && (tag === 'input' || tag === 'textarea') && !/checkbox|radio|file/.test(attrs.type || '')) ev = 'input';
          handlers.push(fn);
          el.setAttribute('data-dc-' + ev, String(handlers.length - 1));
        }
        return;
      }
      var val = whole ? lookup(whole[1], scopes) : text(raw, scopes);
      if (low === 'value' && (tag === 'input' || tag === 'textarea' || tag === 'select')) { props.value = val == null ? '' : String(val); return; }
      if (low === 'checked') { props.checked = !!val; return; }
      if (val === false || val == null) return;
      if (val === true && low.indexOf('aria-') !== 0) val = '';
      el.setAttribute(name, String(val));
    });
    kids.forEach(function (k) { build(k, el, scopes, inSvg); });
    if ('value' in props) {
      if (tag === 'select') {
        Array.prototype.forEach.call(el.options, function (o) { if (o.value === props.value) o.setAttribute('selected', ''); else o.removeAttribute('selected'); });
      } else if (tag === 'textarea') {
        el.textContent = props.value;
      } else {
        el.setAttribute('value', props.value);
      }
      el.value = props.value;
    }
    if ('checked' in props) { el.checked = props.checked; if (props.checked) el.setAttribute('checked', ''); }
    parent.appendChild(el);
  }

  function render() {
    pending = false;
    handlers = [];
    var vals = comp.renderVals() || {};
    var fresh = root.cloneNode(false);
    tree.forEach(function (n) { build(n, fresh, [vals], false); });
    window.morphdom(root, fresh, {
      onBeforeElUpdated: function (from, to) {
        if (from === document.activeElement && (from.tagName === 'INPUT' || from.tagName === 'TEXTAREA') && from.value === to.value) {
          to.value = from.value;
        }
        if (from.tagName === 'DETAILS') { if (from.open) to.setAttribute('open', ''); else to.removeAttribute('open'); }
        return true;
      }
    });
  }
  function schedule() { if (!pending) { pending = true; (window.queueMicrotask || setTimeout)(render); } }

  function delegate(type) {
    document.addEventListener(type, function (e) {
      var t = e.target;
      while (t && t !== document) {
        if (t.getAttribute && t.hasAttribute('data-dc-' + type)) {
          var fn = handlers[Number(t.getAttribute('data-dc-' + type))];
          if (fn) fn(e);
          return;
        }
        t = t.parentNode;
      }
    });
  }

  function start() {
    tree = JSON.parse(document.getElementById('dc-tree').textContent);
    var meta = JSON.parse(document.getElementById('dc-props').textContent);
    var props = {};
    Object.keys(meta).forEach(function (k) { if (k[0] !== '$' && meta[k] && 'default' in meta[k]) props[k] = meta[k].default; });
    new URLSearchParams(location.search).forEach(function (v, k) { props[k] = v === 'true' ? true : v === 'false' ? false : v; });
    var code = document.getElementById('dc-code').textContent;
    var Component = new Function('DCLogic', code + '\n;return typeof Component === "undefined" ? DCLogic : Component;')(DCLogic);
    comp = new Component(props);
    if (!comp.state) comp.state = {};
    if (!comp.props) comp.props = props;
    root = document.getElementById('dc-root');
    ['click', 'input', 'change'].forEach(delegate);
    render();
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
