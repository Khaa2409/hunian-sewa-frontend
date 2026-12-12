<script>
  import { logout } from '../services/auth.js';
  import { clearCurrentUser } from '../stores/auth.js';
  import { go } from "../lib/navigation.js";

  function handleLogout() {
    logout();
    clearCurrentUser();
    go("/login", { replace: true });
  }
</script>

<button onclick={handleLogout}>
  Logout
</button>