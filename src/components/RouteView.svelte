<script>
  import { navigate } from "svelte5-router";
  import { isAuthenticated, currentRole } from "../stores/auth.js";
  import { deniedMetaStore, getHomePathForRole } from "../lib/routes.js";

  let {
    page,
    role = "",
    auth = false,
    routePath = "",
    preserveDenied = false,
    guestOnly = false,
  } = $props();

  let allowed = $derived.by(() => {
    if (guestOnly) return !$isAuthenticated;
    if (!auth && !role) return true;
    if (!$isAuthenticated) return false;
    return !role || $currentRole === role;
  });

  $effect(() => {
    if (guestOnly) {
      const homePath = getHomePathForRole($currentRole);
      // Role tak dikenal tetap di halaman ini agar tidak terjadi navigasi berulang.
      if ($isAuthenticated && homePath !== "/login") {
        navigate(homePath, { replace: true });
      }
      return;
    }

    if (!auth && !role) return;

    if (!$isAuthenticated) {
      navigate("/login", { replace: true });
      return;
    }

    if (role && $currentRole !== role) {
      deniedMetaStore.set({ deniedRole: role, targetPath: routePath });
      navigate("/access-denied", { replace: true });
      return;
    }

    if (!preserveDenied) {
      deniedMetaStore.set({ deniedRole: "", targetPath: "" });
    }
  });
</script>

{#if allowed}
  {@const Page = page}
  <Page />
{/if}