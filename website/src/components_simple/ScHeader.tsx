'use client'

import {appConfig} from '@/core/appConfig'
import Header from '@codegouvfr/react-dsfr/Header'
import {useEffect} from 'react'
import {pagesDefs} from '../core/pagesDefinitions'
import {useI18n} from '../i18n/I18n'
import {SwitchLang} from './SwitchLang'

export function ScHeader() {
  const {m} = useI18n()

  useEffect(() => {
    // Avec un serviceTitle, react-dsfr ne met plus de lien sur le logo : c'est le lien du nom du service
    // qui couvre toute la zone (classe fr-enlarge-link), il porte donc le libellé d'accessibilité
    const logoLink = document.querySelector('.fr-header__service a')
    if (logoLink) {
      // accessibility audit asked for this
      logoLink.setAttribute('aria-label', m.header.logoLinkLabel)
    }
  }, [])

  return (
    <>
      <Header
        brandTop={
          // En se basant sur https://www.diplomatie.gouv.fr/en/
          // On ne traduit pas République Française
          <>
            République
            <br />
            Française
          </>
        }
        homeLinkProps={
          {
            // SC-70 : le logo République Française et le nom du service mènent au portail conso.gouv.fr
            href: pagesDefs.consoGouv.url,
            // react-dsfr ouvre les liens externes dans un nouvel onglet par défaut : on veut une redirection (même onglet)
            target: '_self',
            // The accessibility audit told us not to put a title attribute here
            // The types ask for it but it still works without it
          } as any
        }
        serviceTitle={
          <>
            Conso.gouv.<em>fr</em>
          </>
        }
        serviceTagline={m.header.consoGouvTagline}
        quickAccessItems={[
          {
            iconId: 'fr-icon-briefcase-line',
            linkProps: {
              href: pagesDefs.espaceProWelcome.url,
              target: '_self',
            },
            text: m.header.connexionLinkTitle,
          },
          <SwitchLang key={'switchLang'} />,
        ]}
        // SC-70 : seule l'entrée « Aide » subsiste, elle mène à l'aide du portail conso.gouv.fr
        navigation={[
          {
            isActive: false,
            linkProps: {
              href: pagesDefs.consoGouvAide.url,
              target: '_blank',
            },
            text: m.header.centreAideLinkTitle,
          },
        ]}
      />
      <EnvMarker />
    </>
  )
}

function EnvMarker() {
  const DEV = 'dév'
  const marker = appConfig.envMarker ?? (appConfig.isDev ? DEV : null)
  const isDev = marker === DEV
  if (marker) {
    return (
      <>
        <div className={`fixed top-0 z-[999] bg-green-700/50 pointer-events-none w-full flex justify-center py-2`}>
          <div className="fr-container ">
            <div
              className={`w-fit p-1 ${isDev ? `bg-white text-green-700 font-bold uppercase serif text-2xl` : 'text-white text-base bg-green-700'}`}
            >
              {marker}
            </div>
          </div>
        </div>
      </>
    )
  }
  return null
}
