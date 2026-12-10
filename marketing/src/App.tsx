import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Canvas } from './Canvas';
import { exportAllZip, exportZip } from './exportZip';
import { messages } from './messages';
import { platforms, type Platform } from './platforms';

const PREVIEW_HEIGHT = 360;

// Formats smaller than the preview are never scaled up.
const previewScale = (platform: Platform) =>
  Math.min(PREVIEW_HEIGHT / platform.height, 1);

const messageIdFromUrl = () =>
  new URLSearchParams(window.location.search).get('message') ?? messages[0].id;

export const App = () => {
  const [messageId, setMessageId] = useState(messageIdFromUrl);
  const [progress, setProgress] = useState<string | null>(null);
  const [exportingAll, setExportingAll] = useState(false);
  const [copied, setCopied] = useState(false);
  const imagesRef = useRef<HTMLDivElement>(null);

  const message = messages.find((m) => m.id === messageId) ?? messages[0];

  useEffect(() => {
    const onPopState = () => setMessageId(messageIdFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const selectMessage = (id: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('message', id);
    window.history.pushState(null, '', url);
    setMessageId(id);
  };

  const onCopy = async () => {
    await navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const onExport = async () => {
    if (!imagesRef.current) return;
    setProgress('Exporting…');
    try {
      await exportZip(
        imagesRef.current,
        message.id,
        message.text,
        (done, total) => setProgress(`Exporting ${done}/${total}…`)
      );
    } finally {
      setProgress(null);
    }
  };

  const onExportAll = async () => {
    const initialId = messageId;
    setExportingAll(true);
    setProgress('Exporting…');
    try {
      await exportAllZip(
        'marketing',
        messages,
        async (id) => {
          // Render the message synchronously, then give the browser a frame
          // to lay it out before it is captured.
          flushSync(() => setMessageId(id));
          await new Promise(requestAnimationFrame);
          if (!imagesRef.current) throw new Error('No images node');
          return imagesRef.current;
        },
        (_, done, total) => setProgress(`${done}/${total}…`)
      );
    } finally {
      setMessageId(initialId);
      setExportingAll(false);
      setProgress(null);
    }
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Messages</h2>
          <button
            className="download-all"
            onClick={onExportAll}
            disabled={progress !== null}
          >
            {exportingAll ? progress : 'Download all'}
          </button>
        </div>
        {messages.map((m) => (
          <button
            key={m.id}
            className={m.id === message.id ? 'active' : ''}
            onClick={() => selectMessage(m.id)}
          >
            {m.name}
          </button>
        ))}
      </aside>
      <main className="preview">
        <div className="toolbar">
          <span>{message.name}</span>
          <button onClick={onExport} disabled={progress !== null}>
            {!exportingAll && progress !== null ? progress : 'Download ZIP'}
          </button>
        </div>
        <section className="post-text">
          <header>
            <h3>Post text</h3>
            <button onClick={onCopy}>{copied ? 'Copied' : 'Copy'}</button>
          </header>
          <p>{message.text}</p>
        </section>
        <div ref={imagesRef} className="images">
          {platforms.map((platform) => (
            <figure key={platform.id}>
              <figcaption>
                {platform.name}{' '}
                <small>
                  {platform.width}×{platform.height}
                </small>
              </figcaption>
              <Canvas platform={platform} scale={previewScale(platform)}>
                <message.Image platform={platform} />
              </Canvas>
            </figure>
          ))}
        </div>
      </main>
    </div>
  );
};
