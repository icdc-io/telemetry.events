export const EVENTS_FETCH = 'EVENTS_FETCH';

export const eventsUrl = (search, pageLimit, pageOffset, from, to) => `/events?page[limit]=${pageLimit}&page[offset]=${pageOffset}&filter[from]=${from}&filter[to]=${to}&filter[search]=${search}`;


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
