/* ==========================================================================
   Буровые технологии (bur48.ru) — Интерактив концепции «ГЕОЛОГИЧЕСКИЙ РАЗРЕЗ»
   SVG-разрез, переключение горизонтов, эффект погружения, 152-ФЗ, Метрика
   ========================================================================== */

(() => {
  'use strict';

  // ID счётчика Яндекс.Метрики — [НУЖНО УТОЧНИТЬ]
  const METRIKA_ID = null;

  // Внешний endpoint (Web3Forms / Formspree). Пока пусто — работает демо-режим.
  const FORM_ENDPOINT = '';

  // Справочник геологии по районам Липецкой области (ориентиры)
  const DISTRICTS = {
    lipetsky: {
      name: 'Липецкий район',
      sand: {
        depth: '18–32 м',
        debit: '0,8–1,5 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 236,
        waterTopY: 162,
        filterY: 192,
        filterH: 40,
        note: 'Липецкий район: песчаный горизонт подходит для сезонного полива и небольшого дома.'
      },
      artesian: {
        depth: '55–85 м',
        debit: '2,5–4,0 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 492,
        waterTopY: 150,
        filterY: 432,
        filterH: 56,
        note: 'Липецкий район: стабильный известняковый горизонт, подходит для круглогодичного дома с несколькими точками водоразбора.'
      }
    },
    gryazinsky: {
      name: 'Грязинский район',
      sand: {
        depth: '15–28 м',
        debit: '0,9–1,6 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 222,
        waterTopY: 156,
        filterY: 180,
        filterH: 38,
        note: 'Грязинский район: верхние водоносные пески залегают сравнительно неглубоко, удобны для дачного водоснабжения.'
      },
      artesian: {
        depth: '50–75 м',
        debit: '2,5–3,8 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 472,
        waterTopY: 146,
        filterY: 414,
        filterH: 54,
        note: 'Грязинский район: устойчивый известняковый слой со стабильным статическим уровнем.'
      }
    },
    zadonsky: {
      name: 'Задонский район',
      sand: {
        depth: '20–35 м',
        debit: '0,7–1,4 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 248,
        waterTopY: 170,
        filterY: 204,
        filterH: 40,
        note: 'Задонский район: глубина песка сильно зависит от перепада высот относительно Дона.'
      },
      artesian: {
        depth: '55–82 м',
        debit: '2,2–3,5 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 486,
        waterTopY: 158,
        filterY: 428,
        filterH: 54,
        note: 'Задонский район: трещиноватый известняк с хорошим напором, рекомендуется обсадка нПВХ 125 мм.'
      }
    },
    eletsky: {
      name: 'Елецкий район',
      sand: {
        depth: '20–34 м',
        debit: '0,7–1,3 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 244,
        waterTopY: 168,
        filterY: 200,
        filterH: 40,
        note: 'Елецкий район: песчаные линзы встречаются локально — точную целесообразность проверяем по соседним скважинам.'
      },
      artesian: {
        depth: '60–85 м',
        debit: '2,5–4,0 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 504,
        waterTopY: 162,
        filterY: 444,
        filterH: 56,
        note: 'Елецкий район: основной надёжный вариант для дома — бурение на водоносный известняк.'
      }
    },
    usmansky: {
      name: 'Усманский район',
      sand: {
        depth: '16–30 м',
        debit: '0,8–1,5 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 230,
        waterTopY: 160,
        filterY: 186,
        filterH: 40,
        note: 'Усманский район: песчаный горизонт распространён на большинстве участков, подходит для умеренного расхода.'
      },
      artesian: {
        depth: '58–84 м',
        debit: '2,4–3,8 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 496,
        waterTopY: 154,
        filterY: 438,
        filterH: 54,
        note: 'Усманский район: глубокий известняковый горизонт защищён плотным слоем водоупорной глины.'
      }
    },
    lebedyansky: {
      name: 'Лебедянский район',
      sand: {
        depth: '18–32 м',
        debit: '0,7–1,4 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 236,
        waterTopY: 164,
        filterY: 192,
        filterH: 40,
        note: 'Лебедянский район: верхний горизонт подходит для дачи; на возвышенностях возможна большая глубина.'
      },
      artesian: {
        depth: '55–80 м',
        debit: '2,5–3,8 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 484,
        waterTopY: 152,
        filterY: 426,
        filterH: 54,
        note: 'Лебедянский район: стабильный дебит в известняке, оптимально для постоянного проживания.'
      }
    },
    dobrovsky: {
      name: 'Добровский район',
      sand: {
        depth: '15–28 м',
        debit: '0,9–1,6 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 224,
        waterTopY: 154,
        filterY: 182,
        filterH: 38,
        note: 'Добровский район: развитые песчаные отложения, невысокий стартовый бюджет бурения.'
      },
      artesian: {
        depth: '52–78 м',
        debit: '2,5–4,0 м³/ч',
        price: 'от 2 800 ₽/м',
        pipeEndY: 478,
        waterTopY: 148,
        filterY: 420,
        filterH: 54,
        note: 'Добровский район: надёжный артезианский горизонт для дома, бани и полива одновременно.'
      }
    }
  };

  const state = {
    district: 'lipetsky',
    horizon: 'artesian'
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --------------------------------------------------------------------------
  // Яндекс.Метрика: безопасная отправка целей (если счётчик подключён)
  // --------------------------------------------------------------------------
  function reachGoal(goalName) {
    if (!goalName) return;
    if (typeof window.ym === 'function' && METRIKA_ID) {
      window.ym(METRIKA_ID, 'reachGoal', goalName);
    }
  }

  document.addEventListener('click', (event) => {
    const goalLink = event.target.closest('[data-ym-goal]');
    if (goalLink && goalLink.tagName === 'A') {
      reachGoal(goalLink.getAttribute('data-ym-goal'));
    }
  });

  // --------------------------------------------------------------------------
  // Мобильное меню
  // --------------------------------------------------------------------------
  const menuBtn = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      menuBtn.textContent = isOpen ? 'МЕНЮ' : 'ЗАКРЫТЬ';
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = 'МЕНЮ';
        mobileDrawer.hidden = true;
      }
    });
  }

  // --------------------------------------------------------------------------
  // Интерактивный SVG-разрез и приборная панель полевого замера
  // --------------------------------------------------------------------------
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
    const districtData = DISTRICTS[state.district] || DISTRICTS.lipetsky;
    const isSand = state.horizon === 'sand';
    const current = isSand ? districtData.sand : districtData.artesian;

    if (stage) stage.dataset.mode = state.horizon;

    // Активный слой и анимация течения воды
    if (layerSand) layerSand.classList.toggle('is-active', isSand);
    if (layerLimestone) layerLimestone.classList.toggle('is-active', !isSand);

    // Заголовки рамки разреза
    if (svgDistrictTitle) svgDistrictTitle.textContent = districtData.name.toUpperCase();
    if (svgHorizonTitle) {
      svgHorizonTitle.textContent = isSand
        ? `ПЕСОК (${current.depth.toUpperCase()})`
        : `ИЗВЕСТНЯК (${current.depth.toUpperCase()})`;
    }

    // Обновление геометрии обсадной колонны и фильтра в SVG
    const pipeTopY = 44;
    const pipeHeight = Math.max(80, current.pipeEndY - pipeTopY);
    const waterHeight = Math.max(24, current.pipeEndY - current.waterTopY);

    if (casingOuter) {
      casingOuter.setAttribute('height', String(pipeHeight));
    }
    if (casingWater) {
      casingWater.setAttribute('y', String(current.waterTopY));
      casingWater.setAttribute('height', String(waterHeight));
    }
    if (casingFilter) {
      casingFilter.setAttribute('y', String(current.filterY));
      casingFilter.setAttribute('height', String(current.filterH));
    }
    if (boreholeCallout) {
      boreholeCallout.setAttribute('transform', `translate(0, ${current.pipeEndY})`);
    }
    if (calloutText) {
      const labelType = isSand ? 'ПЕСОК' : 'ИЗВЕСТНЯК';
      calloutText.textContent = `ЗАБОЙ: ${current.depth.toUpperCase()} · ${labelType}`;
    }

    // Обновление подписей слоёв и приборной панели
    if (svgSandSub) {
      svgSandSub.textContent = `Водоносный песок · ${districtData.sand.depth} · дебит ${districtData.sand.debit}`;
    }
    if (svgArtesianSub) {
      svgArtesianSub.textContent = `Артезианский известняк · ${districtData.artesian.depth} · дебит ${districtData.artesian.debit}`;
    }
    if (readoutDepth) readoutDepth.textContent = current.depth;
    if (readoutDebit) readoutDebit.textContent = current.debit;
    if (readoutPrice) readoutPrice.textContent = current.price;
    if (readoutNote) readoutNote.textContent = current.note;

    // Кнопки-переключатели горизонта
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
      const typeText = state.horizon === 'sand' ? 'На песок' : 'Артезианская (известняк)';
      const summary = `${d.name} · ${typeText} · ${cur.depth} · ${cur.price}`;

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

  // --------------------------------------------------------------------------
  // Эффект погружения при скролле: отметка глубины 0 -> 85 м + мягкий параллакс
  // --------------------------------------------------------------------------
  const telemetryDepth = document.getElementById('telemetry-depth');
  const telemetryLayer = document.getElementById('telemetry-layer');
  const telemetryFill = document.getElementById('telemetry-fill');
  const railCursor = document.getElementById('rail-cursor');
  const svgScrollCursor = document.getElementById('svg-scroll-cursor');
  const parallaxLayers = document.querySelectorAll('.geo-layer[data-parallax]');

  let ticking = false;

  function getLayerLabelByDepth(meters) {
    if (meters < 15) return '0–15 м · Почва, суглинок, верховодка';
    if (meters < 35) return '15–35 м · Песчаный водоносный горизонт';
    if (meters < 55) return '35–55 м · Водоупорная глина';
    return '55–85 м · Водоносный известняк';
  }

  function updateDepthOnScroll() {
    ticking = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const currentMeters = progress * 85;

    if (telemetryDepth) {
      telemetryDepth.textContent = `${currentMeters.toFixed(1).padStart(4, '0')} м`;
    }
    if (telemetryLayer) {
      telemetryLayer.textContent = getLayerLabelByDepth(currentMeters);
    }
    if (telemetryFill) {
      telemetryFill.style.width = `${(progress * 100).toFixed(1)}%`;
    }
    if (railCursor) {
      railCursor.style.top = `${(progress * 100).toFixed(1)}%`;
    }
    if (svgScrollCursor) {
      // Диапазон шкалы в SVG: от y=44 (0 м) до y=534 (85 м)
      const cursorY = 44 + progress * (534 - 44);
      svgScrollCursor.setAttribute('transform', `translate(0, ${cursorY.toFixed(1)})`);
    }

    // Лёгкий сдержанный параллакс геологических слоёв
    if (!prefersReducedMotion && parallaxLayers.length) {
      const clampedScroll = Math.min(window.scrollY, 500);
      parallaxLayers.forEach((layer) => {
        const factor = parseFloat(layer.dataset.parallax || '0');
        const shift = clampedScroll * factor * 0.14;
        layer.style.transform = `translateY(${shift.toFixed(1)}px)`;
      });
    }
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateDepthOnScroll);
      ticking = true;
    }
  }, { passive: true });

  // --------------------------------------------------------------------------
  // Форма заявки: маска телефона, валидация 152-ФЗ, демо-режим / endpoint
  // --------------------------------------------------------------------------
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

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errEl = document.querySelector(`[data-error-for="${fieldId}"]`);
    if (field) field.classList.toggle('is-invalid', Boolean(message));
    if (errEl) errEl.textContent = message || '';
  }

  if (leadForm) {
    leadForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const nameField = document.getElementById('req-name');
      const consentField = document.getElementById('req-consent');
      const phoneDigits = (phoneInput ? phoneInput.value : '').replace(/\D/g, '');

      let valid = true;

      if (!nameField || nameField.value.trim().length < 2) {
        setError('req-name', 'Укажите имя (не менее 2 символов).');
        valid = false;
      } else {
        setError('req-name', '');
      }

      if (phoneDigits.length !== 11) {
        setError('req-phone', 'Введите корректный номер телефона из 11 цифр.');
        valid = false;
      } else {
        setError('req-phone', '');
      }

      if (!consentField || !consentField.checked) {
        setError('req-consent', 'Для отправки заявки необходимо согласие по 152-ФЗ.');
        valid = false;
      } else {
        setError('req-consent', '');
      }

      if (!valid) return;

      const endpoint = (leadForm.dataset.endpoint || FORM_ENDPOINT || '').trim();
      const goalName = leadForm.dataset.ymGoal || 'lead_form';

      if (submitBtn) submitBtn.disabled = true;

      try {
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: 'POST',
            body: new FormData(leadForm),
            headers: { Accept: 'application/json' }
          });
          if (!response.ok) throw new Error('Ошибка отправки');
        }

        reachGoal(goalName);

        if (formStatus) {
          formStatus.hidden = false;
          formStatus.classList.remove('is-error');
          formStatus.textContent = endpoint
            ? 'Заявка отправлена. Инженер свяжется с вами для согласования выезда.'
            : 'Демо-режим: заявка прошла проверку 152-ФЗ. Для срочной связи звоните +7 910 742-78-68.';
        }

        leadForm.reset();
        if (formSummary) formSummary.hidden = true;
      } catch (err) {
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

  // Первичная инициализация при загрузке страницы
  updateCrossSection();
  updateDepthOnScroll();
})();
