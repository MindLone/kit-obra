/**
 * Utilitário para preservação e mesclagem de parâmetros de rastreamento (UTMs, fbclid, etc.)
 * nos redirecionamentos externos para o checkout da GGCheckout.
 */

/**
 * Mescla os parâmetros de busca recebidos na URL atual (window.location.search)
 * com o endereço de destino do checkout, preservando parâmetros existentes
 * e evitando duplicações.
 *
 * @param targetUrl URL base do checkout (ex: https://ggcheckout.app/checkout/v5/...)
 * @param searchString Query string atual (opcional, padrão: window.location.search)
 * @returns URL final completa com todos os parâmetros mesclados
 */
export function buildMergedCheckoutUrl(
  targetUrl: string,
  searchString?: string
): string {
  if (!targetUrl) return '';

  const currentSearch =
    typeof searchString === 'string'
      ? searchString
      : typeof window !== 'undefined'
      ? window.location.search || (window.location.hash.includes('?') ? window.location.hash.substring(window.location.hash.indexOf('?')) : '')
      : '';

  try {
    const baseOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://ggcheckout.app';
    const parsedUrl = new URL(targetUrl, baseOrigin);

    if (currentSearch) {
      const cleanSearch = currentSearch.startsWith('?') ? currentSearch.slice(1) : currentSearch;
      const incomingParams = new URLSearchParams(cleanSearch);

      incomingParams.forEach((value, key) => {
        // Se o destino ainda não possui esse parâmetro, adiciona
        // Caso já possua, mantém o existente para não sobrescrever incorretamente
        if (!parsedUrl.searchParams.has(key)) {
          parsedUrl.searchParams.set(key, value);
        }
      });
    }

    return parsedUrl.toString();
  } catch {
    // Fallback caso a URL seja relativa ou parse falhe
    if (!currentSearch) return targetUrl;
    const cleanSearch = currentSearch.startsWith('?') ? currentSearch.slice(1) : currentSearch;
    const separator = targetUrl.includes('?') ? '&' : '?';
    return `${targetUrl}${separator}${cleanSearch}`;
  }
}

/**
 * Executa a navegação completa externa para o checkout utilizando window.location.href,
 * garantindo a transferência de todos os parâmetros de rastreamento recebidos.
 *
 * @param targetUrl URL base do checkout
 * @param searchString Query string opcional
 */
export function redirectToCheckout(
  targetUrl: string,
  searchString?: string
): void {
  const finalUrl = buildMergedCheckoutUrl(targetUrl, searchString);
  if (typeof window !== 'undefined' && finalUrl) {
    window.location.href = finalUrl;
  }
}
