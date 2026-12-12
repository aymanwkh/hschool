// public/js/login.js
const { createApp, ref } = Vue;

// Read server-injected data safely with a fallback
createApp({
  setup() {
    const email = ref('');
    const password = ref('');
    const error = ref('');
    const success = ref('');
    const loading = ref(false);

    const handleLogin = async (e) => {
      e.preventDefault();
      error.value = '';
      success.value = '';
      loading.value = true;

      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: email.value,
            password: password.value
          })
        });

        const data = await response.json();

        if (!response.ok) {
          error.value = data.error || 'Login failed';
        } else {
          success.value = data.message;
        }
      } catch (err) {
        error.value = 'Network error occurred.';
      } finally {
        loading.value = false;
      }
    };

    return { email, password, error, success, loading, handleLogin };
  }
}).mount('#app');
