import type { PageConfig } from '../../core/types/PageConfig';
import { hospitalBookAppointmentPage, hospitalBookAppointmentPopupPage } from './bookAppointmentPage';
import { hospitalEprescriptionPopupPage } from './eprescriptionPopupPage';
import { hospitalPrescriptionsPage } from './prescriptionsPage';
import { hospitalPrescriptionUploadSuccessPopupPage } from './prescriptionUploadSuccessPopupPage';
import { hospitalEducationAttachmentSequencePopupPage } from './educationAttachmentSequencePopupPage';
import { hospitalProfilePage } from './profilePage';
import { dashboardDevicesNavButtons, hospitalDashboardDevicesPanel } from './devicesDashboardPanel';
import { dashboardGrowthNavButtons, hospitalDashboardGrowthPanel } from './growthDashboardPanel';
import { dashboardAnalyticsNavButtons, hospitalDashboardAnalyticsPanel } from './analyticsDashboardPanel';
import { dashboardTriageNavButtons, hospitalDashboardTriagePanel } from './triageDashboardPanel';
import {
  dashboardRecommendedDosageNavButtons,
  dashboardValidatePrescriptionNavButtons,
  hospitalDashboardRecommendedDosagePanel,
  hospitalDashboardValidatePrescriptionPanel
} from './prescriptionSafetyDashboardPanel';
import { hospitalTermsPage } from './termsPage';
import { hospitalPrivacyPage } from './privacyPage';
import {
  disabledWhenLoggedInAsDoctor,
  visibleWhenHomeGrowthTracker,
  visibleWhenLoggedInAsDoctor,
  visibleWhenNotLoggedInAsDoctor,
  hospitalPublicChromeTop,
  hospitalSiteFooter
} from './hospitalPublicChrome';
import { buildDoctorsByDepartmentListConfig } from './homeDoctorListConfig';
import { buildLocaleOnboardingButtons } from './localeOnboardingConfig';
import { triageSoftBlockPopupPage } from './triagePopupPage';
import { sectionNavItemActive, sectionNavItemInactive, sectionNavShell } from './sectionNavStyles';
import { hospitalTriagePage } from './triagePage';
import { hospitalAppointmentGrowthPopupPage } from './appointmentGrowthPopupPage';
const todayDateInputValue = new Date().toISOString().split('T')[0] ?? '';

export const hospitalPages: PageConfig[] = [
  {
    packageName: 'hospital',
    pageId: 'home',
    title: 'Agastya Healthcare Hospital',
    titleKey: 'page.home.title',
    initializeActions: [
      { actionId: 'set-home-header-active' },
      { actionId: 'load-home-content' },
      { actionId: 'resolve-hero-youtube-video' },
      { actionId: 'load-doctors' }
    ],
    container: {
      layoutTemplate: 'hosp.page.root',
      children: [
        ...hospitalPublicChromeTop,
        {
          id: 'hospital-home-main',
          type: 'container',
          config: {
            styles: { utilityClasses: 'w-full flex-1 min-h-0 flex flex-col gap-6 sm:gap-8' },
            children: [
        {
          id: 'hospital-home-hero-section',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.hero.section',
            styles: { styleTemplate: 'hosp.hero.card' },
            children: [
              {
                id: 'hospital-home-hero-copy',
                type: 'container',
                config: {
                  layoutTemplate: 'hosp.hero.copy',
                  children: [
                    {
                      id: 'hospital-home-hero-title',
                      type: 'text',
                      config: {
                        mapping: { packageName: 'hospital', key: 'HomeContent', path: 'hero', property: 'title' },
                        styles: { styleTemplate: 'hosp.hero.title' }
                      }
                    },
                    {
                      id: 'hospital-home-hero-subtitle',
                      type: 'text',
                      config: {
                        mapping: {
                          packageName: 'hospital',
                          key: 'HomeContent',
                          path: 'hero',
                          property: 'subtitle'
                        },
                        styles: { styleTemplate: 'hosp.hero.subtitle' }
                      }
                    },
                    {
                      id: 'hospital-home-hero-actions',
                      type: 'container',
                      config: {
                        layoutTemplate: 'hosp.form.actions',
                        children: [
                          {
                            id: 'hospital-home-hero-primary-cta-public',
                            type: 'button',
                            condition: visibleWhenNotLoggedInAsDoctor,
                            config: {
                              mapping: {
                                packageName: 'hospital',
                                key: 'HomeContent',
                                path: 'hero',
                                property: 'ctaPrimary'
                              },
                              styles: { styleTemplate: 'hosp.button.primary' },
                              click: { actionId: 'open-appointment-popup' }
                            }
                          },
                          {
                            id: 'hospital-home-hero-growth-cta',
                            type: 'button',
                            condition: visibleWhenHomeGrowthTracker,
                            config: {
                              i18nKey: 'home.hero.ctaGrowthTracker',
                              styles: { styleTemplate: 'hosp.button.secondary' },
                              click: { actionId: 'open-growth-page' }
                            }
                          },
                          {
                            id: 'hospital-home-hero-primary-cta-doctor',
                            type: 'button',
                            condition: visibleWhenLoggedInAsDoctor,
                            config: {
                              mapping: {
                                packageName: 'hospital',
                                key: 'HomeContent',
                                path: 'hero',
                                property: 'ctaDoctor'
                              },
                              styles: { styleTemplate: 'hosp.button.primary' },
                              click: {
                                actionId: 'set-education-header-active',
                                onSuccess: {
                                  actionType: 'navigate',
                                  navigate: { packageName: 'hospital', pageId: 'doctor-education' }
                                }
                              }
                            }
                          },
                          {
                            id: 'hospital-home-hero-audio-cta-doctor',
                            type: 'button',
                            condition: visibleWhenLoggedInAsDoctor,
                            config: {
                              i18nKey: 'home.hero.ctaAiConversation',
                              styles: { styleTemplate: 'hosp.button.secondary' },
                              click: {
                                actionType: 'navigate',
                                navigate: { packageName: 'hospital', pageId: 'ai-conversation' }
                              }
                            }
                          },
                        ]
                      }
                    },
                    {
                      id: 'hospital-home-hero-stats-list',
                      type: 'list',
                      config: {
                        listStyleTemplate: 'hosp.stats.row',
                        mapping: { packageName: 'hospital', key: 'HomeContent', property: 'stats' },
                        itemTemplate: {
                          layoutTemplate: 'hosp.stat.card',
                          styles: { styleTemplate: 'hosp.stat.card' },
                          children: [
                            {
                              id: 'hospital-home-hero-stat-value',
                              type: 'text',
                              config: { text: '{{value}}', styles: { styleTemplate: 'hosp.stats.value' } }
                            },
                            {
                              id: 'hospital-home-hero-stat-label',
                              type: 'text',
                              config: { text: '{{label}}', styles: { styleTemplate: 'hosp.stats.label' } }
                            }
                          ]
                        }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-home-hero-media',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'w-full', 'min-h-0', 'min-w-0'] },
                  children: [
                    {
                      id: 'hospital-home-hero-youtube',
                      type: 'youtube-embed',
                      condition: {
                        expression: "heroVideoId && String(heroVideoId).trim().length > 0",
                        mappings: {
                          heroVideoId: {
                            packageName: 'hospital',
                            key: 'HomeContent',
                            path: 'hero',
                            property: 'videoId'
                          }
                        }
                      },
                      config: {
                        mapping: { packageName: 'hospital', key: 'HomeContent', path: 'hero', property: 'videoId' },
                        aspectModeMapping: {
                          packageName: 'hospital',
                          key: 'HomeContent',
                          path: 'hero',
                          property: 'videoKind'
                        },
                        styles: { styleTemplate: 'hosp.hero.youtube' },
                        titleI18nKey: 'home.hero.featuredVideoTitle'
                      }
                    }
                  ]
                }
              }
            ]
          }
        },
        {
          id: 'hospital-home-doctors-section',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.section.stack',
            styles: { styleTemplate: 'hosp.section.card' },
            children: [
              {
                id: 'hospital-home-doctors-heading',
                type: 'text',
                config: {
                  mapping: {
                    packageName: 'hospital',
                    key: 'HomeContent',
                    path: 'sections',
                    property: 'doctors.heading'
                  },
                  styles: { styleTemplate: 'hosp.section.heading' }
                }
              },
              {
                id: 'hospital-home-doctors-subheading',
                type: 'text',
                config: {
                  mapping: {
                    packageName: 'hospital',
                    key: 'HomeContent',
                    path: 'sections',
                    property: 'doctors.subheading'
                  },
                  styles: { styleTemplate: 'hosp.section.subheading' }
                }
              },
              buildDoctorsByDepartmentListConfig({
                listId: 'hospital-home-doctors-list',
                idPrefix: 'hospital-home'
              })
            ]
          }
        },
        {
          id: 'hospital-home-services-section',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.section.stack',
            styles: { styleTemplate: 'hosp.section.card' },
            children: [
              {
                id: 'hospital-home-services-heading',
                type: 'text',
                config: {
                  mapping: {
                    packageName: 'hospital',
                    key: 'HomeContent',
                    path: 'sections',
                    property: 'services.heading'
                  },
                  styles: { styleTemplate: 'hosp.section.heading' }
                }
              },
              {
                id: 'hospital-home-services-subheading',
                type: 'text',
                config: {
                  mapping: {
                    packageName: 'hospital',
                    key: 'HomeContent',
                    path: 'sections',
                    property: 'services.subheading'
                  },
                  styles: { styleTemplate: 'hosp.section.subheading' }
                }
              },
              {
                id: 'hospital-home-services-list',
                type: 'list',
                config: {
                  listStyleTemplate: 'hosp.services.grid',
                  mapping: { packageName: 'hospital', key: 'HomeContent', property: 'services' },
                  itemTemplate: {
                    layoutTemplate: 'hosp.service.card',
                    styles: { styleTemplate: 'hosp.service.card' },
                    children: [
                        {
                          id: 'hospital-home-service-image',
                          type: 'image',
                          config: { src: '{{image}}', styles: { styleTemplate: 'hosp.service.image' } }
                        },
                      {
                        id: 'hospital-home-service-icon',
                        type: 'text',
                        config: { text: '{{icon}}', styles: { styleTemplate: 'hosp.service.icon' } }
                      },
                      {
                        id: 'hospital-home-service-name',
                        type: 'text',
                        config: { text: '{{name}}', styles: { styleTemplate: 'hosp.service.title' } }
                      },
                      {
                        id: 'hospital-home-service-description',
                        type: 'text',
                        config: {
                          text: '{{description}}',
                          styles: { styleTemplate: 'hosp.service.description' }
                        }
                      }
                    ]
                  }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-home-highlights-section',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.section.stack',
            styles: { styleTemplate: 'hosp.section.card' },
            children: [
              {
                id: 'hospital-home-highlights-heading',
                type: 'text',
                config: {
                  mapping: {
                    packageName: 'hospital',
                    key: 'HomeContent',
                    path: 'sections',
                    property: 'highlights.heading'
                  },
                  styles: { styleTemplate: 'hosp.section.heading' }
                }
              },
              {
                id: 'hospital-home-highlights-list',
                type: 'list',
                config: {
                  listStyleTemplate: 'hosp.highlights.grid',
                  mapping: { packageName: 'hospital', key: 'HomeContent', property: 'highlights' },
                  itemTemplate: {
                    layoutTemplate: 'hosp.highlight.card',
                    styles: { styleTemplate: 'hosp.highlight.card' },
                    children: [
                      {
                        id: 'hospital-home-highlight-title',
                        type: 'text',
                        config: { text: '{{title}}', styles: { styleTemplate: 'hosp.highlight.title' } }
                      },
                      {
                        id: 'hospital-home-highlight-detail',
                        type: 'text',
                        config: { text: '{{detail}}', styles: { styleTemplate: 'hosp.highlight.detail' } }
                      }
                    ]
                  }
                }
              }
            ]
          }
        },
        // {
        //   id: 'hospital-home-booking-form-section',
        //   type: 'container',
        //   config: {
        //     layoutTemplate: 'hosp.section.stack',
        //     styles: { styleTemplate: 'hosp.section.card' },
        //     children: [
        //       {
        //         id: 'hospital-book-appointment-page-heading',
        //         type: 'text',
        //         config: { text: 'Schedule a Consultation', styles: { styleTemplate: 'hosp.section.heading' } }
        //       },
        //       {
        //         id: 'hospital-home-booking-form-grid',
        //         type: 'container',
        //         config: {
        //           layoutTemplate: 'hosp.form.grid',
        //           children: [
        //             {
        //               id: 'hospital-book-appointment-doctor-select',
        //               type: 'dropdown',
        //               config: {
        //                 label: 'Select Doctor',
        //                 mapping: { packageName: 'hospital', key: 'Doctors', property: 'list' },
        //                 styles: { styleTemplate: 'hosp.form.input' }
        //               }
        //             },
        //             {
        //               id: 'hospital-book-appointment-preferred-date',
        //               type: 'input',
        //               config: {
        //                 label: 'Preferred Date',
        //                 inputType: 'date',
        //                 styles: { styleTemplate: 'hosp.form.input' }
        //               }
        //             }
        //           ]
        //         }
        //       },
        //       {
        //         id: 'hospital-book-appointment-submit',
        //         type: 'button',
        //         disabledCondition: disabledWhenLoggedInAsDoctor,
        //         config: {
        //           text: 'Book Appointment',
        //           styles: { styleTemplate: 'hosp.button.primary' },
        //           click: { actionId: 'open-appointment-popup' }
        //         }
        //       }
        //     ]
        //   }
        // },
        {
          id: 'hospital-home-contact-section',
          type: 'container',
          domId: 'hospital-home-contact-section',
          config: {
            layoutTemplate: 'hosp.section.stack',
            styles: { styleTemplate: 'hosp.section.card' },
            children: [
              {
                id: 'hospital-home-contact-heading',
                type: 'text',
                config: {
                  mapping: {
                    packageName: 'hospital',
                    key: 'HomeContent',
                    path: 'sections',
                    property: 'contact.heading'
                  },
                  styles: { styleTemplate: 'hosp.section.heading' }
                }
              },
              {
                id: 'hospital-home-contact-phone',
                type: 'text',
                config: {
                  mapping: { packageName: 'hospital', key: 'HomeContent', path: 'contact', property: 'phone' },
                  styles: { styleTemplate: 'hosp.contact.block' }
                }
              },
              {
                id: 'hospital-home-contact-whatsapp',
                type: 'text',
                config: {
                  mapping: { packageName: 'hospital', key: 'HomeContent', path: 'contact', property: 'whatsapp' },
                  styles: { styleTemplate: 'hosp.contact.block' }
                }
              },
              {
                id: 'hospital-home-contact-email',
                type: 'text',
                config: {
                  mapping: { packageName: 'hospital', key: 'HomeContent', path: 'contact', property: 'email' },
                  styles: { styleTemplate: 'hosp.contact.block' }
                }
              }
            ]
          }
        }
            ]
          }
        },
        hospitalSiteFooter('hospital-home-footer', '', {
          taglineI18nKey: 'footer.tagline.home'
        })
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'dashboard',
    title: 'Dashboard',
    titleKey: 'page.dashboard.title',
    initializeActions: [
      { actionId: 'set-dashboard-header-active' },
      { actionId: 'load-home-content' },
      { actionId: 'init-dashboard' }
    ],
    container: {
      layoutTemplate: 'hosp.page.root',
      children: [
        ...hospitalPublicChromeTop,
        {
          id: 'hospital-dashboard-content-shell',
          type: 'container',
          config: {
            layout: { type: 'grid', grid: ['grid', 'min-w-0', 'grid-cols-12', 'gap-4', 'items-start'] },
            styles: { utilityClasses: 'w-full flex-1 min-h-0' },
            children: [
              {
                id: 'hospital-dashboard-left-menu',
                type: 'container',
                config: {
                  styles: {
                    utilityClasses:
                      sectionNavShell
                  },
                  children: [
                    {
                      id: 'hospital-dashboard-menu-appointments-active',
                      type: 'button',
                      condition: {
                        expression: "String(activeItem ?? '') === 'appointments'",
                        mappings: {
                          activeItem: { packageName: 'hospital', key: 'DashboardNav', property: 'activeItem' }
                        }
                      },
                      config: {
                        i18nKey: 'dashboard.nav.appointments',
                        styles: {
                          utilityClasses:
                            sectionNavItemActive
                        },
                        click: {
                          actionId: 'require-hospital-dashboard-session',
                          data: { tab: 'appointments' },
                          onSuccess: {
                            actionId: 'set-dashboard-nav-appointments',
                            onSuccess: {
                              actionId: 'set-dashboard-header-active'
                            }
                          }
                        }
                      }
                    },
                    {
                      id: 'hospital-dashboard-menu-appointments-inactive',
                      type: 'button',
                      condition: {
                        expression: "String(activeItem ?? '') !== 'appointments'",
                        mappings: {
                          activeItem: { packageName: 'hospital', key: 'DashboardNav', property: 'activeItem' }
                        }
                      },
                      config: {
                        i18nKey: 'dashboard.nav.appointments',
                        styles: {
                          utilityClasses:
                            sectionNavItemInactive
                        },
                        click: {
                          actionId: 'require-hospital-dashboard-session',
                          data: { tab: 'appointments' },
                          onSuccess: {
                            actionId: 'set-dashboard-nav-appointments',
                            onSuccess: {
                              actionId: 'set-dashboard-header-active'
                            }
                          }
                        }
                      }
                    },
                    ...dashboardAnalyticsNavButtons(),
                    {
                      id: 'hospital-dashboard-menu-working-slots-active',
                      type: 'button',
                      condition: {
                        expression:
                          "(String(role ?? '').toUpperCase() === 'ADMIN' || String(role ?? '').toUpperCase() === 'DOCTOR') && String(activeItem ?? '') === 'working-slots'",
                        mappings: {
                          role: { packageName: 'hospital', key: 'AuthSession', property: 'role' },
                          activeItem: { packageName: 'hospital', key: 'DashboardNav', property: 'activeItem' }
                        }
                      },
                      config: {
                        i18nKey: 'dashboard.nav.workingSlots',
                        titleI18nKey: 'dashboard.nav.workingSlots',
                        wrapLabel: true,
                        styles: {
                          utilityClasses:
                            sectionNavItemActive
                        },
                        click: {
                          actionId: 'require-hospital-dashboard-session',
                          data: { tab: 'working-slots' },
                          onSuccess: {
                            actionId: 'set-dashboard-nav-working-slots',
                            onSuccess: {
                              actionId: 'set-dashboard-header-active',
                              onSuccess: {
                                actionId: 'init-doctor-working-slots'
                              }
                            }
                          }
                        }
                      }
                    },
                    {
                      id: 'hospital-dashboard-menu-working-slots-inactive',
                      type: 'button',
                      condition: {
                        expression:
                          "(String(role ?? '').toUpperCase() === 'ADMIN' || String(role ?? '').toUpperCase() === 'DOCTOR') && String(activeItem ?? '') !== 'working-slots'",
                        mappings: {
                          role: { packageName: 'hospital', key: 'AuthSession', property: 'role' },
                          activeItem: { packageName: 'hospital', key: 'DashboardNav', property: 'activeItem' }
                        }
                      },
                      config: {
                        i18nKey: 'dashboard.nav.workingSlots',
                        titleI18nKey: 'dashboard.nav.workingSlots',
                        wrapLabel: true,
                        styles: {
                          utilityClasses:
                            sectionNavItemInactive
                        },
                        click: {
                          actionId: 'require-hospital-dashboard-session',
                          data: { tab: 'working-slots' },
                          onSuccess: {
                            actionId: 'set-dashboard-nav-working-slots',
                            onSuccess: {
                              actionId: 'set-dashboard-header-active',
                              onSuccess: {
                                actionId: 'init-doctor-working-slots'
                              }
                            }
                          }
                        }
                      }
                    },
                    {
                      id: 'hospital-dashboard-menu-admin-active',
                      type: 'button',
                      condition: {
                        expression:
                          "String(role ?? '').toUpperCase() === 'ADMIN' && String(activeItem ?? '') === 'admin'",
                        mappings: {
                          role: { packageName: 'hospital', key: 'AuthSession', property: 'role' },
                          activeItem: { packageName: 'hospital', key: 'DashboardNav', property: 'activeItem' }
                        }
                      },
                      config: {
                        i18nKey: 'dashboard.nav.administration',
                        styles: {
                          utilityClasses:
                            sectionNavItemActive
                        },
                        click: {
                          actionId: 'require-hospital-dashboard-session',
                          data: { tab: 'admin' },
                          onSuccess: {
                            actionId: 'set-dashboard-nav-admin',
                            onSuccess: {
                              actionId: 'init-admin-dashboard',
                              onSuccess: { actionId: 'set-dashboard-header-active' }
                            }
                          }
                        }
                      }
                    },
                    {
                      id: 'hospital-dashboard-menu-admin-inactive',
                      type: 'button',
                      condition: {
                        expression:
                          "String(role ?? '').toUpperCase() === 'ADMIN' && String(activeItem ?? '') !== 'admin'",
                        mappings: {
                          role: { packageName: 'hospital', key: 'AuthSession', property: 'role' },
                          activeItem: { packageName: 'hospital', key: 'DashboardNav', property: 'activeItem' }
                        }
                      },
                      config: {
                        i18nKey: 'dashboard.nav.administration',
                        styles: {
                          utilityClasses:
                            sectionNavItemInactive
                        },
                        click: {
                          actionId: 'require-hospital-dashboard-session',
                          data: { tab: 'admin' },
                          onSuccess: {
                            actionId: 'set-dashboard-nav-admin',
                            onSuccess: {
                              actionId: 'init-admin-dashboard',
                              onSuccess: { actionId: 'set-dashboard-header-active' }
                            }
                          }
                        }
                      }
                    },
                    ...dashboardTriageNavButtons(),
                    ...dashboardGrowthNavButtons(),
                    ...dashboardDevicesNavButtons(),
                    ...dashboardValidatePrescriptionNavButtons(),
                    ...dashboardRecommendedDosageNavButtons()
                  ]
                }
              },
              {
                id: 'hospital-dashboard-main',
                type: 'container',
                config: {
                  styles: { utilityClasses: 'col-span-12 min-w-0 lg:col-span-10 rounded-2xl border border-line bg-surface p-4 sm:p-6 shadow-tile space-y-4' },
                  children: [
                    {
                      id: 'hospital-dashboard-panel-appointments',
                      type: 'container',
                      condition: {
                        expression: "String(activeItem ?? '') === 'appointments'",
                        mappings: {
                          activeItem: { packageName: 'hospital', key: 'DashboardNav', property: 'activeItem' }
                        }
                      },
                      config: {
                        styles: { utilityClasses: 'space-y-4' },
                        children: [
                    {
                      id: 'hospital-dashboard-main-title-row',
                      type: 'container',
                      config: {
                        layout: { type: 'flex', flex: ['flex', 'items-center', 'justify-between', 'gap-3', 'flex-wrap'] },
                        children: [
                          {
                            id: 'hospital-dashboard-main-title',
                            type: 'text',
                            config: {
                              i18nKey: 'dashboard.appointments.title',
                              styles: { styleTemplate: 'hosp.section.heading' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-main-total',
                            type: 'text',
                            config: {
                              mapping: { packageName: 'hospital', key: 'DashboardAppointments', property: 'totalLabel' },
                              styles: { utilityClasses: 'text-sm font-semibold text-ink-600' }
                            }
                          }
                        ]
                      }
                    },
                    {
                      id: 'hospital-dashboard-filter-toggle-mobile',
                      type: 'button',
                      config: {
                        i18nKey: 'dashboard.filters.heading',
                        titleI18nKey: 'dashboard.filters.toggleTitle',
                        styles: {
                          utilityClasses:
                            'inline-flex lg:hidden w-fit rounded-full border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink-700'
                        },
                        click: { actionId: 'toggle-dashboard-filters' }
                      }
                    },
                    {
                      id: 'hospital-dashboard-filter-grid-mobile',
                      type: 'container',
                      condition: {
                        expression: 'dashboardFiltersOpen',
                        mappings: {
                          dashboardFiltersOpen: {
                            packageName: 'hospital',
                            key: 'ResponsiveUiState',
                            property: 'dashboardFiltersOpen'
                          }
                        }
                      },
                      config: {
                        styles: { utilityClasses: 'grid grid-cols-1 gap-3 lg:hidden' },
                        children: [
                          {
                            id: 'hospital-dashboard-filter-status-mobile',
                            type: 'dropdown',
                            config: {
                              labelI18nKey: 'dashboard.filters.status',
                              mapping: { packageName: 'hospital', key: 'DashboardFilters', property: 'statusOptions' },
                              styles: { styleTemplate: 'hosp.form.input' },
                              change: { actionId: 'set-dashboard-filter-status' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-filter-date-mobile',
                            type: 'input',
                            config: {
                              labelI18nKey: 'dashboard.filters.date',
                              inputType: 'date',
                              styles: { styleTemplate: 'hosp.form.input' },
                              change: { actionId: 'set-dashboard-filter-date' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-filter-doctor-mobile',
                            type: 'dropdown',
                            config: {
                              labelI18nKey: 'dashboard.filters.doctor',
                              mapping: { packageName: 'hospital', key: 'DashboardFilters', property: 'doctorOptions' },
                              styles: { styleTemplate: 'hosp.form.input' },
                              change: { actionId: 'set-dashboard-filter-doctor' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-filter-department-mobile',
                            type: 'dropdown',
                            config: {
                              labelI18nKey: 'dashboard.filters.department',
                              mapping: { packageName: 'hospital', key: 'DashboardFilters', property: 'departmentOptions' },
                              styles: { styleTemplate: 'hosp.form.input' },
                              change: { actionId: 'set-dashboard-filter-department' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-filter-actions-mobile',
                            type: 'container',
                            config: {
                              layout: { type: 'flex', flex: ['flex', 'justify-end', 'items-end'] },
                              children: [
                                {
                                  id: 'hospital-dashboard-filter-clear-mobile',
                                  type: 'button',
                                  config: {
                                    text: '↺',
                                    titleI18nKey: 'dashboard.filters.clearTitle',
                                    styles: {
                                      utilityClasses:
                                        'inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-200 bg-surface text-xl font-semibold text-brand-700 hover:bg-brand-50'
                                    },
                                    click: { actionId: 'clear-dashboard-filters' }
                                  }
                                }
                              ]
                            }
                          }
                        ]
                      }
                    },
                    {
                      id: 'hospital-dashboard-filter-grid',
                      type: 'container',
                      config: {
                        styles: {
                          utilityClasses: 'hidden lg:grid lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] items-end gap-3'
                        },
                        children: [
                          {
                            id: 'hospital-dashboard-filter-status',
                            type: 'dropdown',
                            config: {
                              labelI18nKey: 'dashboard.filters.status',
                              mapping: { packageName: 'hospital', key: 'DashboardFilters', property: 'statusOptions' },
                              styles: { styleTemplate: 'hosp.form.input' },
                              change: { actionId: 'set-dashboard-filter-status' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-filter-date',
                            type: 'input',
                            config: {
                              labelI18nKey: 'dashboard.filters.date',
                              inputType: 'date',
                              styles: { styleTemplate: 'hosp.form.input' },
                              change: { actionId: 'set-dashboard-filter-date' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-filter-doctor',
                            type: 'dropdown',
                            config: {
                              labelI18nKey: 'dashboard.filters.doctor',
                              mapping: { packageName: 'hospital', key: 'DashboardFilters', property: 'doctorOptions' },
                              styles: { styleTemplate: 'hosp.form.input' },
                              change: { actionId: 'set-dashboard-filter-doctor' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-filter-department',
                            type: 'dropdown',
                            config: {
                              labelI18nKey: 'dashboard.filters.department',
                              mapping: { packageName: 'hospital', key: 'DashboardFilters', property: 'departmentOptions' },
                              styles: { styleTemplate: 'hosp.form.input' },
                              change: { actionId: 'set-dashboard-filter-department' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-filter-actions',
                            type: 'container',
                            config: {
                              layout: { type: 'flex', flex: ['flex', 'items-end', 'justify-end'] },
                              children: [
                                {
                                  id: 'hospital-dashboard-filter-clear',
                                  type: 'button',
                                  config: {
                                    text: '↺',
                                    titleI18nKey: 'dashboard.filters.clearTitle',
                                    styles: {
                                      utilityClasses:
                                        'inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-200 bg-surface text-xl font-semibold text-brand-700 hover:bg-brand-50'
                                    },
                                    click: { actionId: 'clear-dashboard-filters' }
                                  }
                                }
                              ]
                            }
                          }
                        ]
                      }
                    },
                    {
                      id: 'hospital-dashboard-appointments-loading',
                      type: 'text',
                      condition: {
                        expression: 'loading',
                        mappings: {
                          loading: { packageName: 'hospital', key: 'DashboardAppointments', property: 'loading' }
                        }
                      },
                      config: {
                        i18nKey: 'dashboard.appointments.loading',
                        styles: { utilityClasses: 'text-sm font-medium text-ink-600' }
                      }
                    },
                    {
                      id: 'hospital-dashboard-appointments-error',
                      type: 'text',
                      condition: {
                        expression: 'error && String(error).trim().length > 0',
                        mappings: {
                          error: { packageName: 'hospital', key: 'DashboardAppointments', property: 'error' }
                        }
                      },
                      config: {
                        mapping: { packageName: 'hospital', key: 'DashboardAppointments', property: 'error' },
                        styles: { styleTemplate: 'hosp.form.errorText' }
                      }
                    },
                    {
                      id: 'hospital-dashboard-appointments-empty',
                      type: 'text',
                      condition: {
                        expression: '!loading && (!list || list.length === 0)',
                        mappings: {
                          loading: { packageName: 'hospital', key: 'DashboardAppointments', property: 'loading' },
                          list: { packageName: 'hospital', key: 'DashboardAppointments', property: 'list' }
                        }
                      },
                      config: {
                        i18nKey: 'dashboard.appointments.empty',
                        styles: { utilityClasses: 'block w-full text-sm leading-relaxed text-ink-500' }
                      }
                    },
                    {
                      id: 'hospital-dashboard-appointments-list',
                      type: 'list',
                      condition: {
                        expression: '!loading && list && list.length > 0',
                        mappings: {
                          loading: { packageName: 'hospital', key: 'DashboardAppointments', property: 'loading' },
                          list: { packageName: 'hospital', key: 'DashboardAppointments', property: 'list' }
                        }
                      },
                      config: {
                        listStyleTemplate: 'hosp.section.stack',
                        mapping: { packageName: 'hospital', key: 'DashboardAppointments', property: 'list' },
                        itemTemplate: {
                          layout: {
                            type: 'flex',
                            flex: ['flex', 'flex-col', 'items-stretch', 'gap-3', 'sm:flex-row', 'sm:items-start', 'sm:justify-between']
                          },
                          styles: { utilityClasses: 'mb-3 rounded-2xl border border-line bg-ink-50 p-3' },
                          children: [
                            {
                              id: 'hospital-dashboard-appointment-main',
                              type: 'container',
                              config: {
                                layout: {
                                  type: 'flex',
                                  flex: ['flex', 'min-w-0', 'flex-1', 'flex-col', 'gap-1', 'pr-1']
                                },
                                children: [
                                  {
                                    id: 'hospital-dashboard-appointment-line-1',
                                    type: 'text',
                                    config: {
                                      text: '{{rowLine1}}',
                                      styles: { utilityClasses: 'text-sm font-semibold text-ink-800' }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-line-2',
                                    type: 'text',
                                    config: {
                                      text: '{{rowLine2}}',
                                      styles: { utilityClasses: 'text-xs text-ink-600' }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-additional-notes',
                                    type: 'text',
                                    condition: {
                                      expression: 'String(additionalNotes ?? "").trim().length > 0'
                                    },
                                    config: {
                                      text: '{{additionalNotesLine}}',
                                      styles: { utilityClasses: 'text-xs text-ink-600' }
                                    }
                                  }
                                ]
                              }
                            },
                            {
                              id: 'hospital-dashboard-appointment-actions',
                              type: 'container',
                              config: {
                                layout: {
                                  type: 'flex',
                                  flex: ['flex', 'shrink-0', 'flex-row', 'items-center', 'justify-end', 'gap-2', 'flex-wrap']
                                },
                                children: [
                                  {
                                    id: 'hospital-dashboard-appointment-complete',
                                    type: 'button',
                                    condition: {
                                      expression: 'canMarkVisitComplete === "Y"'
                                    },
                                    config: {
                                      text: '✓',
                                      titleI18nKey: 'dashboard.appointments.markVisitComplete',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-trust-500 px-2 py-1 text-xs leading-none text-trust-800 hover:bg-trust-50'
                                      },
                                      click: {
                                        actionId: 'complete-dashboard-visit',
                                        data: { appointmentId: '{{id}}' }
                                      }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-no-show',
                                    type: 'button',
                                    condition: {
                                      expression: 'canMarkNoShow === "Y"'
                                    },
                                    config: {
                                      text: '✗',
                                      titleI18nKey: 'dashboard.appointments.markNoShow',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-red-400 px-2 py-1 text-xs leading-none text-red-800 hover:bg-red-50'
                                      },
                                      click: {
                                        actionId: 'mark-dashboard-no-show',
                                        data: { appointmentId: '{{id}}' }
                                      }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-rescheduled',
                                    type: 'button',
                                    condition: {
                                      expression: 'canMarkRescheduled === "Y"'
                                    },
                                    config: {
                                      text: '↻',
                                      titleI18nKey: 'dashboard.appointments.markRescheduled',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-amber-400 px-2 py-1 text-xs leading-none text-amber-800 hover:bg-amber-50'
                                      },
                                      click: {
                                        actionId: 'mark-dashboard-rescheduled',
                                        data: { appointmentId: '{{id}}' }
                                      }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-growth',
                                    type: 'button',
                                    condition: {
                                      expression: 'canMarkVisitComplete === "Y"'
                                    },
                                    config: {
                                      text: '📏',
                                      titleI18nKey: 'growth.appointment.recordAtVisit',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-brand-500 px-2 py-1 text-xs leading-none text-brand-800 hover:bg-brand-50'
                                      },
                                      click: {
                                        actionId: 'open-appointment-growth-popup',
                                        data: {
                                          appointmentId: '{{id}}',
                                          appointmentExternalId: '{{externalId}}',
                                          patientUserId: '{{createdBy}}',
                                          patientName: '{{patientName}}'
                                        }
                                      }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-eprx',
                                    type: 'button',
                                    condition: {
                                      expression: 'canIssueEprescription === "Y"'
                                    },
                                    config: {
                                      text: 'Rx',
                                      title: 'Issue structured e-prescription',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-trust-500 px-2 py-1 text-xs leading-none text-trust-800 hover:bg-trust-50'
                                      },
                                      click: {
                                        actionId: 'open-eprescription-popup',
                                        data: { appointmentId: '{{id}}' }
                                      }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-eprx-pdf',
                                    type: 'button',
                                    condition: {
                                      expression: 'canDownloadEprescription === "Y"'
                                    },
                                    config: {
                                      text: '⬇Rx',
                                      title: 'Download signed e-prescription PDF (if finalized)',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-trust-400 px-2 py-1 text-xs leading-none text-trust-800 hover:bg-trust-50'
                                      },
                                      click: {
                                        actionId: 'download-eprescription-pdf',
                                        data: { appointmentId: '{{id}}' }
                                      }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-video',
                                    type: 'button',
                                    disabledCondition: {
                                      expression: 'canStartVideoCall !== "Y"'
                                    },
                                    config: {
                                      text: '📞🎥',
                                      title: 'Video Call',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-brand-500 px-2 py-1 text-xs leading-none text-brand-700 hover:bg-brand-50'
                                      },
                                      click: {
                                        actionId: 'open-appointment-video-call',
                                        data: {
                                          appointmentId: '{{id}}',
                                          doctorId: '{{doctorId}}',
                                          createdBy: '{{createdBy}}',
                                          patientName: '{{patientName}}',
                                          doctorName: '{{doctorName}}',
                                          department: '{{department}}'
                                        }
                                      }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-edit',
                                    type: 'button',
                                    condition: {
                                      expression: 'canEditAppointment === "Y"'
                                    },
                                    config: {
                                      text: '✏️',
                                      title: 'Edit appointment',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-brand-500 px-2 py-1 text-xs leading-none text-brand-700 hover:bg-brand-50'
                                      },
                                      click: {
                                        actionId: 'edit-dashboard-appointment',
                                        data: { appointmentId: '{{id}}' }
                                      }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-receipt',
                                    type: 'button',
                                    config: {
                                      text: '{{receiptActionIcon}}',
                                      title: 'View uploaded document images (not the structured e-prescription)',
                                      hiddenWhenEmptyText: true,
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-brand-500 px-2 py-1 text-xs leading-none text-brand-700 hover:bg-brand-50'
                                      },
                                      click: {
                                        actionId: 'open-appointment-receipt',
                                        data: { appointmentId: '{{id}}', fileId: '{{firstReceiptFileId}}' }
                                      }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-appointment-cancel',
                                    type: 'button',
                                    condition: {
                                      expression:
                                        'String(status ?? "").toUpperCase() !== "CANCELLED" && String(status ?? "").toUpperCase() !== "DELETED"'
                                    },
                                    config: {
                                      text: '🗑️',
                                      title: 'Cancel appointment',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-rose-400 px-2 py-1 text-xs leading-none text-rose-700 hover:bg-rose-50'
                                      },
                                      click: {
                                        actionId: 'cancel-dashboard-appointment',
                                        data: { appointmentId: '{{id}}' }
                                      }
                                    }
                                  }
                                ]
                              }
                            }
                          ]
                        }
                      }
                    },
                    {
                      id: 'hospital-dashboard-pagination-shell',
                      type: 'container',
                      config: {
                        layout: { type: 'flex', flex: ['flex', 'items-center', 'justify-between', 'gap-3', 'flex-wrap'] },
                        children: [
                          {
                            id: 'hospital-dashboard-pagination-meta',
                            type: 'text',
                            config: {
                              mapping: { packageName: 'hospital', key: 'DashboardAppointments', property: 'pageLabel' },
                              styles: { utilityClasses: 'text-sm font-medium text-ink-600' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-pagination-actions',
                            type: 'container',
                            config: {
                              layout: { type: 'flex', flex: ['flex', 'items-center', 'gap-2'] },
                              children: [
                                {
                                  id: 'hospital-dashboard-pagination-prev',
                                  type: 'button',
                                  condition: {
                                    expression: 'page > 0',
                                    mappings: {
                                      page: { packageName: 'hospital', key: 'DashboardAppointments', property: 'page' }
                                    }
                                  },
                                  config: {
                                    i18nKey: 'common.previous',
                                    styles: { styleTemplate: 'hosp.button.secondary' },
                                    click: { actionId: 'dashboard-prev-page' }
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-pagination-next',
                                  type: 'button',
                                  condition: {
                                    expression: 'hasNext',
                                    mappings: {
                                      hasNext: { packageName: 'hospital', key: 'DashboardAppointments', property: 'hasNext' }
                                    }
                                  },
                                  config: {
                                    i18nKey: 'common.next',
                                    styles: { styleTemplate: 'hosp.button.secondary' },
                                    click: { actionId: 'dashboard-next-page' }
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-pagination-next-disabled',
                                  type: 'button',
                                  condition: {
                                    expression: '!hasNext',
                                    mappings: {
                                      hasNext: { packageName: 'hospital', key: 'DashboardAppointments', property: 'hasNext' }
                                    }
                                  },
                                  config: {
                                    i18nKey: 'common.next',
                                    disabled: true,
                                    styles: { styleTemplate: 'hosp.button.disabled' }
                                  }
                                }
                              ]
                            }
                          }
                        ]
                      }
                    }
                        ]
                      }
                    },
                    {
                      id: 'hospital-dashboard-panel-admin',
                      type: 'container',
                      condition: {
                        expression:
                          "String(role ?? '').toUpperCase() === 'ADMIN' && String(activeItem ?? '') === 'admin'",
                        mappings: {
                          role: { packageName: 'hospital', key: 'AuthSession', property: 'role' },
                          activeItem: { packageName: 'hospital', key: 'DashboardNav', property: 'activeItem' }
                        }
                      },
                      config: {
                        styles: { utilityClasses: 'space-y-6' },
                        children: [
                          {
                            id: 'hospital-dashboard-admin-title-row',
                            type: 'container',
                            config: {
                              layout: { type: 'flex', flex: ['flex', 'flex-wrap', 'items-center', 'justify-between', 'gap-3'] },
                              children: [
                                {
                                  id: 'hospital-dashboard-admin-title',
                                  type: 'text',
                                  config: {
                                    i18nKey: 'dashboard.admin.title',
                                    styles: { styleTemplate: 'hosp.section.heading', utilityClasses: 'text-2xl' }
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-refresh',
                                  type: 'button',
                                  config: {
                                    text: '🔄',
                                    titleI18nKey: 'common.refresh',
                                    styles: {
                                      utilityClasses:
                                        'rounded-md border border-ink-300 px-2.5 py-1.5 text-base leading-none text-ink-700 hover:bg-ink-50'
                                    },
                                    click: {
                                      actionId: 'require-hospital-dashboard-session',
                                      data: { tab: 'admin' },
                                      onSuccess: { actionId: 'init-admin-dashboard' }
                                    }
                                  }
                                }
                              ]
                            }
                          },
                          {
                            id: 'hospital-dashboard-admin-error',
                            type: 'text',
                            condition: {
                              expression: 'String(adminErr ?? "").trim().length > 0',
                              mappings: {
                                adminErr: { packageName: 'hospital', key: 'AdminDashboard', property: 'error' }
                              }
                            },
                            config: {
                              mapping: { packageName: 'hospital', key: 'AdminDashboard', property: 'error' },
                              styles: { utilityClasses: 'text-sm font-medium text-red-600' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-admin-pending-heading',
                            type: 'text',
                            config: {
                              i18nKey: 'dashboard.admin.pendingHeading',
                              styles: { styleTemplate: 'hosp.section.subheading' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-admin-pending-empty',
                            type: 'text',
                            condition: {
                              expression: '!loading && (!pendingRequests || pendingRequests.length === 0)',
                              mappings: {
                                loading: { packageName: 'hospital', key: 'AdminDashboard', property: 'loading' },
                                pendingRequests: {
                                  packageName: 'hospital',
                                  key: 'AdminDashboard',
                                  property: 'pendingRequests'
                                }
                              }
                            },
                            config: {
                              i18nKey: 'dashboard.admin.pendingEmpty',
                              styles: { utilityClasses: 'text-sm text-ink-500' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-admin-pending-list',
                            type: 'list',
                            condition: {
                              expression: '!loading && pendingRequests && pendingRequests.length > 0',
                              mappings: {
                                loading: { packageName: 'hospital', key: 'AdminDashboard', property: 'loading' },
                                pendingRequests: {
                                  packageName: 'hospital',
                                  key: 'AdminDashboard',
                                  property: 'pendingRequests'
                                }
                              }
                            },
                            config: {
                              listStyleTemplate: 'hosp.section.stack',
                              mapping: { packageName: 'hospital', key: 'AdminDashboard', property: 'pendingRequests' },
                              itemTemplate: {
                                layout: { type: 'flex', flex: ['flex', 'items-center', 'justify-between', 'gap-2', 'flex-wrap'] },
                                styles: { utilityClasses: 'rounded-xl border border-line bg-ink-50 px-3 py-2' },
                                children: [
                                  {
                                    id: 'hospital-dashboard-admin-pending-line',
                                    type: 'text',
                                    config: {
                                      text: '{{email}} · {{requestedRole}} · {{name}}',
                                      styles: { utilityClasses: 'text-sm text-ink-800' }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-admin-pending-approve',
                                    type: 'button',
                                    config: {
                                      text: '✅',
                                      titleI18nKey: 'dashboard.admin.approveTitle',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-brand-600 px-2.5 py-1.5 text-base leading-none text-brand-800 hover:bg-brand-50'
                                      },
                                      click: {
                                        actionId: 'approve-admin-role-request',
                                        data: { userId: '{{userId}}' }
                                      }
                                    }
                                  }
                                ]
                              }
                            }
                          },
                          {
                            id: 'hospital-dashboard-admin-doctors-heading',
                            type: 'text',
                            config: {
                              i18nKey: 'dashboard.admin.doctorsHeading',
                              styles: { styleTemplate: 'hosp.section.subheading' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-admin-doctors-list',
                            type: 'list',
                            condition: {
                              expression: '!loading && doctors && doctors.length > 0',
                              mappings: {
                                loading: { packageName: 'hospital', key: 'AdminDashboard', property: 'loading' },
                                doctors: { packageName: 'hospital', key: 'AdminDashboard', property: 'doctors' }
                              }
                            },
                            config: {
                              listStyleTemplate: 'hosp.section.stack',
                              mapping: { packageName: 'hospital', key: 'AdminDashboard', property: 'doctors' },
                              itemTemplate: {
                                layout: { type: 'flex', flex: ['flex', 'items-center', 'justify-between', 'gap-2', 'flex-wrap'] },
                                styles: { utilityClasses: 'rounded-xl border border-line bg-surface px-3 py-2' },
                                children: [
                                  {
                                    id: 'hospital-dashboard-admin-doctor-line',
                                    type: 'text',
                                    config: {
                                      text: '{{name}} · {{email}} · {{department}} · {{roleStatus}} · Active: {{active}}',
                                      styles: { utilityClasses: 'text-sm text-ink-800' }
                                    }
                                  },
                                  {
                                    id: 'hospital-dashboard-admin-doctor-deactivate',
                                    type: 'button',
                                    condition: {
                                      expression: 'active === true || active === "true" || active === "Y"'
                                    },
                                    config: {
                                      text: '🚫',
                                      titleI18nKey: 'dashboard.admin.deactivateTitle',
                                      styles: {
                                        utilityClasses:
                                          'rounded-md border border-rose-400 px-2.5 py-1.5 text-base leading-none text-rose-700 hover:bg-rose-50'
                                      },
                                      click: {
                                        actionId: 'deactivate-admin-doctor',
                                        data: { userId: '{{id}}' }
                                      }
                                    }
                                  }
                                ]
                              }
                            }
                          },
                          {
                            id: 'hospital-dashboard-admin-register-heading',
                            type: 'text',
                            config: {
                              i18nKey: 'dashboard.admin.registerHeading',
                              styles: { styleTemplate: 'hosp.section.subheading' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-admin-register-grid',
                            type: 'container',
                            config: {
                              layout: { type: 'grid', grid: ['grid', 'grid-cols-1', 'md:grid-cols-2', 'gap-3'] },
                              children: [
                                {
                                  id: 'hospital-dashboard-admin-reg-email',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.email',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: { packageName: 'hospital', key: 'AdminDoctorRegisterForm', property: 'emailId' }
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-password',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.password',
                                    inputType: 'password',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: { packageName: 'hospital', key: 'AdminDoctorRegisterForm', property: 'password' },
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-first',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.firstName',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: { packageName: 'hospital', key: 'AdminDoctorRegisterForm', property: 'firstName' },
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-last',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.lastName',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: { packageName: 'hospital', key: 'AdminDoctorRegisterForm', property: 'lastName' },
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-address',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.address',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: { packageName: 'hospital', key: 'AdminDoctorRegisterForm', property: 'address' },
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-gender',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.gender',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: { packageName: 'hospital', key: 'AdminDoctorRegisterForm', property: 'gender' },
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-mobile',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.mobile',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: { packageName: 'hospital', key: 'AdminDoctorRegisterForm', property: 'mobileNumber' },
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-dept',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.department',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: { packageName: 'hospital', key: 'AdminDoctorRegisterForm', property: 'department' },
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-qual',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.qualifications',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: {
                                      packageName: 'hospital',
                                      key: 'AdminDoctorRegisterForm',
                                      property: 'qualifications'
                                    },
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-smc',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.smcName',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: { packageName: 'hospital', key: 'AdminDoctorRegisterForm', property: 'smcName' },
                                  }
                                },
                                {
                                  id: 'hospital-dashboard-admin-reg-regno',
                                  type: 'input',
                                  config: {
                                    labelI18nKey: 'dashboard.admin.form.smcRegistrationNumber',
                                    styles: { styleTemplate: 'hosp.form.input' },
                                    mapping: {
                                      packageName: 'hospital',
                                      key: 'AdminDoctorRegisterForm',
                                      property: 'smcRegistrationNumber'
                                    },
                                  }
                                }
                              ]
                            }
                          },
                          {
                            id: 'hospital-dashboard-admin-register-submit',
                            type: 'button',
                            config: {
                              text: '➕',
                              titleI18nKey: 'dashboard.admin.createDoctorTitle',
                              styles: {
                                utilityClasses:
                                  'rounded-md border border-brand-600 px-2.5 py-1.5 text-base leading-none text-brand-800 hover:bg-brand-50'
                              },
                              click: { actionId: 'submit-admin-register-doctor' }
                            }
                          }
                        ]
                      }
                    },
                    {
                      id: 'hospital-dashboard-panel-working-slots',
                      type: 'container',
                      condition: {
                        expression:
                          "(String(role ?? '').toUpperCase() === 'ADMIN' || String(role ?? '').toUpperCase() === 'DOCTOR') && String(activeItem ?? '') === 'working-slots'",
                        mappings: {
                          role: { packageName: 'hospital', key: 'AuthSession', property: 'role' },
                          activeItem: { packageName: 'hospital', key: 'DashboardNav', property: 'activeItem' }
                        }
                      },
                      config: {
                        styles: { utilityClasses: 'space-y-4' },
                        children: [
                          {
                            id: 'hospital-dashboard-schedule-toolbar',
                            type: 'container',
                            config: {
                              layout: {
                                type: 'flex',
                                flex: ['flex', 'flex-wrap', 'items-center', 'justify-between', 'gap-3', 'mb-2']
                              },
                              children: [
                                {
                                  id: 'hospital-dashboard-schedule-title',
                                  type: 'text',
                                  config: {
                                    i18nKey: 'dashboard.workingSlots.title',
                                    styles: { styleTemplate: 'hosp.section.heading', utilityClasses: 'text-2xl' }
                                  }
                                }
                              ]
                            }
                          },
                          {
                            id: 'hospital-dashboard-schedule-error',
                            type: 'text',
                            condition: {
                              expression: 'scheduleErr && String(scheduleErr).trim().length > 0',
                              mappings: {
                                scheduleErr: { packageName: 'hospital', key: 'DoctorScheduleUi', property: 'error' }
                              }
                            },
                            config: {
                              mapping: { packageName: 'hospital', key: 'DoctorScheduleUi', property: 'error' },
                              styles: { utilityClasses: 'text-sm font-medium text-red-600' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-schedule-admin-pick',
                            type: 'dropdown',
                            condition: {
                              expression: "String(role ?? '').toUpperCase() === 'ADMIN'",
                              mappings: {
                                role: { packageName: 'hospital', key: 'AuthSession', property: 'role' }
                              }
                            },
                            config: {
                              labelI18nKey: 'dashboard.filters.doctor',
                              mapping: { packageName: 'hospital', key: 'DoctorScheduleAdminDoctors', property: 'list' },
                              valueMapping: { packageName: 'hospital', key: 'DoctorScheduleUi', property: 'selectedDoctorId' },
                              change: { actionId: 'set-working-slots-doctor' },
                              styles: { styleTemplate: 'hosp.form.input', utilityClasses: 'max-w-md' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-schedule-doctor-label',
                            type: 'text',
                            condition: {
                              expression: "String(role ?? '').toUpperCase() === 'DOCTOR'",
                              mappings: {
                                role: { packageName: 'hospital', key: 'AuthSession', property: 'role' }
                              }
                            },
                            config: {
                              mapping: { packageName: 'hospital', key: 'DoctorScheduleUi', property: 'doctorName' },
                              styles: { utilityClasses: 'text-sm font-semibold text-ink-800' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-schedule-loading',
                            type: 'text',
                            condition: {
                              expression: 'scheduleLoading',
                              mappings: {
                                scheduleLoading: { packageName: 'hospital', key: 'DoctorScheduleUi', property: 'loading' }
                              }
                            },
                            config: {
                              i18nKey: 'common.loading',
                              styles: { utilityClasses: 'text-sm text-ink-600' }
                            }
                          },
                          {
                            id: 'hospital-dashboard-schedule-editor',
                            type: 'doctor-schedule-editor',
                            condition: {
                              expression:
                                "String(role ?? '').toUpperCase() === 'ADMIN' || String(role ?? '').toUpperCase() === 'DOCTOR'",
                              mappings: {
                                role: { packageName: 'hospital', key: 'AuthSession', property: 'role' }
                              }
                            },
                            config: {}
                          }
                        ]
                      }
                    },
                    hospitalDashboardAnalyticsPanel,
                    hospitalDashboardTriagePanel,
                    hospitalDashboardGrowthPanel,
                    hospitalDashboardDevicesPanel,
                    hospitalDashboardValidatePrescriptionPanel,
                    hospitalDashboardRecommendedDosagePanel
                  ]
                }
              },
              
            ]
          }
        },
        hospitalSiteFooter('hospital-dashboard-footer', '', {
          taglineI18nKey: 'footer.tagline.dashboard'
        })
      ]
    }
  },
  hospitalPrescriptionsPage,
  hospitalPrescriptionUploadSuccessPopupPage,
  hospitalEducationAttachmentSequencePopupPage,
  hospitalTriagePage,
  triageSoftBlockPopupPage,
  {
    packageName: 'hospital',
    pageId: 'doctor-overview',
    title: 'Doctor Overview',
    titleKey: 'page.doctorOverview.title',
    initializeActions: [{ actionId: 'set-home-header-active' }, { actionId: 'load-home-content' }],
    container: {
      layoutTemplate: 'hosp.page.root',
      children: [
        ...hospitalPublicChromeTop,
        {
          id: 'hospital-doctor-overview-main',
          type: 'container',
          config: {
            styles: { utilityClasses: 'w-full flex-1 min-h-0 flex flex-col gap-6' },
            children: [
              {
                id: 'hospital-doctor-overview-intro',
                type: 'text',
                config: {
                  i18nKey: 'page.doctorOverview.title',
                  styles: { styleTemplate: 'hosp.section.heading' }
                }
              },
              buildDoctorsByDepartmentListConfig({
                listId: 'hospital-doctor-overview-list',
                idPrefix: 'hospital-doctor-overview'
              })
            ]
          }
        },
        hospitalSiteFooter('hospital-doctor-overview-footer', '', {
          taglineI18nKey: 'footer.tagline.doctorOverview'
        })
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'doctor-education',
    title: 'Doctor Education',
    titleKey: 'page.doctorEducation.title',
    initializeActions: [
      { actionId: 'set-education-header-active' },
      { actionId: 'init-doctor-education' },
      { actionId: 'init-doctor-education-conversation' }
    ],
    container: {
      layoutTemplate: 'hosp.page.root',
      children: [
        ...hospitalPublicChromeTop,
        {
          id: 'hospital-doctor-education-main',
          type: 'container',
          config: {
            styles: {
              utilityClasses:
                'mx-auto flex w-full min-w-0 max-w-6xl flex-1 min-h-0 flex-col gap-6 px-4 py-4 sm:px-6 sm:py-6'
            },
            children: [
              {
                id: 'hospital-doctor-education-workspace',
                type: 'doctor-education-workspace',
                condition: {
                  expression: "String(role ?? '').toUpperCase() === 'DOCTOR'",
                  mappings: {
                    role: { packageName: 'hospital', key: 'AuthSession', property: 'role' }
                  }
                },
                config: {}
              },
              {
                id: 'hospital-doctor-education-access-denied',
                type: 'container',
                condition: {
                  expression: "String(role ?? '').toUpperCase() !== 'DOCTOR'",
                  mappings: {
                    role: { packageName: 'hospital', key: 'AuthSession', property: 'role' }
                  }
                },
                config: {
                  styles: { styleTemplate: 'hosp.section.card' },
                  children: [
                    {
                      id: 'hospital-doctor-education-access-denied-text',
                      type: 'text',
                      config: {
                        i18nKey: 'page.doctorEducation.doctorsOnly',
                        styles: { utilityClasses: 'text-sm font-medium text-ink-700' }
                      }
                    }
                  ]
                }
              }
            ]
          }
        },
        hospitalSiteFooter('hospital-doctor-education-footer', '', {
          taglineI18nKey: 'footer.tagline.doctorEducation'
        })
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'ai-conversation',
    title: 'AI Conversation',
    titleKey: 'page.aiConversation.title',
    initializeActions: [{ actionId: 'set-home-header-active' }, { actionId: 'init-ai-conversation' }],
    container: {
      layoutTemplate: 'hosp.page.root',
      children: [
        ...hospitalPublicChromeTop,
        {
          id: 'hospital-ai-conversation-main',
          type: 'container',
          config: {
            styles: {
              utilityClasses:
                'mx-auto flex w-full min-w-0 max-w-6xl flex-1 min-h-0 flex-col gap-6 px-4 py-4 sm:px-6 sm:py-6'
            },
            children: [
              {
                id: 'hospital-ai-conversation-workspace',
                type: 'ai-conversation-workspace',
                condition: {
                  expression: "String(role ?? '').toUpperCase() === 'DOCTOR'",
                  mappings: {
                    role: { packageName: 'hospital', key: 'AuthSession', property: 'role' }
                  }
                },
                config: {}
              },
              {
                id: 'hospital-ai-conversation-access-denied',
                type: 'container',
                condition: {
                  expression: "String(role ?? '').toUpperCase() !== 'DOCTOR'",
                  mappings: {
                    role: { packageName: 'hospital', key: 'AuthSession', property: 'role' }
                  }
                },
                config: {
                  styles: { styleTemplate: 'hosp.section.card' },
                  children: [
                    {
                      id: 'hospital-ai-conversation-access-denied-text',
                      type: 'text',
                      config: {
                        i18nKey: 'aiConversation.doctorOnly',
                        styles: { utilityClasses: 'text-sm font-medium text-ink-700' }
                      }
                    }
                  ]
                }
              }
            ]
          }
        },
        hospitalSiteFooter('hospital-ai-conversation-footer', '', {
          taglineI18nKey: 'footer.tagline.home'
        })
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'blog',
    title: 'Wellness Blog',
    titleKey: 'page.blog.title',
    initializeActions: [{ actionId: 'set-blog-header-active' }, { actionId: 'load-blog-previews' }],
    container: {
      layoutTemplate: 'hosp.page.root',
      children: [
        ...hospitalPublicChromeTop,
        {
          id: 'hospital-blog-main',
          type: 'container',
          config: {
            styles: { utilityClasses: 'w-full min-w-0 flex-1 min-h-0 flex flex-col gap-6 py-2 sm:py-6 max-w-6xl mx-auto' },
            children: [
              {
                id: 'hospital-blog-heading',
                type: 'text',
                config: {
                  i18nKey: 'blog.heading',
                  styles: { styleTemplate: 'hosp.section.heading', utilityClasses: 'text-3xl' }
                }
              },
              {
                id: 'hospital-blog-sub',
                type: 'text',
                config: {
                  i18nKey: 'blog.subheading',
                  styles: { utilityClasses: 'text-sm text-ink-600 max-w-3xl' }
                }
              },
              {
                id: 'hospital-blog-source',
                type: 'text',
                condition: {
                  expression:
                    '!loading && posts && posts.length > 0 && detail && String(detail ?? "").trim().length > 0',
                  mappings: {
                    loading: { packageName: 'hospital', key: 'BlogPreviews', property: 'loading' },
                    posts: { packageName: 'hospital', key: 'BlogPreviews', property: 'posts' },
                    detail: { packageName: 'hospital', key: 'BlogPreviews', property: 'contentSourceDetail' }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'BlogPreviews', property: 'contentSourceDetail' },
                  styles: {
                    utilityClasses: 'text-xs text-ink-500 max-w-3xl border-l-2 border-brand-200 pl-3 py-1'
                  }
                }
              },
              {
                id: 'hospital-blog-loading',
                type: 'text',
                condition: {
                  expression: 'loading === true',
                  mappings: {
                    loading: { packageName: 'hospital', key: 'BlogPreviews', property: 'loading' }
                  }
                },
                config: {
                  i18nKey: 'blog.loading',
                  styles: { utilityClasses: 'text-sm text-ink-500' }
                }
              },
              {
                id: 'hospital-blog-error',
                type: 'text',
                condition: {
                  expression: 'String(err ?? "").trim().length > 0',
                  mappings: {
                    err: { packageName: 'hospital', key: 'BlogPreviews', property: 'error' }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'BlogPreviews', property: 'error' },
                  styles: { utilityClasses: 'text-sm font-medium text-red-600' }
                }
              },
              {
                id: 'hospital-blog-list',
                type: 'list',
                condition: {
                  expression: '!loading && posts && posts.length > 0',
                  mappings: {
                    loading: { packageName: 'hospital', key: 'BlogPreviews', property: 'loading' },
                    posts: { packageName: 'hospital', key: 'BlogPreviews', property: 'posts' }
                  }
                },
                config: {
                  listStyleTemplate: 'hosp.blog.previewGrid',
                  mapping: { packageName: 'hospital', key: 'BlogPreviews', property: 'posts' },
                  itemTemplate: {
                    layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-2', 'h-full'] },
                    styles: {
                      utilityClasses:
                        'rounded-2xl border border-line bg-surface p-5 shadow-tile transition duration-200 hover:-translate-y-0.5 hover:shadow-tile-hover hover:border-brand-200 h-full'
                    },
                    children: [
                      {
                        id: 'hospital-blog-card-title',
                        type: 'text',
                        config: {
                          text: '{{title}}',
                          styles: { utilityClasses: 'text-lg font-semibold text-ink-900' }
                        }
                      },
                      {
                        id: 'hospital-blog-card-meta',
                        type: 'text',
                        config: {
                          text: '{{category}} · {{readTimeMinutes}} min read',
                          styles: { utilityClasses: 'text-xs font-medium uppercase tracking-wide text-brand-700' }
                        }
                      },
                      {
                        id: 'hospital-blog-card-hook',
                        type: 'text',
                        config: {
                          text: '{{hook}}',
                          styles: { utilityClasses: 'text-sm font-medium text-ink-800 leading-snug flex-1' }
                        }
                      },
                      {
                        id: 'hospital-blog-card-questions',
                        type: 'text',
                        config: {
                          text: '{{curiosityQuestionsText}}',
                          styles: { utilityClasses: 'text-sm text-ink-600 leading-relaxed whitespace-pre-line' }
                        }
                      },
                      {
                        id: 'hospital-blog-card-read-more-hint',
                        type: 'text',
                        config: {
                          i18nKey: 'blog.card.readMoreHint',
                          styles: { utilityClasses: 'text-xs text-ink-500 italic' }
                        }
                      },
                      {
                        id: 'hospital-blog-card-actions',
                        type: 'container',
                        config: {
                          layout: {
                            type: 'flex',
                            flex: ['flex', 'flex-row', 'flex-wrap', 'gap-3', 'items-center', 'mt-auto', 'pt-3']
                          },
                          children: [
                            {
                              id: 'hospital-blog-card-open-page',
                              type: 'button',
                              config: {
                                i18nKey: 'blog.card.openArticle',
                                styles: {
                                  utilityClasses:
                                    'inline-flex text-sm font-semibold text-ink-700 hover:text-ink-900 underline underline-offset-2'
                                },
                                click: {
                                  packageName: 'hospital',
                                  actionId: 'navigate-blog-article',
                                  data: { slug: '{{slug}}' }
                                }
                              }
                            }
                          ]
                        }
                      }
                    ]
                  }
                }
              },
              {
                id: 'hospital-blog-empty',
                type: 'text',
                condition: {
                  expression: '!loading && (!posts || posts.length === 0) && String(err ?? "").trim().length === 0',
                  mappings: {
                    loading: { packageName: 'hospital', key: 'BlogPreviews', property: 'loading' },
                    posts: { packageName: 'hospital', key: 'BlogPreviews', property: 'posts' },
                    err: { packageName: 'hospital', key: 'BlogPreviews', property: 'error' }
                  }
                },
                config: {
                  i18nKey: 'blog.empty',
                  styles: { utilityClasses: 'text-sm text-ink-500' }
                }
              }
            ]
          }
        },
        hospitalSiteFooter('hospital-blog-footer', '', {
          taglineI18nKey: 'footer.tagline.blog'
        })
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'blog-article',
    title: 'Article',
    titleKey: 'page.blogArticle.title',
    initializeActions: [{ actionId: 'set-blog-header-active' }, { actionId: 'load-blog-article-preview' }],
    container: {
      layoutTemplate: 'hosp.page.root',
      children: [
        ...hospitalPublicChromeTop,
        {
          id: 'hospital-blog-article-main',
          type: 'container',
          config: {
            styles: { utilityClasses: 'w-full min-w-0 flex-1 min-h-0 flex flex-col gap-6 py-2 sm:py-6 max-w-3xl mx-auto' },
            children: [
              {
                id: 'hospital-blog-article-back',
                type: 'button',
                config: {
                  i18nKey: 'blog.article.backAll',
                  styles: { utilityClasses: 'self-start text-sm font-semibold text-brand-700 hover:text-brand-800' },
                  click: { actionType: 'navigate', navigate: { packageName: 'hospital', pageId: 'blog' } }
                }
              },
              {
                id: 'hospital-blog-article-loading',
                type: 'text',
                condition: {
                  expression: 'loading === true',
                  mappings: {
                    loading: { packageName: 'hospital', key: 'BlogArticleView', property: 'loading' }
                  }
                },
                config: {
                  i18nKey: 'blog.article.loading',
                  styles: { utilityClasses: 'text-sm text-ink-500' }
                }
              },
              {
                id: 'hospital-blog-article-error',
                type: 'text',
                condition: {
                  expression: 'String(err ?? "").trim().length > 0',
                  mappings: {
                    err: { packageName: 'hospital', key: 'BlogArticleView', property: 'error' }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'BlogArticleView', property: 'error' },
                  styles: { utilityClasses: 'text-sm font-medium text-red-600' }
                }
              },
              {
                id: 'hospital-blog-article-title',
                type: 'text',
                condition: {
                  expression:
                    '!loading && String(err ?? "").trim().length === 0 && String(title ?? "").trim().length > 0',
                  mappings: {
                    loading: { packageName: 'hospital', key: 'BlogArticleView', property: 'loading' },
                    err: { packageName: 'hospital', key: 'BlogArticleView', property: 'error' },
                    title: { packageName: 'hospital', key: 'BlogArticleView', property: 'title' }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'BlogArticleView', property: 'title' },
                  styles: { styleTemplate: 'hosp.section.heading', utilityClasses: 'text-3xl' }
                }
              },
              {
                id: 'hospital-blog-article-meta',
                type: 'text',
                condition: {
                  expression:
                    '!loading && String(err ?? "").trim().length === 0 && String(metaLine ?? "").trim().length > 0',
                  mappings: {
                    loading: { packageName: 'hospital', key: 'BlogArticleView', property: 'loading' },
                    err: { packageName: 'hospital', key: 'BlogArticleView', property: 'error' },
                    metaLine: { packageName: 'hospital', key: 'BlogArticleView', property: 'metaLine' }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'BlogArticleView', property: 'metaLine' },
                  styles: { utilityClasses: 'text-xs font-medium uppercase tracking-wide text-brand-700' }
                }
              },
              {
                id: 'hospital-blog-article-teaser',
                type: 'text',
                condition: {
                  expression:
                    '!loading && String(err ?? "").trim().length === 0 && String(teaser ?? "").trim().length > 0',
                  mappings: {
                    loading: { packageName: 'hospital', key: 'BlogArticleView', property: 'loading' },
                    err: { packageName: 'hospital', key: 'BlogArticleView', property: 'error' },
                    teaser: { packageName: 'hospital', key: 'BlogArticleView', property: 'teaser' }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'BlogArticleView', property: 'teaser' },
                  styles: { utilityClasses: 'text-base text-ink-700 leading-relaxed' }
                }
              }
            ]
          }
        },
        hospitalSiteFooter('hospital-blog-article-footer', '', {
          taglineI18nKey: 'footer.tagline.blogArticle'
        })
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'blog-read-more-popup',
    title: 'Article preview',
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-4'] },
      children: [
        {
          id: 'hospital-blog-readmore-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-blog-readmore-title',
                type: 'text',
                config: { i18nKey: 'popup.articlePreview', styles: { styleTemplate: 'hosp.popup.header.title' } }
              },
              {
                id: 'hospital-blog-readmore-close',
                type: 'button',
                config: {
                  text: 'X',
                  styles: { styleTemplate: 'hosp.popup.header.closeButton' },
                  click: { actionType: 'closePopup' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-blog-readmore-article-title',
          type: 'text',
          config: {
            mapping: { packageName: 'hospital', key: 'BlogReadMore', property: 'title' },
            styles: { utilityClasses: 'text-lg font-semibold text-ink-900' }
          }
        },
        {
          id: 'hospital-blog-readmore-meta',
          type: 'text',
          config: {
            mapping: { packageName: 'hospital', key: 'BlogReadMore', property: 'metaLine' },
            styles: { utilityClasses: 'text-xs font-medium uppercase tracking-wide text-brand-700' }
          }
        },
        {
          id: 'hospital-blog-readmore-teaser',
          type: 'text',
          config: {
            mapping: { packageName: 'hospital', key: 'BlogReadMore', property: 'teaser' },
            styles: { utilityClasses: 'text-sm text-ink-700 leading-relaxed' }
          }
        },
        {
          id: 'hospital-blog-readmore-slug',
          type: 'text',
          condition: {
            expression: 'line && String(line ?? "").trim().length > 0',
            mappings: {
              line: { packageName: 'hospital', key: 'BlogReadMore', property: 'slugLine' }
            }
          },
          config: {
            mapping: { packageName: 'hospital', key: 'BlogReadMore', property: 'slugLine' },
            styles: { utilityClasses: 'text-xs text-ink-500 font-mono' }
          }
        },
        {
          id: 'hospital-blog-readmore-note',
          type: 'text',
          config: {
            text:
              'Full long-form articles are not hosted here yet. Use this preview for general education only; talk to your clinician for personal care.',
            styles: { utilityClasses: 'text-xs text-ink-500 border-t border-ink-100 pt-3' }
          }
        }
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'login-popup',
    title: 'Login',
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-4'] },
      children: [
        {
          id: 'hospital-login-popup-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-login-popup-title',
                type: 'text',
                config: { i18nKey: 'popup.login', styles: { styleTemplate: 'hosp.popup.header.title' } }
              },
              {
                id: 'hospital-login-popup-close',
                type: 'button',
                config: {
                  text: 'X',
                  styles: { styleTemplate: 'hosp.popup.header.closeButton' },
                  click: { actionType: 'closePopup' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-login-popup-info-message',
          type: 'text',
          condition: {
            expression: 'loginInfoMessage && loginInfoMessage.length > 0',
            mappings: {
              loginInfoMessage: {
                packageName: 'hospital',
                key: 'AuthForm',
                property: 'loginInfoMessage'
              }
            }
          },
          config: {
            mapping: { packageName: 'hospital', key: 'AuthForm', property: 'loginInfoMessage' },
            styles: { styleTemplate: 'hosp.form.infoText' }
          }
        },
        {
          id: 'hospital-login-popup-form',
          type: 'container',
          config: {
            layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-4'] },
            styles: { utilityClasses: 'w-full max-w-md mx-auto' },
            children: [
              {
                id: 'hospital-login-popup-identity-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-login-popup-identity-label',
                      type: 'text',
                      config: { i18nKey: 'popup.loginForm.emailLabel', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-login-popup-identity',
                      type: 'input',
                      config: {
                        placeholderI18nKey: 'popup.loginForm.emailPlaceholder',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-auth-identity' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-login-popup-identity-error',
                type: 'text',
                condition: {
                  expression: 'emailError && emailError.length > 0',
                  mappings: {
                    emailError: {
                      packageName: 'hospital',
                      key: 'AuthForm',
                      property: 'emailError'
                    }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'AuthForm', property: 'emailError' },
                  styles: { styleTemplate: 'hosp.form.errorText' }
                }
              },
              {
                id: 'hospital-login-popup-password-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-login-popup-password-label',
                      type: 'text',
                      config: {
                        i18nKey: 'popup.loginForm.passwordLabel',
                        styles: { styleTemplate: 'hosp.form.inlineLabel' }
                      }
                    },
                    {
                      id: 'hospital-login-popup-password',
                      type: 'input',
                      config: {
                        inputType: 'password',
                        placeholderI18nKey: 'popup.loginForm.passwordPlaceholder',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-auth-password' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-login-popup-auth-error',
                type: 'text',
                condition: {
                  expression: 'authError && authError.length > 0',
                  mappings: {
                    authError: {
                      packageName: 'hospital',
                      key: 'AuthForm',
                      property: 'authError'
                    }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'AuthForm', property: 'authError' },
                  styles: { styleTemplate: 'hosp.form.errorText' }
                }
              },
              {
                id: 'hospital-login-popup-actions',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'justify-center', 'items-center', 'gap-3', 'flex-wrap'] },
                  children: [
                    {
                      id: 'hospital-login-popup-cancel',
                      type: 'button',
                      config: {
                        i18nKey: 'common.cancel',
                        styles: { styleTemplate: 'hosp.popup.button.secondary' },
                        click: { actionType: 'closePopup' }
                      }
                    },
                    {
                      id: 'hospital-login-popup-login-disabled',
                      type: 'button',
                      condition: {
                        expression:
                          "!identity || String(identity).trim().length === 0 || !password || String(password).trim().length === 0 || (emailError && String(emailError).trim().length > 0)",
                        mappings: {
                          identity: {
                            packageName: 'hospital',
                            key: 'AuthForm',
                            property: 'identity'
                          },
                          password: {
                            packageName: 'hospital',
                            key: 'AuthForm',
                            property: 'password'
                          },
                          emailError: {
                            packageName: 'hospital',
                            key: 'AuthForm',
                            property: 'emailError'
                          }
                        }
                      },
                      config: {
                        i18nKey: 'popup.login',
                        disabled: true,
                        styles: { styleTemplate: 'hosp.popup.button.disabled' }
                      }
                    },
                    {
                      id: 'hospital-login-popup-login',
                      type: 'button',
                      condition: {
                        expression:
                          "identity && String(identity).trim().length > 0 && password && String(password).trim().length > 0 && (!emailError || String(emailError).trim().length === 0)",
                        mappings: {
                          identity: {
                            packageName: 'hospital',
                            key: 'AuthForm',
                            property: 'identity'
                          },
                          password: {
                            packageName: 'hospital',
                            key: 'AuthForm',
                            property: 'password'
                          },
                          emailError: {
                            packageName: 'hospital',
                            key: 'AuthForm',
                            property: 'emailError'
                          }
                        }
                      },
                      config: {
                        i18nKey: 'popup.login',
                        styles: { styleTemplate: 'hosp.popup.button.primary' },
                        click: {
                          actionId: 'auth-login',
                          mappings: {
                            identity: {
                              packageName: 'hospital',
                              key: 'AuthForm',
                              property: 'identity',
                              hideNil: true
                            },
                            password: {
                              packageName: 'hospital',
                              key: 'AuthForm',
                              property: 'password',
                              hideNil: true
                            }
                          },
                          onSuccess: {
                            actionType: 'closePopup',
                            onSuccess: {
                              actionId: 'execute-post-login-action'
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-login-popup-google-section',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-center', 'gap-3', 'w-full'] },
                  children: [
                    {
                      id: 'hospital-login-popup-or-text',
                      type: 'text',
                      config: {
                        i18nKey: 'popup.loginForm.or',
                        styles: { styleTemplate: 'hosp.form.infoText', utilityClasses: 'text-center w-full' }
                      }
                    },
                    {
                      id: 'hospital-login-popup-google',
                      type: 'button',
                      config: {
                        iconPreset: 'google',
                        i18nKey: 'popup.loginForm.googleSignIn',
                        titleI18nKey: 'popup.loginForm.googleSignIn',
                        styles: {
                          styleTemplate: 'hosp.popup.button.secondary',
                          utilityClasses: 'w-full max-w-xs gap-3'
                        },
                        click: {
                          actionId: 'auth-login-google',
                          onSuccess: {
                            actionType: 'closePopup',
                            onSuccess: {
                              actionId: 'execute-post-login-action'
                            }
                          }
                        }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-login-popup-register-link-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'justify-center', 'items-center', 'gap-4', 'flex-wrap'] },
                  children: [
                    {
                      id: 'hospital-login-popup-reset-password-link',
                      type: 'button',
                      config: {
                        i18nKey: 'popup.loginForm.resetForgotPassword',
                        styles: { styleTemplate: 'hosp.popup.linkButton' },
                        click: {
                          actionId: 'open-reset-password-popup'
                        }
                      }
                    },
                    {
                      id: 'hospital-login-popup-register-link',
                      type: 'button',
                      config: {
                        i18nKey: 'popup.loginForm.newUserRegister',
                        styles: { styleTemplate: 'hosp.popup.linkButton' },
                        click: {
                          actionId: 'open-register-popup'
                        }
                      }
                    }
                  ]
                }
              }
            ]
          }
        }
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'locale-onboarding-popup',
    title: 'Choose language',
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-5'] },
      children: [
        {
          id: 'hospital-locale-onboarding-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-locale-onboarding-title',
                type: 'text',
                config: { i18nKey: 'popup.chooseLanguage', styles: { styleTemplate: 'hosp.popup.header.title' } }
              },
              {
                id: 'hospital-locale-onboarding-header-spacer',
                type: 'container',
                config: {
                  styles: { utilityClasses: 'w-8 shrink-0' },
                  children: []
                }
              }
            ]
          }
        },
        {
          id: 'hospital-locale-onboarding-subtitle',
          type: 'text',
          config: {
            i18nKey: 'popup.chooseLanguageHint',
            styles: {
              utilityClasses: 'text-center text-sm text-ink-600 leading-relaxed max-w-md mx-auto px-1'
            }
          }
        },
        {
          id: 'hospital-locale-onboarding-buttons',
          type: 'container',
          config: {
            layout: { type: 'flex', flex: ['flex', 'flex-col', 'sm:flex-row', 'gap-3', 'w-full', 'max-w-lg', 'mx-auto'] },
            children: buildLocaleOnboardingButtons()
          }
        }
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'register-popup',
    title: 'Register',
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-4'] },
      children: [
        {
          id: 'hospital-register-popup-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-register-popup-title',
                type: 'text',
                config: { i18nKey: 'popup.register', styles: { styleTemplate: 'hosp.popup.header.title' } }
              },
              {
                id: 'hospital-register-popup-close',
                type: 'button',
                config: {
                  text: 'X',
                  styles: { styleTemplate: 'hosp.popup.header.closeButton' },
                  click: { actionType: 'closePopup' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-register-popup-form',
          type: 'container',
          config: {
            layout: {
              type: 'grid',
              grid: ['grid', 'grid-cols-1', 'md:grid-cols-2', 'gap-4', 'md:gap-5']
            },
            styles: { utilityClasses: 'w-full max-w-4xl mx-auto' },
            children: [
              {
                id: 'hospital-register-popup-first-name-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-register-popup-first-name-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.firstName', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-first-name',
                      type: 'input',
                      config: {
                        placeholderI18nKey: 'register.placeholders.firstName',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-register-first-name' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-last-name-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-register-popup-last-name-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.lastName', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-last-name',
                      type: 'input',
                      config: {
                        placeholderI18nKey: 'register.placeholders.lastName',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-register-last-name' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-email-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-register-popup-email-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.emailId', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-email',
                      type: 'input',
                      config: {
                        placeholder: 'youremail@example.com',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-register-email' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-password-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-register-popup-password-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.password', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-password',
                      type: 'input',
                      config: {
                        inputType: 'password',
                        placeholderI18nKey: 'register.placeholders.password',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-register-password' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-address-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-register-popup-address-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.address', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-address',
                      type: 'input',
                      config: {
                        placeholderI18nKey: 'register.placeholders.address',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-register-address' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-gender-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-register-popup-gender-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.gender', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-gender-field',
                      type: 'container',
                      config: {
                        layout: { type: 'flex', flex: ['flex', 'items-center', 'w-full'] },
                        styles: { utilityClasses: 'flex-1' },
                        children: [
                          {
                            id: 'hospital-register-popup-gender',
                            type: 'radio-group',
                            config: {
                              options: [
                                { label: 'Male', labelI18nKey: 'form.gender.male', value: 'male' },
                                { label: 'Female', labelI18nKey: 'form.gender.female', value: 'female' }
                              ],
                              change: { actionId: 'set-register-gender' }
                            }
                          }
                        ]
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-mobile-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-register-popup-mobile-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.mobileNumber', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-mobile',
                      type: 'input',
                      config: {
                        placeholderI18nKey: 'register.placeholders.mobile',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-register-mobile' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-role-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  children: [
                    {
                      id: 'hospital-register-popup-role-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.role', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-role-field',
                      type: 'container',
                      config: {
                        layout: { type: 'flex', flex: ['flex', 'items-center', 'w-full'] },
                        styles: { utilityClasses: 'flex-1' },
                        children: [
                          {
                            id: 'hospital-register-popup-role',
                            type: 'dropdown',
                            config: {
                              options: [
                                { id: 'role-patient', label: 'Patient', labelI18nKey: 'form.role.patient', value: 'PATIENT' },
                                {
                                  id: 'role-doctor',
                                  label: 'Doctor (Admin Approval Required)',
                                  labelI18nKey: 'form.role.doctorApproval',
                                  value: 'DOCTOR'
                                },
                                {
                                  id: 'role-admin',
                                  label: 'Admin (Admin Approval Required)',
                                  labelI18nKey: 'form.role.adminApproval',
                                  value: 'ADMIN'
                                }
                              ],
                              labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                              change: { actionId: 'set-register-role' },
                              styles: { styleTemplate: 'hosp.form.input' }
                            }
                          }
                        ]
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-department-row',
                type: 'container',
                condition: {
                  expression: "role && String(role).toUpperCase() === 'DOCTOR'",
                  mappings: {
                    role: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'role'
                    }
                  }
                },
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  styles: { utilityClasses: 'min-w-0' },
                  children: [
                    {
                      id: 'hospital-register-popup-department-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.department', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-department-field',
                      type: 'container',
                      config: {
                        layout: { type: 'flex', flex: ['flex', 'items-center', 'w-full'] },
                        styles: { utilityClasses: 'flex-1' },
                        children: [
                          {
                            id: 'hospital-register-popup-department',
                            type: 'dropdown',
                            config: {
                              mapping: { packageName: 'hospital', key: 'MedicalDepartments', property: 'list' },
                              labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                              change: { actionId: 'set-register-department' },
                              styles: { styleTemplate: 'hosp.form.input' }
                            }
                          }
                        ]
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-qualifications-row',
                type: 'container',
                condition: {
                  expression: "role && String(role).toUpperCase() === 'DOCTOR'",
                  mappings: {
                    role: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'role'
                    }
                  }
                },
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  styles: { utilityClasses: 'min-w-0' },
                  children: [
                    {
                      id: 'hospital-register-popup-qualifications-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.qualifications', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-qualifications',
                      type: 'input',
                      config: {
                        placeholderI18nKey: 'register.placeholders.qualifications',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-register-qualifications' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-smc-name-row',
                type: 'container',
                condition: {
                  expression: "role && String(role).toUpperCase() === 'DOCTOR'",
                  mappings: {
                    role: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'role'
                    }
                  }
                },
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  styles: { utilityClasses: 'min-w-0' },
                  children: [
                    {
                      id: 'hospital-register-popup-smc-name-label',
                      type: 'text',
                      config: { i18nKey: 'register.fields.smcName', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-smc-name',
                      type: 'input',
                      config: {
                        placeholderI18nKey: 'register.placeholders.smcName',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-register-smc-name' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-smc-registration-number-row',
                type: 'container',
                condition: {
                  expression: "role && String(role).toUpperCase() === 'DOCTOR'",
                  mappings: {
                    role: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'role'
                    }
                  }
                },
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-3'] },
                  styles: { utilityClasses: 'min-w-0' },
                  children: [
                    {
                      id: 'hospital-register-popup-smc-registration-number-label',
                      type: 'text',
                      config: { text: 'SMC registration number *', styles: { styleTemplate: 'hosp.form.inlineLabel' } }
                    },
                    {
                      id: 'hospital-register-popup-smc-registration-number',
                      type: 'input',
                      config: {
                        placeholder: 'Enter SMC registration number',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-register-smc-registration-number' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-terms-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-wrap', 'items-center', 'gap-2'] },
                  styles: { utilityClasses: 'md:col-span-2' },
                  children: [
                    {
                      id: 'hospital-register-popup-accept-terms',
                      type: 'checkbox',
                      config: {
                        mapping: { packageName: 'hospital', key: 'RegisterForm', property: 'acceptTerms' },
                        label: '',
                        change: { actionId: 'set-register-accept-terms' }
                      }
                    },
                    {
                      id: 'hospital-register-popup-terms-lead',
                      type: 'text',
                      config: {
                        text: 'I have read and agree to the',
                        styles: { utilityClasses: 'text-sm text-ink-700' }
                      }
                    },
                    {
                      id: 'hospital-register-popup-terms-link',
                      type: 'button',
                      config: {
                        text: 'Terms & Conditions',
                        styles: { styleTemplate: 'hosp.popup.linkButton' },
                        click: { actionId: 'open-hospital-terms-new-tab' }
                      }
                    },
                    {
                      id: 'hospital-register-popup-terms-mid',
                      type: 'text',
                      config: {
                        text: 'and',
                        styles: { utilityClasses: 'text-sm text-ink-700' }
                      }
                    },
                    {
                      id: 'hospital-register-popup-privacy-link',
                      type: 'button',
                      config: {
                        text: 'Privacy Notice (India)',
                        styles: { styleTemplate: 'hosp.popup.linkButton' },
                        click: {
                          actionType: 'navigate',
                          navigate: { packageName: 'hospital', pageId: 'privacy' }
                        }
                      }
                    },
                    {
                      id: 'hospital-register-popup-terms-trail',
                      type: 'text',
                      config: {
                        text: '.',
                        styles: { utilityClasses: 'text-sm text-ink-700' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-register-popup-error',
                type: 'text',
                condition: {
                  expression: 'registerError && registerError.length > 0',
                  mappings: {
                    registerError: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'registerError'
                    }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'RegisterForm', property: 'registerError' },
                  styles: { styleTemplate: 'hosp.form.errorText', utilityClasses: 'md:col-span-2' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-register-popup-actions',
          type: 'container',
          config: {
            layout: { type: 'flex', flex: ['flex', 'justify-center', 'items-center', 'gap-3'] },
            children: [
              {
                id: 'hospital-register-popup-cancel',
                type: 'button',
                config: {
                  text: 'Cancel',
                  styles: { styleTemplate: 'hosp.popup.button.secondary' },
                  click: { actionType: 'closePopup' }
                }
              },
              {
                id: 'hospital-register-popup-submit',
                type: 'button',
                disabledCondition: {
                  expression:
                    "String(firstName ?? '').trim().length === 0 || String(lastName ?? '').trim().length === 0 || String(emailId ?? '').trim().length === 0 || String(password ?? '').trim().length === 0 || String(gender ?? '').trim().length === 0 || String(mobileNumber ?? '').trim().length === 0 || (String(role ?? '').toUpperCase() === 'DOCTOR' && (String(department ?? '').trim().length === 0 || String(qualifications ?? '').trim().length === 0 || String(smcName ?? '').trim().length === 0 || String(smcRegistrationNumber ?? '').trim().length === 0)) || acceptTerms !== true",
                  mappings: {
                    firstName: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'firstName'
                    },
                    lastName: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'lastName'
                    },
                    emailId: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'emailId'
                    },
                    password: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'password'
                    },
                    address: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'address'
                    },
                    gender: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'gender'
                    },
                    mobileNumber: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'mobileNumber'
                    },
                    role: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'role'
                    },
                    department: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'department'
                    },
                    qualifications: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'qualifications'
                    },
                    smcName: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'smcName'
                    },
                    smcRegistrationNumber: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'smcRegistrationNumber'
                    },
                    acceptTerms: {
                      packageName: 'hospital',
                      key: 'RegisterForm',
                      property: 'acceptTerms'
                    }
                  }
                },
                config: {
                  text: 'Register',
                  styles: { styleTemplate: 'hosp.popup.button.primary' },
                  click: {
                    actionId: 'register-user',
                    mappings: {
                      firstName: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'firstName',
                        hideNil: true
                      },
                      lastName: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'lastName',
                        hideNil: true
                      },
                      emailId: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'emailId',
                        hideNil: true
                      },
                      password: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'password',
                        hideNil: true
                      },
                      address: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'address',
                        hideNil: true
                      },
                      gender: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'gender',
                        hideNil: true
                      },
                      mobileNumber: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'mobileNumber',
                        hideNil: true
                      },
                      role: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'role',
                        hideNil: true
                      },
                      department: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'department',
                        hideNil: true
                      },
                      qualifications: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'qualifications',
                        hideNil: true
                      },
                      smcName: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'smcName',
                        hideNil: true
                      },
                      smcRegistrationNumber: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'smcRegistrationNumber',
                        hideNil: true
                      },
                      acceptTerms: {
                        packageName: 'hospital',
                        key: 'RegisterForm',
                        property: 'acceptTerms'
                      }
                    },
                    onSuccess: {
                      actionId: 'open-login-popup-after-register',
                      mappings: {
                        identity: {
                          packageName: 'hospital',
                          key: 'RegisterForm',
                          property: 'emailId',
                          hideNil: true
                        }
                      }
                    }
                  }
                }
              }
            ]
          }
        }
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'reset-password-popup',
    title: 'Reset password',
    initializeActions: [{ actionId: 'init-password-reset-popup' }],
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-4'] },
      children: [
        {
          id: 'hospital-reset-password-popup-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-reset-password-popup-title',
                type: 'text',
                config: {
                  i18nKey: 'popup.resetPassword',
                  styles: { styleTemplate: 'hosp.popup.header.title' }
                }
              },
              {
                id: 'hospital-reset-password-popup-close',
                type: 'button',
                config: {
                  text: 'X',
                  styles: { styleTemplate: 'hosp.popup.header.closeButton' },
                  click: { actionType: 'closePopup' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-reset-password-popup-form',
          type: 'container',
          config: {
            layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-4'] },
            styles: { utilityClasses: 'w-full max-w-md mx-auto' },
            children: [
              {
                id: 'hospital-reset-password-popup-email-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-6'] },
                  children: [
                    {
                      id: 'hospital-reset-password-popup-email-label',
                      type: 'text',
                      config: {
                        text: 'Email *',
                        styles: { styleTemplate: 'hosp.form.inlineLabel', utilityClasses: 'w-44 md:w-48' }
                      }
                    },
                    {
                      id: 'hospital-reset-password-popup-email',
                      type: 'input',
                      config: {
                        mapping: { packageName: 'hospital', key: 'PasswordResetForm', property: 'emailId' },
                        placeholder: 'youremail@example.com',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-password-reset-email-id' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-reset-password-popup-old-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-6'] },
                  children: [
                    {
                      id: 'hospital-reset-password-popup-old-label',
                      type: 'text',
                      config: {
                        text: 'Current password *',
                        styles: { styleTemplate: 'hosp.form.inlineLabel', utilityClasses: 'w-44 md:w-48' }
                      }
                    },
                    {
                      id: 'hospital-reset-password-popup-old',
                      type: 'input',
                      config: {
                        mapping: { packageName: 'hospital', key: 'PasswordResetForm', property: 'oldPassword' },
                        inputType: 'password',
                        placeholder: 'Current password',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-password-reset-old-password' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-reset-password-popup-new-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-6'] },
                  children: [
                    {
                      id: 'hospital-reset-password-popup-new-label',
                      type: 'text',
                      config: {
                        text: 'New password *',
                        styles: { styleTemplate: 'hosp.form.inlineLabel', utilityClasses: 'w-44 md:w-48' }
                      }
                    },
                    {
                      id: 'hospital-reset-password-popup-new',
                      type: 'input',
                      config: {
                        mapping: { packageName: 'hospital', key: 'PasswordResetForm', property: 'newPassword' },
                        inputType: 'password',
                        placeholder: 'At least 8 characters',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-password-reset-new-password' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-reset-password-popup-confirm-row',
                type: 'container',
                config: {
                  layout: { type: 'flex', flex: ['flex', 'flex-col', 'items-stretch', 'gap-1.5', 'sm:flex-row', 'sm:items-center', 'sm:gap-6'] },
                  children: [
                    {
                      id: 'hospital-reset-password-popup-confirm-label',
                      type: 'text',
                      config: {
                        text: 'Confirm new password *',
                        styles: { styleTemplate: 'hosp.form.inlineLabel', utilityClasses: 'w-44 md:w-48' }
                      }
                    },
                    {
                      id: 'hospital-reset-password-popup-confirm',
                      type: 'input',
                      config: {
                        mapping: { packageName: 'hospital', key: 'PasswordResetForm', property: 'confirmPassword' },
                        inputType: 'password',
                        placeholder: 'Re-enter new password',
                        styles: { styleTemplate: 'hosp.form.input' },
                        labelStyles: { styleTemplate: 'hosp.form.inlineField' },
                        change: { actionId: 'set-password-reset-confirm-password' }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-reset-password-popup-error',
                type: 'text',
                condition: {
                  expression: 'errorMessage && errorMessage.length > 0',
                  mappings: {
                    errorMessage: {
                      packageName: 'hospital',
                      key: 'PasswordResetForm',
                      property: 'errorMessage'
                    }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'PasswordResetForm', property: 'errorMessage' },
                  styles: { styleTemplate: 'hosp.form.errorText' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-reset-password-popup-actions',
          type: 'container',
          config: {
            layout: { type: 'flex', flex: ['flex', 'justify-center', 'items-center', 'gap-3'] },
            children: [
              {
                id: 'hospital-reset-password-popup-cancel',
                type: 'button',
                config: {
                  text: 'Cancel',
                  styles: { styleTemplate: 'hosp.popup.button.secondary' },
                  click: { actionType: 'closePopup' }
                }
              },
              {
                id: 'hospital-reset-password-popup-submit',
                type: 'button',
                disabledCondition: {
                  expression:
                    "Boolean(saving) || String(emailId ?? '').trim().length === 0 || String(oldPassword ?? '').trim().length === 0 || String(newPassword ?? '').trim().length < 8 || String(newPassword ?? '') !== String(confirmPassword ?? '')",
                  mappings: {
                    saving: {
                      packageName: 'hospital',
                      key: 'PasswordResetForm',
                      property: 'saving'
                    },
                    emailId: {
                      packageName: 'hospital',
                      key: 'PasswordResetForm',
                      property: 'emailId'
                    },
                    oldPassword: {
                      packageName: 'hospital',
                      key: 'PasswordResetForm',
                      property: 'oldPassword'
                    },
                    newPassword: {
                      packageName: 'hospital',
                      key: 'PasswordResetForm',
                      property: 'newPassword'
                    },
                    confirmPassword: {
                      packageName: 'hospital',
                      key: 'PasswordResetForm',
                      property: 'confirmPassword'
                    }
                  }
                },
                config: {
                  text: 'Update password',
                  styles: { styleTemplate: 'hosp.popup.button.primary' },
                  click: {
                    actionId: 'submit-password-reset',
                    mappings: {
                      emailId: {
                        packageName: 'hospital',
                        key: 'PasswordResetForm',
                        property: 'emailId',
                        hideNil: true
                      },
                      oldPassword: {
                        packageName: 'hospital',
                        key: 'PasswordResetForm',
                        property: 'oldPassword',
                        hideNil: true
                      },
                      newPassword: {
                        packageName: 'hospital',
                        key: 'PasswordResetForm',
                        property: 'newPassword',
                        hideNil: true
                      },
                      confirmPassword: {
                        packageName: 'hospital',
                        key: 'PasswordResetForm',
                        property: 'confirmPassword',
                        hideNil: true
                      }
                    }
                  }
                }
              }
            ]
          }
        }
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'register-success-popup',
    title: 'Registration Success',
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-6'] },
      children: [
        {
          id: 'hospital-register-success-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-register-success-title',
                type: 'text',
                config: {
                  i18nKey: 'popup.registrationSuccess',
                  styles: { styleTemplate: 'hosp.popup.header.title' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-register-success-message',
          type: 'text',
          config: {
            mapping: { packageName: 'hospital', key: 'RegisterForm', property: 'registerSuccessMessage' },
            styles: { styleTemplate: 'hosp.section.subheading', utilityClasses: 'block text-center' }
          }
        },
        {
          id: 'hospital-register-success-actions',
          type: 'container',
          config: {
            layout: { type: 'flex', flex: ['flex', 'justify-center', 'items-center'] },
            children: [
              {
                id: 'hospital-register-success-ok',
                type: 'button',
                config: {
                  text: 'Ok',
                  styles: { styleTemplate: 'hosp.popup.button.primary' },
                  click: { actionId: 'ack-register-success' }
                }
              }
            ]
          }
        }
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'appointment-popup',
    title: 'Book an Appointment',
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-4'] },
      children: [
        {
          id: 'hospital-popup-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-popup-title',
                type: 'text',
                config: {
                  i18nKey: 'popup.bookAppointment',
                  styles: { styleTemplate: 'hosp.popup.header.title' }
                }
              },
              {
                id: 'hospital-popup-close',
                type: 'button',
                config: {
                  text: 'X',
                  styles: { styleTemplate: 'hosp.popup.header.closeButton' },
                  click: { actionType: 'closePopup' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-popup-divider',
          type: 'container',
          config: {
            styles: { utilityClasses: 'h-px w-full bg-ink-200' },
            children: []
          }
        },
        {
          id: 'hospital-popup-form-grid',
          type: 'container',
          config: {
            layout: { type: 'grid', grid: ['grid', 'grid-cols-1', 'md:grid-cols-2', 'gap-4'] },
            children: [
              {
                id: 'hospital-popup-full-name',
                type: 'input',
                config: {
                  labelI18nKey: 'appointment.form.patientName',
                  placeholderI18nKey: 'appointment.form.patientNamePlaceholder',
                  mapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'patientName' },
                  change: { actionId: 'set-appointment-patient-field', data: { field: 'patientName' } },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-email',
                type: 'input',
                config: {
                  labelI18nKey: 'appointment.form.email',
                  placeholderI18nKey: 'appointment.form.emailPlaceholder',
                  mapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'patientEmail' },
                  change: { actionId: 'set-appointment-patient-field', data: { field: 'patientEmail' } },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-phone',
                type: 'input',
                config: {
                  labelI18nKey: 'appointment.form.phone',
                  placeholderI18nKey: 'appointment.form.phonePlaceholder',
                  mapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'patientPhone' },
                  change: { actionId: 'set-appointment-patient-field', data: { field: 'patientPhone' } },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-age',
                type: 'input',
                config: {
                  labelI18nKey: 'appointment.form.ageYears',
                  placeholderI18nKey: 'appointment.form.ageMax20Placeholder',
                  inputType: 'text',
                  inputMode: 'numeric',
                  pattern: '[0-9]*',
                  numericOnly: true,
                  maxlength: 2,
                  mapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'ageGroup' },
                  change: { actionId: 'set-appointment-age', data: { maxAge: 20 } },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-appointment-department',
                type: 'dropdown',
                config: {
                  labelI18nKey: 'appointment.form.department',
                  mapping: { packageName: 'hospital', key: 'AppointmentDepartments', property: 'list' },
                  valueMapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'department' },
                  change: { actionId: 'set-appointment-department' },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-appointment-doctor-disabled',
                type: 'dropdown',
                condition: {
                  expression: "!department || String(department).trim().length === 0",
                  mappings: {
                    department: {
                      packageName: 'hospital',
                      key: 'AppointmentForm',
                      property: 'department'
                    }
                  }
                },
                config: {
                  labelI18nKey: 'appointment.form.doctorSelectDepartment',
                  disabled: true,
                  options: [],
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-appointment-doctor',
                type: 'dropdown',
                condition: {
                  expression: "department && String(department).trim().length > 0",
                  mappings: {
                    department: {
                      packageName: 'hospital',
                      key: 'AppointmentForm',
                      property: 'department'
                    }
                  }
                },
                config: {
                  labelI18nKey: 'appointment.form.doctor',
                  mapping: { packageName: 'hospital', key: 'AppointmentDoctors', property: 'list' },
                  valueMapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'doctor' },
                  change: { actionId: 'set-appointment-doctor' },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-appointment-doctor-load-error',
                type: 'text',
                condition: {
                  expression: 'doctorLoadError && doctorLoadError.length > 0',
                  mappings: {
                    doctorLoadError: {
                      packageName: 'hospital',
                      key: 'AppointmentForm',
                      property: 'doctorLoadError'
                    }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'doctorLoadError' },
                  styles: {
                    styleTemplate: 'hosp.form.errorText',
                    utilityClasses: 'ml-0 md:col-start-2'
                  }
                }
              },
              {
                id: 'hospital-popup-date-disabled',
                type: 'date-picker',
                condition: {
                  expression: "!department || String(department).trim().length === 0 || !doctor || String(doctor).trim().length === 0",
                  mappings: {
                    department: { packageName: 'hospital', key: 'AppointmentForm', property: 'department' },
                    doctor: { packageName: 'hospital', key: 'AppointmentForm', property: 'doctor' }
                  }
                },
                config: {
                  labelI18nKey: 'appointment.form.preferredDate',
                  disabled: true,
                  min: todayDateInputValue,
                  unavailableDatesMapping: {
                    packageName: 'hospital',
                    key: 'AppointmentDateAvailability',
                    property: 'unavailableDates'
                  },
                  slotCountsMapping: {
                    packageName: 'hospital',
                    key: 'AppointmentDateAvailability',
                    property: 'slotCounts'
                  },
                  change: { actionId: 'set-appointment-date' },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-date',
                type: 'date-picker',
                condition: {
                  expression: "department && String(department).trim().length > 0 && doctor && String(doctor).trim().length > 0",
                  mappings: {
                    department: { packageName: 'hospital', key: 'AppointmentForm', property: 'department' },
                    doctor: { packageName: 'hospital', key: 'AppointmentForm', property: 'doctor' }
                  }
                },
                config: {
                  labelI18nKey: 'appointment.form.preferredDate',
                  min: todayDateInputValue,
                  unavailableDatesMapping: {
                    packageName: 'hospital',
                    key: 'AppointmentDateAvailability',
                    property: 'unavailableDates'
                  },
                  slotCountsMapping: {
                    packageName: 'hospital',
                    key: 'AppointmentDateAvailability',
                    property: 'slotCounts'
                  },
                  change: { actionId: 'set-appointment-date' },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-time-slot-disabled',
                type: 'dropdown',
                condition: {
                  expression:
                    "!doctor || String(doctor).trim().length === 0 || !preferredDate || String(preferredDate).trim().length === 0",
                  mappings: {
                    doctor: { packageName: 'hospital', key: 'AppointmentForm', property: 'doctor' },
                    preferredDate: {
                      packageName: 'hospital',
                      key: 'AppointmentForm',
                      property: 'preferredDate'
                    }
                  }
                },
                config: {
                  labelI18nKey: 'appointment.form.preferredTimeSlot',
                  disabled: true,
                  mapping: { packageName: 'hospital', key: 'AppointmentTimeSlots', property: 'list' },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-time-slot',
                type: 'dropdown',
                condition: {
                  expression:
                    "doctor && String(doctor).trim().length > 0 && preferredDate && String(preferredDate).trim().length > 0",
                  mappings: {
                    doctor: { packageName: 'hospital', key: 'AppointmentForm', property: 'doctor' },
                    preferredDate: {
                      packageName: 'hospital',
                      key: 'AppointmentForm',
                      property: 'preferredDate'
                    }
                  }
                },
                config: {
                  labelI18nKey: 'appointment.form.preferredTimeSlot',
                  mapping: { packageName: 'hospital', key: 'AppointmentTimeSlots', property: 'list' },
                  valueMapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'preferredTimeSlot' },
                  change: { actionId: 'set-appointment-time-slot' },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-time-slot-empty-hint',
                type: 'text',
                condition: {
                  expression: 'slotAvailabilityMessage && String(slotAvailabilityMessage).trim().length > 0',
                  mappings: {
                    slotAvailabilityMessage: {
                      packageName: 'hospital',
                      key: 'AppointmentForm',
                      property: 'slotAvailabilityMessage'
                    }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'slotAvailabilityMessage' },
                  styles: {
                    utilityClasses: 'mt-1 block w-full text-left text-sm text-red-600 md:col-start-2'
                  }
                }
              },
              {
                id: 'hospital-popup-notes',
                type: 'input',
                config: {
                  labelI18nKey: 'appointment.form.additionalNotes',
                  inputType: 'textarea',
                  rows: 5,
                  placeholderI18nKey: 'appointment.form.notesPlaceholder',
                  change: { actionId: 'set-appointment-notes' },
                  styles: { styleTemplate: 'hosp.form.textarea' }
                }
              },
              {
                id: 'hospital-popup-prescription-upload',
                type: 'input',
                config: {
                  labelI18nKey: 'appointment.form.priorDocs',
                  inputType: 'file',
                  accept: 'image/*',
                  multiple: true,
                  change: { actionId: 'set-appointment-prescriptions' },
                  styles: { styleTemplate: 'hosp.form.input' }
                }
              },
              {
                id: 'hospital-popup-prescription-upload-error',
                type: 'text',
                condition: {
                  expression: 'prescriptionUploadError && prescriptionUploadError.length > 0',
                  mappings: {
                    prescriptionUploadError: {
                      packageName: 'hospital',
                      key: 'AppointmentForm',
                      property: 'prescriptionUploadError'
                    }
                  }
                },
                config: {
                  mapping: { packageName: 'hospital', key: 'AppointmentForm', property: 'prescriptionUploadError' },
                  styles: {
                    styleTemplate: 'hosp.form.errorText',
                    utilityClasses: 'ml-0 md:col-start-2'
                  }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-popup-actions',
          type: 'container',
          config: {
            layout: { type: 'flex', flex: ['flex', 'items-center', 'justify-center', 'gap-3', 'flex-wrap'] },
            children: [
              {
                id: 'hospital-popup-cancel',
                type: 'button',
                config: {
                  text: 'Cancel',
                  styles: { styleTemplate: 'hosp.popup.button.secondary' },
                  click: { actionType: 'closePopup' }
                }
              },
              {
                id: 'hospital-popup-submit',
                type: 'button',
                config: {
                  text: 'Submit Request',
                  styles: { styleTemplate: 'hosp.popup.button.primary' },
                  click: {
                    actionId: 'book-appointment',
                    onSuccess: {
                      actionType: 'showPopup',
                      popup: {
                        packageName: 'hospital',
                        pageId: 'appointment-success-popup',
                        title: 'Appointment Success'
                      }
                    }
                  }
                }
              }
            ]
          }
        }
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'appointment-success-popup',
    title: 'Appointment Success',
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-6'] },
      children: [
        {
          id: 'hospital-appointment-success-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-appointment-success-title',
                type: 'text',
                config: {
                  i18nKey: 'popup.appointmentCreated',
                  styles: { styleTemplate: 'hosp.popup.header.title' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-appointment-success-message',
          type: 'text',
          config: {
            text: 'The appointment got successfully created. Please view your dashboard to see the info about the appointment.',
            styles: { styleTemplate: 'hosp.section.subheading', utilityClasses: 'block text-center' }
          }
        },
        {
          id: 'hospital-appointment-success-actions',
          type: 'container',
          config: {
            layout: { type: 'flex', flex: ['flex', 'justify-center', 'items-center'] },
            children: [
              {
                id: 'hospital-appointment-success-ok',
                type: 'button',
                config: {
                  text: 'Ok',
                  styles: { styleTemplate: 'hosp.popup.button.primary' },
                  click: { actionType: 'closePopup' }
                }
              }
            ]
          }
        }
      ]
    }
  },
  hospitalBookAppointmentPage,
  hospitalBookAppointmentPopupPage,
  hospitalEprescriptionPopupPage,
  hospitalAppointmentGrowthPopupPage,
  hospitalProfilePage,
  hospitalTermsPage,
  hospitalPrivacyPage,
  {
    packageName: 'hospital',
    pageId: 'appointment-receipts-popup',
    title: 'Appointment Receipts',
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-4'] },
      children: [
        {
          id: 'hospital-receipts-popup-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-receipts-popup-title',
                type: 'text',
                config: { i18nKey: 'popup.receipts', styles: { styleTemplate: 'hosp.popup.header.title' } }
              },
              {
                id: 'hospital-receipts-popup-close',
                type: 'button',
                config: {
                  text: 'X',
                  styles: { styleTemplate: 'hosp.popup.header.closeButton' },
                  click: { actionId: 'close-appointment-receipt-viewer' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-receipts-popup-scroll-shell',
          type: 'container',
          config: {
            styles: { utilityClasses: 'max-h-[60vh] overflow-y-auto rounded-2xl border border-line bg-ink-50 p-3' },
            children: [
              {
                id: 'hospital-receipts-popup-empty',
                type: 'text',
                condition: {
                  expression: '!items || items.length === 0',
                  mappings: {
                    items: { packageName: 'hospital', key: 'DashboardReceiptViewer', property: 'items' }
                  }
                },
                config: {
                  text: 'No receipts found for this appointment.',
                  styles: { utilityClasses: 'text-sm text-ink-600' }
                }
              },
              {
                id: 'hospital-receipts-popup-list',
                type: 'list',
                condition: {
                  expression: 'items && items.length > 0',
                  mappings: {
                    items: { packageName: 'hospital', key: 'DashboardReceiptViewer', property: 'items' }
                  }
                },
                config: {
                  listStyleTemplate: 'hosp.section.stack',
                  mapping: { packageName: 'hospital', key: 'DashboardReceiptViewer', property: 'items' },
                  itemTemplate: {
                    layoutTemplate: 'hosp.section.stack',
                    styles: { utilityClasses: 'rounded-xl border border-line bg-surface p-3 mb-3' },
                    children: [
                      {
                        id: 'hospital-receipts-popup-item-file-name',
                        type: 'text',
                        config: {
                          text: '{{fileName}}',
                          styles: { utilityClasses: 'text-xs font-semibold text-ink-700 mb-2' }
                        }
                      },
                      {
                        id: 'hospital-receipts-popup-item-image',
                        type: 'image',
                        config: {
                          src: '{{src}}',
                          alt: '{{fileName}}',
                          styles: { utilityClasses: 'w-full rounded-md border border-ink-100 bg-white object-contain max-h-[42vh]' }
                        }
                      },
                      {
                        id: 'hospital-receipts-popup-item-actions',
                        type: 'container',
                        config: {
                          layout: { type: 'flex', flex: ['flex', 'items-center', 'justify-end', 'gap-2', 'mt-2'] },
                          children: [
                            {
                              id: 'hospital-receipts-popup-item-download',
                              type: 'button',
                              config: {
                                text: '{{downloadActionIcon}}',
                                title: 'Download',
                                styles: {
                                  utilityClasses:
                                    'rounded-md border border-brand-500 px-2 py-1 text-xs leading-none text-brand-700 hover:bg-brand-50'
                                },
                                click: {
                                  actionId: 'download-appointment-receipt',
                                  data: { src: '{{src}}', fileName: '{{fileName}}' }
                                }
                              }
                            },
                            {
                              id: 'hospital-receipts-popup-item-delete',
                              type: 'button',
                              config: {
                                text: '{{deleteActionIcon}}',
                                hiddenWhenEmptyText: true,
                                title: 'Delete',
                                styles: {
                                  utilityClasses:
                                    'rounded-md border border-rose-400 px-2 py-1 text-xs leading-none text-rose-700 hover:bg-rose-50'
                                },
                                click: {
                                  actionId: 'delete-appointment-receipt-item',
                                  data: { receiptId: '{{id}}' }
                                }
                              }
                            }
                          ]
                        }
                      }
                    ]
                  }
                }
              }
            ]
          }
        }
      ]
    }
  }
  ,
  {
    packageName: 'hospital',
    pageId: 'chat',
    title: 'Chat',
    titleKey: 'page.chat.title',
    initializeActions: [{ actionId: 'set-home-header-active' }, { actionId: 'chat-connect' }],
    container: {
      layoutTemplate: 'hosp.page.root',
      children: [
        ...hospitalPublicChromeTop,
        {
          id: 'hospital-chat-main',
          type: 'container',
          config: {
            styles: { utilityClasses: 'w-full min-w-0 flex-1 min-h-0 flex flex-col py-2 sm:py-6' },
            children: [
              {
                id: 'hospital-chat-page-patient-quicklinks',
                type: 'container',
                condition: {
                  expression:
                    "userId && String(userId).trim().length > 0 && String(role ?? '').toUpperCase() !== 'ADMIN' && String(role ?? '').toUpperCase() !== 'DOCTOR'",
                  mappings: {
                    userId: { packageName: 'hospital', key: 'AuthSession', property: 'userId' },
                    role: { packageName: 'hospital', key: 'AuthSession', property: 'role' }
                  }
                },
                config: {
                  layout: {
                    type: 'flex',
                    flex: ['flex', 'flex-col', 'gap-2', 'sm:flex-row', 'sm:flex-wrap', 'w-full', 'max-w-2xl', 'mb-4']
                  },
                  children: [
                    {
                      id: 'hospital-chat-page-quick-appointment',
                      type: 'button',
                      config: {
                        i18nKey: 'chat.quick.setAppointment',
                        styles: {
                          utilityClasses:
                            'w-full sm:flex-1 min-w-0 rounded-full border border-brand-200 bg-surface px-4 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50'
                        },
                        click: { actionId: 'open-appointment-popup' }
                      }
                    },
                    {
                      id: 'hospital-chat-page-quick-profile',
                      type: 'button',
                      config: {
                        i18nKey: 'chat.quick.userProfile',
                        styles: {
                          utilityClasses:
                            'w-full sm:flex-1 min-w-0 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink-800 hover:bg-ink-50'
                        },
                        click: {
                          actionId: 'set-profile-header-active',
                          onSuccess: { actionType: 'navigate', navigate: { packageName: 'hospital', pageId: 'profile' } }
                        }
                      }
                    }
                  ]
                }
              },
              {
                id: 'hospital-chat-root',
                type: 'chat',
                config: {
                  enableSmartAi: true,
                  setModeAction: { actionId: 'chat-set-mode' },
                  aiShowDisclaimerAction: { actionId: 'chat-ai-show-disclaimer-once' },
                  aiDismissDisclaimerAction: { actionId: 'chat-ai-dismiss-disclaimer' },
                  aiStartChatAction: { actionId: 'chat-ai-start' },
                  aiSendMessageAction: { actionId: 'chat-ai-send-message' },
                  startChatAction: { actionId: 'chat-start' },
                  acceptSupportRequestAction: { actionId: 'chat-support-accept' },
                  rejectSupportRequestAction: { actionId: 'chat-support-reject' },
                  sendMessageAction: { actionId: 'chat-send-message' },
                  editMessageAction: { actionId: 'chat-edit-message' },
                  supportUserId: 'support',
                  autoStart: false,
                  termsUrl: '/terms'
                }
              }
            ]
          }
        },
        hospitalSiteFooter('hospital-chat-footer', '', {
          taglineI18nKey: 'footer.tagline.chat'
        })
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'chat-popup',
    title: 'Chat',
    titleKey: 'page.chat.title',
    initializeActions: [{ actionId: 'chat-connect' }],
    container: {
      layout: {
        type: 'flex',
        flex: ['flex', 'flex-col', 'h-full', 'min-h-0', 'min-w-0', 'max-w-full', 'max-h-full', 'overflow-hidden']
      },
      children: [
        {
          id: 'hospital-chat-popup-header',
          type: 'container',
          config: {
            layout: { type: 'flex', flex: ['flex', 'items-center', 'justify-between'] },
            styles: { utilityClasses: 'shrink-0 px-4 py-3 border-b border-line bg-surface' },
            children: [
              {
                id: 'hospital-chat-popup-title',
                type: 'text',
                config: {
                  i18nKey: 'chat.title',
                  styles: { utilityClasses: 'text-base font-semibold text-ink-900' }
                }
              },
              {
                id: 'hospital-chat-popup-close',
                type: 'button',
                config: {
                  text: 'X',
                  styles: { utilityClasses: 'rounded-full px-3 py-2 text-sm font-semibold text-ink-700 hover:bg-ink-100' },
                  click: { actionType: 'closePopup' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-chat-popup-patient-quicklinks',
          type: 'container',
          condition: {
            expression:
              "userId && String(userId).trim().length > 0 && String(role ?? '').toUpperCase() !== 'ADMIN' && String(role ?? '').toUpperCase() !== 'DOCTOR'",
            mappings: {
              userId: { packageName: 'hospital', key: 'AuthSession', property: 'userId' },
              role: { packageName: 'hospital', key: 'AuthSession', property: 'role' }
            }
          },
          config: {
            layout: {
              type: 'flex',
              flex: ['flex', 'flex-col', 'gap-2', 'sm:flex-row', 'sm:flex-wrap', 'shrink-0', 'px-4', 'py-2.5', 'border-b', 'border-ink-100', 'bg-ink-50']
            },
            children: [
              {
                id: 'hospital-chat-popup-quick-appointment',
                type: 'button',
                config: {
                  i18nKey: 'chat.quick.setAppointment',
                  styles: {
                    utilityClasses:
                      'w-full sm:flex-1 min-w-0 rounded-full border border-brand-200 bg-surface px-4 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50'
                  },
                  click: { actionId: 'open-appointment-popup' }
                }
              },
              {
                id: 'hospital-chat-popup-quick-profile',
                type: 'button',
                config: {
                  i18nKey: 'chat.quick.userProfile',
                  styles: {
                    utilityClasses:
                      'w-full sm:flex-1 min-w-0 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink-800 hover:bg-ink-50'
                  },
                  click: {
                    actionType: 'closePopup',
                    onSuccess: {
                      actionId: 'set-profile-header-active',
                      onSuccess: { actionType: 'navigate', navigate: { packageName: 'hospital', pageId: 'profile' } }
                    }
                  }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-chat-popup-body-shell',
          type: 'container',
          config: {
            styles: { utilityClasses: 'flex min-h-0 flex-1 flex-col overflow-hidden' },
            children: [
              {
                id: 'hospital-chat-popup-body',
                type: 'chat',
                config: {
                  enableSmartAi: true,
                  setModeAction: { actionId: 'chat-set-mode' },
                  aiShowDisclaimerAction: { actionId: 'chat-ai-show-disclaimer-once' },
                  aiDismissDisclaimerAction: { actionId: 'chat-ai-dismiss-disclaimer' },
                  aiStartChatAction: { actionId: 'chat-ai-start' },
                  aiSendMessageAction: { actionId: 'chat-ai-send-message' },
                  startChatAction: { actionId: 'chat-start' },
                  acceptSupportRequestAction: { actionId: 'chat-support-accept' },
                  rejectSupportRequestAction: { actionId: 'chat-support-reject' },
                  sendMessageAction: { actionId: 'chat-send-message' },
                  editMessageAction: { actionId: 'chat-edit-message' },
                  supportUserId: 'support',
                  autoStart: false,
                  embedded: true,
                  termsUrl: '/terms',
                  styles: { utilityClasses: 'w-full max-w-full min-w-0 h-full min-h-0' }
                }
              }
            ]
          }
        }
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'doctor-working-slots',
    title: 'Set working time slots',
    titleKey: 'dashboard.workingSlots.title',
    initializeActions: [
      { actionId: 'set-dashboard-nav-working-slots', data: { preserveOnInit: true } },
      { actionId: 'set-dashboard-header-active' },
      { actionId: 'init-doctor-working-slots' },
      { actionType: 'navigate', navigate: { packageName: 'hospital', pageId: 'dashboard' } }
    ],
    container: {
      layoutTemplate: 'hosp.page.root',
      children: [
        {
          id: 'hospital-doctor-working-slots-redirect',
          type: 'container',
          config: {
            styles: { utilityClasses: 'sr-only' },
            children: []
          }
        }
      ]
    }
  },
  {
    packageName: 'hospital',
    pageId: 'video-call-popup',
    title: 'Video Call',
    initializeActions: [
      { actionId: 'call-connect' },
      { actionId: 'hospital-prepare-video-session' },
      { actionId: 'call-send-appointment-invite' }
    ],
    container: {
      layout: { type: 'flex', flex: ['flex', 'flex-col', 'gap-4'] },
      children: [
        {
          id: 'hospital-video-call-popup-header',
          type: 'container',
          config: {
            layoutTemplate: 'hosp.popup.header',
            children: [
              {
                id: 'hospital-video-call-popup-title',
                type: 'text',
                config: { i18nKey: 'popup.videoCall', styles: { styleTemplate: 'hosp.popup.header.title' } }
              },
              {
                id: 'hospital-video-call-popup-close',
                type: 'button',
                config: {
                  text: 'X',
                  styles: { styleTemplate: 'hosp.popup.header.closeButton' },
                  click: { actionId: 'call-end' }
                }
              }
            ]
          }
        },
        {
          id: 'hospital-video-call-popup-body',
          type: 'video-call',
          config: {
            acceptAction: { actionId: 'call-accept' },
            rejectAction: { actionId: 'call-reject' },
            endAction: { actionId: 'call-end' },
            heartbeatAction: { actionId: 'call-heartbeat' }
          }
        }
      ]
    }
  }
];
