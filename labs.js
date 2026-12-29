/* =====================================================================
   Veenus Veena — Hero Live Component Inspector
   Interactive React Props / AEM Sling Model / Performance Audit Preview
   ===================================================================== */
window.VEENA_LABS = (function () {
  const heroState = { tab: 'react', elevated: true, compact: false, showBadge: true };

  function renderHeroInspector() {
    const body = document.getElementById('hero-inspector-body');
    if (!body) return;

    if (heroState.tab === 'react') {
      const cls = `insp-preview-box${heroState.compact ? ' compact' : ''}${heroState.elevated ? ' elevated' : ''}`;
      body.innerHTML = `
        <div class="${cls}">
          ${heroState.showBadge ? '<span class="insp-badge">ReactJS &middot; Redux Saga</span>' : ''}
          <div class="insp-card-title">Field Service Dispatch Card</div>
          <p class="insp-card-desc">Live component state synced across UI, filters &amp; REST/SOAP endpoints.</p>
        </div>
        <div class="insp-controls" role="group" aria-label="Toggle component props">
          <button type="button" class="mini-toggle" data-hprop="elevated" aria-pressed="${heroState.elevated}">elevated=${heroState.elevated}</button>
          <button type="button" class="mini-toggle" data-hprop="compact" aria-pressed="${heroState.compact}">compact=${heroState.compact}</button>
          <button type="button" class="mini-toggle" data-hprop="showBadge" aria-pressed="${heroState.showBadge}">badge=${heroState.showBadge}</button>
        </div>
        <pre class="code-snippet"><span class="tok-kw">&lt;DispatchCard</span>
  <span class="tok-prop">client</span>=<span class="tok-str">"Rentokil Initial"</span>
  <span class="tok-prop">elevated</span>={<span class="tok-val">${heroState.elevated}</span>}
  <span class="tok-prop">compact</span>={<span class="tok-val">${heroState.compact}</span>}
  <span class="tok-prop">showBadge</span>={<span class="tok-val">${heroState.showBadge}</span>}
<span class="tok-kw">/&gt;</span></pre>`;
    } else if (heroState.tab === 'aem') {
      body.innerHTML = `
        <div class="insp-preview-box elevated">
          <span class="insp-badge">ADO-E123 &middot; Sling Model</span>
          <div class="insp-card-title">Novo Nordisk Hero Module</div>
          <p class="insp-card-desc">React SPA component mapped directly to AEM's editable content tree so marketers publish safely without code deploys.</p>
        </div>
        <pre class="code-snippet">{
  <span class="tok-prop">"sling:resourceType"</span>: <span class="tok-str">"novo/components/hero"</span>,
  <span class="tok-prop">"title"</span>: <span class="tok-str">"Patient Care Portal"</span>,
  <span class="tok-prop">"editorFriendly"</span>: <span class="tok-val">true</span>,
  <span class="tok-prop">"lazyHydrate"</span>: <span class="tok-val">true</span>,
  <span class="tok-prop">"a11yChecked"</span>: <span class="tok-val">true</span>
}</pre>`;
    } else {
      body.innerHTML = `
        <div class="insp-preview-box elevated">
          <span class="insp-badge">Architecture Targets</span>
          <div class="vitals-grid" style="margin:8px 0 0;grid-template-columns:repeat(3,1fr)">
            <div class="vital-card good"><strong>1.4s</strong><span>LCP</span></div>
            <div class="vital-card good"><strong>68ms</strong><span>INP</span></div>
            <div class="vital-card good"><strong>0.01</strong><span>CLS</span></div>
          </div>
        </div>
        <pre class="code-snippet"><span class="tok-com">// Techniques applied in production</span>
<span class="tok-kw">const</span> Dashboard = <span class="tok-prop">lazy</span>(() =&gt; import(<span class="tok-str">'./Dashboard'</span>));
<span class="tok-kw">const</span> { data } = <span class="tok-prop">useQuery</span>([<span class="tok-str">'orders'</span>], fetchOrders, {
  <span class="tok-prop">staleTime</span>: <span class="tok-val">30_000</span>,
  <span class="tok-prop">keepPreviousData</span>: <span class="tok-val">true</span>
});</pre>`;
    }
  }

  function initLabs() {
    document.querySelectorAll('.insp-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        heroState.tab = btn.dataset.insp;
        document.querySelectorAll('.insp-tab').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', String(on));
        });
        renderHeroInspector();
      });
    });

    const body = document.getElementById('hero-inspector-body');
    if (body) {
      body.addEventListener('click', (e) => {
        const toggle = e.target.closest('[data-hprop]');
        if (!toggle) return;
        const prop = toggle.dataset.hprop;
        heroState[prop] = !heroState[prop];
        renderHeroInspector();
      });
    }
    renderHeroInspector();
  }

  return { initLabs };
})();
