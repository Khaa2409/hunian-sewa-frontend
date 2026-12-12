<script>
  import { onMount } from "svelte";
  import { Router, Route, links } from "svelte5-router";
  import RouteView from "./components/RouteView.svelte";
  import NotFoundView from "./components/NotFoundView.svelte";
  import { ROUTES } from "./lib/routes.js";
  import { adoptLegacyHashUrl } from "./lib/navigation.js";

  import { hasToken } from "./services/token.js";
  import { logout } from "./services/auth.js";
  import { loadCurrentUser, clearCurrentUser } from "./stores/auth.js";

  let checkingSession = $state(true);

  async function initSession() {
    if (hasToken()) {
      try {
        await loadCurrentUser();
      } catch (/** @type {any} */ error) {
        if (error?.status === 401) {
          logout();
          clearCurrentUser();
        }
      }
    }

    checkingSession = false;
  }

  onMount(() => {
    adoptLegacyHashUrl();
    initSession();
  });
</script>

{#if checkingSession}
  <main>
    <p>Memeriksa sesi pengguna...</p>
  </main>
{:else}
  <main use:links>
    <Router>
      {#each ROUTES as route (route.path)}
        <Route
          path={route.path}
          component={RouteView}
          page={route.component}
          role={route.role}
          auth={route.auth}
          routePath={route.path}
          preserveDenied={route.preserveDenied}
          guestOnly={route.guestOnly}
        />
      {/each}

      <Route
        component={RouteView}
        page={NotFoundView}
        auth={true}
        preserveDenied={false}
      />
    </Router>
  </main>
{/if}