/**
 * The redesign's header: the phone menu and the notice band's tense.
 *
 * Everything visual is in vp.css, so a page renders correctly before this
 * module arrives. Without it the phone menu does not open, and every link in
 * it is still reachable from the footer.
 *
 *   menu   under 1,200 px the bar is the logo, a scan button and a menu button
 *          (vp.css says why it is not the spec's 900 px).
 *          The button reports its state (aria-expanded, and its name changes
 *          between Open menu and Close menu); opening moves focus to the first
 *          link, Tab and Shift+Tab stay inside the menu and its button while it
 *          is open, Escape closes it and returns focus to the button, and
 *          growing past the breakpoint closes it (spec section 5).
 *   group  from 1,200 px some pages sit behind one button on the bar (Passports:
 *          Batteries, Lifestyle, Industrial). It is a disclosure, not an ARIA
 *          menu: the button reports aria-expanded, Tab moves from it into the
 *          links, and Escape, a click outside or focus leaving the group closes
 *          it. Without this module it never opens, and the same pages are in the
 *          footer.
 *   band  Euro 7 applies to new types from 29 November 2026. From that moment
 *          the band shows its second text instead of announcing a date that
 *          has passed (Reg (EU) 2024/1257, Art. 21).
 *   lines  a paragraph never ends on one short word alone on its line. vp.css asks
 *          for text-wrap: pretty, which Safari has from 26.0
 *          (https://webkit.org/blog/17333/webkit-features-in-safari-26-0/); an iPhone
 *          still on iOS 18 or older ignores it. Only in a browser without it,
 *          the space before the last word becomes a no-break space, so the last two
 *          words wrap together. Browsers with pretty are left alone.
 *
 * SPDX-License-Identifier: Apache-2.0
 */

/** True once `now` (ms) has reached the band's switch time (ISO 8601). */
export function bandIsAfter(now, switchAt) {
    const at = Date.parse(switchAt);
    return Number.isFinite(at) && now >= at;
}

/** Spaces that HTML collapses into one; a no-break space is not one of them. */
const isGap = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === '\f';
const NBSP = '\u00a0';

/**
 * The gap before a paragraph's last word, to be closed with a no-break space.
 * `parts` are the texts at the end of the paragraph in reading order; `open` means
 * more text comes before them that was not read. Returns [part, from, to]: replace
 * parts[part].slice(from, to) with one no-break space. Null when there is no gap,
 * the last two words are already held together, the last word is longer than
 * `tail` characters, or the pair would be longer than `pair` and might not fit the
 * narrowest phone.
 */
export function lastGap(parts, { open = false, tail = 18, pair = 26 } = {}) {
    const text = parts.join('');
    let end = text.length;
    while (end > 0 && isGap(text[end - 1])) end--;
    let b = end;
    while (b > 0 && !isGap(text[b - 1]) && text[b - 1] !== NBSP) b--;
    if (b === end || b === 0 || text[b - 1] === NBSP) return null;
    let a = b;
    while (a > 0 && isGap(text[a - 1])) a--;
    let w = a;
    while (w > 0 && !isGap(text[w - 1])) w--;
    if (a === w || (w === 0 && open)) return null;
    if (end - b > tail || (a - w) + 1 + (end - b) > pair) return null;
    for (let i = 0, start = 0; i < parts.length; start += parts[i].length, i++) {
        const stop = start + parts[i].length;
        if (a >= start && b <= stop) return [i, a - start, b - start];
        if (a < stop) return null;
    }
    return null;
}

/** The blocks vp.css gives text-wrap: pretty. */
const BLOCKS = 'p,li,dd,blockquote,figcaption,summary';
/** The walk back from a block's end stops at these: they are not running words. */
const STOP = 'code,pre,kbd,samp,var,br,wbr,img,svg,math,input,textarea,select,button,video,audio,canvas,iframe,object';
/** Status text is left exactly as written: a changed text node can be read out again. */
const QUIET = '[aria-live],[role="status"],[role="alert"],[role="log"],output,[contenteditable]';

function holdLastWords(block) {
    if (!block.isConnected || block.closest(QUIET)) return;
    const own = getComputedStyle(block);
    if (own.whiteSpace !== 'normal' || /none|table/.test(own.display)) return;
    if (/flex|grid/.test(own.display)) {
        // A row of boxes, such as a tick and its sentence: the last box wraps on its own,
        // so its words are the ones to hold. Loose text at the end is left alone.
        let last = block.lastChild;
        while (last && last.nodeType !== 1 && !(last.nodeType === 3 && last.data.trim())) last = last.previousSibling;
        if (last?.nodeType === 1 && !last.matches(BLOCKS) && !last.matches(STOP)) holdLastWords(last);
        return;
    }
    const nodes = [];
    let open = false;
    let read = 0;
    const back = (el) => {
        for (let n = el.lastChild; n; n = n.previousSibling) {
            if (n.nodeType === 3) {
                nodes.unshift(n);
                read += n.data.length;
                if (read > 80) { open = true; return false; }
            } else if (n.nodeType === 1) {
                const style = getComputedStyle(n);
                if (n.matches(STOP) || n.matches(QUIET) || style.display !== 'inline' || style.whiteSpace !== 'normal') { open = true; return false; }
                if (!back(n)) return false;
            }
        }
        return true;
    };
    back(block);
    const at = nodes.length ? lastGap(nodes.map((t) => t.data), { open }) : null;
    if (!at) return;
    const [i, from, to] = at;
    nodes[i].data = nodes[i].data.slice(0, from) + NBSP + nodes[i].data.slice(to);
}

const BREAKPOINT = '(min-width: 1200px)';

function wireMenu(header) {
    const burger = header.querySelector('.vp-burger');
    const menu = header.querySelector('#vp-menu');
    if (!burger || !menu) return;
    const items = () => [...menu.querySelectorAll('a[href], button:not([disabled])')];
    const isOpen = () => header.classList.contains('is-open');

    const set = (open, { returnFocus = false } = {}) => {
        header.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        if (open) items()[0]?.focus();
        else if (returnFocus) burger.focus();
    };

    burger.addEventListener('click', () => set(!isOpen()));

    // A tap on a link navigates; a same-page anchor does not, and the menu
    // should not stay over the section the reader just asked for.
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });

    header.addEventListener('keydown', (e) => {
        if (!isOpen()) return;
        if (e.key === 'Escape') {
            e.preventDefault();
            set(false, { returnFocus: true });
            return;
        }
        if (e.key !== 'Tab') return;
        const ring = [burger, ...items()];
        const at = ring.indexOf(document.activeElement);
        if (at < 0) return;
        const next = e.shiftKey ? (at === 0 ? ring.length - 1 : at - 1) : (at === ring.length - 1 ? 0 : at + 1);
        e.preventDefault();
        ring[next].focus();
    });

    matchMedia(BREAKPOINT).addEventListener('change', (e) => { if (e.matches && isOpen()) set(false); });
}

function wireGroups(header) {
    for (const group of header.querySelectorAll('.vp-drop')) {
        const button = group.querySelector('.vp-drop__btn');
        if (!button || !group.querySelector('.vp-drop__panel')) continue;
        const isOpen = () => group.classList.contains('is-open');
        const set = (open, { returnFocus = false } = {}) => {
            group.classList.toggle('is-open', open);
            button.setAttribute('aria-expanded', String(open));
            if (!open && returnFocus) button.focus();
        };
        button.addEventListener('click', () => set(!isOpen()));
        group.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen()) { e.preventDefault(); set(false, { returnFocus: true }); }
        });
        // Keyboard focus moving out of the group closes it. A pointer elsewhere is the click
        // handler's: focus going to nothing (relatedTarget null) is a click, not a Tab.
        group.addEventListener('focusout', (e) => { if (isOpen() && e.relatedTarget && !group.contains(e.relatedTarget)) set(false); });
        document.addEventListener('click', (e) => { if (isOpen() && !group.contains(e.target)) set(false); });
        matchMedia(BREAKPOINT).addEventListener('change', (e) => { if (!e.matches && isOpen()) set(false); });
    }
}

if (typeof document !== 'undefined') {
    const header = document.querySelector('.vp-header');
    if (header) { wireMenu(header); wireGroups(header); }
    // The band and any sentence written in two tenses (a .vp-when-before and a .vp-when-after
    // inside an element carrying data-switch-at) show the second from the switch time. Without
    // the script the first shows, which is right until then.
    for (const el of document.querySelectorAll('[data-switch-at]')) {
        if (bandIsAfter(Date.now(), el.dataset.switchAt)) el.classList.add('is-after');
    }
    // Last words, where text-wrap: pretty is missing: the page as served, then any text
    // a page script writes later (the record on /v/, the demo, Intake's checks).
    if (!globalThis.CSS?.supports?.('text-wrap', 'pretty')) {
        for (const block of document.querySelectorAll(BLOCKS)) holdLastWords(block);
        const due = new Set();
        let queued = false;
        const watch = new MutationObserver((records) => {
            for (const r of records) {
                const at = r.target.nodeType === 1 ? r.target : r.target.parentElement;
                const own = at?.closest(BLOCKS);
                if (own) due.add(own);
                for (const n of r.addedNodes) {
                    if (n.nodeType !== 1) continue;
                    if (n.matches(BLOCKS)) due.add(n);
                    for (const b of n.querySelectorAll(BLOCKS)) due.add(b);
                }
            }
            if (queued || !due.size) return;
            queued = true;
            requestAnimationFrame(() => {
                for (const b of due) holdLastWords(b);
                due.clear();
                queued = false;
                watch.takeRecords();
            });
        });
        watch.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
}
