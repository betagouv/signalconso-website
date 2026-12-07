'use client'
import {appConfig} from '@/core/appConfig'
import {Footer} from '@codegouvfr/react-dsfr/Footer'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {HTMLAttributeAnchorTarget} from 'react'
import {pagesDefs} from '../core/pagesDefinitions'
import {useI18n} from '../i18n/I18n'
import buildMenuLink from '../utils/menuLinks'

export const urlServicePublicPlus = `https://www.plus.transformation.gouv.fr/experience/step_1?pk_campaign=DGCCRF`

export function ScFooter() {
  const {m, currentLang} = useI18n()
  const pathName = usePathname() ?? ''

  function link(url: string, text: string, target?: HTMLAttributeAnchorTarget) {
    return buildMenuLink(currentLang, pathName, url, text, target)
  }

  // SC-70 : plus de listes de liens (actualités, thématiques...), plus de logo DGCCRF ni de lien « Actualités » :
  // le logo République Française mène au portail conso.gouv.fr, avec sa présentation
  return (
    <>
      <FollowUs />
      <Footer
        brandTop={<RepubliqueFrancaise />}
        contentDescription={m.footer.consoGouvText}
        websiteMapLinkProps={{href: `/${currentLang}${pagesDefs.planDuSite.url}`}}
        accessibility="partially compliant"
        accessibilityLinkProps={{href: `/${currentLang}${pagesDefs.accessibilite.url}`}}
        termsLinkProps={{href: `/${currentLang}${pagesDefs.conditionsGeneralesUtilisation.url}`}}
        homeLinkProps={
          {
            href: pagesDefs.consoGouv.url,
            // react-dsfr ouvre les liens externes dans un nouvel onglet par défaut : on veut une redirection (même onglet)
            target: '_self',
            // The accessibility audit told us not to put a title attribute here
            // The types ask for it but it still works without it
          } as any
        }
        bottomItems={[
          link(pagesDefs.suiviEtViePrivee.url, m.footer.privacyTitle),
          link(pagesDefs.cookies.url, m.footer.cookiesTitle),
          {
            text: m.footer.connexionLinkTitle,
            linkProps: {
              href: pagesDefs.espaceProConnexion.url,
              target: '_self',
            },
          },
          {
            text: m.footer.servicePublicPlusLinkTitle,
            linkProps: {
              href: urlServicePublicPlus,
            },
          },
          ...(appConfig.showOutilsInternes ? [link(pagesDefs.outils.url, 'Outils à usage interne')] : []),
        ]}
      />
    </>
  )
}

// En se basant sur https://www.diplomatie.gouv.fr/en/
// On ne traduit pas République Française
function RepubliqueFrancaise() {
  return (
    <>
      République <br /> Française
    </>
  )
}

function FollowUs() {
  const {m} = useI18n()
  // not in react-dsfr yet
  return (
    <div className="fr-follow">
      <div className="fr-container">
        <div className="fr-grid-row">
          <div className="fr-col-12">
            <div className="fr-follow__social">
              <p className="fr-h5" dangerouslySetInnerHTML={{__html: m.footer.suivezNous}} />
              <ul className="fr-btns-group">
                <li>
                  <Link
                    className="fr-btn--facebook fr-btn"
                    href="https://www.facebook.com/DGCCRF"
                    target="_blank"
                    title={m.footer.facebookTitle}
                  >
                    facebook
                  </Link>
                </li>
                <li>
                  <Link
                    className="fr-btn--twitter-x fr-btn"
                    href="https://x.com/SignalConso"
                    target="_blank"
                    title={m.footer.twitterTitle}
                  >
                    X
                  </Link>
                </li>
                <li>
                  <Link
                    className="fr-btn--instagram fr-btn"
                    href="https://www.instagram.com/dgccrf_off/"
                    target="_blank"
                    title={m.footer.instagramTitle}
                  >
                    instagram
                  </Link>
                </li>
                <li>
                  <Link
                    className="fr-btn--linkedin fr-btn"
                    href="https://www.linkedin.com/company/dgccrf/"
                    target="_blank"
                    title={m.footer.linkedinTitle}
                  >
                    linkedin
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
