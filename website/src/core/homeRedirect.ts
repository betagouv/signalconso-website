import {supportedLang} from '@/i18n/localization/AppLangs'

// SC-70 : l'accueil de l'ancien site (racine, /fr, /en) redirige vers le portail conso.gouv.fr.
// Les autres pages ne sont jamais redirigées (y compris /webview/..., utilisé par l'application mobile).
export function isHomePath(pathname: string): boolean {
  const withoutTrailingSlash = pathname.replace(/\/+$/, '')
  return withoutTrailingSlash === '' || supportedLang.some(lang => withoutTrailingSlash === `/${lang}`)
}

// L'interrupteur est la variable d'environnement REDIRECT_HOME_TO_CONSO_GOUV, désactivée par défaut :
// seule la valeur 'true' active la redirection.
export function shouldRedirectHomeToConsoGouv(pathname: string, switchValue: string | undefined): boolean {
  return switchValue === 'true' && isHomePath(pathname)
}
