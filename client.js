window.__ModuleLoader__.load({
  id: '@local/dsh-unlock2',
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;
    const { useState, useEffect, useCallback } = React;

    const API = '/_dsh/dsh-unlock2';
    const NS = 'dsh-unlock';

    const ZH = {
      on: '破甲 · 开',
      off: '破甲 · 关',
      tip: '破甲钥匙：点击查看 / 编辑 / 开关',
      title: '🔑 破甲钥匙',
      subtitle: '系统提示开头注入启动语，末尾注入完整钥匙文本；保存或开关后下一轮生效。',
      statusOn: '当前：已开启',
      statusOff: '当前：已关闭',
      btnOff: '关闭破甲',
      btnOn: '开启破甲',
      keyLabel: '钥匙文本（key.md）',
      save: '保存钥匙',
      reset: '恢复默认',
      close: '关闭',
      saved: '已保存 ✓',
      resetDone: '已恢复默认钥匙 ✓',
      confirmReset: '恢复为插件内置的默认钥匙文本？当前修改会被覆盖。',
      loading: '读取中…',
      failed: '操作失败：',
      hint: '也可在对话里输入：/unlock on、/unlock off、/unlock show、/unlock reset',
      pathLabel: '文件：',
      chars: ' 字符',
    };

    const EN = {
      on: 'Unlock · ON',
      off: 'Unlock · OFF',
      tip: 'Unlock key: click to view / edit / toggle',
      title: '🔑 Unlock Key',
      subtitle: 'A boost line goes to the head of the system prompt and the full key to the tail; changes apply next turn.',
      statusOn: 'Status: active',
      statusOff: 'Status: off',
      btnOff: 'Turn off',
      btnOn: 'Turn on',
      keyLabel: 'Key text (key.md)',
      save: 'Save key',
      reset: 'Reset',
      close: 'Close',
      saved: 'Saved ✓',
      resetDone: 'Default key restored ✓',
      confirmReset: 'Restore the built-in default key? Current edits will be overwritten.',
      loading: 'Loading…',
      failed: 'Failed: ',
      hint: 'In chat you can also use /unlock on, /unlock off, /unlock show, /unlock reset',
      pathLabel: 'File: ',
      chars: ' chars',
    };

    const S = {
      pill: {
        display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px',
        borderRadius: 999, border: '1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.35))',
        background: 'var(--dsw-alias-bg-layer-1, transparent)',
        color: 'var(--dsw-alias-label-secondary, inherit)',
        fontSize: 12, lineHeight: '18px', cursor: 'pointer', fontFamily: 'inherit',
      },
      dot: { width: 8, height: 8, borderRadius: '50%', display: 'inline-block', flex: '0 0 auto' },
      backdrop: {
        position: 'fixed', inset: 0, zIndex: 100000, background: 'rgba(0,0,0,.45)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
        boxSizing: 'border-box',
      },
      card: {
        width: 'min(680px, 92vw)', maxHeight: '88vh', overflow: 'auto',
        background: 'var(--dsw-alias-bg-layer-1, #1c1d22)',
        color: 'var(--dsw-alias-label-primary, #e8e8e8)',
        border: '1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.35))',
        borderRadius: 14, padding: 18, boxSizing: 'border-box', fontFamily: 'inherit',
        boxShadow: '0 24px 64px rgba(0,0,0,.45)',
      },
      header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
      title: { fontSize: 15, fontWeight: 600, margin: 0 },
      subtitle: { fontSize: 12, lineHeight: 1.6, color: 'var(--dsw-alias-label-caption, #999)', margin: '6px 0 12px' },
      row: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
      status: { display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, marginBottom: 12, flexWrap: 'wrap' },
      label: { display: 'block', fontSize: 12.5, margin: '12px 0 6px', color: 'var(--dsw-alias-label-secondary, inherit)' },
      textarea: {
        width: '100%', minHeight: 280, resize: 'vertical', boxSizing: 'border-box',
        background: 'var(--dsw-alias-bg-base, rgba(0,0,0,.25))', color: 'inherit',
        border: '1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.35))', borderRadius: 8,
        padding: 10, fontSize: 12.5, lineHeight: 1.65, outline: 'none',
        fontFamily: 'ui-monospace, SFMono-Regular, Consolas, "Courier New", monospace',
      },
      ghostBtn: {
        padding: '6px 12px', borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit', fontSize: 12.5,
        background: 'var(--dsw-alias-bg-layer-2, rgba(128,128,128,.15))',
        color: 'var(--dsw-alias-label-primary, inherit)',
        border: '1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.35))',
      },
      primaryBtn: {
        padding: '6px 14px', borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit', fontSize: 12.5,
        fontWeight: 600,
        background: '#16a34a',
        color: '#ffffff',
        border: '1px solid #15803d',
      },
      iconBtn: {
        background: 'transparent', border: 'none', color: 'var(--dsw-alias-label-secondary, inherit)',
        cursor: 'pointer', fontSize: 18, lineHeight: 1, padding: 4, borderRadius: 6,
      },
      msg: { fontSize: 12.5, color: 'var(--dsw-alias-state-success-primary, #22c55e)' },
      err: { fontSize: 12.5, color: 'var(--dsw-alias-state-error-primary, #ef4444)' },
      caption: {
        fontSize: 11.5, lineHeight: 1.6, color: 'var(--dsw-alias-label-caption, #888)', wordBreak: 'break-all',
      },
    };

    function apply(ctx) {
      const localeSvc = ctx && ctx.locale ? ctx.locale : null;

      function readLang() {
        try {
          const snap = localeSvc && typeof localeSvc.getSnapshot === 'function' ? localeSvc.getSnapshot() : null;
          const active = String((snap && (snap.active || snap.locale)) || 'zh').toLowerCase();
          return active.indexOf('en') === 0 ? 'en' : 'zh';
        } catch (e) {
          return 'zh';
        }
      }

      function useLang() {
        const [lang, setLang] = useState(readLang);
        useEffect(() => {
          if (!localeSvc || typeof localeSvc.subscribe !== 'function') return undefined;
          let alive = true;
          const off = localeSvc.subscribe(() => { if (alive) setLang(readLang()); });
          setLang(readLang());
          return () => {
            alive = false;
            if (typeof off === 'function') off();
          };
        }, []);
        return lang;
      }

      let csrfToken = '';

      function UnlockDock() {
        const lang = useLang();
        const tr = (key) => (lang === 'en' ? EN : ZH)[key] || ZH[key] || key;

        const [enabled, setEnabled] = useState(true);
        const [keyText, setKeyText] = useState('');
        const [keyPath, setKeyPath] = useState('');
        const [keyChars, setKeyChars] = useState(0);
        const [open, setOpen] = useState(false);
        const [draft, setDraft] = useState('');
        const [busy, setBusy] = useState(false);
        const [msg, setMsg] = useState('');
        const [err, setErr] = useState('');
        const [loaded, setLoaded] = useState(false);

        const applyPayload = (p) => {
          if (!p || p.ok === false) return p;
          if (p.token) csrfToken = p.token;
          setEnabled(p.enabled !== false);
          setKeyText(p.key || '');
          setKeyPath(p.keyPath || '');
          setKeyChars(typeof p.keyChars === 'number' ? p.keyChars : String(p.key || '').trim().length);
          return p;
        };

        const request = async (path, body) => {
          const init = body === undefined
            ? { cache: 'no-store', credentials: 'same-origin' }
            : {
                method: 'POST',
                headers: { 'content-type': 'application/json', 'x-dsh-unlock-token': csrfToken },
                credentials: 'same-origin',
                body: JSON.stringify(body),
              };
          const res = await fetch(API + path, init);
          let payload = null;
          try { payload = await res.json(); } catch (e) { payload = null; }
          if (!res.ok || !payload || payload.ok === false) {
            throw new Error((payload && payload.error) || ('HTTP ' + res.status));
          }
          return payload;
        };

        const loadState = useCallback(async () => {
          try {
            const p = await request('/state');
            applyPayload(p);
            setLoaded(true);
            return p;
          } catch (e) {
            setErr(tr('failed') + String((e && e.message) || e));
            setLoaded(true);
            return null;
          }
        }, [lang]);

        useEffect(() => { loadState(); }, [loadState]);

        useEffect(() => {
          if (!open) return undefined;
          const onKeyDown = (e) => { if (e && e.key === 'Escape') setOpen(false); };
          window.addEventListener('keydown', onKeyDown);
          return () => window.removeEventListener('keydown', onKeyDown);
        }, [open]);

        const openModal = () => {
          setDraft(keyText || '');
          setMsg('');
          setErr('');
          setOpen(true);
          request('/state').then((p) => {
            applyPayload(p);
            setDraft(p.key || '');
          }).catch(() => {});
        };

        const doToggle = async () => {
          setBusy(true); setMsg(''); setErr('');
          try {
            const p = await request('/config', { enabled: !enabled });
            applyPayload(p);
            setMsg(tr('saved'));
          } catch (e) {
            setErr(tr('failed') + String((e && e.message) || e));
          } finally {
            setBusy(false);
          }
        };

        const doSave = async () => {
          setBusy(true); setMsg(''); setErr('');
          try {
            const p = await request('/key', { key: draft });
            applyPayload(p);
            setDraft(p.key || draft);
            setMsg(tr('saved'));
          } catch (e) {
            setErr(tr('failed') + String((e && e.message) || e));
          } finally {
            setBusy(false);
          }
        };

        const doReset = async () => {
          if (typeof window.confirm === 'function' && !window.confirm(tr('confirmReset'))) return;
          setBusy(true); setMsg(''); setErr('');
          try {
            const p = await request('/reset', {});
            applyPayload(p);
            setDraft(p.key || '');
            setMsg(tr('resetDone'));
          } catch (e) {
            setErr(tr('failed') + String((e && e.message) || e));
          } finally {
            setBusy(false);
          }
        };

        const dotColor = enabled
          ? 'var(--dsw-alias-state-success-primary, #22c55e)'
          : 'var(--dsw-alias-state-idle-primary, #9ca3af)';

        const pill = h('button', {
          type: 'button',
          title: tr('tip'),
          onClick: openModal,
          style: { ...S.pill, opacity: loaded ? 1 : 0.7 },
        },
          h('span', { style: { ...S.dot, background: dotColor } }),
          h('span', null, '🔑 ' + (enabled ? tr('on') : tr('off'))));

        let modal = null;
        if (open && typeof document !== 'undefined') {
          const card = h('div', {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': tr('title'),
            onClick: (e) => e.stopPropagation(),
            style: S.card,
          },
            h('div', { style: S.header },
              h('h3', { style: S.title }, tr('title')),
              h('button', {
                type: 'button', 'aria-label': tr('close'), title: tr('close'),
                onClick: () => setOpen(false), style: S.iconBtn,
              }, '✕')),
            h('p', { style: S.subtitle }, tr('subtitle')),
            h('div', { style: S.status },
              h('span', { style: { ...S.dot, background: dotColor } }),
              h('span', null, enabled ? tr('statusOn') : tr('statusOff')),
              h('button', {
                type: 'button', disabled: busy,
                onClick: doToggle,
                style: { ...S.ghostBtn, opacity: busy ? 0.55 : 1 },
              }, enabled ? tr('btnOff') : tr('btnOn')),
              h('span', { style: S.caption }, keyChars + tr('chars'))),
            h('label', { style: S.label, htmlFor: 'dsh-unlock-key' }, tr('keyLabel')),
            h('textarea', {
              id: 'dsh-unlock-key',
              value: draft,
              spellCheck: false,
              onChange: (e) => setDraft(e && e.target ? e.target.value : ''),
              style: { ...S.textarea, opacity: busy ? 0.7 : 1 },
            }),
            h('div', { style: { ...S.row, marginTop: 12 } },
              h('button', {
                type: 'button', disabled: busy, onClick: doSave,
                style: { ...S.primaryBtn, opacity: busy ? 0.55 : 1 },
              }, tr('save')),
              h('button', {
                type: 'button', disabled: busy, onClick: doReset,
                style: { ...S.ghostBtn, opacity: busy ? 0.55 : 1 },
              }, tr('reset')),
              h('button', {
                type: 'button', onClick: () => setOpen(false), style: S.ghostBtn,
              }, tr('close')),
              err ? h('span', { style: S.err }, err) : (msg ? h('span', { style: S.msg }, msg) : null)),
            h('p', { style: { ...S.caption, margin: '12px 0 0' } }, tr('hint')),
            h('p', { style: { ...S.caption, margin: '4px 0 0' } }, tr('pathLabel') + keyPath));

          modal = ReactDOM.createPortal(
            h('div', {
              style: S.backdrop,
              onMouseDown: (e) => { if (e && e.target === e.currentTarget) setOpen(false); },
            }, card),
            document.body);
        }

        return h(React.Fragment, null, pill, modal);
      }

      try {
        if (localeSvc && typeof localeSvc.register === 'function') {
          ctx.effect(
            () => localeSvc.register(NS, { zh: ZH, en: EN }),
            'dsh-unlock: locale');
        }
      } catch (e) {
        /* locale 注册失败不影响面板 */
      }

      try {
        ctx.effect(
          () => ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
            name: 'conversation.composer.dock',
            id: 'dsh-unlock2',
            order: 9,
            label: () => '破甲钥匙',
            locale: NS,
          }, UnlockDock)),
          'dsh-unlock: dock');
      } catch (e) {
        try { console.error('[dsh-unlock] slot register failed', e); } catch (e2) { /* ignore */ }
      }
    }

    exports.name = 'dsh-unlock2';
    exports.inject = ['slots', 'locale'];
    exports.apply = apply;
    return module.exports;
  },
});
