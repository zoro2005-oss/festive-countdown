export const AMAZON_URL = "https://www.amazon.fr/s?k=nouvel+ans&__mk_fr_FR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=1MLZZ7XGKEWB1&sprefix=nouvel+ans%2Caps%2C219&ref=nb_sb_noss_2";
export const AFFILIATE_TAG = "";
export function getAmazonUrl() {
  return AFFILIATE_TAG ? `${AMAZON_URL}&tag=${encodeURIComponent(AFFILIATE_TAG)}` : AMAZON_URL;
}
