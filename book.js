{
// ---------- words that change with the reader's kind of business ----------
const TRADES = {
  shop:   {target:'200 orders', name:'a shop', done:'we sold to', biz:'a retail shop', c:'customer', cs:'customers', job:'order', jobs:'orders', inq:'customer question', focus:'ordering', goal:'getting more repeat customers', doc:'our supplier price list', meet:'supplier meeting', sup:'shopping bag suppliers', ask:'the walnut side table', offer:'I can show it to you'},
  trades: {target:'20 new customers booked', name:'a home service business', done:'we finished work for', biz:'a home service business', c:'customer', cs:'customers', job:'estimate', jobs:'estimates', inq:'estimate request', focus:'estimates', goal:'getting estimates out the same day', doc:'our service agreement', meet:'site visit', sup:'dumpster rental companies', ask:'a new water heater', offer:'I can stop by to take a look'},
  office: {target:'10 new clients signed', name:'a law or accounting office', done:'we wrapped up with', biz:'a small professional office', c:'client', cs:'clients', job:'file', jobs:'files', inq:'consultation request', focus:'drafting', goal:'answering new clients the same day', doc:'our engagement letter', meet:'consultation', sup:'document shredding services', ask:'a consultation', offer:'I can meet'},
  salon:  {target:'20 new clients booked', name:'a salon or studio', done:'we saw', biz:'a salon', c:'client', cs:'clients', job:'booking', jobs:'bookings', inq:'booking request', focus:'the books', goal:'filling Tuesdays and Wednesdays', doc:'our price list', meet:'new client visit', sup:'towel services', ask:'a cut and color', offer:'I can fit you in'},
  food:   {target:'10 catering orders booked', name:'a restaurant or café', done:'we catered for', biz:'a restaurant', c:'guest', cs:'guests', job:'catering order', jobs:'catering orders', inq:'catering request', focus:'menus and scheduling', goal:'booking more catering', doc:'our catering menu', meet:'tasting', sup:'linen services', ask:'lunch for 30', offer:'I can go over the menu with you'},
  other:  {target:'20 new customers booked', name:'something else', done:'we finished work for', biz:'a small business', c:'customer', cs:'customers', job:'project', jobs:'projects', inq:'customer inquiry', focus:'quotes', goal:'getting new customers booked faster', doc:'our services agreement', meet:'customer meeting', sup:'print shops', ask:'a quote', offer:'I can talk it through'}
};

// ---------- prompts: id, group, text, note ----------
const PROMPTS = [
  ['intro','Getting started','I run {biz}. Ask me five questions, one at a time, so you understand how my week works and what I’d like off my plate.','The best first message you can send.'],
  ['keys','Getting started','Which of my apps can you see right now, and what can you do in each one?','Shows what’s connected and what isn’t.'],
  ['tomorrow','Your day','What’s on my calendar tomorrow, and what should I have ready?',''],
  ['week','Your day','What does my week look like, and where are the conflicts?',''],
  ['block','Your day','Block an hour every afternoon next week for {focus}. Show me the times before you add them.',''],
  ['prep','Your day','Before each {meet}, pull what that person has sent me into a half-page summary.','A good one to put on a schedule.'],
  ['unanswered','Email','Which emails from the last three days still need a reply from me?','Check it against your inbox the first time.'],
  ['reply','Email','Draft a reply to the newest {inq} offering two times next week. Keep it to three sentences.','It drafts. You press Send.'],
  ['lost','Email','Look back 30 days and find any {c} question I never answered. List who asked, what they wanted and how long ago.','This one tends to sting, and pay for itself.'],
  ['thread','Email','Sum up my longest email thread from this week: what’s decided, what’s open, and what’s waiting on me.',''],
  ['invoices','Money','Make a list of my unpaid invoices, oldest first, and draft a polite reminder for each. Don’t send anything.','Works best with your invoicing app connected.'],
  ['friday','Money','Every Friday at 3, tell me which bills and invoices came due this week and what’s due next week.','Sets up a scheduled job.'],
  ['compare','Money','Compare three {sup} on one page: price, contract length and the catch. Say where you found each price.',''],
  ['owes','Money','Which {cs} owe me money, how much, and for how long? Oldest first. Don’t change anything in the books.','Check the total against your own report the first time.'],
  ['late','Money','Draft a reminder for every invoice more than 30 days late. Friendly the first time, firmer after that. Show me all of them before anything goes out.',''],
  ['tight','Money','Look at what’s coming in and going out over the next eight weeks. Which week looks tightest, and why? Tell me what you assumed.',''],
  ['promises','Follow-ups','Keep a list of what I’ve promised people and remind me the day before each one is due.',''],
  ['wentquiet','Follow-ups','Every Friday, tell me which {jobs} went quiet this week and suggest a next step for each.','Sets up a scheduled job.'],
  ['thanks','Follow-ups','Draft a short thank-you to every {c} {done} this week. Show me all of them before anything goes out.',''],
  ['doc','Documents','Find the latest version of {doc} and tell me what changed since the one before it.','The file has to be in a connected drive.'],
  ['onepage','Documents','Turn my last three emails with the same {c} into a one-page summary I can print.',''],
  ['never','Rules','Never email a {c} without showing me first.',''],
  ['askfirst','Rules','Ask me before you accept, move or cancel any meeting.',''],
  ['shorter','Rules','That was too long. From now on, keep replies to {cs} under four sentences.','Turns one correction into a rule.'],
  ['know','Rules','What do you know about me? List it so I can correct it.','Worth asking once a month.'],
  ['voice','Rules','Personalize my writing.','It learns from mail you’ve sent, and asks before it does.'],
  ['quiet','Rules','Set my quiet hours to 9 PM to 7 AM.',''],
  ['news','Rules','Stop telling me about newsletters and sales emails.',''],
  ['alwaysyes','Rules','What do you keep asking me that I always say yes to?',''],
  ['archive','Rules','You can archive newsletters without asking. Once a week, send me a list of what you archived.',''],
  ['myrules','Rules','Show me my standing rules, and tell me which ones look too loose.','You can change them in Settings too.'],
  ['pause','Rules','Pause all scheduled tasks.','Stops the brief, the check-ins and your scheduled jobs. Your data stays.'],
  ['owed','Schedules','Every weekday at 4:30, list the emails I still owe a reply, with a draft for each. If there aren’t any, don’t message me.',''],
  ['evening','Schedules','The evening before any meeting with someone outside the business, send me half a page: who they are, what we last said, and what I need to decide.',''],
  ['joblist','Schedules','List every job you have on a schedule and when it runs. Which ones could we drop?','Worth asking every couple of months.'],
  ['landlord','Schedules','Check twice a day for a reply from the landlord about the lease. Tell me when it comes, then stop checking.',''],
  ['rivals','Schedules','Once a week, look at the websites of three competitors I’ll name. Tell me if their prices or services changed. If they didn’t, say nothing.',''],
  ['unconfirmed','Schedules','Each morning, find tomorrow’s appointments that nobody has confirmed. Draft a reminder for each one and show me.',''],
  ['suppliers','Big jobs','Go through the last six months of my email and build a spreadsheet of every supplier: what we buy, who to contact and when we last ordered. Mark anything you’re unsure of.',''],
  ['guide','Big jobs','Write a one-page guide a new hire could follow for handling a new {c}. Work from my emails and documents, and list what you couldn’t find.',''],
  ['planfirst','Big jobs','Before you start, give me your plan in five lines and tell me what you need from me.','Add this to any big job. It’s cheaper to fix a plan than a finished document.'],
  ['goal','Big jobs','I want {target} by March 31. Write me a plan, check the count every Monday, and tell me what to change if we fall behind. Don’t contact anyone without showing me.',''],
  ['mapchannels','Channels','Look at what I’ve asked you about this month. Suggest up to six channels, sorted into groups, and tell me what goes in each. Don’t make them yet.',''],
  ['newchannel','Channels','Start a channel called Billing. Unpaid invoices, bills and questions about money go there. Only message me there if something is overdue or a payment looks wrong.',''],
  ['newgroup','Channels','Make a group called Office and put Billing and Hiring in it.',''],
  ['monday','Channels','Every Monday at 8, post who owes us money here, oldest first. If nobody does, skip it.','Send it inside your Billing channel.'],
  ['across','Channels','What’s open across all my channels? Put what needs me first.',''],
  ['quietones','Channels','Which channels have gone quiet? Tell me which ones you’d archive, and wait for my answer.',''],
  ['whichplugin','Plugins','Which one plugin would save me the most time, going by what I ask you for? Tell me what it does, who makes it and what it would need access to. Don’t add anything.',''],
  ['setmeup','Plugins','I added the Small Business plugin. Set me up. Ask me one question at a time, and tell me why before you want an app connected.',''],
  ['myplugins','Plugins','List the plugins I have and what each one is for. Do any of them do the same job?','Worth asking every couple of months.'],
  ['sharedinbox','Team','Look through the shared inbox for questions nobody has answered since Monday. List who asked and what they want.',''],
  ['handoff','Team','Write up how I like {c} emails answered, based on ones I’ve sent, as a page I can hand to my office manager. Leave {cs}’ names out.','']
];

const PARTS = [
  ['Where to look','in my email'],
  ['How far back','from the last 90 days'],
  ['What it should look like','Give me a list with each name, their last {job} and when we last talked.'],
  ['Where to stop','Don’t write to anyone yet.']
];

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;
const KEY = 'room-for-two';
const pages = $$('#book > .spread');
const names = pages.map(p => p.dataset.page);
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let S = {trade:'other', page:'cover', far:-1, ticks:{}, rules:{}, parts:[0], mail:'g', draft:null, cat:'All', find:''};
let busy = false, wanted = null;

const T = () => TRADES[S.trade] || TRADES.other;
const fill = s => s.replace(/\{(\w+)\}/g, (m, k) => T()[k] ?? m);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

// ---------- copying ----------
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('up'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('up'), 2400); }
function copied(btn) {
  const l = btn.querySelector('span'), was = btn.dataset.was || (btn.dataset.was = l.textContent);
  btn.classList.add('done'); btn.querySelector('use').setAttribute('href', '#i-check'); l.textContent = 'Copied';
  toast('Copied. Paste it into Claude Duet.');
  clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove('done'); btn.querySelector('use').setAttribute('href', '#i-copy'); l.textContent = was; }, 2200);
}
function oldCopy(text) {
  const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
  document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); return ok;
}
function copy(text, btn, src) {
  const fail = () => {
    if (oldCopy(text)) return copied(btn);
    const r = document.createRange(); r.selectNodeContents(src); const g = getSelection(); g.removeAllRanges(); g.addRange(r);
    toast('Your browser blocked copying. The words are selected for you.');
  };
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => copied(btn), fail); else fail();
}
const say = ([id, , text, note]) => `<div class="say"><q>${esc(fill(text))}</q><div><small>${esc(note)}</small><button class="copy" data-copy="${id}">${ic('copy')}<span>Copy</span></button></div></div>`;

// ---------- drawing the parts that depend on the reader ----------
function drawAsk() {
  $('#parts').innerHTML = PARTS.map((p, i) => `<button data-part="${i}" aria-pressed="${S.parts.includes(i)}">${p[0]}</button>`).join('');
  const on = i => S.parts.includes(i) ? `<mark>${esc(fill(PARTS[i][1]))}</mark>` : '';
  $('#ask').innerHTML = [`Find ${esc(T().cs)} I haven’t followed up with`, on(0), on(1)].filter(Boolean).join(' ') + '. ' + [on(2), on(3)].filter(Boolean).join(' ');
}
const ruleDefaults = () => ({goal:T().goal, never:`email a ${T().c} without showing me first`, ask:'accept, move or cancel a meeting', how:'No calls before 9. I sign emails with my first name.'});
function ruleText() {
  const d = ruleDefaults(), v = k => (S.rules[k] ?? d[k]).trim().replace(/[.\s]+$/, ''), out = [];
  if (v('goal')) out.push(`My priority this quarter is ${v('goal')}.`);
  if (v('never')) out.push(`Never ${v('never')}.`);
  if (v('ask')) out.push(`Ask me before you ${v('ask')}.`);
  if (v('how')) out.push(`How I work: ${v('how')}.`);
  return out.join(' ') + ' Say these back to me so I know you’ve got them.';
}
function drawRules(inputs) {
  if (inputs) { const d = ruleDefaults(); for (const k in d) $('#r-' + k).value = S.rules[k] ?? d[k]; }
  $('#rules').textContent = ruleText();
}
const DRAFTS = {
  first: t => `Hi Dana,\n\nThanks for asking about ${t.ask}. ${t.offer} on Tuesday at 10 or Thursday at 2. Which one works for you?\n\nSam`,
  short: t => `Hi Dana,\n\n${t.offer} on Tuesday at 10 or Thursday at 2. Which is better?\n\nSam`,
  warm: t => `Hi Dana,\n\nThank you for thinking of us for ${t.ask}. We’d love to help. ${t.offer} on Tuesday at 10 or Thursday at 2, and if neither suits you, tell me what does.\n\nSam`
};
const drawDraft = () => { $('#draft').value = S.draft ?? DRAFTS.first(T()); };
function drawCards() {
  const cats = ['All', ...new Set(PROMPTS.map(p => p[1]))], f = S.find.trim().toLowerCase();
  $('#cats').innerHTML = cats.map(c => `<button data-cat="${c}" aria-pressed="${c === S.cat}">${c}</button>`).join('');
  const hit = PROMPTS.filter(p => (S.cat === 'All' || p[1] === S.cat) && (!f || (fill(p[2]) + p[1] + p[3]).toLowerCase().includes(f)));
  $('#cards').innerHTML = hit.map(say).join(''); $('#none').hidden = hit.length > 0;
}
function drawTrade() {
  $$('[data-trade]').forEach(e => { e.value = S.trade; });
  $$('[data-w]').forEach(e => { e.textContent = T()[e.dataset.w]; });
  $$('[data-say]').forEach(e => { e.innerHTML = say(PROMPTS.find(p => p[0] === e.dataset.say)); });
  drawAsk(); drawRules(true); drawDraft(); drawCards();
}
function drawMail() {
  $$('[data-mail]').forEach(e => { e.hidden = e.dataset.mail !== S.mail; });
  $$('#mailseg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === S.mail));
}
function drawBar(i) {
  $('#tally').innerHTML = names.map((n, k) => `<i class="${k === i ? 'now' : k <= S.far ? 'on' : ''}"></i>`).join('');
  $('#prev').disabled = i < 0;
  $('#nextlbl').textContent = i < pages.length - 1 ? pages[i + 1].dataset.title : 'Back to the cover';
  $('#toclist').innerHTML = pages.map((p, k) => `${names[k] === 'chapter-1' ? '<li class="part">Part one: getting going</li>' : ''}<li><button data-go="${names[k]}" ${k === i ? 'aria-current="page"' : ''}><em>${names[k].match(/^chapter-(\d+)/)?.[1] ?? ''}</em><span>${esc(p.dataset.title)}</span>${k <= S.far && k !== i ? ic('check') : ''}</button></li>`).join('');
  $('#openlbl').textContent = S.last > 0 ? 'Keep reading' : 'Open the book';
}

// ---------- turning pages ----------
const bare = el => { const c = el.cloneNode(true); c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); c.querySelectorAll('[tabindex]').forEach(e => e.removeAttribute('tabindex')); return c; };
const box = (cls, kid) => { const d = document.createElement('div'); d.className = cls; if (kid) d.append(kid); return d; };

async function turn(from, to, dir) {
  const wide = matchMedia('(min-width: 881px)').matches;
  if (calm() || !to.animate) return;
  if (!wide || !from || from.classList.contains('wide') || to.classList.contains('wide')) {
    await to.animate([{opacity:0, transform:`translateX(${dir * 28}px) rotateY(${dir * -9}deg)`}, {opacity:1, transform:'none'}], {duration:300, easing:'ease-out'}).finished;
    return;
  }
  const a = dir > 0 ? 'right' : 'left', b = dir > 0 ? 'left' : 'right';
  const hold = box('hold', bare(from.querySelector('.' + b)));
  hold.style[b] = 0;
  const leaf = box('leaf'); leaf.append(box('', bare(from.querySelector('.' + a))), box('', bare(to.querySelector('.' + b))));
  leaf.style[a] = 0; leaf.style.transformOrigin = b + ' center'; leaf.setAttribute('aria-hidden', 'true'); hold.setAttribute('aria-hidden', 'true');
  to.append(hold, leaf);
  try { await leaf.animate([{transform:'rotateY(0)'}, {transform:`rotateY(${dir * -180}deg)`}], {duration:720, easing:'cubic-bezier(.45,.05,.3,1)'}).finished; }
  finally { hold.remove(); leaf.remove(); }
}

async function show(name, quiet) {
  if (busy) { wanted = name; return; }
  let i = names.indexOf(name);
  if (name !== 'cover' && i < 0) name = 'cover';
  const from = pages.find(p => !p.hidden), was = S.page;
  if (name === was && !quiet) return;
  S.page = name; S.far = Math.max(S.far, i); save(); drawBar(i);
  const cover = name === 'cover';
  document.body.classList.toggle('reading', !cover); document.body.classList.toggle('at-cover', cover);
  $('#cover').hidden = !cover; $('#reader').hidden = cover; $('#bar').hidden = cover;
  if (location.hash.slice(1) !== name && !(cover && !location.hash)) { try { history.replaceState(null, '', '#' + name); } catch { location.hash = name; } }
  scrollTo(0, 0);
  if (cover) return;
  const to = pages[i]; pages.forEach(p => { p.hidden = p !== to; });
  if (quiet) return;
  busy = true;
  try { await turn(was === 'cover' ? null : from, to, i >= names.indexOf(was) ? 1 : -1); } catch {} finally { busy = false; }
  const next = wanted; wanted = null;
  if (next && next !== name) return show(next);
  to.querySelector('h2').focus({preventScroll:true});
}

// The one way in from the cover.
function openBook() {
  if (busy) return;
  const at = names[S.last] || names[0];
  if (calm()) return show(at);
  busy = true; document.body.classList.add('opening');
  setTimeout(() => { document.body.classList.remove('opening'); busy = false; const to = wanted || at; wanted = null; show(to); }, 900);
}
function step(d) {
  const i = names.indexOf(S.page) + d;
  S.last = i >= names.length ? 0 : Math.max(i, 0);
  show(i < 0 || i >= names.length ? 'cover' : names[i]);
}
function go(n) { const i = names.indexOf(n); if (i >= 0) S.last = i; show(n); }

// ---------- wiring ----------
function start(kept) {
  let old = null; try { old = JSON.parse(localStorage.getItem(KEY)); } catch {}
  Object.assign(S, old || {}, kept || {});
  if (S.v !== 2) { S.v = 2; if (S.far > 7) S.far = 7; if (S.last > 7) S.last = 8; }  // the book grew from 11 pages to 20
  if (!TRADES[S.trade]) S.trade = 'other';
  $$('[data-trade]').forEach(e => { e.innerHTML = Object.entries(TRADES).map(([k, t]) => `<option value="${k}">${t.name}</option>`).join(''); });
  $('#count').textContent = PROMPTS.length + ' prompts'; $('#count2').textContent = PROMPTS.length + ' prompts';
  $('#find').value = S.find;
  $$('.tick input').forEach(e => { e.checked = !!S.ticks[e.id]; e.onchange = () => { S.ticks[e.id] = e.checked; save(); }; });
  drawTrade(); drawMail();

  $$('[data-trade]').forEach(e => { e.onchange = () => { S.trade = e.value; S.rules = {}; S.draft = null; $('#stamp').hidden = true; save(); drawTrade(); }; });
  $('#find').oninput = e => { S.find = e.target.value; save(); drawCards(); };
  for (const k of ['goal', 'never', 'ask', 'how']) $('#r-' + k).oninput = e => { S.rules[k] = e.target.value; save(); drawRules(); };
  $('#draft').oninput = e => { S.draft = e.target.value; save(); };
  const redraft = k => () => { S.draft = DRAFTS[k](T()); save(); drawDraft(); };
  $('#d-short').onclick = redraft('short'); $('#d-warm').onclick = redraft('warm');
  $('#d-send').onclick = () => { $('#stamp').hidden = false; $('#d-again').focus({preventScroll:true}); };
  $('#d-again').onclick = () => { $('#stamp').hidden = true; redraft('first')(); };
  $('#askcopy').onclick = e => copy($('#ask').textContent, e.currentTarget, $('#ask'));
  $('#rulecopy').onclick = e => copy($('#rules').textContent, e.currentTarget, $('#rules'));
  $('#vol').onclick = $('#open').onclick = openBook;
  $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
  const toc = $('#toc');
  $('#tocbtn').onclick = () => toc.showModal(); $('#tocx').onclick = () => toc.close();
  toc.onclick = e => { if (e.target === toc) toc.close(); };

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.copy) { const p = PROMPTS.find(x => x[0] === b.dataset.copy); copy(fill(p[2]), b, b.closest('.say').querySelector('q')); }
    else if (b.dataset.go) { if (toc.open) toc.close(); go(b.dataset.go); }
    else if (b.dataset.part) { const i = +b.dataset.part; S.parts = S.parts.includes(i) ? S.parts.filter(x => x !== i) : [...S.parts, i]; save(); drawAsk(); $(`[data-part="${i}"]`).focus(); }
    else if (b.dataset.cat) { S.cat = b.dataset.cat; save(); drawCards(); $(`[data-cat="${S.cat}"]`).focus(); }
    else if (b.dataset.m) { S.mail = b.dataset.m; save(); drawMail(); }
  });
  addEventListener('hashchange', () => { const h = location.hash.slice(1) || 'cover'; if (h !== S.page) go(h); });
  addEventListener('keydown', e => {
    if (e.target.closest('input,textarea,select,dialog') || e.altKey || e.ctrlKey || e.metaKey || $('#toc').open) return;
    if (S.page === 'cover') { if (e.key === 'ArrowRight') openBook(); return; }
    if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1);
  });
  let x0 = null, y0 = 0;
  $('#book').addEventListener('touchstart', e => { x0 = e.touches.length === 1 && !e.target.closest('input,textarea,select') ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, {passive:true});
  $('#book').addEventListener('touchend', e => {
    if (x0 === null || String(getSelection())) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 80 && Math.abs(dy) < 45) step(dx < 0 ? 1 : -1);
  }, {passive:true});

  const h = location.hash.slice(1);
  show(names.includes(h) ? h : kept?.page || 'cover', true);
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
if (hot?.ready) hot.ready(d => start(d && d.trade ? d : null)); else start(hot?.data?.trade ? hot.data : null);
}
