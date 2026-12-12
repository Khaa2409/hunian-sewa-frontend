import { writable } from "svelte/store";

// 1. LOGIN & HALAMAN UMUM
import Login from "../pages/auth/Login.svelte";
import ProfilePage from "../pages/public/ProfilePage.svelte";
import AccessDeniedRouteView from "../components/AccessDeniedRouteView.svelte";

// 2. PAGE PEMILIK (OWNER)
import OwnerHome from "../pages/owner/OwnerHome.svelte";
import OwnerAnnouncements from "../pages/owner/OwnerAnnouncements.svelte";
import OwnerMaintenanceReports from "../pages/owner/OwnerMaintenanceReports.svelte";
import OwnerRooms from "../pages/owner/OwnerRooms.svelte";
import OwnerUsers from "../pages/owner/OwnerUsers.svelte";
import OwnerContracts from "../pages/owner/OwnerContracts.svelte";
import OwnerFinanceReport from "../pages/owner/OwnerFinanceReport.svelte";

// 3. PAGE PENGELOLA (CARETAKER)
import CaretakerHome from "../pages/caretaker/CaretakerHome.svelte";
import CaretakerAnnouncements from "../pages/caretaker/CaretakerAnnouncements.svelte";
import CaretakerMaintenanceReports from "../pages/caretaker/CaretakerMaintenanceReports.svelte";
import CaretakerRooms from "../pages/caretaker/CaretakerRooms.svelte";
import CaretakerUsers from "../pages/caretaker/CaretakerUsers.svelte";
import CaretakerContracts from "../pages/caretaker/CaretakerContracts.svelte";

// 4. PAGE PENYEWA (TENANT)
import TenantHome from "../pages/tenant/TenantHome.svelte";
import TenantAnnouncements from "../pages/tenant/TenantAnnouncements.svelte";
import TenantDamageReports from "../pages/tenant/TenantDamageReports.svelte";
import TenantBillsPayments from "../pages/tenant/TenantBillsPayments.svelte";

// 5. PAGE WALI (GUARDIAN)
import GuardianHome from "../pages/guardian/GuardianHome.svelte";
import GuardianAnnouncements from "../pages/guardian/GuardianAnnouncements.svelte";
import GuardianBillsPayments from "../pages/guardian/GuardianBillsPayments.svelte";

export const deniedMetaStore = writable({
  deniedRole: "",
  targetPath: "",
});

/**
 * Metadata route publik dan halaman yang hanya butuh autentikasi.
 * @type {Array<{ path: string, component: any, auth?: boolean, preserveDenied?: boolean, guestOnly?: boolean }>}
 */
export const PUBLIC_ROUTES = [
  { path: "/", component: Login, guestOnly: true },
  { path: "/login", component: Login, guestOnly: true },
  {
    path: "/access-denied",
    component: AccessDeniedRouteView,
    auth: true,
    preserveDenied: true,
  },
  { path: "/profile", component: ProfilePage, auth: true },
];

/**
 * Satu sumber kebenaran untuk path, role, label, dan navKey.
 * Urutan tidak menentukan prioritas; router memilih kecocokan terbaik.
 * @type {Array<{ path: string, component: any, role: string, label: string, navKey: string }>}
 */
export const APP_ROUTES = [
  {
    path: "/owner",
    component: OwnerHome,
    role: "owner",
    label: "Beranda",
    navKey: "dashboard",
  },
  {
    path: "/owner/announcements",
    component: OwnerAnnouncements,
    role: "owner",
    label: "Pengumuman",
    navKey: "announcements",
  },
  {
    path: "/owner/maintenance",
    component: OwnerMaintenanceReports,
    role: "owner",
    label: "Laporan Kerusakan",
    navKey: "maintenance",
  },
  {
    path: "/owner/rooms",
    component: OwnerRooms,
    role: "owner",
    label: "Kamar & Penghuni",
    navKey: "rooms",
  },
  {
    path: "/owner/users",
    component: OwnerUsers,
    role: "owner",
    label: "Pengguna",
    navKey: "users",
  },
  {
    path: "/owner/contracts",
    component: OwnerContracts,
    role: "owner",
    label: "Kontrak Sewa",
    navKey: "contracts",
  },
  {
    path: "/owner/finance",
    component: OwnerFinanceReport,
    role: "owner",
    label: "Laporan Keuangan",
    navKey: "finance",
  },
  {
    path: "/caretaker",
    component: CaretakerHome,
    role: "caretaker",
    label: "Beranda",
    navKey: "dashboard",
  },
  {
    path: "/caretaker/announcements",
    component: CaretakerAnnouncements,
    role: "caretaker",
    label: "Pengumuman",
    navKey: "announcements",
  },
  {
    path: "/caretaker/maintenance",
    component: CaretakerMaintenanceReports,
    role: "caretaker",
    label: "Laporan Kerusakan",
    navKey: "maintenance",
  },
  {
    path: "/caretaker/rooms",
    component: CaretakerRooms,
    role: "caretaker",
    label: "Kamar & Penghuni",
    navKey: "rooms",
  },
  {
    path: "/caretaker/users",
    component: CaretakerUsers,
    role: "caretaker",
    label: "Pengguna",
    navKey: "users",
  },
  {
    path: "/caretaker/contracts",
    component: CaretakerContracts,
    role: "caretaker",
    label: "Kontrak Sewa",
    navKey: "contracts",
  },
  {
    path: "/tenant",
    component: TenantHome,
    role: "tenant",
    label: "Beranda",
    navKey: "dashboard",
  },
  {
    path: "/tenant/announcements",
    component: TenantAnnouncements,
    role: "tenant",
    label: "Pengumuman",
    navKey: "announcements",
  },
  {
    path: "/tenant/damage-reports",
    component: TenantDamageReports,
    role: "tenant",
    label: "Laporan Kerusakan",
    navKey: "damage-reports",
  },
  {
    path: "/tenant/bills-payments",
    component: TenantBillsPayments,
    role: "tenant",
    label: "Tagihan & Pembayaran",
    navKey: "bills",
  },
  {
    path: "/guardian",
    component: GuardianHome,
    role: "guardian",
    label: "Beranda",
    navKey: "dashboard",
  },
  {
    path: "/guardian/announcements",
    component: GuardianAnnouncements,
    role: "guardian",
    label: "Pengumuman",
    navKey: "announcements",
  },
  {
    path: "/guardian/bills-payments",
    component: GuardianBillsPayments,
    role: "guardian",
    label: "Tagihan & Pembayaran",
    navKey: "bills",
  },
];

export const ROUTES = [...PUBLIC_ROUTES, ...APP_ROUTES];

/**
 * Item sidebar diturunkan dari metadata route, bukan daftar terpisah.
 * @param {string | null | undefined} role
 * @returns {Array<{ key: string, label: string, href: string }>}
 */
export function getNavItemsByRole(role) {
  if (!role || typeof role !== "string") return [];

  return APP_ROUTES.filter((route) => route.role === role).map((route) => ({
    key: route.navKey,
    label: route.label,
    href: route.path,
  }));
}

/**
 * @param {string | null | undefined} role
 * @returns {string}
 */
export function getHomePathForRole(role) {
  if (role === "owner") return "/owner";
  if (role === "caretaker") return "/caretaker";
  if (role === "guardian") return "/guardian";
  if (role === "tenant") return "/tenant";
  return "/login";
}

/**
 * @param {string} path
 */
export function getRouteMeta(path) {
  return [...ROUTES, ...PUBLIC_ROUTES].find((route) => route.path === path) || null;
}
