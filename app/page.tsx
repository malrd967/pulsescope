"use client";
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowRight,
  Bell,
  Database,
  ShieldCheck,
  Sparkles,
  Gauge,
  Layers,
  Search,
  Check,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border bg-white/60 p-4 shadow-sm backdrop-blur">
      <div className="text-sm text-slate-600">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">{value}</div>
    </div>
  );
}

function Pill({ icon: Icon, title, desc }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border bg-white/70 p-4 shadow-sm backdrop-blur">
      <div className="mt-0.5 rounded-xl border bg-white p-2">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-medium text-slate-900">{title}</div>
        <div className="text-sm text-slate-600">{desc}</div>
      </div>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <Card className="rounded-3xl shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="rounded-2xl border bg-white p-2">
            <Icon className="h-5 w-5" />
          </div>
          <Badge variant="secondary" className="rounded-full">Vitrine</Badge>
        </div>
        <CardTitle className="mt-3 text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
      </CardContent>
    </Card>
  );
}

function PricingCard({ name, price, tagline, bullets, highlighted }) {
  return (
    <Card
      className={cn(
        "rounded-3xl shadow-sm",
        highlighted &&
          "relative border-slate-900/15 bg-gradient-to-b from-white to-white"
      )}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="rounded-full px-3 py-1">Le plus populaire</Badge>
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-lg">{name}</CardTitle>
        <div className="mt-2 flex items-end gap-2">
          <div className="text-3xl font-semibold tracking-tight">{price}</div>
          <div className="pb-1 text-sm text-slate-600">/ mois</div>
        </div>
        <p className="mt-2 text-sm text-slate-600">{tagline}</p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <Button
          className={cn(
            "mt-6 w-full rounded-2xl",
            highlighted ? "" : "variant-outline"
          )}
          variant={highlighted ? "default" : "outline"}
        >
          Demander une démo
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        <div className="mt-3 text-xs text-slate-500">Sans engagement. Annulation en 2 clics.</div>
      </CardContent>
    </Card>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className="w-full rounded-2xl border bg-white/70 p-4 text-left shadow-sm backdrop-blur"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="font-medium text-slate-900">{q}</div>
        <ChevronDown className={cn("h-5 w-5 transition", open && "rotate-180")} />
      </div>
      {open && <div className="mt-2 text-sm leading-relaxed text-slate-600">{a}</div>}
    </button>
  );
}

export default function LandingTendances() {
  const [email, setEmail] = useState("");
  const data = useMemo(
    () => [
      { t: "J-6", s: 42 },
      { t: "J-5", s: 45 },
      { t: "J-4", s: 44 },
      { t: "J-3", s: 51 },
      { t: "J-2", s: 57 },
      { t: "J-1", s: 62 },
      { t: "Aujourd’hui", s: 68 },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-2xl border bg-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">PulseScope</div>
              <div className="text-xs text-slate-500">Tendances & signaux</div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#produit" className="hover:text-slate-900">Produit</a>
            <a href="#indicateurs" className="hover:text-slate-900">Indicateurs</a>
            <a href="#prix" className="hover:text-slate-900">Prix</a>
            <a href="#faq" className="hover:text-slate-900">FAQ</a>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" className="rounded-2xl">Se connecter</Button>
            <Button className="rounded-2xl">Demander une démo</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-slate-200/50 blur-3xl" />
          <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-slate-200/40 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <motion.div variants={container} initial="hidden" animate="show" className="relative">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2">
              <Badge className="rounded-full" variant="secondary">
                V1 — site vitrine
              </Badge>
              <span className="text-xs text-slate-600">
                Des signaux clairs, pas une boule de cristal.
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl"
            >
              La plateforme qui transforme le bruit du monde en tendances lisibles.
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-slate-600">
              Météo, actualités, marchés, signaux publics… PulseScope agrège des sources fiables,
              normalise les données en scores 0–100 et met en évidence ce qui change vraiment.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="flex w-full items-center gap-2 rounded-2xl border bg-white/70 p-2 shadow-sm backdrop-blur">
                <Search className="ml-1 h-4 w-4 text-slate-500" />
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ton email pour recevoir l'accès early"
                  className="border-0 bg-transparent focus-visible:ring-0"
                />
                <Button className="rounded-2xl" onClick={() => alert("Merci ! (Vitrine)\nOn branchera ça à une vraie liste ensuite 😄")}
                >
                  Rejoindre
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 grid grid-cols-3 gap-3">
              <Stat label="Sources" value="10+" />
              <Stat label="Scores" value="0–100" />
              <Stat label="Alertes" value="Temps réel" />
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 rounded-full border bg-white/70 px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5" /> Données traçables
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border bg-white/70 px-3 py-1">
                <Database className="h-3.5 w-3.5" /> Historique
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border bg-white/70 px-3 py-1">
                <Bell className="h-3.5 w-3.5" /> Notifications
              </span>
            </motion.div>
          </motion.div>

          {/* Mock dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="rounded-3xl border bg-white/70 p-4 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Dashboard</div>
                  <div className="text-xs text-slate-500">Aperçu (démo)</div>
                </div>
                <Badge className="rounded-full" variant="secondary">Live</Badge>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border bg-white p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">Stress macro</div>
                    <div className="text-sm font-semibold">68</div>
                  </div>
                  <div className="mt-2 h-36">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={data} margin={{ top: 5, right: 10, left: -22, bottom: 0 }}>
                        <XAxis dataKey="t" tick={{ fontSize: 10 }} interval={1} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                        <Tooltip />
                        <Line type="monotone" dataKey="s" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid gap-3">
                  <Pill
                    icon={Gauge}
                    title="Ce qui bouge"
                    desc="+26 pts sur 7 jours (news + volatilité)"
                  />
                  <Pill
                    icon={Layers}
                    title="Décomposition"
                    desc="Tu vois la contribution de chaque source"
                  />
                  <Pill
                    icon={Bell}
                    title="Alertes"
                    desc="Notification quand un score franchit un seuil"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-2xl border bg-white p-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Dernières variations</div>
                  <Button variant="outline" className="rounded-2xl" size="sm">
                    Voir tout
                  </Button>
                </div>
                <div className="mt-3 space-y-2 text-sm">
                  {[
                    { k: "Tension géopolitique", v: "+9" },
                    { k: "Momentum narratif", v: "+6" },
                    { k: "Risque énergie", v: "+4" },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="flex items-center justify-between rounded-xl border bg-slate-50 px-3 py-2"
                    >
                      <div className="text-slate-700">{row.k}</div>
                      <div className="font-medium">{row.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-slate-200/40 blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Product */}
      <section id="produit" className="mx-auto max-w-6xl px-4 py-14">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <motion.div variants={fadeUp} className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Conçu pour être utile en 30 secondes</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                Un tableau de bord qui résume, explique, et historise les signaux. Tu peux creuser, exporter,
                et configurer des alertes — sans te noyer.
              </p>
            </div>
            <Badge variant="secondary" className="hidden rounded-full md:inline-flex">
              MVP → itérations rapides
            </Badge>
          </motion.div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <motion.div variants={fadeUp}>
              <FeatureCard
                icon={Database}
                title="Sources multiples"
                desc="Branche des API publiques/privées, RSS, index et données temps réel. Chaque signal est traçable."
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <FeatureCard
                icon={Gauge}
                title="Scores 0–100"
                desc="Normalisation et détection d'anomalies. Tu compares les variations, pas les impressions."
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <FeatureCard
                icon={Bell}
                title="Alertes intelligentes"
                desc="Seuils, variations, ruptures de tendance. Tu reçois un signal, pas 48 notifications inutiles."
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Indicators */}
      <section id="indicateurs" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Indicateurs prêts à l’emploi</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Tu peux démarrer avec des indicateurs standards, puis personnaliser : pondérations,
              sources, fréquence, et logique d’alerte.
            </p>

            <div className="mt-6 grid gap-3">
              <Pill
                icon={Sparkles}
                title="Momentum narratif"
                desc="Détecte les sujets qui émergent (news + tendances)"
              />
              <Pill
                icon={ShieldCheck}
                title="Stress macro"
                desc="Synthèse volatilité, liquidité et signaux d'instabilité"
              />
              <Pill
                icon={Database}
                title="Risque sectoriel"
                desc="Énergie, transport, agriculture… selon les sources activées"
              />
            </div>

            <div className="mt-6 rounded-3xl border bg-white/70 p-4 shadow-sm backdrop-blur">
              <div className="text-sm font-medium">Principe de transparence</div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Chaque score est explicable (contribution par source + historique). PulseScope ne fait pas de promesse
                mystique — il met en évidence des signaux, et toi tu décides.
              </p>
            </div>
          </div>

          <Card className="rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Exemple : décomposition d’un score</CardTitle>
              <p className="text-sm text-slate-600">(mock — pour la vitrine)</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { label: "News", pct: 38 },
                  { label: "Marchés", pct: 27 },
                  { label: "Météo", pct: 19 },
                  { label: "Tendances", pct: 16 },
                ].map((x) => (
                  <div key={x.label} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-700">{x.label}</span>
                      <span className="font-medium">{x.pct}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-slate-900"
                        style={{ width: `${x.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl border bg-slate-50 p-3 text-sm text-slate-700">
                <span className="font-medium">Lecture rapide :</span> le score monte surtout car l’activité news augmente
                et la volatilité suit.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section id="prix" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Prix simples (et pas de surprise)</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Choisis ton niveau de profondeur. Tu peux commencer léger, puis monter.
            </p>
          </div>
          <Badge variant="secondary" className="rounded-full">Tarifs indicatifs — ajustables</Badge>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <PricingCard
            name="Starter"
            price="19€"
            tagline="Pour explorer et valider l'usage"
            bullets={["3 scores", "Historique 30 jours", "Alertes email", "Dashboard"]}
          />
          <PricingCard
            name="Pro"
            price="49€"
            tagline="Le bon équilibre pour suivre le quotidien"
            bullets={["10 scores", "Historique 1 an", "Alertes avancées", "Export CSV"]}
            highlighted
          />
          <PricingCard
            name="Team"
            price="99€"
            tagline="Pour travailler à plusieurs"
            bullets={["Tout Pro", "Espaces partagés", "Rôles & droits", "API access (beta)"]}
          />
        </div>

        <div className="mt-6 rounded-3xl border bg-white/70 p-4 shadow-sm backdrop-blur">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-medium">Besoin d’un plan sur-mesure ?</div>
              <div className="text-sm text-slate-600">B2B, médias, intégration interne, indicateurs custom.</div>
            </div>
            <Button className="rounded-2xl">Parler 15 min</Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Oui, on te voit venir : “c’est de la prédiction ?”. Non. C’est de la lecture de signaux.
            </p>
          </div>
          <div className="space-y-3">
            <FAQItem
              q="Est-ce que PulseScope prédit les marchés ?"
              a="Non. On agrège et normalise des signaux (sources, tendances, anomalies) pour te donner une lecture claire. La décision finale t'appartient."
            />
            <FAQItem
              q="D'où viennent les données ?"
              a="API publiques/privées, flux RSS, sources ouvertes et partenaires. Le produit final affiche la traçabilité et l'historique par indicateur."
            />
            <FAQItem
              q="Je peux créer mes propres indicateurs ?"
              a="Oui (dans les versions Pro/Team). Pondérations, seuils, fréquences, logique d'alerte — l'idée est de t'aider à personnaliser sans coder."
            />
            <FAQItem
              q="C'est sécurisé ?"
              a="Côté vitrine on ne gère pas encore de données sensibles. Mais le design prévoit un ledger d'événements, des logs et une architecture propre dès le MVP."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-3xl border bg-gradient-to-b from-white to-slate-50 p-6 shadow-sm md:p-10">
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">On le lance en mode MVP ?</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Tu choisis 3 sources, 3 scores, une page dashboard et des alertes. Ensuite on itère :
                plus de sources, plus de profondeur, plus de valeur.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary" className="rounded-full">3 sources</Badge>
                <Badge variant="secondary" className="rounded-full">3 scores</Badge>
                <Badge variant="secondary" className="rounded-full">Alertes</Badge>
                <Badge variant="secondary" className="rounded-full">Historique</Badge>
              </div>
            </div>
            <div className="rounded-3xl border bg-white p-4 shadow-sm">
              <div className="text-sm font-medium">Recevoir la démo</div>
              <div className="mt-3 flex gap-2">
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@domaine.com"
                  className="rounded-2xl"
                />
                <Button className="rounded-2xl" onClick={() => alert("Noté ! (Vitrine)\nProchaine étape : brancher une vraie API + une vraie liste.")}
                >
                  Go
                </Button>
              </div>
              <div className="mt-3 text-xs text-slate-500">
                Zéro spam. Au pire, un mail quand quelque chose est prêt (c’est déjà beaucoup).
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-2xl border bg-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">PulseScope</div>
              <div className="text-xs text-slate-500">© {new Date().getFullYear()} — signaux & tendances</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <a href="#produit" className="hover:text-slate-900">Produit</a>
            <a href="#prix" className="hover:text-slate-900">Prix</a>
            <a href="#faq" className="hover:text-slate-900">FAQ</a>
            <a href="#" className="hover:text-slate-900">Mentions</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
