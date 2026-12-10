import {ContentPageContainer} from '@/components_simple/PageContainers'
import Link from 'next/link'
import {pagesDefs} from '../core/pagesDefinitions'
import {getI18n} from '../i18n/I18nDictionnary'
import {Metadata} from 'next'
import {AppLang} from '../i18n/localization/AppLangs'

export function getMetadata(lang: AppLang): Metadata {
  const {messages: m} = getI18n(lang)

  return {
    title: m.titleAndDescriptions.cookies.title,
    description: m.titleAndDescriptions.cookies.description,
  }
}

export const Cookies = ({params}: any) => {
  const {messages: m} = getI18n(params.lang)

  return (
    <ContentPageContainer>
      <h1>{m.cookies.gestionTitre}</h1>
      <h2 className="fr-h4">{m.cookies.banniereTitre}</h2>
      <p>{m.cookies.banniereContenu}</p>
      <p>{m.cookies.respectLoiContenu}</p>
      <p>{m.cookies.cookiesTechniques}</p>
      <h2 className="fr-h4">{m.cookies.definitionTitre}</h2>
      <p>{m.cookies.definition}</p>
      <h3 className="fr-h6">{m.cookies.natureTitre}</h3>
      <p>{m.cookies.natureContenu}</p>
      <h3 className="fr-h6">{m.cookies.listeTitre}</h3>
      <p>{m.cookies.listeDescription}</p>
      <table className="fr-table">
        <thead>
          <tr>
            <th>{m.cookies.nomCookie}</th>
            <th>{m.cookies.finalite}</th>
            <th>{m.cookies.dureeConservation}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>etuix</td>
            <td>{m.cookies.finaliteEulerian}</td>
            <td>{m.cookies.dureeConservationEulerian}</td>
          </tr>
          <tr>
            <td>_pk_id</td>
            <td>{m.cookies.finaliteMatomo}</td>
            <td>{m.cookies.dureeConservationMatomo1}</td>
          </tr>
          <tr>
            <td>_pk_ref</td>
            <td>{m.cookies.finaliteMatomo}</td>
            <td>{m.cookies.dureeConservationMatomo2}</td>
          </tr>
          <tr>
            <td>_pk_session</td>
            <td>{m.cookies.finaliteMatomo}</td>
            <td>{m.cookies.dureeConservationMatomo3}</td>
          </tr>
          <tr>
            <td>NEXT_LANG</td>
            <td>{m.cookies.finaliteSC}</td>
            <td>{m.cookies.dureeConservationLang}</td>
          </tr>
        </tbody>
      </table>
      <br />
      <p>{m.cookies.mieuxServirContenu}</p>
      <p>
        {m.cookies.donneesCollecteesContenu1}
        <br />
        {m.cookies.donneesCollecteesContenu2}
      </p>
      <p>
        {m.cookies.outilEulerian}(
        <Link target="_blank" href="https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience">
          {m.cookies.outilEulerianLink}
        </Link>
        ).
      </p>
      <p>{m.cookies.anonymisation}</p>
      <p>{m.cookies.cookiesEulerian}</p>
      <p>{m.cookies.outilMatomo}</p>
      <p>{m.cookies.cookiesMatomo}</p>
      <p>
        <span dangerouslySetInnerHTML={{__html: m.cookies.renseignementsSuiviAudience}} />
        <Link href={pagesDefs.suiviEtViePrivee.urlRelative}>{m.cookies.renseignementsSuiviAudienceLink}</Link>.
      </p>
      <h3 className="fr-h6">{m.cookies.accepterRefuserTitre}</h3>
      <p>{m.cookies.parametrerNavigateurContenu1}</p>
      <p>{m.cookies.parametrerNavigateurContenu2}</p>
      <ul>
        <li>
          <p>
            <Link
              target="_blank"
              href="https://support.microsoft.com/fr-fr/microsoft-edge/supprimer-les-cookies-dans-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
            >
              {m.cookies.edge}
            </Link>
          </p>
        </li>
        <li>
          <p>
            <Link target="_blank" href="https://support.google.com/chrome/answer/95647?hl=fr">
              {m.cookies.chrome}
            </Link>
          </p>
        </li>
        <li>
          <p>
            <Link target="_blank" href="https://support.mozilla.org/fr/kb/activer-desactiver-cookies-preferences">
              {m.cookies.firefox}
            </Link>
          </p>
        </li>
        <li>
          <p>
            <Link target="_blank" href="https://support.apple.com/fr-fr/guide/safari/sfri11471/mac">
              {m.cookies.safari}
            </Link>
          </p>
        </li>
      </ul>
      <p>
        {m.cookies.plusRenseignementsCNIL}
        <Link target="_blank" href="https://www.cnil.fr/fr/cookies-les-outils-pour-les-maitriser">
          {m.cookies.plusRenseignementsCNILLink}
        </Link>
        .
      </p>
    </ContentPageContainer>
  )
}
