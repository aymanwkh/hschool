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
    <html lang="ar" dir="rtl">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${title}</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mdi/font@latest/css/materialdesignicons.min.css" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vuetify@4.3.1/dist/vuetify.min.css" />
        <script src="https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/vuetify@4.3.1/dist/vuetify.min.js"></script>
        <style>[v-cloak] { display: none; }</style>
      </head>
      <body>
        <script src="/public/js/msg.js"></script>
        <div class="container" id="app" v-cloak>
          <main role="main" class="pb-3">
            ${children}
          </main>
          <v-snackbar v-model="snackbar.show" :color="snackbar.color" :timeout="snackbar.timeout">
              {{ snackbar.text }}
              <template v-slot:actions>
                  <v-btn variant="text" @click="snackbar.show = false">Close</v-btn>
              </template>
          </v-snackbar>
          <v-dialog v-model="confirm.show" width="auto">
              <v-card max-width="400" prepend-icon="mdi-update" :text="confirm.text" title="Confirm">
                  <template v-slot:actions>
                      <v-btn class="ms-auto" text="Cancel" @click="disagree"></v-btn>
                      <v-btn class="ms-auto" text="Ok" @click="agree"></v-btn>
                  </template>
              </v-card>
          </v-dialog>
        </div>
        <script src="/public/js/app.js"></script>
      </body>
    </html>`;
};
