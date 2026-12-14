const app = Vue.createApp({
  template: template + extraTemplate, 
  setup() {
    return { snackbar, msg, error, confirm, showConfirm, disagree, agree, ...main() }
  }
})
app.config.warnHandler = (msg, instance, trace) => {
  if (msg.includes('Vuetify: Translation key')) return;
  console.warn(msg, instance, trace); // Log everything else
};
const vuetify = Vuetify.createVuetify({
  locale: {
    locale: 'ar',       // Current locale
    fallback: 'en',
  },
})
const Display = {
  props: {
    label: {
      type: String,
    },
    value: {
      type: String,
    },
    long: {
      type: Boolean,
    },
    path: {
      type: String,
    },
  },
  template: `
    <v-col :md="long ? 12 : 6" cols="12">
      <div class="d-flex justify-space-between mx-2">
        <span class="text-medium-emphasis">{{label}}</span>
        <v-chip v-if="!!path" size="small" label>{{value}}</v-chip>
        <span v-else class="font-weight-bold">{{value}}</span>
      </div>
      <hr/>
    </v-col>
  `,
};
const DisplayPageTitle = {
  props: {
    title: {
      type: String,
    },
    editLink: {
      type: String,
    },
    isremove: {
      type: Boolean,
    },
    save: {
      type: Boolean,
    },
    isothers: {
      type: Boolean,
    },
    addLink: {
      type: String,
    },
    issearch: {
      type: Boolean,
    },
    loading: {
      type: Boolean,
    },
  },
  emits: ['search', 'remove'],
  template: `
    <v-toolbar :title="title" class="mb-2"> 
      <template v-slot:append v-if="!!editLink || isremove || isothers">
      <v-btn icon="mdi-dots-vertical" id="menu-btn"></v-btn>
    </template>
    <template v-slot:append>
      <v-btn icon="mdi-text-search-variant" @click="$emit('search')" color="primary" v-if="issearch">
        <template v-slot>
          <v-icon size="24"></v-icon>
        </template>
      </v-btn>
        <v-btn icon="mdi-plus" :href="addLink" color="success" v-if="!!addLink">
          <template v-slot>
            <v-icon size="24"></v-icon>
          </template>
        </v-btn>
    </template>
    <template v-slot:append v-if="save">
      <v-btn icon="mdi-content-save-outline" color="success" type="submit" :loading="loading">
        <template v-slot>
          <v-icon size="30"></v-icon>
        </template>
      </v-btn>
    </template>
  </v-toolbar>
    <v-menu activator="#menu-btn" location="bottom end" offset="4">
      <v-list
        bg-color="surface-light"
        class="d-flex flex-column ga-1 pa-1"
        density="compact"
        rounded="lg"
        variant="text"
        slim
      >
        <v-list-item
          v-if="!!editLink"
          append-icon="mdi-pencil"
          rounded="lg"
          title="تعديل"
          :href="editLink"
        ></v-list-item>

        <v-list-item
          v-if="isremove"
          append-icon="mdi-trash-can-outline"
          rounded="lg"
          title="حذف"
          @click="$emit('remove')"
        ></v-list-item>

        <v-list-item
          v-if="isothers"
          append-icon="mdi-cog"
          rounded="lg"
          title="اخرى"
          link
        ></v-list-item>
      </v-list>
    </v-menu>
  `,
};

app.component('display', Display);
app.component('page-title', DisplayPageTitle);
app.use(vuetify).mount('#app')