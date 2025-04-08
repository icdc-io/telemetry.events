export const EVENTS_FETCH = 'EVENTS_FETCH';
export const EVENT_FETCH = 'EVENT_FETCH';
export const EVENTS_TOTAL_COUNT = 'EVENTS_TOTAL_COUNT';
export const SELECT_EVENTS = 'SELECT_EVENTS';
export const REMOVE_SELECTED_EVENTS = 'REMOVE_SELECTED_EVENTS';
export const eventsUrl = (queryData) => `/events${queryData}`;
export const eventUrl = (id) => `/events/${id}`;
export const eventsExportUrl = (queryData) => `/events/download${queryData}`;

export const notificationMessages = {
  en: {
    sucEditNotif: 'Changes saved',
    errNotif: 'An error has occurred',
    sucDeleteNotif: 'Deletion completed.',
    errDeleteNotif: 'Deletion failed.',
    sucInstallNotif: 'Installation completed.',
    errInstallNotif: 'Installation failed.',
    sucUpdateNotif: 'Update completed.',
    errUpdateNotif: 'Update failed.',
    sucDowngradeNotif: 'Downgrade completed.',
    errDowngradeNotif: 'Downgrade failed.',
    sucReleaseNotif: 'Release completed.',
    errReleaseNotif: 'Release failed',
  },
  ru: {
    sucEditNotif: 'Изменения сохранены',
    errNotif: 'Произошла ошибка',
    sucDeleteNotif: 'Удаление завершено.',
    errDeleteNotif: 'Удаление не удалось.',
    sucInstallNotif: 'Установка завершена.',
    errInstallNotif: 'Установка не удалась',
    sucUpdateNotif: 'Обновление завершено.',
    errUpdateNotif: 'Обновление не удалось.',
    sucDowngradeNotif: 'Откат завершен.',
    errDowngradeNotif: 'Откат не удался.',
    sucReleaseNotif: 'Release completed.',
    errReleaseNotif: 'Release failed',
  }
};
