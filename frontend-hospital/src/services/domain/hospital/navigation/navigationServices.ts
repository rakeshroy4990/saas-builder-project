import type { ServiceDefinition } from '../../../../core/types/ServiceDefinition';
import { useAppStore } from '../../../../store/useAppStore';
import { usePopupStore } from '../../../../store/usePopupStore';
import { pinia } from '../../../../store/pinia';
import { router } from '../../../../router/index';
import { ok } from '../shared/response';
import { ensureMedicalDepartmentOptionsLoaded } from '../shared/medicalDepartments';
import { consumeDeferredPostLoginAction } from '../auth/postLoginAction';
import { takePendingHttpReplay } from '../auth/postLoginHttpReplay';
import { maybeOpenLocaleOnboardingIfNeeded } from '../auth/localePreferenceGate';
import { ServiceRegistry } from '../../../../core/registry/ServiceRegistry';
import { runDashboardInitIfPresent } from './runDashboardInitIfPresent';
import { apiClient } from '../../../http/apiClient';

/** Phone site menu stays closed until the menu button opens it, and closes again on navigation. */
function resolveHeaderMenuOpenState(_responsive: Record<string, unknown>): boolean {
  return false;
}

/** Stop working-slots spinner/state from leaking into other dashboard tabs. */
function clearDoctorScheduleLoadingUnlessWorkingSlots(activeItem: string): void {
  if (String(activeItem ?? '').trim().toLowerCase() === 'working-slots') {
    return;
  }
  const appStore = useAppStore(pinia);
  const ui = (appStore.getData('hospital', 'DoctorScheduleUi') ?? {}) as Record<string, unknown>;
  if (ui.loading === true) {
    appStore.setProperty('hospital', 'DoctorScheduleUi', 'loading', false);
  }
}

function applyDashboardNav(activeItem: string, request: { data?: Record<string, unknown> }): void {
  clearDoctorScheduleLoadingUnlessWorkingSlots(activeItem);
  const patch: Record<string, unknown> = { activeItem };
  if (request.data?.preserveOnInit === true) {
    patch.preserveOnInit = true;
  }
  useAppStore(pinia).setData('hospital', 'DashboardNav', patch);
}

function isCurrentHomeRoute(): boolean {
  const path = String(router.currentRoute.value?.path ?? window.location.pathname ?? '').trim();
  return path === '/home' || path === '/';
}

async function fallbackPostLoginNavigation(hadReplay: boolean): Promise<{ resumed: boolean }> {
  if (hadReplay) {
    maybeOpenLocaleOnboardingIfNeeded();
    await runDashboardInitIfPresent();
    return { resumed: true };
  }

  if (isCurrentHomeRoute()) {
    maybeOpenLocaleOnboardingIfNeeded();
    return { resumed: true };
  }

  window.location.reload();
  return { resumed: false };
}

export const navigationHospitalServices: ServiceDefinition[] = [
  {
    packageName: 'hospital',
    serviceId: 'open-login-popup',
    execute: async (request) => {
      const preferredIdentity = String(request.data.identity ?? '').trim();
      useAppStore(pinia).setProperty('hospital', 'AuthForm', 'identity', preferredIdentity);
      useAppStore(pinia).setProperty('hospital', 'AuthForm', 'password', '');
      useAppStore(pinia).setProperty('hospital', 'AuthForm', 'emailError', '');
      useAppStore(pinia).setProperty('hospital', 'AuthForm', 'authError', '');
      useAppStore(pinia).setProperty('hospital', 'AuthForm', 'loginInfoMessage', '');
      usePopupStore(pinia).open({ packageName: 'hospital', pageId: 'login-popup', title: 'login' });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'open-login-popup-after-register',
    execute: async (request) => {
      const preferredIdentity = String(request.data.identity ?? '').trim();
      useAppStore(pinia).setProperty('hospital', 'AuthForm', 'identity', preferredIdentity);
      useAppStore(pinia).setProperty('hospital', 'AuthForm', 'password', '');
      useAppStore(pinia).setProperty('hospital', 'AuthForm', 'emailError', '');
      useAppStore(pinia).setProperty('hospital', 'AuthForm', 'authError', '');
      useAppStore(pinia).setProperty(
        'hospital',
        'AuthForm',
        'loginInfoMessage',
        'You have successfully registered. Please login to continue.'
      );
      usePopupStore(pinia).open({ packageName: 'hospital', pageId: 'login-popup', title: 'login' });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-home-header-active',
    execute: async () => {
      useAppStore(pinia).setData('hospital', 'HeaderUiState', { activeMenu: 'HOME', profileMenuOpen: false });
      const responsive = (useAppStore(pinia).getData('hospital', 'ResponsiveUiState') ?? {}) as Record<
        string,
        unknown
      >;
      useAppStore(pinia).setData('hospital', 'ResponsiveUiState', {
        ...responsive,
        headerMenuOpen: resolveHeaderMenuOpenState(responsive)
      });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-profile-header-active',
    execute: async () => {
      useAppStore(pinia).setData('hospital', 'HeaderUiState', { activeMenu: 'PROFILE', profileMenuOpen: false });
      const responsive = (useAppStore(pinia).getData('hospital', 'ResponsiveUiState') ?? {}) as Record<
        string,
        unknown
      >;
      useAppStore(pinia).setData('hospital', 'ResponsiveUiState', {
        ...responsive,
        headerMenuOpen: resolveHeaderMenuOpenState(responsive)
      });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-header-active',
    execute: async () => {
      useAppStore(pinia).setData('hospital', 'HeaderUiState', { activeMenu: 'DASHBOARD', profileMenuOpen: false });
      const responsive = (useAppStore(pinia).getData('hospital', 'ResponsiveUiState') ?? {}) as Record<
        string,
        unknown
      >;
      useAppStore(pinia).setData('hospital', 'ResponsiveUiState', {
        ...responsive,
        headerMenuOpen: resolveHeaderMenuOpenState(responsive)
      });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-blog-header-active',
    execute: async () => {
      useAppStore(pinia).setData('hospital', 'HeaderUiState', { activeMenu: 'BLOG', profileMenuOpen: false });
      const responsive = (useAppStore(pinia).getData('hospital', 'ResponsiveUiState') ?? {}) as Record<
        string,
        unknown
      >;
      useAppStore(pinia).setData('hospital', 'ResponsiveUiState', {
        ...responsive,
        headerMenuOpen: resolveHeaderMenuOpenState(responsive)
      });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-prescription-header-active',
    execute: async () => {
      useAppStore(pinia).setData('hospital', 'HeaderUiState', { activeMenu: 'PRESCRIPTION', profileMenuOpen: false });
      const responsive = (useAppStore(pinia).getData('hospital', 'ResponsiveUiState') ?? {}) as Record<
        string,
        unknown
      >;
      useAppStore(pinia).setData('hospital', 'ResponsiveUiState', {
        ...responsive,
        headerMenuOpen: resolveHeaderMenuOpenState(responsive)
      });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-education-header-active',
    execute: async () => {
      useAppStore(pinia).setData('hospital', 'HeaderUiState', { activeMenu: 'EDUCATION', profileMenuOpen: false });
      const responsive = (useAppStore(pinia).getData('hospital', 'ResponsiveUiState') ?? {}) as Record<
        string,
        unknown
      >;
      useAppStore(pinia).setData('hospital', 'ResponsiveUiState', {
        ...responsive,
        headerMenuOpen: resolveHeaderMenuOpenState(responsive)
      });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-header-active-menu',
    execute: async (request) => {
      const menu = String(request.data.menu ?? '').trim().toUpperCase() || 'HOME';
      useAppStore(pinia).setData('hospital', 'HeaderUiState', { activeMenu: menu, profileMenuOpen: false });
      const responsive = (useAppStore(pinia).getData('hospital', 'ResponsiveUiState') ?? {}) as Record<
        string,
        unknown
      >;
      useAppStore(pinia).setData('hospital', 'ResponsiveUiState', {
        ...responsive,
        headerMenuOpen: resolveHeaderMenuOpenState(responsive)
      });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'toggle-profile-header-menu',
    execute: async () => {
      const appStore = useAppStore(pinia);
      const header = (appStore.getData('hospital', 'HeaderUiState') ?? {}) as Record<string, unknown>;
      const next = !Boolean(header.profileMenuOpen);
      appStore.setData('hospital', 'HeaderUiState', { ...header, profileMenuOpen: next });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'close-profile-header-menu',
    execute: async () => {
      const appStore = useAppStore(pinia);
      const header = (appStore.getData('hospital', 'HeaderUiState') ?? {}) as Record<string, unknown>;
      appStore.setData('hospital', 'HeaderUiState', { ...header, profileMenuOpen: false });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'toggle-header-menu',
    execute: async () => {
      const appStore = useAppStore(pinia);
      const responsive = (appStore.getData('hospital', 'ResponsiveUiState') ?? {}) as Record<string, unknown>;
      const currentOpen = responsive.headerMenuOpen === true;
      const next = !currentOpen;
      appStore.setData('hospital', 'ResponsiveUiState', { ...responsive, headerMenuOpen: next });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'toggle-dashboard-filters',
    execute: async () => {
      const appStore = useAppStore(pinia);
      const responsive = (appStore.getData('hospital', 'ResponsiveUiState') ?? {}) as Record<string, unknown>;
      const next = !Boolean(responsive.dashboardFiltersOpen);
      appStore.setData('hospital', 'ResponsiveUiState', { ...responsive, dashboardFiltersOpen: next });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'open-reset-password-popup',
    execute: async () => {
      usePopupStore(pinia).open({
        packageName: 'hospital',
        pageId: 'reset-password-popup',
        title: 'reset-password',
        initKey: String(Date.now())
      });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'open-hospital-terms-new-tab',
    execute: async () => {
      const href = router.resolve({ path: '/terms' }).href;
      const url = new URL(href, window.location.origin).href;
      window.open(url, '_blank', 'noopener,noreferrer');
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'open-register-popup',
    execute: async () => {
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'firstName', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'lastName', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'emailId', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'password', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'address', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'gender', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'mobileNumber', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'role', 'PATIENT');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'department', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'qualifications', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'smcName', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'smcRegistrationNumber', '');
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'acceptTerms', false);
      useAppStore(pinia).setProperty(
        'hospital',
        'RegisterForm',
        'registerSuccessMessage',
        'Registration successful. You can now log in.'
      );
      useAppStore(pinia).setProperty('hospital', 'RegisterForm', 'registerError', '');
      await ensureMedicalDepartmentOptionsLoaded({ force: true });
      usePopupStore(pinia).open({ packageName: 'hospital', pageId: 'register-popup', title: 'register' });
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-nav-appointments',
    execute: async (request) => {
      applyDashboardNav('appointments', request);
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-nav-working-slots',
    execute: async (request) => {
      applyDashboardNav('working-slots', request);
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-nav-admin',
    execute: async (request) => {
      applyDashboardNav('admin', request);
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-nav-analytics',
    execute: async (request) => {
      applyDashboardNav('analytics', request);
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-nav-devices',
    execute: async (request) => {
      applyDashboardNav('devices', request);
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-nav-growth',
    execute: async (request) => {
      applyDashboardNav('growth', request);
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-nav-triage',
    execute: async (request) => {
      applyDashboardNav('triage', request);
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-nav-validate-prescription',
    execute: async (request) => {
      applyDashboardNav('validate-prescription', request);
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'set-dashboard-nav-recommended-dosage',
    execute: async (request) => {
      applyDashboardNav('recommended-dosage', request);
      return ok();
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'execute-post-login-action',
    execute: async () => {
      const replay = takePendingHttpReplay();
      const hadReplay = !!replay;
      if (replay) {
        try {
          await apiClient.request({
            method: replay.method,
            url: replay.url,
            params: replay.params,
            data: replay.data
          });
        } catch {
          /* apiClient may toast / redirect again */
        }
      }

      const deferredAction = consumeDeferredPostLoginAction();
      if (deferredAction) {
        const deferredService = ServiceRegistry.getInstance().get(
          deferredAction.packageName,
          deferredAction.actionId
        );
        if (!deferredService) {
          return ok(await fallbackPostLoginNavigation(hadReplay));
        }
        try {
          await deferredService.execute({ data: deferredAction.data ?? {} });
        } catch {
          return ok(await fallbackPostLoginNavigation(hadReplay));
        }
        maybeOpenLocaleOnboardingIfNeeded();
        await runDashboardInitIfPresent();
        return ok({ resumed: true });
      }

      if (hadReplay) {
        maybeOpenLocaleOnboardingIfNeeded();
        await runDashboardInitIfPresent();
        return ok({ resumed: true });
      }

      return ok(await fallbackPostLoginNavigation(hadReplay));
    }
  },
  {
    packageName: 'hospital',
    serviceId: 'run-dashboard-init-if-present',
    execute: async () => {
      await runDashboardInitIfPresent();
      return ok();
    }
  }
];
