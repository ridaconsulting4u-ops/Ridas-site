export default function RidasHouseConsultingSite() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
              <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 30L32 12L54 30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 28V52H48V28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M24 42V30" stroke="#A1122C" strokeWidth="4" strokeLinecap="round" />
                <path d="M32 42V24" stroke="#A1122C" strokeWidth="4" strokeLinecap="round" />
                <path d="M40 42V19" stroke="#A1122C" strokeWidth="4" strokeLinecap="round" />
                <path d="M18 46C24 46 26 44 31 39C35 35 38 32 46 28" stroke="#A1122C" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Cabinet de consulting</p>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">RIDA’S HOUSE OF CONSULTING</h1>
            </div>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#accueil" className="text-sm font-medium text-slate-700 transition hover:text-slate-900">Accueil</a>
            <a href="#services" className="text-sm font-medium text-slate-700 transition hover:text-slate-900">Services</a>
            <a href="#formations" className="text-sm font-medium text-slate-700 transition hover:text-slate-900">Formations</a>
            <a href="#apropos" className="text-sm font-medium text-slate-700 transition hover:text-slate-900">À propos</a>
            <a href="#contact" className="text-sm font-medium text-slate-700 transition hover:text-slate-900">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="accueil" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(161,18,44,0.12),transparent_30%),radial-gradient(circle_at_left,rgba(15,40,77,0.12),transparent_30%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
            <div>
              <div className="mb-6 inline-flex rounded-full border border-[#A1122C]/20 bg-[#A1122C]/5 px-4 py-2 text-sm font-medium text-[#A1122C]">
                Conseil juridique, comptable, fiscal et formation professionnelle
              </div>
              <h2 className="max-w-2xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Un accompagnement moderne pour structurer, sécuriser et développer votre activité.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                RIDA’S HOUSE OF CONSULTING accompagne les entrepreneurs, sociétés et porteurs de projets avec une approche professionnelle, claire et orientée résultats en matière juridique, comptable, fiscale et de formation.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#contact" className="rounded-2xl bg-[#0F284D] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0F284D]/20 transition hover:-translate-y-0.5">
                  Demander un accompagnement
                </a>
                <a href="#services" className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50">
                  Découvrir les services
                </a>
              </div>
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  ['Conseil juridique', 'Structuration, conformité et sécurité'],
                  ['Expertise comptable', 'Organisation et pilotage financier'],
                  ['Conseil fiscal', 'Optimisation et maîtrise des obligations'],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="mt-2 text-sm text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 top-8 h-40 w-40 rounded-full bg-[#A1122C]/10 blur-3xl" />
              <div className="absolute -right-8 bottom-8 h-40 w-40 rounded-full bg-[#0F284D]/10 blur-3xl" />
              <div className="relative rounded-[32px] border border-slate-200 bg-white p-8 shadow-2xl">
                <div className="grid gap-4">
                  <div className="rounded-3xl bg-slate-50 p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Vision</p>
                    <p className="mt-3 text-2xl font-bold text-slate-900">Devenir un partenaire de confiance pour la croissance et la conformité des entreprises.</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-[#0F284D] p-6 text-white">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Approche</p>
                      <p className="mt-3 text-lg font-semibold">Conseil pratique</p>
                      <p className="mt-2 text-sm text-white/80">Des solutions claires, adaptées et actionnables.</p>
                    </div>
                    <div className="rounded-3xl bg-[#A1122C] p-6 text-white">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Valeur</p>
                      <p className="mt-3 text-lg font-semibold">Expertise & rigueur</p>
                      <p className="mt-2 text-sm text-white/80">Un accompagnement sérieux pour vos décisions stratégiques.</p>
                    </div>
                  </div>
                  <div className="rounded-3xl border border-slate-200 p-6">
                    <p className="text-sm text-slate-500">Rendez votre activité plus solide grâce à un cabinet qui allie conseil, gestion et vision d’avenir.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A1122C]">Services</p>
            <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Des prestations conçues pour accompagner votre entreprise à chaque étape.</h3>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: 'Conseil juridique',
                text: 'Accompagnement sur les aspects juridiques de l’entreprise, sécurisation des démarches, appui à la conformité et à l’organisation juridique.',
              },
              {
                title: 'Conseil comptable',
                text: 'Suivi des opérations, organisation comptable, lecture des états financiers et accompagnement dans le pilotage de la performance.',
              },
              {
                title: 'Conseil fiscal',
                text: 'Analyse des obligations fiscales, accompagnement déclaratif et optimisation dans le respect du cadre légal.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-[#0F284D]">
                  <span className="text-lg font-bold">●</span>
                </div>
                <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="formations" className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A1122C]">Formations</p>
                <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Des formations pratiques dans les mêmes disciplines pour renforcer les compétences.</h3>
                <p className="mt-6 text-lg leading-8 text-slate-600">
                  Nous proposons des formations ciblées en droit, comptabilité et fiscalité pour les professionnels, entrepreneurs, collaborateurs et étudiants souhaitant maîtriser les fondamentaux et les aspects opérationnels.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  'Formation en comptabilité',
                  'Formation en fiscalité',
                  'Formation en conseil juridique',
                  'Ateliers pratiques et accompagnement appliqué',
                ].map((item) => (
                  <div key={item} className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-slate-200">
                    <p className="text-lg font-semibold text-slate-900">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="apropos" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#A1122C]">À propos</p>
              <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Un cabinet moderne au service de la clarté, de la conformité et de la performance.</h3>
            </div>
            <div className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="leading-8 text-slate-600">
                RIDA’S HOUSE OF CONSULTING se positionne comme un partenaire professionnel pour les entreprises et porteurs de projets qui recherchent un accompagnement fiable dans les domaines juridique, comptable et fiscal. Notre objectif est d’apporter des solutions concrètes, une lecture claire des enjeux et une vraie valeur ajoutée dans la prise de décision.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#0F284D] text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/70">Contact</p>
              <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Parlons de votre projet.</h3>
              <p className="mt-6 max-w-md text-lg leading-8 text-white/80">
                Utilisez ce formulaire pour envoyer votre demande. Les messages seront destinés à votre adresse Gmail professionnelle.
              </p>
              <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-white/70">Email de réception</p>
                <p className="mt-2 text-lg font-semibold">ridaconsulting4u@gmail.com</p>
              </div>
            </div>

            <form
              action="https://formsubmit.co/ridaconsulting4u@gmail.com"
              method="POST"
              className="rounded-[32px] bg-white p-8 text-slate-900 shadow-2xl"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="Nouveau message depuis le site RIDA’S HOUSE OF CONSULTING" />
              <input type="hidden" name="_template" value="table" />
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Nom complet</label>
                  <input type="text" name="Nom" placeholder="Votre nom" className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0F284D]" />
                </div>
                <div className="sm:col-span-1">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
                  <input type="email" name="Email" placeholder="vous@exemple.com" className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0F284D]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Sujet</label>
                  <input type="text" name="Sujet" placeholder="Objet de votre message" className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0F284D]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Message</label>
                  <textarea name="Message" rows="6" placeholder="Décrivez votre besoin..." className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0F284D]" />
                </div>
              </div>
              <button type="submit" className="mt-6 inline-flex rounded-2xl bg-[#A1122C] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#A1122C]/20 transition hover:-translate-y-0.5">
                Envoyer le message
              </button>
              <p className="mt-4 text-sm text-slate-500">
                Le formulaire est configuré pour acheminer les messages vers votre adresse Gmail.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 RIDA’S HOUSE OF CONSULTING. Tous droits réservés.</p>
          <p>Conseil juridique • Conseil comptable • Conseil fiscal • Formation</p>
        </div>
      </footer>
    </div>
  );
}
