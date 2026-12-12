import { BaseLayout } from '../layouts/BaseLayout.js';

export const LoginPage = () => {
  return (
    <BaseLayout
      title="Sign In"
     >
      <div id="app" v-cloak class="card shadow-sm p-4" style="width: 100%; max-width: 400px;">
        <h3 class="mb-3 text-center">Sign In</h3>

        <div v-if="error" class="alert alert-danger py-2" v-text="error"></div>
        <div v-if="success" class="alert alert-success py-2" v-text="success"></div>

        <form v-on:submit-prevent="handleLogin">
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input v-model="email" type="email" class="form-control" required />
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <input v-model="password" type="password" class="form-control" required />
          </div>

          <button type="submit" class="btn btn-primary w-100" v-bind:disabled="loading">
            <span v-text="loading ? 'Signing in...' : 'Login'"></span>
          </button>
        </form>
      </div>
      <script src="/public/js/login.js"></script>
    </BaseLayout>
  );
};
