/**
 * Localized transactional email templates (en/de/fr).
 *
 * EU customers should receive account, security and billing emails in their own
 * language. Each builder returns a { subject, html } pair; callers resolve the
 * recipient locale (the org's default_locale, or the UI locale for sign-up) and
 * pass it in. The HTML mirrors the previous English inline templates.
 */

export type EmailLocale = "en" | "de" | "fr";

export function normalizeEmailLocale(v: string | null | undefined): EmailLocale {
  const s = (v || "").toLowerCase();
  return s === "de" || s === "fr" ? s : "en";
}

function esc(input: string): string {
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const MUTED = 'style="font-size:12px;color:#64748b;"';

export interface EmailContent {
  subject: string;
  html: string;
}

export function welcomeVerifyEmail(locale: EmailLocale, p: { name: string; verifyUrl: string }): EmailContent {
  const name = esc(p.name);
  const link = (label: string) => `<p><a href="${p.verifyUrl}">${label}</a></p>`;
  switch (locale) {
    case "de":
      return {
        subject: "Willkommen bei NormInvoice — bestätigen Sie Ihre E-Mail",
        html: `<p>Hallo ${name},</p><p>Willkommen bei NormInvoice (ein Produkt von Trend&amp;Brand)! Ihre 15-tägige kostenlose Testphase ist aktiv — Sie können sofort EN-16931-E-Rechnungen erstellen, validieren und versenden.</p><p>Bitte bestätigen Sie Ihre E-Mail-Adresse, um Ihr Konto zu sichern:</p>${link("E-Mail-Adresse bestätigen")}<p ${MUTED}>Falls Sie dieses Konto nicht erstellt haben, können Sie diese E-Mail ignorieren.</p>`,
      };
    case "fr":
      return {
        subject: "Bienvenue sur NormInvoice — vérifiez votre e-mail",
        html: `<p>Bonjour ${name},</p><p>Bienvenue sur NormInvoice (un produit de Trend&amp;Brand) ! Votre essai gratuit de 15 jours est actif — vous pouvez créer, valider et envoyer des e-factures EN 16931 dès maintenant.</p><p>Veuillez vérifier votre adresse e-mail pour sécuriser votre compte :</p>${link("Vérifier l'adresse e-mail")}<p ${MUTED}>Si vous n'avez pas créé ce compte, vous pouvez ignorer cet e-mail.</p>`,
      };
    default:
      return {
        subject: "Welcome to NormInvoice — verify your email",
        html: `<p>Hello ${name},</p><p>Welcome to NormInvoice (Product of Trend&amp;Brand)! Your 15-day free trial is active — you can create, validate and send EN 16931 e-invoices right away.</p><p>Please verify your email address to secure your account:</p>${link("Verify email address")}<p ${MUTED}>If you didn't create this account, you can safely ignore this email.</p>`,
      };
  }
}

export function signInEmail(locale: EmailLocale, p: { name: string; when: string }): EmailContent {
  const name = esc(p.name);
  const when = `<strong>${esc(p.when)}</strong>`;
  switch (locale) {
    case "de":
      return {
        subject: "Neue Anmeldung bei Ihrem NormInvoice-Konto",
        html: `<p>Hallo ${name},</p><p>Bei Ihrem NormInvoice-Konto wurde gerade eine Anmeldung am ${when} vorgenommen.</p><p>Waren Sie das, ist nichts weiter zu tun. Falls nicht, ändern Sie sofort Ihr Passwort und aktivieren Sie die Zwei-Faktor-Authentifizierung unter Einstellungen → Sicherheit.</p><p ${MUTED}>Automatische Sicherheitsbenachrichtigung von NormInvoice.</p>`,
      };
    case "fr":
      return {
        subject: "Nouvelle connexion à votre compte NormInvoice",
        html: `<p>Bonjour ${name},</p><p>Une connexion à votre compte NormInvoice vient d'avoir lieu le ${when}.</p><p>Si c'était vous, aucune action n'est nécessaire. Sinon, changez immédiatement votre mot de passe et activez l'authentification à deux facteurs dans Paramètres → Sécurité.</p><p ${MUTED}>Notification de sécurité automatique de NormInvoice.</p>`,
      };
    default:
      return {
        subject: "New sign-in to your NormInvoice account",
        html: `<p>Hello ${name},</p><p>Your NormInvoice account was just signed in to on ${when}.</p><p>If this was you, no action is needed. If you don't recognize it, change your password right away and enable two-factor authentication in Settings → Security.</p><p ${MUTED}>Automated security notice from NormInvoice.</p>`,
      };
  }
}

export function twoFactorEmail(locale: EmailLocale, enabled: boolean): EmailContent {
  if (enabled) {
    switch (locale) {
      case "de":
        return {
          subject: "Zwei-Faktor-Authentifizierung aktiviert",
          html: `<p>Die Zwei-Faktor-Authentifizierung wurde soeben für Ihr NormInvoice-Konto <strong>aktiviert</strong>. Ab jetzt geben Sie bei der Anmeldung einen Einmalcode ein.</p><p>Falls Sie das nicht waren, wenden Sie sich sofort an den Support und setzen Sie Ihr Passwort zurück.</p>`,
        };
      case "fr":
        return {
          subject: "Authentification à deux facteurs activée",
          html: `<p>L'authentification à deux facteurs vient d'être <strong>activée</strong> sur votre compte NormInvoice. Vous saisirez désormais un code à usage unique à la connexion.</p><p>Si ce n'était pas vous, contactez immédiatement le support et réinitialisez votre mot de passe.</p>`,
        };
      default:
        return {
          subject: "Two-factor authentication enabled",
          html: `<p>Two-factor authentication was just <strong>enabled</strong> on your NormInvoice account. From now on you'll enter a one-time code at sign-in.</p><p>If you didn't do this, contact support immediately and reset your password.</p>`,
        };
    }
  }
  switch (locale) {
    case "de":
      return {
        subject: "Zwei-Faktor-Authentifizierung deaktiviert",
        html: `<p>Die Zwei-Faktor-Authentifizierung wurde soeben für Ihr NormInvoice-Konto <strong>deaktiviert</strong>. Ihr Konto ist jetzt nur noch durch das Passwort geschützt.</p><p>Falls Sie das nicht waren, könnte Ihr Konto kompromittiert sein — setzen Sie Ihr Passwort zurück und aktivieren Sie 2FA sofort erneut.</p>`,
      };
    case "fr":
      return {
        subject: "Authentification à deux facteurs désactivée",
        html: `<p>L'authentification à deux facteurs vient d'être <strong>désactivée</strong> sur votre compte NormInvoice. Votre compte n'est désormais protégé que par un mot de passe.</p><p>Si ce n'était pas vous, votre compte est peut-être compromis — réinitialisez votre mot de passe et réactivez la 2FA immédiatement.</p>`,
      };
    default:
      return {
        subject: "Two-factor authentication disabled",
        html: `<p>Two-factor authentication was just <strong>disabled</strong> on your NormInvoice account. Your account is now protected by password only.</p><p>If you didn't do this, your account may be compromised — reset your password and re-enable 2FA immediately.</p>`,
      };
  }
}

export function passwordResetEmail(locale: EmailLocale, p: { name: string; resetUrl: string }): EmailContent {
  const name = esc(p.name);
  const link = (label: string) => `<p><a href="${p.resetUrl}">${label}</a></p>`;
  switch (locale) {
    case "de":
      return {
        subject: "Setzen Sie Ihr NormInvoice-Passwort zurück",
        html: `<p>Hallo ${name},</p><p>Wir haben eine Anfrage zum Zurücksetzen Ihres NormInvoice-Passworts erhalten. Dieser einmalige Link läuft in 60 Minuten ab:</p>${link("Passwort zurücksetzen")}<p>Falls Sie dies nicht angefordert haben, können Sie diese Nachricht ignorieren.</p>`,
      };
    case "fr":
      return {
        subject: "Réinitialisez votre mot de passe NormInvoice",
        html: `<p>Bonjour ${name},</p><p>Nous avons reçu une demande de réinitialisation de votre mot de passe NormInvoice. Ce lien à usage unique expire dans 60 minutes :</p>${link("Réinitialiser le mot de passe")}<p>Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer ce message.</p>`,
      };
    default:
      return {
        subject: "Reset your NormInvoice password",
        html: `<p>Hello ${name},</p><p>We received a request to reset your NormInvoice password. This single-use link expires in 60 minutes:</p>${link("Reset Password")}<p>If you did not request this, you can safely ignore this message.</p>`,
      };
  }
}

export function trialReminderEmail(locale: EmailLocale, p: { orgName: string; days: number; billingUrl: string }): EmailContent {
  const org = `<strong>${esc(p.orgName)}</strong>`;
  const link = (label: string) => `<p><a href="${p.billingUrl}">${label}</a></p>`;
  const d = p.days;
  switch (locale) {
    case "de": {
      const dd = `<strong>${d} Tag${d === 1 ? "" : "en"}</strong>`;
      return {
        subject: `Ihre NormInvoice-Testphase endet in ${d} Tag${d === 1 ? "" : "en"}`,
        html: `<p>Hallo,</p><p>Ihre NormInvoice-Testphase für ${org} endet in ${dd}. Um den Zugriff danach zu behalten, wählen Sie jetzt einen Tarif:</p>${link("Tarif wählen")}<p ${MUTED}>Wenn Sie nichts tun, wird der Workspace beim Ablauf der Testphase pausiert — Ihre Daten bleiben sicher und Sie können jederzeit reaktivieren.</p>`,
      };
    }
    case "fr": {
      const dd = `<strong>${d} jour${d === 1 ? "" : "s"}</strong>`;
      return {
        subject: `Votre essai NormInvoice se termine dans ${d} jour${d === 1 ? "" : "s"}`,
        html: `<p>Bonjour,</p><p>Votre essai NormInvoice pour ${org} se termine dans ${dd}. Pour conserver l'accès ensuite, choisissez une offre dès maintenant :</p>${link("Choisir une offre")}<p ${MUTED}>Sans action de votre part, l'espace sera suspendu à la fin de l'essai — vos données restent en sécurité et vous pouvez réactiver à tout moment.</p>`,
      };
    }
    default: {
      const dd = `<strong>${d} day${d === 1 ? "" : "s"}</strong>`;
      return {
        subject: `Your NormInvoice trial ends in ${d} day${d === 1 ? "" : "s"}`,
        html: `<p>Hello,</p><p>Your NormInvoice trial for ${org} ends in ${dd}. To keep access after it ends, pick a plan now:</p>${link("Choose your plan")}<p ${MUTED}>If you do nothing, the workspace pauses when the trial ends — your data stays safe and you can reactivate anytime.</p>`,
      };
    }
  }
}

export function trialEndedEmail(locale: EmailLocale, p: { orgName: string; billingUrl: string }): EmailContent {
  const org = `<strong>${esc(p.orgName)}</strong>`;
  const link = (label: string) => `<p><a href="${p.billingUrl}">${label}</a></p>`;
  switch (locale) {
    case "de":
      return {
        subject: "Ihre NormInvoice-Testphase ist abgelaufen — wählen Sie einen Tarif",
        html: `<p>Hallo,</p><p>Ihre 15-tägige NormInvoice-Testphase für ${org} ist abgelaufen, daher ist der Workspace nun pausiert. <strong>Ihre Daten sind sicher.</strong></p><p>Wählen Sie einen Tarif, um den vollen Zugriff wiederherzustellen:</p>${link("Tarif wählen")}`,
      };
    case "fr":
      return {
        subject: "Votre essai NormInvoice est terminé — choisissez une offre",
        html: `<p>Bonjour,</p><p>Votre essai NormInvoice de 15 jours pour ${org} est terminé, l'espace est donc maintenant suspendu. <strong>Vos données sont en sécurité.</strong></p><p>Choisissez une offre pour rétablir l'accès complet :</p>${link("Choisir une offre")}`,
      };
    default:
      return {
        subject: "Your NormInvoice trial has ended — choose a plan",
        html: `<p>Hello,</p><p>Your 15-day NormInvoice trial for ${org} has ended, so the workspace is now paused. <strong>Your data is safe.</strong></p><p>Choose a plan to restore full access:</p>${link("Choose your plan")}`,
      };
  }
}

export function graceSuspendedEmail(locale: EmailLocale, p: { orgName: string; billingUrl: string }): EmailContent {
  const org = `<strong>${esc(p.orgName)}</strong>`;
  const link = (label: string) => `<p><a href="${p.billingUrl}">${label}</a></p>`;
  switch (locale) {
    case "de":
      return {
        subject: "Ihr NormInvoice-Konto ist jetzt pausiert",
        html: `<p>Hallo,</p><p>Die Zahlung für ${org} wurde nicht innerhalb der 5-tägigen Kulanzfrist abgeschlossen, daher ist der Workspace nun pausiert. <strong>Ihre Daten sind sicher.</strong></p><p>Aktualisieren Sie Ihre Zahlung, um den Zugriff wiederherzustellen:</p>${link("Zugriff wiederherstellen")}`,
      };
    case "fr":
      return {
        subject: "Votre compte NormInvoice est maintenant suspendu",
        html: `<p>Bonjour,</p><p>Le paiement pour ${org} n'a pas été effectué dans le délai de grâce de 5 jours, l'espace est donc maintenant suspendu. <strong>Vos données sont en sécurité.</strong></p><p>Mettez à jour votre paiement pour rétablir l'accès :</p>${link("Rétablir l'accès")}`,
      };
    default:
      return {
        subject: "Your NormInvoice account is now paused",
        html: `<p>Hello,</p><p>Payment for ${org} wasn't completed within the 5-day grace period, so the workspace is now paused. <strong>Your data is safe.</strong></p><p>Update your payment to restore access:</p>${link("Restore access")}`,
      };
  }
}
