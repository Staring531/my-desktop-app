/**
 * Soft Signal DS-01 first-load shell failure HTML (DEC-090 / DEC-091 / PTD-005).
 * Plain CSS custom properties from approved Soft Signal tokens. No token compiler.
 */

const SOFT_SIGNAL_FAILURE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Shell failure</title>
  <style>
    :root {
      --semantic-color-canvas-start: #e8eef4;
      --semantic-color-canvas-end: #f5f6f8;
      --semantic-color-surface-message: rgba(255, 255, 255, 0.88);
      --semantic-color-failure-statement: #151a22;
      --semantic-color-failure-support: #5a6573;
      --semantic-color-border-message: #c9d2dc;
      --semantic-color-accent-mark: #3d5a73;
      --semantic-font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
      --semantic-font-statement-size: 1.35rem;
      --semantic-font-statement-line: 1.35;
      --semantic-font-statement-weight: 650;
      --semantic-font-statement-tracking: -0.02em;
      --semantic-font-support-size: 0.95rem;
      --semantic-font-support-line: 1.5;
      --semantic-font-support-weight: 400;
      --semantic-space-window-padding-block: 40px;
      --semantic-space-window-padding-inline: 24px;
      --semantic-space-panel-padding-block-start: 32px;
      --semantic-space-panel-padding-inline: 28px;
      --semantic-space-panel-padding-block-end: 30px;
      --semantic-space-mark-gap: 18px;
      --semantic-space-support-gap: 11px;
      --semantic-size-message-max-width: 26rem;
      --semantic-radius-message: 10px;
      --semantic-radius-mark: 2px;
      --primitive-size-mark-width: 28px;
      --primitive-size-mark-height: 3px;
      --semantic-elevation-message: 0 1px 0 rgba(255, 255, 255, 0.7) inset;
      --semantic-motion-transition: 0ms;
    }
    * { box-sizing: border-box; }
    html, body { height: 100%; margin: 0; }
    body {
      font-family: var(--semantic-font-family);
      color: var(--semantic-color-failure-statement);
      display: flex;
      flex-direction: column;
      min-height: 100%;
      background:
        radial-gradient(
          120% 80% at 50% 0%,
          var(--semantic-color-canvas-start),
          var(--semantic-color-canvas-end) 55%
        );
      transition-duration: var(--semantic-motion-transition);
    }
    .ptd-c01 {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--semantic-space-window-padding-block) var(--semantic-space-window-padding-inline);
    }
    .ptd-c02 {
      width: min(100%, var(--semantic-size-message-max-width));
      padding:
        var(--semantic-space-panel-padding-block-start)
        var(--semantic-space-panel-padding-inline)
        var(--semantic-space-panel-padding-block-end);
      background: var(--semantic-color-surface-message);
      border: 1px solid var(--semantic-color-border-message);
      border-radius: var(--semantic-radius-message);
      box-shadow: var(--semantic-elevation-message);
    }
    .ptd-c03 {
      width: var(--primitive-size-mark-width);
      height: var(--primitive-size-mark-height);
      border-radius: var(--semantic-radius-mark);
      background: var(--semantic-color-accent-mark);
      margin-bottom: var(--semantic-space-mark-gap);
    }
    h1.statement {
      margin: 0;
      font-size: var(--semantic-font-statement-size);
      line-height: var(--semantic-font-statement-line);
      font-weight: var(--semantic-font-statement-weight);
      letter-spacing: var(--semantic-font-statement-tracking);
      color: var(--semantic-color-failure-statement);
    }
    .support {
      margin: var(--semantic-space-support-gap) 0 0;
      font-size: var(--semantic-font-support-size);
      line-height: var(--semantic-font-support-line);
      font-weight: var(--semantic-font-support-weight);
      color: var(--semantic-color-failure-support);
    }
  </style>
</head>
<body>
  <div class="ptd-c01" role="main" aria-label="Shell failure">
    <div class="ptd-c02">
      <div class="ptd-c03" aria-hidden="true"></div>
      <h1 class="statement">The website could not be opened.</h1>
      <p class="support">No calendar or event data was loaded. This is a shell message, not a website form result.</p>
    </div>
  </div>
</body>
</html>`;

export const SHELL_FAILURE_STATEMENT = 'The website could not be opened.';

export function shellFailureDataUrl(): string {
  return `data:text/html;charset=utf-8,${encodeURIComponent(SOFT_SIGNAL_FAILURE_HTML)}`;
}
