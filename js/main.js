/* ==========================================================================
   Буровые технологии (bur48.ru) — v3 Интерактив «ГЕОЛОГИЧЕСКИЙ РАЗРЕЗ»
   Координаты привязаны к SVG viewBox="0 0 680 480" (0 м = 118, 85 м = 462)
   ========================================================================== */

(() => {
  'use strict';

  // ID счётчика Яндекс.Метрики — [НУЖНО УТОЧНИТЬ]
  const METRIKA_ID = null;

  // Внешний endpoint (Web3Forms / Formspree). Пусто = демо-режим.
  const FORM_ENDPOINT = '';

  const DISTRICTS = {
    lipetsky: {
      name: 'Липецкий район',
      sand: {
        depth: '18–32 м',
        debit: '0,8–1,5 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 266,
        waterTopY: 212,
        filterY: 230,
        filterH: 34,
        note: 'Липецкий район: песчаный горизонт для сезонного полива и небольшого дома.'
      },
      artesian: {
        depth: '55–85 м',
        debit: '2,5–4,0 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 452,
        waterTopY: 204,
        filterY: 404,
        filterH: 46,
        note: 'Липецкий район: напорный известняк, подходит для круглогодичного дома.'
      }
    },
    gryazinsky: {
      name: 'Грязинский район',
      sand: {
        depth: '15–28 м',
        debit: '0,9–1,6 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 254,
        waterTopY: 206,
        filterY: 220,
        filterH: 32,
        note: 'Грязинский район: верхние пески залегают неглубоко, удобны для дачи.'
      },
      artesian: {
        depth: '50–75 м',
        debit: '2,5–3,8 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 438,
        waterTopY: 198,
        filterY: 392,
        filterH: 44,
        note: 'Грязинский район: устойчивый известняковый слой со стабильным уровнем.'
      }
    },
    zadonsky: {
      name: 'Задонский район',
      sand: {
        depth: '20–35 м',
        debit: '0,7–1,4 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 276,
        waterTopY: 218,
        filterY: 240,
        filterH: 34,
        note: 'Задонский район: глубина песка зависит от рельефа относительно Дона.'
      },
      artesian: {
        depth: '55–82 м',
        debit: '2,2–3,5 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 448,
        waterTopY: 208,
        filterY: 402,
        filterH: 44,
        note: 'Задонский район: трещиноватый известняк, рекомендуется обсадка нПВХ 125 мм.'
      }
    },
    eletsky: {
      name: 'Елецкий район',
      sand: {
        depth: '20–34 м',
        debit: '0,7–1,3 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 272,
        waterTopY: 216,
        filterY: 236,
        filterH: 34,
        note: 'Елецкий район: песчаные линзы локальны — проверяем по соседним скважинам.'
      },
      artesian: {
        depth: '60–85 м',
        debit: '2,5–4,0 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 458,
        waterTopY: 212,
        filterY: 410,
        filterH: 46,
        note: 'Елецкий район: основной надёжный горизонт для дома — водоносный известняк.'
      }
    },
    usmansky: {
      name: 'Усманский район',
      sand: {
        depth: '16–30 м',
        debit: '0,8–1,5 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 262,
        waterTopY: 210,
        filterY: 226,
        filterH: 34,
        note: 'Усманский район: песчаный горизонт распространён на большинстве участков.'
      },
      artesian: {
        depth: '58–84 м',
        debit: '2,4–3,8 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 454,
        waterTopY: 206,
        filterY: 406,
        filterH: 46,
        note: 'Усманский район: глубокий известняк защищён плотным слоем водоупорной глины.'
      }
    },
    lebedyansky: {
      name: 'Лебедянский район',
      sand: {
        depth: '18–32 м',
        debit: '0,7–1,4 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 266,
        waterTopY: 214,
        filterY: 230,
        filterH: 34,
        note: 'Лебедянский район: верхний горизонт для дачи; на возвышенностях глубже.'
      },
      artesian: {
        depth: '55–80 м',
        debit: '2,5–3,8 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 446,
        waterTopY: 202,
        filterY: 400,
        filterH: 44,
        note: 'Лебедянский район: стабильный дебит в известняке для постоянного проживания.'
      }
    },
    dobrovsky: {
      name: 'Добровский район',
      sand: {
        depth: '15–28 м',
        debit: '0,9–1,6 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 256,
        waterTopY: 206,
        filterY: 222,
        filterH: 32,
        note: 'Добровский район: развитые песчаные отложения, умеренный бюджет бурения.'
      },
      artesian: {
        depth: '52–78 м',
        debit: '2,5–4,0 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 442,
        waterTopY: 200,
        filterY: 396,
        filterH: 44,
        note: 'Добровский район: артезианский горизонт для дома, бани и полива.'
      }
    }
  };

  const state = {
    district: 'lipetsky',
    horizon: 'artesian'
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Яндекс.Метрика
  function reachGoal(goalName) {
    if (!goalName) return;
    if (typeof window.ym === 'function' && METRIKA_ID) {
      window.ym(METRIKA_ID, 'reachGoal', goalName);
    }
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-ym-goal]');
    if (link) reachGoal(link.dataset.ymGoal);
  });

  // Мобильное меню
  const menuBtn = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      menuBtn.textContent = open ? 'Меню' : 'Закрыть';
      mobileDrawer.hidden = open;
    });

    mobileDrawer.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = 'Меню';
        mobileDrawer.hidden = true;
      }
    });
  }

  // Интерактивный SVG-разрез + прибор
  const stage = document.getElementById('strata-stage');
  const districtSelect = document.getElementById('district-select');
  const horizonButtons = document.querySelectorAll('[data-horizon]');

  const svgDistrictTitle = document.getElementById('svg-district-title');
  const svgHorizonTitle = document.getElementById('svg-horizon-title');
  const layerSand = document.getElementById('layer-sand');
  const layerLimestone = document.getElementById('layer-limestone');

  const casingOuter = document.getElementById('casing-outer');
  const casingWater = document.getElementById('casing-water');
  const casingFilter = document.getElementById('casing-filter');
  const boreholeCallout = document.getElementById('borehole-callout');
  const calloutText = document.getElementById('callout-text');

  const readoutDepth = document.getElementById('readout-depth');
  const readoutDebit = document.getElementById('readout-debit');
  const readoutPrice = document.getElementById('readout-price');
  const readoutNote = document.getElementById('readout-note');
  const svgSandSub = document.getElementById('svg-sand-sub');
  const svgArtesianSub = document.getElementById('svg-artesian-sub');

  function updateCrossSection() {
    const district = DISTRICTS[state.district] || DISTRICTS.lipetsky;
    const isSand = state.horizon === 'sand';
    const cur = isSand ? district.sand : district.artesian;

    if (stage) stage.dataset.mode = state.horizon;
    if (layerSand) layerSand.classList.toggle('is-active', isSand);
    if (layerLimestone) layerLimestone.classList.toggle('is-active', !isSand);

    if (svgDistrictTitle) svgDistrictTitle.textContent = district.name.toUpperCase();
    if (svgHorizonTitle) {
      svgHorizonTitle.textContent = isSand
        ? `ПЕСОК · ${cur.depth.toUpperCase()}`
        : `ИЗВЕСТНЯК · ${cur.depth.toUpperCase()}`;
    }

    const pipeTopY = 118;
    const pipeHeight = Math.max(80, cur.pipeEndY - pipeTopY);
    const waterHeight = Math.max(20, cur.pipeEndY - cur.waterTopY);

    if (casingOuter) casingOuter.setAttribute('height', String(pipeHeight));
    if (casingWater) {
      casingWater.setAttribute('y', String(cur.waterTopY));
      casingWater.setAttribute('height', String(waterHeight));
    }
    if (casingFilter) {
      casingFilter.setAttribute('y', String(cur.filterY));
      casingFilter.setAttribute('height', String(cur.filterH));
    }
    if (boreholeCallout) {
      boreholeCallout.setAttribute('transform', `translate(0, ${cur.pipeEndY})`);
    }
    if (calloutText) {
      calloutText.textContent = `${cur.depth.toUpperCase()} · ${isSand ? 'ПЕСОК' : 'ИЗВЕСТНЯК'}`;
    }

    if (svgSandSub) {
      svgSandSub.textContent = `${district.sand.depth} · дебит ${district.sand.debit} · дача / малый дом`;
    }
    if (svgArtesianSub) {
      svgArtesianSub.textContent = `${district.artesian.depth} · дебит ${district.artesian.debit} · круглый год`;
    }

    if (readoutDepth) readoutDepth.textContent = cur.depth;
    if (readoutDebit) readoutDebit.textContent = cur.debit;
    if (readoutPrice) readoutPrice.textContent = cur.price;
    if (readoutNote) readoutNote.textContent = cur.note;

    horizonButtons.forEach((btn) => {
      const active = btn.dataset.horizon === state.horizon;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  horizonButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.horizon = btn.dataset.horizon;
      updateCrossSection();
    });
  });

  if (districtSelect) {
    districtSelect.addEventListener('change', () => {
      state.district = districtSelect.value;
      updateCrossSection();
    });
  }

  // Передача параметров с прибора в форму заявки
  const applyBtn = document.getElementById('apply-to-request');
  const formSummary = document.getElementById('form-summary');
  const formSummaryText = document.getElementById('form-summary-text');
  const formSummaryInput = document.getElementById('form-summary-input');
  const requestSection = document.getElementById('field-request');

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const d = DISTRICTS[state.district] || DISTRICTS.lipetsky;
      const cur = state.horizon === 'sand' ? d.sand : d.artesian;
      const label = state.horizon === 'sand' ? 'На песок' : 'Артезианская (известняк)';
      const summary = `${d.name} · ${label} · ${cur.depth} · ${cur.price}`;

      if (formSummary && formSummaryText && formSummaryInput) {
        formSummaryText.textContent = summary;
        formSummaryInput.value = summary;
        formSummary.hidden = false;
      }

      if (requestSection) {
        requestSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  }

  // Эффект погружения при скролле (0 -> 85 м; в SVG от y=118 до y=462)
  const telemetryDepth = document.getElementById('telemetry-depth');
  const telemetryLayer = document.getElementById('telemetry-layer');
  const telemetryFill = document.getElementById('telemetry-fill');
  const svgScrollCursor = document.getElementById('svg-scroll-cursor');
  const parallaxLayers = document.querySelectorAll('.geo-layer[data-parallax]');

  let ticking = false;

  function getLayerName(meters) {
    if (meters < 15) return 'Почва и суглинок';
    if (meters < 35) return 'Песчаный горизонт';
    if (meters < 55) return 'Водоупорная глина';
    return 'Водоносный известняк';
  }

  function updateOnScroll() {
    ticking = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const meters = progress * 85;

    if (telemetryDepth) {
      telemetryDepth.textContent = `${meters.toFixed(1).padStart(4, '0')} м`;
    }
    if (telemetryLayer) {
      telemetryLayer.textContent = getLayerName(meters);
    }
    if (telemetryFill) {
      telemetryFill.style.width = `${(progress * 100).toFixed(1)}%`;
    }
    if (svgScrollCursor) {
      const y = 118 + progress * (462 - 118);
      svgScrollCursor.setAttribute('transform', `translate(0, ${y.toFixed(1)})`);
    }

    if (!prefersReducedMotion && parallaxLayers.length) {
      const clamped = Math.min(window.scrollY, 360);
      parallaxLayers.forEach((layer) => {
        const factor = parseFloat(layer.dataset.parallax || '0');
        layer.style.transform = `translateY(${(clamped * factor * 0.09).toFixed(1)}px)`;
      });
    }
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });

  // Форма заявки: маска телефона, валидация 152-ФЗ, демо-режим / endpoint
  const leadForm = document.getElementById('field-form');
  const phoneInput = document.getElementById('req-phone');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('req-submit');

  function formatPhone(raw) {
    let digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') digits = '7' + digits.slice(1);
    if (digits[0] !== '7') digits = '7' + digits;
    digits = digits.slice(0, 11);

    let out = '+7';
    if (digits.length > 1) out += ' (' + digits.slice(1, 4);
    if (digits.length >= 4) out += ') ' + digits.slice(4, 7);
    if (digits.length >= 7) out += '-' + digits.slice(7, 9);
    if (digits.length >= 9) out += '-' + digits.slice(9, 11);
    return out;
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.value = formatPhone(phoneInput.value);
    });
  }

  function setError(id, msg) {
    const input = document.getElementById(id);
    const err = document.querySelector(`[data-error-for="${id}"]`);
    if (input) input.classList.toggle('is-invalid', Boolean(msg));
    if (err) err.textContent = msg || '';
  }

  if (leadForm) {
    leadForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const nameField = document.getElementById('req-name');
      const consentField = document.getElementById('req-consent');
      const digits = (phoneInput ? phoneInput.value : '').replace(/\D/g, '');
      let valid = true;

      if (!nameField || nameField.value.trim().length < 2) {
        setError('req-name', 'Укажите имя (минимум 2 символа).');
        valid = false;
      } else {
        setError('req-name', '');
      }

      if (digits.length !== 11) {
        setError('req-phone', 'Введите корректный номер из 11 цифр.');
        valid = false;
      } else {
        setError('req-phone', '');
      }

      if (!consentField || !consentField.checked) {
        setError('req-consent', 'Нужно согласие на обработку данных по 152-ФЗ.');
        valid = false;
      } else {
        setError('req-consent', '');
      }

      if (!valid) return;

      const endpoint = (leadForm.dataset.endpoint || FORM_ENDPOINT || '').trim();
      const goal = leadForm.dataset.ymGoal || 'lead_form';
      if (submitBtn) submitBtn.disabled = true;

      try {
        if (endpoint) {
          const res = await fetch(endpoint, {
            method: 'POST',
            body: new FormData(leadForm),
            headers: { Accept: 'application/json' }
          });
          if (!res.ok) throw new Error('Ошибка сети');
        }

        reachGoal(goal);

        if (formStatus) {
          formStatus.hidden = false;
          formStatus.classList.remove('is-error');
          formStatus.textContent = endpoint
            ? 'Заявка отправлена. Инженер свяжется с вами для уточнения выезда.'
            : 'Демо-режим: заявка прошла проверку 152-ФЗ. Для срочной связи звоните +7 910 742-78-68.';
        }

        leadForm.reset();
        if (formSummary) formSummary.hidden = true;
      } catch (e) {
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.classList.add('is-error');
          formStatus.textContent = 'Не удалось отправить форму. Позвоните напрямую: +7 910 742-78-68.';
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  updateCrossSection();
  updateOnScroll();
})();
