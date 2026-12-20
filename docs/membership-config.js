/*
 * Configuration publique. Ne jamais y inscrire de jeton, secret ou liste de membres.
 * Les liens de paiement sont vides jusqu'à l'approbation et la publication des offres.
 * lifetimeCheckout doit rester vide tant que l'accès permanent n'a pas été validé.
 */
const ANKS_MEMBERSHIP = Object.freeze({
  sponsorProfile: 'https://github.com/sponsors/olivershadd-star',
  monthlyCheckout: '',
  lifetimeCheckout: '',
  memberRepository: '',
  monthlyPrice: 1,
  lifetimePrice: 20,
  currency: 'USD'
});
