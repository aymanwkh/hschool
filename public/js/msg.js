const { ref, reactive, onMounted, shallowRef, toRef } = Vue

const html = String.raw;
const extraTemplate = html`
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
`
const flashMessage = sessionStorage.getItem("flashMessage");
const snackbar = reactive({ 
  show: flashMessage?.length > 0, 
  text: flashMessage ?? '', 
  color: 'success' 
});
const confirm = reactive({ 
  show: false, 
  text: '', 
});
let confirmResult = null
sessionStorage.removeItem("flashMessage");
function msg (text) {
  snackbar.text = text;
  snackbar.color = 'success';
  snackbar.show = true;
};
function error (text) {
  snackbar.text = text;
  snackbar.color = 'error';
  snackbar.show = true;
};
function showConfirm (text) {
  confirm.text = text;
  confirm.show = true;
  return new Promise((resolve) => {
    confirmResult = resolve
  })
};
function agree() {
  confirm.show = false
  if (confirmResult) confirmResult(true)
}
function disagree() {
  confirm.show = false
  if (confirmResult) confirmResult(false)
}
