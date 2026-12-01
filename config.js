// Ma Journée Pro (assistant IA, rappels même app fermée).
// apiUrl : adresse du serveur Pro. Vide : l'app fonctionne en mode simple et le bloc Pro n'apparaît pas.
// googleClientId : identifiant public Google pour « Continuer avec Google ». Vide : seul le code d'accès est proposé.
// stripe : liens publics Stripe (paiement mensuel, annuel, gestion de l'abonnement). Vides : l'offre n'est pas proposée.
self.MJ_CONFIG = {
  apiUrl: 'https://ma-journee-api.ma-journee-api.workers.dev',
  googleClientId: '419936491143-5jpo0sij5hmp6cfbijsup7v9sscug298.apps.googleusercontent.com',
  stripe: { monthly: '', yearly: '', portal: '' }
};
