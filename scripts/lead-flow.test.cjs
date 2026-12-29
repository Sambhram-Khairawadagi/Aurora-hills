// Isolated route tests: no database, SMTP, webhook, or advertising requests leave this process.
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = require('typescript');
function load(file, mocks, globals = {}) {
  const source = ts.transpileModule(readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.React } }).outputText;
  const exports = {};
  vm.runInNewContext(source, { exports, require: id => { if (!(id in mocks)) throw Error(`Unexpected dependency: ${id}`); return mocks[id]; }, console: { log() {}, warn() {}, error() {} }, process: { env: {} }, ...globals }, { filename: file });
  return exports;
}
async function checkRoute(route, options = {}) {
  const captured = [];
  let notification;
  let webhookFinished = false;
  let confirmationSent = false;
  const create = async ({ data }) => { if (options.dbFails) throw Error('DB unavailable'); captured.push(data); return { id: 'test-record', ...data }; };
  const api = load(`app/api/${route}/route.ts`, {
    '@/lib/buyer-qualification': load('lib/buyer-qualification.ts', {}),
    'node:crypto': require('node:crypto'),
    'next/server': { NextResponse: { json: (body, init) => ({ body, status: init?.status || 200 }) } },
    '@/lib/db': { db: { lead: { create }, siteVisit: { create }, analyticsEvent: { create: async () => ({}) } } },
    '@/lib/email': { sendAdminNotification: async (_, payload) => { notification = payload; return Boolean(options.email); }, sendUserConfirmation: async () => { confirmationSent = true; } },
    '@/lib/lead-delivery': { hasDurableDatabase: () => Boolean(options.durable), sendLeadWebhook: async () => { await Promise.resolve(); webhookFinished = true; return Boolean(options.webhook); } },
  });
  const response = await api.POST({ json: async () => ({ name: 'Audit Test', phone: '9999999999', email: 'audit@example.invalid', preferred_date: '2026-12-01', gclid: 'test-click', utm_campaign: 'test-campaign', ...options.body }), headers: { get: () => '' } });
  return { ...response, captured, webhookFinished, confirmationSent, notification };
}
(async () => {
  let checks = 0;
  for (const mode of ['normal', 'blocked', 'malformed', 'quota', 'untagged']) {
    const location = { search: mode === 'untagged' ? '' : '?utm_campaign=aurora_hills_search&gclid=mobile-click&utm_term=plots' };
    let stored = mode === 'malformed' ? '{' : null;
    const sessionStorage = {
      getItem() { if (mode === 'blocked') throw Error('blocked'); return stored; },
      setItem(_, value) { if (['quota', 'blocked'].includes(mode)) throw Error('blocked'); stored = value; },
    };
    const utm = load('lib/utm.ts', {}, { window: { location }, URLSearchParams, sessionStorage });
    utm.getStoredUtm();
    location.search = '';
    let result;
    const react = {
      createElement(type, props, ...children) { return { type, props, children }; },
      useState(initial) { return [typeof initial === 'object' ? { ...initial, name: 'Audit Test', phone: '9999999999' } : initial, () => {}]; },
      useEffect() {},
    };
    const modal = load('components/EnquiryModal.tsx', {
      './VisitChoices': { VisitChoices: 'aside' },
      react: { ...react, default: react }, 'lucide-react': {},
      '@/components/Modal': { Modal: 'dialog' }, '@/components/EnquiryForm': { EnquiryForm: 'form' },
      '@/lib/utm': utm, '@/lib/gtag': { trackLeadSubmit() {} },
    }, { fetch: async (_, req) => {
      result = await checkRoute('leads', { email: true, body: { gclid: undefined, utm_campaign: undefined, ...JSON.parse(req.body) } });
      return { ok: result.status === 200, json: async () => result.body };
    } });
    function form(node) { return node?.type === 'form' ? node : node?.children?.map(form).find(Boolean); }
    const tree = modal.EnquiryModal({ isOpen: true, source: 'Floating Mobile CTA' });
    assert.equal(await form(tree).props.onSubmit(), true);
    assert.equal(result.notification['Enquiry Form'], 'Floating Mobile CTA');
    if (mode === 'untagged') {
      assert.ok(result.notification['Campaign tracking']);
      assert.equal(result.notification['Google Click ID'], undefined);
    } else {
      assert.equal(result.notification['Google Click ID'], 'mobile-click');
      assert.equal(result.notification['Ad Campaign'], 'aurora_hills_search');
      assert.equal(result.notification['Search Keyword'], 'plots');
      assert.equal(result.captured[0].utm_campaign, 'aurora_hills_search');
    }
    location.search = '?utm_source=newsletter&utm_campaign=other';
    assert.equal(utm.getStoredUtm().gclid, undefined);
    assert.equal(utm.getStoredUtm().utm_term, undefined);
    checks++;
  }
  for (const route of ['leads', 'site-visits']) {
    let result = await checkRoute(route, { dbFails: true });
    assert.equal(result.status, 503); assert.equal(result.body.success, false); assert.equal(result.confirmationSent, false); checks++;
    result = await checkRoute(route); // Ephemeral serverless DB alone is insufficient.
    assert.equal(result.status, 503); checks++;
    result = await checkRoute(route, { durable: true });
    assert.equal(result.body.success, true); assert.equal(JSON.parse(result.captured[0].notes).gclid, 'test-click'); checks++;
    result = await checkRoute(route, { dbFails: true, email: true });
    assert.ok(result.body.lead_id);
    if (route === 'site-visits') assert.ok(result.body.visit_id);
    assert.equal(result.status, 200); checks++;
    result = await checkRoute(route, { dbFails: true, webhook: true });
    assert.equal(result.status, 200); assert.equal(result.webhookFinished, true); checks++;
    for (const body of [{ phone: '1234567890' }, { phone: 9999999999 }, { name: ' ' }, { email: {} }]) {
      result = await checkRoute(route, { body, email: true }); assert.equal(result.status, 400); checks++;
    }
  }
  for (const requirement of ['Plot enquiry', 'Site Visit Request']) {
    const result = await checkRoute('leads', { email: true, body: {
      email: undefined, preferred_date: undefined, requirement, phone: '+91 99999 99999'
    } });
    assert.equal(result.status, 200);
    assert.ok(result.body.lead_id);
    assert.equal(result.captured[0].phone, '9999999999');
    assert.equal(result.captured[0].requirement, requirement);
    assert.equal(result.confirmationSent, false);
    assert.equal(JSON.parse(result.captured[0].notes).measurement_consent, false); checks++;
  }
  const events = [];
  const dated = await checkRoute('leads', { durable: true, body: { visit_preference: '2099-09-10' } });
  assert.match(dated.captured[0].message, /unconfirmed.*2099-09-10/); checks++;
  for (const visit_preference of ['2020-01-01', '2099-02-30']) {
    const invalid = await checkRoute('leads', { durable: true, body: { visit_preference } });
    assert.equal(invalid.status, 400); assert.equal(invalid.captured.length, 0); checks++;
  }
  for (const route of ['leads', 'site-visits']) {
    const qualified = { qualification_version: '2026-12-01', budget: '₹42–60 lakh', location_fit: 'Yes, Dharwad suits me', purchase_timeline: 'Within 3 months' };
    for (const body of [{ ...qualified, budget: '' }, { ...qualified, location_fit: '' }, { ...qualified, purchase_timeline: '' }, { ...qualified, budget: 'invented' }]) {
      const result = await checkRoute(route, { durable: true, body });
      assert.equal(result.status, 400); assert.equal(result.captured.length, 0); checks++;
    }
    for (const body of [qualified, { ...qualified, budget: 'Below ₹42 lakh', location_fit: 'I only want Hubli' }, { ...qualified, budget: 'Undecided — please advise' }]) {
      const result = await checkRoute(route, { durable: true, body });
      assert.equal(result.status, 200);
      const notes = JSON.parse(result.captured[0].notes);
      assert.equal(notes.purchase_timeline, 'Within 3 months');
      assert.equal(notes.sales_qualification, 'Pending sales verification');
      if (route === 'site-visits') assert.equal(result.captured[1].status, 'Requested');
      checks++;
    }
  }
  const tracking = load('lib/gtag.ts', {}, { window: { gtag: (...args) => events.push(args) } });
  for (const stage of ['start', 'plans', 'exit_contact', 'exit_plans', 'error', 'complete']) {
    tracking.trackEnquiryStage('hero', stage);
    assert.equal(events.at(-1)[1], 'aurora_enquiry_' + stage);
    assert.deepEqual(Object.keys(events.at(-1)[2]), ['form_placement']);
    checks++;
  }
  // The pre-load fallback must enqueue Google's Arguments command format.
  const pendingWindow = {};
  const pendingTracking = load('lib/gtag.ts', {}, { window: pendingWindow });
  pendingTracking.trackLeadSubmit('Queued form', '30x40', { submissionId: 'queued-123' });
  assert.equal(Object.prototype.toString.call(pendingWindow.dataLayer[0]), '[object Arguments]');
  assert.equal(pendingWindow.dataLayer.filter(e => e[1] === 'conversion').length, 1);
  assert.equal(pendingWindow.dataLayer.find(e => e[1] === 'conversion')[2].transaction_id, 'queued-123'); checks++;
  // Guard against reintroducing duplicate tag loaders and initializers in the root layout.
  const layout = readFileSync('app/layout.tsx', 'utf8');
  assert.equal((layout.match(/googletagmanager\.com\/gtag\/js/g) || []).length, 1);
  assert.equal((layout.match(/gtag\('config'/g) || []).length, 1);
  assert.equal(layout.includes('<GoogleTag'), false);
  assert.ok(layout.indexOf("window.gtag('config'") < layout.indexOf('googletagmanager.com/gtag/js')); checks++;
  tracking.trackPhoneClick(); tracking.trackWhatsAppClick();
  assert.equal(events.filter(e => e[1] === 'conversion').length, 0); checks++;
  tracking.trackLeadSubmit('Test', '30x40');
  assert.equal(events.filter(e => e[1] === 'conversion').length, 1); checks++;
  events.length = 0;
  tracking.trackLeadSubmit('Test', '30x40', { submissionId: 'submission-123', email: ' Audit@Example.com ', phone: '919999999999', consent: true });
  const match = events.find(e => e[0] === 'set' && e[2]);
  assert.equal(match[2].email, 'audit@example.com');
  assert.equal(match[2].phone_number, '+919999999999');
  assert.equal(events.find(e => e[1] === 'conversion')[2].transaction_id, 'submission-123');
  assert.equal(events.at(-1)[2], null);
  assert.equal(JSON.stringify(events.filter(e => e[0] === 'event')).includes('audit@example.com'), false); checks++;
  for (const [email, expected] of [['A.B.C@Gmail.com', 'abc@gmail.com'], ['a.b@googlemail.com','ab@googlemail.com'], ['a.b@example.com','a.b@example.com'], ['', null], ['bad', null]]) {
    events.length = 0;
    tracking.trackLeadSubmit('Test', '', { email, consent: true, phone: '9999999999' });
    const conversion = events.findIndex(e => e[1] === 'conversion');
    assert.equal(events[conversion - 1][1], 'user_data');
    assert.equal(events[conversion - 1][2]?.email ?? null, expected);
    assert.equal(events[conversion + 1][2], null);
    assert.equal(events.filter(e => e[1] === 'conversion').length, 1); checks++;
  }
  for (const consent of [false, undefined]) {
    events.length = 0;
    tracking.trackLeadSubmit('Test', '', { email: 'audit@example.com', phone: '9999999999', consent });
    assert.equal(events.some(e => e[0] === 'set' && e[2]), false);
    assert.equal(events.filter(e => e[1] === 'conversion').length, 1); checks++;
  }
  for (const route of ['leads', 'site-visits']) {
    const result = await checkRoute(route, { durable: true, body: { budget: '38-50 lakh', location_fit: 'Dharwad', measurement_consent: true } });
    const notes = JSON.parse(result.captured[0].notes);
    assert.equal(notes.budget, '38-50 lakh');
    assert.equal(notes.location_fit, 'Dharwad');
    assert.equal(notes.measurement_consent, true); checks++;
  }
  const delivery = load('lib/lead-delivery.ts', {}, {
    process: { env: { VERCEL: '1', LEADS_WEBHOOK_URL: 'https://example.invalid/test' } },
    AbortSignal, fetch: async () => ({ ok: false }),
  });
  assert.equal(delivery.hasDurableDatabase(), false); checks++;
  assert.equal(await delivery.sendLeadWebhook({ test: true }), false); checks++;
  const successfulDelivery = load('lib/lead-delivery.ts', {}, {
    process: { env: { LEADS_WEBHOOK_URL: 'https://example.invalid/test' } },
    AbortSignal, fetch: async () => ({ ok: true }),
  });
  assert.equal(await successfulDelivery.sendLeadWebhook({ test: true }), true); checks++;
  // Exercise the brochure submit handler with rejected and accepted responses.
  for (const success of [false, true]) {
    const seeds = ['Audit Test', '9999999999', '', false, false];
    let cursor = 0;
    const updates = [];
    const conversions = [];
    const react = {
      createElement: (type, props, ...children) => ({ type, props: props || {}, children }),
      useState: initial => { const index = cursor++; return [seeds[index] ?? initial, value => updates.push({ index, value })]; },
      useEffect() {},
    };
    const component = load('components/BrochureModal.tsx', {
      react: { ...react, default: react },
      'lucide-react': new Proxy({}, { get: (_, key) => key }),
      '@/components/Modal': { Modal: 'dialog' },
      '@/components/EnquiryForm': { EnquiryForm: 'EnquiryForm' },
      'canvas-confetti': { default() {} },
      '@/lib/utm': { getStoredUtm: () => ({ gclid: 'test-click' }) },
      '@/lib/gtag': { trackBrochureRequest: (...args) => conversions.push(args) },
    }, { fetch: async () => ({ ok: success, json: async () => ({ success, error: 'Delivery unavailable' }) }) });
    const tree = component.BrochureModal({ isOpen: true, onClose() {} });
    function findForm(node) { if (!node || typeof node !== 'object') return; if (node.type === 'EnquiryForm') return node; return node.children?.flat(Infinity).map(findForm).find(Boolean); }
    assert.equal(await findForm(tree).props.onSubmit(), success);
    assert.equal(updates.some(u => u.index === 4 && u.value === true), success);
    assert.equal(conversions.length, success ? 1 : 0); checks++;
  }
  console.log(`Passed ${checks} isolated lead delivery, validation, attribution and conversion checks.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
