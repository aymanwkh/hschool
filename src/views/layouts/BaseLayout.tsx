import type { Child } from 'hono/jsx';
import { html, raw } from 'hono/html';

interface BaseLayoutProps {
  title: string;
  children: Child;
}

export const BaseLayout = ({
  title,
  children,
}: BaseLayoutProps) => {
  return html`<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${title}</title>
        <script src="https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.js"></script>
        <style>[v-cloak] { display: none; }</style>
      </head>
      <body class="bg-light d-flex align-items-center justify-content-center vh-100">
        ${children}
      </body>
    </html>`;
};
