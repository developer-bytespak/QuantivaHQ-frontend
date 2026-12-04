type PrivacyPolicyContentProps = {
  title?: string;
  contactEmail?: string;
};

const PRIVACY_EMAIL = "privacy@quantivahq.com";
const SUPPORT_EMAIL = "support@quantivahq.com";

type Section = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
  showContact?: boolean;
};

const sections: Section[] = [
  {
    title: "1. Who We Are and What This Policy Covers",
    paragraphs: [
      "QuantivaHQ is operated by QUANTIVA NEXUS LLC (\"QuantivaHQ\", \"we\", \"us\"). This Privacy Policy explains how we collect, use, share, and protect personal information when you use our website (quantivahq.com) and our mobile apps for iOS and Android (together, the \"Services\").",
    ],
  },
  {
    title: "2. Information We Collect",
    paragraphs: ["Information you give us:"],
    bullets: [
      "Account details: full name, username, email address, phone number, date of birth, gender, nationality, password (stored only in hashed form), and profile photo.",
      "Sign-in with Google or Apple: if you use these options, we receive your name, email address, and an account identifier from Google or Apple. If you choose Apple's \"Hide My Email\", we receive a private relay address instead of your real email.",
      "Identity verification (KYC) information, described in Section 4.",
      "Exchange, wallet, and investment pool information, described in Section 9.",
      "Messages you send to our support team.",
    ],
    after: [
      "Information collected automatically: IP address, device type and model, operating system, app version, language, time zone, device and advertising identifiers (see Section 7), push notification tokens, and records of how you use the Services (for example, features used, strategies, and trading activity).",
      "Information from third parties: verification results from our identity verification provider; balances, positions, and order data from exchanges you connect; payment and subscription status from Stripe or Apple; ad measurement data from Meta; and, if you sign up through a partner's referral link, the referral code and campaign source.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    bullets: [
      "To create, secure, and manage your account, including two-factor authentication.",
      "To provide trading tools, signals, strategies, portfolio views, and notifications.",
      "To verify your identity and meet anti-money-laundering (AML), sanctions, and other legal obligations.",
      "To process subscriptions, payments, refunds, and receipts.",
      "To send account, security, and transactional emails and push notifications. You can turn off non-essential emails with the unsubscribe link in any such email.",
      "To credit referral partners for sign-ups they refer. Partners see only aggregate statistics, never your name or email.",
      "To detect and prevent fraud, abuse, and security incidents.",
      "To measure how people find and use QuantivaHQ, including the performance of our advertising (see Section 7).",
      "To fix bugs, improve the Services, and respond to support and legal requests.",
    ],
  },
  {
    title: "4. Identity Verification (KYC) and Biometric Data",
    paragraphs: [
      "Before you can trade, we must verify your identity. Verification is performed by our provider, Sumsub (Sum and Substance Ltd.), through its software built into our website and apps. During verification, the following may be collected:",
    ],
    bullets: [
      "Photos of your government-issued ID document and the information on it (such as name, date of birth, nationality, document number, and address), and, if requested, a proof-of-address document.",
      "A selfie and a short liveness video, from which a facial geometry template is created to confirm that you are a real person and that you match your ID document. This is biometric information.",
      "Depending on the checks required, a short audio recording and motion sensor data from your device for the liveness check, and your location (see Section 5).",
      "Device information, sanctions and politically exposed person (PEP) screening results, and the overall verification result.",
    ],
    after: [
      "Your ID images, selfie, and liveness video are stored by Sumsub, not on QuantivaHQ's servers. We keep only your verification status and the related Sumsub reference. We use this information only to verify your identity, prevent fraud, and meet our legal obligations. We do not use your biometric information for advertising or any other purpose, and we do not sell it.",
      "When you delete your account, we delete our verification records and instruct Sumsub to delete your verification profile. If a verification was finally rejected because of suspected fraud, we keep the records needed to prevent the same documents from being used again. Sumsub may keep certain records where it is legally required to.",
    ],
  },
  {
    title: "5. Location Information",
    paragraphs: [
      "We do not track your location while you use QuantivaHQ. Location is collected only during identity verification, only while the app is open, and only if you grant permission. It is used to check that our Services are available in your region and to help detect fraud. We do not collect location in the background, and we do not use it for advertising.",
    ],
  },
  {
    title: "6. Device Permissions",
    paragraphs: [
      "Our mobile apps ask for the following permissions only when a feature needs them. You can change these at any time in your device settings, but some features may then stop working.",
    ],
    bullets: [
      "Camera, microphone, and motion sensors: to capture your ID document, selfie, and liveness check during identity verification.",
      "Photos and files: to upload a profile photo or an existing image of your ID document.",
      "Location: during identity verification, as described in Section 5.",
      "Notifications: to send trading alerts, signal updates, and account notices. We store a push notification token for this through Google Firebase Cloud Messaging.",
      "Tracking (iOS only): to allow ad measurement, as described in Section 7. This is optional.",
    ],
  },
  {
    title: "7. Advertising and Measurement",
    paragraphs: [
      "We use Meta (Facebook) tools to understand which of our ads bring people to QuantivaHQ:",
    ],
    bullets: [
      "In our mobile apps, the Meta SDK sends Meta events such as app installs, app opens, and completed registrations, together with device information, IP address, and your device's advertising identifier.",
      "On our website, the Meta Pixel sends Meta information about the pages you visit, together with browser information, IP address, and cookies.",
    ],
    after: [
      "Meta uses this information to measure and improve our ads and may use it under its own Data Policy (facebook.com/privacy/policy). We do not send Meta your identity documents, biometric data, exchange data, or payment details.",
      "Your choices: on iPhone, the app asks for your permission before tracking; if you choose \"Ask App Not to Track\", your advertising identifier is not shared, and you can change this later in Settings → Privacy & Security → Tracking. On Android, you can delete or reset your advertising ID in Settings → Privacy → Ads (or Settings → Google → Ads). On the web, you can block or delete cookies in your browser settings and manage ad preferences in your Facebook account settings.",
    ],
  },
  {
    title: "8. Cookies and Similar Technologies",
    paragraphs: [
      "Our website uses cookies, local storage, and session storage to keep you signed in, protect your account, remember your settings, and prevent fraud. We also use the Meta Pixel cookies described in Section 7. Our apps use similar on-device storage and authentication tokens. Blocking essential cookies may stop you from signing in.",
    ],
  },
  {
    title: "9. Exchange, Wallet, Token, and Pool Data",
    paragraphs: [
      "If you connect an exchange or brokerage account (such as Binance, Bybit, or Alpaca), we store the API keys you provide in encrypted form (AES-256) and use them only to show your balances and positions and to place orders that you or your active strategies request. We recommend creating API keys without withdrawal permissions. We process exchange names, connection status, balances, positions, orders, and trade history to deliver the Services.",
      "If you connect a crypto wallet (for example, through WalletConnect) to claim QHQ tokens or make payments, we receive your public wallet address and transaction details. Transactions on public blockchains are visible to anyone and cannot be changed or deleted by us.",
      "If you join an investment pool, we process your investment amount, payment method, payment confirmations or screenshots you upload, exchange transfer IDs, wallet addresses, and refund details.",
    ],
  },
  {
    title: "10. AI Features",
    paragraphs: [
      "Some features use AI providers (such as OpenAI and Google Gemini) to generate explanations of trading signals and market insights. For these features we send market and signal data to the provider. We do not send your identity documents, biometric data, or payment card details to AI providers.",
    ],
  },
  {
    title: "11. Payments and Subscriptions",
    paragraphs: [
      "Payments on our website and in our Android app are processed by Stripe. Purchases in our iPhone app are processed by Apple through the App Store. We receive your plan, payment status, transaction and receipt identifiers, and subscription dates, but we do not receive or store your full card number.",
    ],
  },
  {
    title: "12. Who We Share Information With",
    paragraphs: [
      "We share personal information only as needed to run the Services, with:",
    ],
    bullets: [
      "Sumsub: identity verification, AML screening, and fraud prevention.",
      "Meta Platforms: ad measurement (Section 7).",
      "Google (Firebase Cloud Messaging): push notifications.",
      "Stripe and Apple: payments and subscriptions.",
      "Google and Apple: sign-in, if you choose these options.",
      "Twilio SendGrid: sending emails.",
      "Cloudinary: storing profile photos.",
      "Exchanges and brokers you connect: to show your account and place your orders.",
      "AI providers (OpenAI and Google Gemini): as described in Section 10.",
      "Hosting, database, and infrastructure providers that store and process data on our behalf.",
      "Authorities, regulators, or other parties when required by law, to protect rights and safety, or in connection with a merger, acquisition, or sale of assets.",
    ],
    after: [
      "Our service providers may use your information only to provide services to us, except where a provider (such as Meta, Apple, or Google) also acts under its own privacy policy.",
    ],
  },
  {
    title: "13. Sale and Sharing of Personal Information",
    paragraphs: [
      "We do not sell your personal information for money. However, under some US state laws (including California's), giving information to Meta for advertising measurement may count as \"sharing\" for cross-context behavioral advertising. You can opt out at any time using the choices in Section 7, or by emailing " + PRIVACY_EMAIL + " with the subject \"Do Not Sell or Share My Personal Information\".",
    ],
  },
  {
    title: "14. Data Retention",
    paragraphs: [
      "We keep personal information while your account is active and as needed to provide the Services. When you delete your account, we permanently delete your profile and profile photo, sessions, identity verification records, connected exchange keys, portfolios, orders, trading history, strategies, signals, subscriptions and payment history, notifications, settings, and investment pool records. The following are exceptions:",
    ],
    bullets: [
      "Verification records for verifications finally rejected because of suspected fraud (see Section 4).",
      "Payment records held by Stripe and Apple, which they keep under their own legal obligations and policies.",
      "Information already sent to Meta, Google, or Apple, which is handled under their own retention policies.",
      "Copies in backups and logs, which are removed as those backups and logs are routinely overwritten.",
    ],
  },
  {
    title: "15. Deleting Your Account",
    bullets: [
      "In the mobile app: go to Profile → Settings → Delete Account.",
      "On the website: sign in and open Profile → Settings → Delete Account.",
      "By email: write to " + PRIVACY_EMAIL + " from the email address on your account. We may ask you to confirm your identity before deleting it.",
    ],
    after: [
      "To protect your funds, you must first cancel any open orders, close open positions, cancel active subscriptions, and leave any active investment pools. We ask for your password and a verification code before deleting your account.",
      "Deleting the app from your device does not delete your account. If you subscribed through the App Store, also cancel the subscription in your Apple account settings.",
    ],
  },
  {
    title: "16. Security",
    paragraphs: [
      "We use administrative, technical, and organizational measures designed to protect personal information, including encryption in transit, hashed passwords, encrypted exchange API keys, two-factor authentication, and access controls. No system is completely secure, and you are responsible for protecting your password, devices, and exchange API keys.",
    ],
  },
  {
    title: "17. Your Rights",
    paragraphs: [
      "Depending on where you live, you may have the right to access, correct, delete, or receive a copy of your personal information, to restrict or object to certain processing, to opt out of sale, sharing, or targeted advertising, to limit the use of sensitive personal information, and to withdraw consent at any time.",
      "California residents have these rights under the CCPA, as amended by the CPRA. We collect sensitive personal information (government ID, biometric information, and precise location) only for identity verification, fraud prevention, and legal compliance. If you are in the European Economic Area or the United Kingdom, we process your information to perform our contract with you, to meet legal obligations, for our legitimate interests (such as security and fraud prevention), or with your consent (such as for ad measurement), and you may complain to your local data protection authority.",
      "To exercise your rights, email " + PRIVACY_EMAIL + ". We will verify your identity before acting on a request and respond within the time required by law. If we deny your request, you may appeal by replying to our response. We will not discriminate against you for exercising your rights.",
    ],
  },
  {
    title: "18. International Transfers",
    paragraphs: [
      "We are based in the United States, and our service providers may process information in the United States and other countries. Where the law requires it, we rely on appropriate safeguards for these transfers, such as the data protection terms our providers offer.",
    ],
  },
  {
    title: "19. Children",
    paragraphs: [
      "QuantivaHQ is intended only for people aged 18 and over. We do not knowingly collect personal information from anyone under 18. If you believe a minor has given us personal information, contact us and we will delete it.",
    ],
  },
  {
    title: "20. Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. We will post the updated version here with a new \"Last Updated\" date and, for material changes, notify you in the app or by email.",
    ],
  },
  {
    title: "21. Contact Us",
    paragraphs: [
      "For privacy questions or requests, email " + PRIVACY_EMAIL + ". For general support, email " + SUPPORT_EMAIL + ".",
    ],
    showContact: true,
  },
];

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-orange-500/30 bg-orange-500/10 p-3 sm:p-4">
      <p className="mt-1 text-sm font-semibold text-white">{label}</p>
      <p className="mt-2 text-sm text-orange-100/90">{value}</p>
    </div>
  );
}

export function PrivacyPolicyContent({
  title = "Privacy Policy",
  contactEmail = PRIVACY_EMAIL,
}: PrivacyPolicyContentProps) {
  return (
    <div className="bg-gradient-to-br from-[--color-surface-alt]/90 to-[--color-surface-alt]/70 backdrop-blur-xl border border-[--color-border] rounded-xl sm:rounded-2xl p-4 sm:p-8 shadow-lg">
      <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 sm:w-6 h-5 sm:h-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl sm:text-3xl font-bold text-white">{title}</h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            How QuantivaHQ handles your information on our website and our iOS and Android apps.
          </p>
        </div>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <InfoBox label="Company legal name" value="QUANTIVA NEXUS LLC" />
        <InfoBox label="Registered business address" value="21825 Erwin St. #1020, Woodland Hills, CA 91367" />
        <InfoBox
          label="Retention and deletion"
          value="Delete your account any time in the app or on the website (Profile → Settings → Delete Account). We then permanently delete your data, with the limited exceptions in Section 14."
        />
        <InfoBox
          label="Your privacy choices"
          value={`We do not sell your data for money. We share limited data with Meta to measure our ads, which you can turn off (see Section 7). To exercise your privacy rights, email ${PRIVACY_EMAIL}.`}
        />
      </div>

      <div className="space-y-4 sm:space-y-6 text-slate-300">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg sm:text-2xl font-semibold text-white mb-2 sm:mb-4">{section.title}</h2>
            <div className="space-y-3">
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-5 space-y-2">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
              {section.after?.map((paragraph) => (
                <p key={paragraph} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.showContact && (
                <div className="mt-2 sm:mt-3 p-3 sm:p-4 bg-[--color-surface]/50 border border-[--color-border]/50 rounded-lg">
                  <p className="text-sm sm:text-base text-white font-medium">Privacy: {contactEmail}</p>
                  <p className="text-sm sm:text-base text-white font-medium mt-1">Support: {SUPPORT_EMAIL}</p>
                  <p className="text-sm sm:text-base text-slate-400 mt-2">QUANTIVA NEXUS LLC · 21825 Erwin St. #1020, Woodland Hills, CA 91367</p>
                </div>
              )}
            </div>
          </section>
        ))}

        <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
          <p className="text-xs sm:text-sm text-blue-300">
            <strong>Last Updated:</strong> December 5, 2026
          </p>
        </div>
      </div>
    </div>
  );
}
