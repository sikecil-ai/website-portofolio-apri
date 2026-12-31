/* =========================================================================
   [DNA-11] INKARSA MOTION ENGINE v1.0 (UNIVERSAL DROP-IN JS)
   Zero-dependency | 60fps compositor-only | Reduced-Motion safe
   API: InkarsaMotion.{prefersReduced, closeModal, morphBtn, rollNumber,
        hydrate, attachSwipeSheet, flipList, sharedOpen}
   ========================================================================= */
(function (global) {
  'use strict';
  if (global.InkarsaMotion) return;

  var InkarsaMotion = {
    prefersReduced: function () {
      try {
        return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
      } catch (e) { return false; }
    },

    // 1. Exit Animation (140ms ease-in, lebih cepat dari enter)
    closeModal: function (elOrId, mode) {
      var el = (typeof elOrId === 'string') ? document.getElementById(elOrId) : elOrId;
      if (!el || el.dataset.inkClosing === '1') return;
      var finish = function () {
        el.dataset.inkClosing = '';
        el.classList.remove('ink-modal-exit');
        if (el.firstElementChild) el.firstElementChild.classList.remove('ink-sheet-exit');
        if (mode === 'hide') {
          el.classList.add('hidden');
          el.classList.remove('flex');
        } else if (el.parentNode) {
          el.remove();
        }
      };
      if (this.prefersReduced()) { finish(); return; }
      el.dataset.inkClosing = '1';
      el.classList.add('ink-modal-exit');
      if (el.firstElementChild) el.firstElementChild.classList.add('ink-sheet-exit');
      var done = false;
      var once = function () { if (done) return; done = true; finish(); };
      el.addEventListener('animationend', once, { once: true });
      setTimeout(once, 175);
    },

    // 2. Morph Button: idle -> loading -> success / error -> idle
    morphBtn: function (btnOrId, state, customLabel) {
      var btn = (typeof btnOrId === 'string') ? document.getElementById(btnOrId) : btnOrId;
      if (!btn) return;
      btn.classList.add('ink-morph-btn');
      if (!btn.dataset.morphOrigHtml) btn.dataset.morphOrigHtml = btn.innerHTML;
      if (btn._inkMorphTimer) { clearTimeout(btn._inkMorphTimer); btn._inkMorphTimer = null; }

      if (state === 'loading') {
        btn.dataset.morph = 'loading';
        btn.disabled = true;
        btn.innerHTML = '<span class="ink-spinner-inline"></span> <span>' + (customLabel || 'Memproses...') + '</span>';
      } else if (state === 'success') {
        btn.dataset.morph = 'success';
        btn.disabled = true;
        btn.innerHTML = '<span>✓</span> <span>' + (customLabel || 'Berhasil') + '</span>';
      } else if (state === 'error') {
        btn.dataset.morph = 'error';
        btn.disabled = false;
        btn.innerHTML = '<span>✕</span> <span>' + (customLabel || 'Gagal') + '</span>';
        var self = this;
        btn._inkMorphTimer = setTimeout(function () { self.morphBtn(btn, 'idle'); }, 1400);
      } else {
        btn.removeAttribute('data-morph');
        btn.disabled = false;
        if (btn.dataset.morphOrigHtml) btn.innerHTML = btn.dataset.morphOrigHtml;
      }
    },

    // 3. Rolling Numbers (ease-out cubic, default 800ms + tabular-nums)
    rollNumber: function (el, targetVal, opts) {
      if (!el) return;
      opts = opts || {};
      var target = Number(targetVal);
      if (!isFinite(target)) { el.textContent = String(targetVal || 0); return; }
      var prefix = opts.prefix || '';
      var suffix = opts.suffix || '';
      var decimals = opts.decimals || 0;
      var useLocale = opts.locale !== false;
      var fmt = function (n) {
        var val = decimals > 0 ? Number(n).toFixed(decimals) : Math.round(n);
        if (useLocale && decimals === 0) val = Number(val).toLocaleString('id-ID');
        return prefix + val + suffix;
      };
      if (this.prefersReduced()) { el.textContent = fmt(target); return; }
      var startVal = Number(el.dataset.rollCurrent);
      if (!isFinite(startVal)) startVal = 0;
      if (startVal === target && el.dataset.rollHydrated === '1') { el.textContent = fmt(target); return; }
      var duration = opts.duration || 800;
      var t0 = performance.now();
      if (el._inkRollRaf) cancelAnimationFrame(el._inkRollRaf);
      var step = function (now) {
        var p = Math.min(1, (now - t0) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(startVal + (target - startVal) * eased);
        if (p < 1) {
          el._inkRollRaf = requestAnimationFrame(step);
        } else {
          el.textContent = fmt(target);
          el.dataset.rollCurrent = String(target);
          el.dataset.rollHydrated = '1';
          el._inkRollRaf = null;
        }
      };
      el._inkRollRaf = requestAnimationFrame(step);
    },

    // 4. Auto-hydrate Stagger (35ms, cap 9 item) & Rolling Numbers [data-roll-num]
    hydrate: function (rootEl) {
      var root = rootEl || document;
      var autoBoxes = root.querySelectorAll('.space-y-3, .space-y-2, .grid.grid-cols-2, .grid.grid-cols-3');
      for (var c = 0; c < autoBoxes.length; c++) {
        var box = autoBoxes[c];
        if (box.closest('.fixed, header, nav, [data-no-stagger]')) continue;
        var kids = box.children;
        if (!kids || kids.length < 2) continue;
        var lim = Math.min(kids.length, 9);
        for (var k = 0; k < lim; k++) {
          var ch = kids[k];
          if (/^(DIV|BUTTON|DETAILS|A|ARTICLE|LI)$/.test(ch.tagName) && !ch.classList.contains('hidden')) {
            if (!ch.classList.contains('ink-stagger') && !ch.classList.contains('stagger-item')) {
              ch.classList.add('ink-stagger');
            }
          }
        }
      }
      var items = root.querySelectorAll('.ink-stagger, .stagger-item');
      var counters = new Map();
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (!it.style.getPropertyValue('--stagger-i')) {
          var p = it.parentElement || root;
          var idx = counters.get(p) || 0;
          it.style.setProperty('--stagger-i', String(idx));
          counters.set(p, idx + 1);
        }
      }
      var rollEls = root.querySelectorAll('[data-roll-num]');
      for (var j = 0; j < rollEls.length; j++) {
        var rEl = rollEls[j];
        var raw = Number(rEl.getAttribute('data-roll-num'));
        if (isFinite(raw)) {
          this.rollNumber(rEl, raw, {
            prefix: rEl.getAttribute('data-roll-prefix') || '',
            suffix: rEl.getAttribute('data-roll-suffix') || '',
            decimals: parseInt(rEl.getAttribute('data-roll-decimals') || '0', 10) || 0,
            locale: rEl.getAttribute('data-roll-locale') !== '0'
          });
        }
      }
    },

    // 5. Spring Bottom Sheet (Swipe-to-Dismiss + Elastic Snap-Back)
    attachSwipeSheet: function (backdropEl, sheetEl, onClose) {
      if (!backdropEl || !sheetEl || sheetEl.dataset.inkSwipe === '1') return;
      sheetEl.dataset.inkSwipe = '1';
      var self = this, startY = 0, startT = 0, currDy = 0, dragging = false;
      var findScroller = function (t) {
        var n = t;
        while (n && n !== sheetEl) {
          if (n.scrollHeight > n.clientHeight + 2) {
            var ov = global.getComputedStyle(n).overflowY;
            if (ov === 'auto' || ov === 'scroll') return n;
          }
          n = n.parentElement;
        }
        return null;
      };
      sheetEl.addEventListener('touchstart', function (e) {
        if (!e.touches || e.touches.length !== 1) return;
        var sp = findScroller(e.target);
        if (sp && sp.scrollTop > 2) return;
        startY = e.touches[0].clientY; startT = performance.now(); currDy = 0; dragging = true;
        sheetEl.classList.remove('ink-sheet-snap');
        sheetEl.classList.add('ink-sheet-dragging');
      }, { passive: true });
      sheetEl.addEventListener('touchmove', function (e) {
        if (!dragging || !e.touches || e.touches.length !== 1) return;
        var dy = e.touches[0].clientY - startY;
        currDy = dy < 0 ? dy * 0.12 : dy;
        sheetEl.style.transform = 'translate3d(0,' + currDy.toFixed(1) + 'px,0)';
        if (dy > 0) backdropEl.style.opacity = String(Math.max(0.25, 1 - dy / 360).toFixed(2));
      }, { passive: true });
      var endDrag = function () {
        if (!dragging) return;
        dragging = false;
        sheetEl.classList.remove('ink-sheet-dragging');
        var vy = currDy / Math.max(1, performance.now() - startT);
        if (currDy > 88 || (currDy > 35 && vy > 0.55)) {
          backdropEl.style.opacity = '';
          if (typeof onClose === 'function') onClose();
          else self.closeModal(backdropEl);
        } else {
          sheetEl.classList.add('ink-sheet-snap');
          sheetEl.style.transform = 'translate3d(0,0,0)';
          backdropEl.style.opacity = '';
          setTimeout(function () { sheetEl.classList.remove('ink-sheet-snap'); sheetEl.style.transform = ''; }, 300);
        }
      };
      sheetEl.addEventListener('touchend', endDrag, { passive: true });
      sheetEl.addEventListener('touchcancel', endDrag, { passive: true });
    },

    // 6. FLIP Layout Animation (Filter / Search / Sort)
    flipList: function (containerEl, mutateFn, keyAttr) {
      if (typeof mutateFn !== 'function') return;
      if (!containerEl || this.prefersReduced()) { mutateFn(); return; }
      var attr = keyAttr || 'data-flip-id';
      var firstMap = new Map();
      containerEl.querySelectorAll('[' + attr + ']').forEach(function (el) {
        var k = el.getAttribute(attr);
        if (k) firstMap.set(k, el.getBoundingClientRect());
      });
      mutateFn();
      var anim = [];
      containerEl.querySelectorAll('[' + attr + ']').forEach(function (el) {
        var k = el.getAttribute(attr), first = k ? firstMap.get(k) : null;
        if (first) {
          var last = el.getBoundingClientRect();
          var dx = first.left - last.left, dy = first.top - last.top;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
            el.style.transition = 'none';
            el.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
            anim.push(el);
          }
        } else {
          el.style.transition = 'none'; el.style.opacity = '0'; el.style.transform = 'translate3d(0,6px,0)';
          anim.push(el);
        }
      });
      if (anim.length) {
        requestAnimationFrame(function () {
          anim.forEach(function (it) {
            it.style.transition = 'transform 230ms cubic-bezier(0.22,1,0.36,1), opacity 180ms cubic-bezier(0.22,1,0.36,1)';
            it.style.transform = 'translate3d(0,0,0)'; it.style.opacity = '1';
          });
          setTimeout(function () {
            anim.forEach(function (it) { it.style.transition = ''; it.style.transform = ''; it.style.opacity = ''; });
          }, 260);
        });
      }
    },

    // 7. Shared Element (FLIP Expand dari kartu yang di-tap)
    _lastTapRect: null,
    _lastTapTs: 0,
    sharedOpen: function (sourceEl, targetEl) {
      if (!targetEl || this.prefersReduced()) return;
      var src = (sourceEl && sourceEl.getBoundingClientRect) ? sourceEl.getBoundingClientRect()
        : (this._lastTapRect && (performance.now() - this._lastTapTs) < 450 ? this._lastTapRect : null);
      if (!src || src.width < 10 || src.height < 10) return;
      var dst = targetEl.getBoundingClientRect();
      if (!dst || dst.width < 10 || dst.height < 10) return;
      var dx = (src.left + src.width / 2) - (dst.left + dst.width / 2);
      var dy = (src.top + src.height / 2) - (dst.top + dst.height / 2);
      var sx = Math.max(0.45, Math.min(1.05, src.width / dst.width));
      var sy = Math.max(0.35, Math.min(1.05, src.height / dst.height));
      targetEl.style.animation = 'none'; targetEl.style.transition = 'none';
      targetEl.style.transformOrigin = 'center center';
      targetEl.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
      targetEl.style.opacity = '0.72';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          targetEl.style.transition = 'transform 240ms cubic-bezier(0.22,1,0.36,1), opacity 180ms cubic-bezier(0.22,1,0.36,1)';
          targetEl.style.transform = 'translate3d(0,0,0) scale(1,1)'; targetEl.style.opacity = '1';
          setTimeout(function () {
            targetEl.style.transition = ''; targetEl.style.transform = ''; targetEl.style.opacity = ''; targetEl.style.animation = '';
          }, 270);
        });
      });
    }
  };

  global.InkarsaMotion = InkarsaMotion;

  // Auto-bind tap capture & bottom sheet observer
  document.addEventListener('click', function (e) {
    var card = e.target && e.target.closest ? e.target.closest('[onclick], .card-hover, .ink-stagger, button, a') : null;
    if (card && card.getBoundingClientRect) {
      InkarsaMotion._lastTapRect = card.getBoundingClientRect();
      InkarsaMotion._lastTapTs = performance.now();
    }
  }, true);

  var boot = function () {
    InkarsaMotion.hydrate(document.body);
    if (typeof MutationObserver === 'function' && document.body) {
      new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          m.addedNodes.forEach(function (node) {
            if (!node || node.nodeType !== 1) return;
            var bd = (node.classList && node.classList.contains('fixed') && node.classList.contains('inset-0')) ? node
              : (node.firstElementChild && node.firstElementChild.classList && node.firstElementChild.classList.contains('fixed') && node.firstElementChild.classList.contains('inset-0') ? node.firstElementChild : null);
            if (bd && bd.firstElementChild && bd.classList.contains('items-end') && bd.firstElementChild.dataset.inkSwipe !== '1') {
              InkarsaMotion.attachSwipeSheet(bd, bd.firstElementChild, function () { InkarsaMotion.closeModal(node); });
            }
          });
        });
      }).observe(document.body, { childList: true });
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
