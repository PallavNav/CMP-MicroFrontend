import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ns1 from './en.json'
import ns2 from './de.json'
i18n.use(initReactI18next).init({
  fallbackLng: 'en',

  resources: {
    en: {
      translations: ns1,
    },
    de: {
      translations: ns2,
    },
  },
  ns: ['translations'],
  defaultNS: 'translations',
})

i18n.languages = ['en', 'de']

export default i18n
