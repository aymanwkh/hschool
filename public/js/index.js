const template = html`
    <v-container fluid>
        <v-row class="align-center justify-center" density="comfortable">
    <v-col cols="6" md="3">
      <v-card class="text-center" title="Pages" href="home/pagelist/"></v-card>
    </v-col>
    <v-col cols="6" md="3">
      <v-card class="text-center" title="Sections"></v-card>
    </v-col>
    <v-col cols="6" md="3">
      <v-card class="text-center" title="Classes"></v-card>
    </v-col>
    <v-col cols="6" md="3">
      <v-card class="text-center" title="Families"></v-card>
    </v-col>
    <v-col cols="6" md="3">
      <v-card class="text-center" title="Students"></v-card>
    </v-col>

  </v-row>
    </v-container>
`

    function main() {
      const data = ref([])
    onMounted(async () => {
        const response = await fetch('/home/getPages')
        data.value = await response.json()
    })
      return { data }
    }