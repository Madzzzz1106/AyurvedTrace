import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      // Nav
      nav: {
        home: 'Home',
        track: 'Track Herbs',
        collect: 'Collection',
        process: 'Processing',
        dashboard: 'Dashboard',
        qrPortal: 'QR Portal'
      },
      // same
      common: {
        loading: 'Loading...',
        error: 'Error',
        success: 'Success',
        cancel: 'Cancel',
        save: 'Save',
        delete: 'Delete',
        edit: 'Edit',
        view: 'View',
        search: 'Search',
        filter: 'Filter',
        export: 'Export',
        download: 'Download',
        upload: 'Upload',
        submit: 'Submit',
        back: 'Back',
        next: 'Next',
        previous: 'Previous',
        close: 'Close',
        confirm: 'Confirm',
        yes: 'Yes',
        no: 'No'
      }
    }
  }
}

// it is initialized here -
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  })

export default i18n
