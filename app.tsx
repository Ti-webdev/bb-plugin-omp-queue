import { definePluginApp, useComposer, type PluginComposerApi } from '@get-bb/plugin-sdk/app';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { prefixLength } from './prefix';

async function queue(composer: PluginComposerApi) {
  if (composer.isSubmitting || composer.isSubmittingBlocked) return;
  const draft = composer.draft;
  const n = prefixLength(draft.text);
  if (n && !draft.text.slice(n).trim() && !composer.attachmentCount) return;
  try {
    if (n) composer.replace({
      text: draft.text.slice(n),
      mentions: draft.mentions.map(m => ({...m, from: m.from - n, to: m.to - n})),
    });
    await composer.submit({ experimental_mode: 'queue-if-active' });
  } catch (error) {
    if (n && composer.text === draft.text.slice(n)) composer.replace({text: draft.text, mentions: draft.mentions});
    toast.error(String(error));
  }
}

function QueueKeys() {
  const composer = useComposer();
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const shell = marker.current?.closest('[data-app-composer]');
    if (!shell) return;
    function handle(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.shiftKey || event.altKey) return;
      const shortcut = event.ctrlKey && !event.metaKey && event.code === 'KeyQ';
      if (!shortcut && (event.ctrlKey || event.key !== 'Enter')) return;
      const target = event.target;
      if (!(target instanceof HTMLElement) || target.closest('[data-app-composer]') !== shell ||
          !(target.isContentEditable || target instanceof HTMLTextAreaElement) || target.closest('[aria-expanded="true"]')) return;
      if (!shortcut && !prefixLength(composer.text)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!event.repeat) void queue(composer);
    }
    window.addEventListener('keydown', handle, true);
    return () => window.removeEventListener('keydown', handle, true);
  }, [composer]);
  return <span ref={marker} hidden />;
}

export default definePluginApp(app => {
  app.composer.customize({
    id: 'queue', scopes: ['thread'],
    banners: [{id: 'keys', chrome: 'bare', component: QueueKeys}],
    sendMenu: [{
      id: 'queue', label: 'Add to queue', icon: 'ListTodo',
      disabled: composer => composer.isSubmittingBlocked || composer.isSubmitting,
      run: ({composer}) => queue(composer),
    }],
  });
});
