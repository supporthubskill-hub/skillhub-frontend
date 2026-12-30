/* Zeqviro — anuncios discretos de Google AdSense.
 * No usa anuncios automáticos ni ventanas emergentes.
 * Activar únicamente después de que Google apruebe el sitio y entregue los IDs.
 */
(() => {
  'use strict';

  const ADSENSE = {
    publisherId: 'ca-pub-9826582008998476',
    slotId: ''       // ID de la unidad de anuncio adaptable
  };

  const validPublisher = /^ca-pub-\d{16}$/.test(ADSENSE.publisherId);
  const validSlot = /^\d{6,20}$/.test(ADSENSE.slotId);
  if (!validPublisher || !validSlot) return;

  const mountAd = () => {
    const results = document.getElementById('servicesGrid');
    if (!results || document.getElementById('zeqviro-ad-slot')) return;

    const wrapper = document.createElement('aside');
    wrapper.id = 'zeqviro-ad-slot';
    wrapper.className = 'zeqviro-ad-slot';
    wrapper.setAttribute('aria-label', 'Publicidad');
    wrapper.innerHTML = '<span class="zeqviro-ad-label">Publicidad</span>';

    const ad = document.createElement('ins');
    ad.className = 'adsbygoogle';
    ad.style.display = 'block';
    ad.setAttribute('data-ad-client', ADSENSE.publisherId);
    ad.setAttribute('data-ad-slot', ADSENSE.slotId);
    ad.setAttribute('data-ad-format', 'auto');
    ad.setAttribute('data-full-width-responsive', 'true');
    wrapper.appendChild(ad);
    results.insertAdjacentElement('afterend', wrapper);

    if (!document.querySelector('script[data-zeqviro-adsense]') && !Array.from(document.scripts).some(item => item.src.includes('adsbygoogle.js?client=' + ADSENSE.publisherId))) {
      const script = document.createElement('script');
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.dataset.zeqviroAdsense = 'true';
      script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(ADSENSE.publisherId);
      document.head.appendChild(script);
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      wrapper.remove();
      console.warn('Zeqviro: AdSense no pudo inicializar el espacio publicitario.', error);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAd, { once: true });
  } else {
    mountAd();
  }
})();
