const { ref, reactive, onMounted, shallowRef, toRef } = Vue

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
const html = String.raw;
