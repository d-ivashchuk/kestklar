import type { Metadata } from "next";
import Link from "next/link";
import { Verkaufsbeispiel } from "./verkaufsbeispiel";
import { JsonLdArticle, JsonLdBreadcrumb } from "@/components/json-ld";
import { WaitlistForm } from "@/components/waitlist-form";

const BMF_E1KV_2025 = "https://service.bmf.gv.at/service/anwend/formulare/show_det.asp?MIdVal=46800";
const BMF_E1KV_YEARS = "https://www.oesterreich.gv.at/de/formsearch/form/937";
const BMF_E1KV_HELP = "https://finanzonline.bmf.gv.at/help/E1/E%20001kv_Erl_2025.pdf";

export const metadata: Metadata = {
  title: "E1kv ausfüllen: Formular 2025 & Anleitung – KestKlar",
  description:
    "E1kv-Formular 2025 beim BMF finden und in FinanzOnline ausfüllen: Kennzahlen für Dividenden, Kursgewinne, ETF-Erträge und Verluste.",
  alternates: {
    canonical: "https://kestklar.at/ratgeber/e1kv-ausfuellen",
    languages: { en: "https://kestklar.at/en/ratgeber/e1kv-guide" },
  },
};

export default function E1kvPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <JsonLdArticle
        headline="E1kv ausfüllen: Anleitung für Kapitalvermögen"
        description="Schritt-für-Schritt-Anleitung zur Beilage E1kv für Einkünfte aus Kapitalvermögen in Österreich."
        url="https://kestklar.at/ratgeber/e1kv-ausfuellen"
        datePublished="2025-05-01"
        dateModified="2026-12-18"
        inLanguage="de"
      />
      <JsonLdBreadcrumb
        items={[
          { name: "KestKlar", url: "https://kestklar.at" },
          { name: "Ratgeber", url: "https://kestklar.at/ratgeber" },
          { name: "E1kv ausfüllen", url: "https://kestklar.at/ratgeber/e1kv-ausfuellen" },
        ]}
      />
      <div className="mb-2">
        <Link href="/ratgeber" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
          ← Ratgeber
        </Link>
      </div>

      <article>
        <header className="mt-6 mb-12">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
            E1kv · Kapitalvermögen · FinanzOnline · 6 min Lesezeit
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-foreground leading-tight mb-5">
            E1kv ausfüllen: Schritt-für-Schritt-Anleitung für Anleger
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">
            Mit der Beilage E1kv erklärst du Kapitalerträge in Österreich, insbesondere wenn dein Broker keine österreichische KESt einbehält. Hier findest du das offizielle Formular für 2025 und die wichtigsten Kennzahlen für FinanzOnline.
          </p>
          <p className="mt-4 text-sm leading-relaxed">
            <a href={BMF_E1KV_2025} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-2">
              E1kv 2025 beim BMF öffnen ↗
            </a>{" · "}
            <a href={BMF_E1KV_YEARS} className="text-muted-foreground underline underline-offset-2">
              Andere Steuerjahre
            </a>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Wähle das Jahr, in dem du die Erträge erzielt hast. Für Erträge aus 2025 verwendest du die E1kv 2025, auch wenn du die Erklärung 2026 abgibst.
          </p>
          <nav aria-label="Direkt zum Abschnitt" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm underline-offset-2">
            <a className="underline" href="#kennzahlen">Kennzahlen nachschlagen</a>
            <a className="underline" href="#aktienverkauf">Aktienverkauf durchrechnen</a>
          </nav>
          <div className="mt-6">
            <GuideWaitlist placement="top" />
          </div>
        </header>

        <div className="space-y-10 text-sm text-muted-foreground leading-relaxed">

          <Section title="Was ist die E1kv und wer braucht sie?">
            <p>
              Die <strong className="text-foreground">E1kv</strong> (Beilage zur Einkommensteuererklärung für Einkünfte aus Kapitalvermögen) ist ein Zusatzformular zur österreichischen Einkommensteuererklärung. Sie ist insbesondere relevant, wenn du erklärungspflichtige Kapitalerträge ohne österreichischen KESt-Abzug erzielt hast. Laut BMF sind Kapitalerträge nur einzutragen, wenn sie insgesamt 22 Euro übersteigen (Freigrenze). Auch ein freiwilliger Verlustausgleich kann eine E1kv erforderlich machen.
            </p>
            <p>
              Schau bei einem Depotwechsel genau auf die einzelnen Abrechnungen. Hat dein Broker erst ab Juli österreichische KESt abgeführt, prüfe die Erträge bis Juni getrennt. Eine ausländische Quellensteuer auf eine Dividende ist keine österreichische KESt.
            </p>
          </Section>

          <Section title="Wo findest du die E1kv in FinanzOnline?">
            <p>
              Melde dich in <strong className="text-foreground">FinanzOnline</strong> (finanzonline.bmf.gv.at) an. Navigiere zu <em>Eingaben → Erklärungen → Einkommensteuererklärung E1</em>. Im Formular findest du unter dem Punkt <em>„außerbetriebliche Einkunftsarten"</em> den Abschnitt <em>„Einkünfte aus Kapitalvermögen — Beilage E1kv"</em>.
            </p>
            <p>
              Beim BMF findest du die{" "}
              <a href={BMF_E1KV_2025} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-2">
                E1kv für das Steuerjahr 2025
              </a>{" "}als PDF, Online- und barrierefreie Fassung. Wähle in FinanzOnline das zutreffende Steuerjahr.
            </p>
          </Section>

          <Section id="kennzahlen" title="Die wichtigsten Kennzahlen der E1kv (Steuerjahr 2025)">
            <p>
              Diese Übersicht betrifft typische Wertpapiererträge im Privatvermögen. Maßgeblich ist, ob der Ertrag der österreichischen KESt unterliegt, nicht allein der Sitz des Brokers. Bereits endbesteuerte Erträge sind im Regelfall nicht nochmals zu erklären.
            </p>

            <div className="mt-4 border border-border divide-y divide-border">
              {[
                {
                  kz: "KZ 937",
                  label: "Ausschüttungsgleiche Erträge ohne KESt-Abzug",
                  desc: "Steuerlich relevante Erträge aus Fondsanteilen ohne österreichischen KESt-Abzug. Bei Meldefonds helfen die OeKB-Steuerdaten.",
                },
                {
                  kz: "KZ 936",
                  label: "Ausschüttungsgleiche Erträge mit KESt-Abzug",
                  desc: "Für entsprechend besteuerte Fondsanteile, soweit die Erträge in der Veranlagung erfasst werden.",
                },
                {
                  kz: "KZ 863",
                  label: "Dividenden / Wertpapierzinsen ohne KESt-Abzug",
                  desc: "Typische laufende Wertpapiererträge zum besonderen Steuersatz von 27,5 %. Fonds-Ausschüttungen gehören gesondert in KZ 898.",
                },
                {
                  kz: "KZ 898",
                  label: "Fonds-Ausschüttungen ohne KESt-Abzug",
                  desc: "Steuerlich relevante tatsächliche Ausschüttungen aus Fonds oder ETFs ohne österreichischen KESt-Abzug.",
                },
                {
                  kz: "KZ 994",
                  label: "Realisierte Wertsteigerungen ohne KESt-Abzug",
                  desc: "Positive Einkünfte aus Verkäufen von Wertpapieren zum besonderen Steuersatz von 27,5 %, getrennt von Verlusten. Bei Fonds die steuerlichen Anschaffungskosten beachten.",
                },
                {
                  kz: "KZ 892",
                  label: "Realisierte Verluste ohne KESt-Abzug",
                  desc: "Negative Einkünfte aus Wertpapierverkäufen getrennt erfassen. Nur zulässige Verluste sind verrechenbar; kein Verlustvortrag im Privatvermögen.",
                },
                {
                  kz: "KZ 998",
                  label: "Anrechenbare ausländische Quellensteuer",
                  desc: "Nur tatsächlich anrechenbare ausländische Quellensteuer auf Erträge zum besonderen Steuersatz von 27,5 % ohne KESt-Abzug. DBA-Grenzen, Erstattungsanspruch und Verlustausgleich beachten.",
                },
              ].map((row) => (
                <div key={row.kz} className="p-4 grid sm:grid-cols-3 gap-2 sm:gap-3">
                  <div>
                    <p className="text-xs font-mono font-medium text-foreground">{row.kz}</p>
                    <p className="text-xs font-medium text-foreground mt-0.5">{row.label}</p>
                  </div>
                  <p className="sm:col-span-2 text-xs text-muted-foreground">{row.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Quellen: <a href={BMF_E1KV_2025} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">BMF E1kv 2025</a>{" · "}
              <a href={BMF_E1KV_HELP} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">Amtliche Erläuterungen 2025 (PDF)</a>.
              Die Übersicht ersetzt keine individuelle Steuerberatung.
            </p>
          </Section>

          <Verkaufsbeispiel />

          <Section title="Welche Unterlagen brauchst du?">
            <ol className="list-decimal pl-4 space-y-2">
              <li><strong className="text-foreground">Jahresabrechnung oder Steuerreport</strong> von jedem deiner Broker herunterladen (PDF oder CSV).</li>
              <li>Für ETFs und andere Meldefonds: Auf <strong className="text-foreground">my.oekb.at</strong> nach der ISIN suchen und die relevanten Steuerdaten für das Steuerjahr prüfen.</li>
              <li>Für Verkäufe die Anschaffungskosten prüfen. Bei mehreren Käufen derselben Aktie im selben Depot gilt in der Regel der <strong className="text-foreground">gleitende Durchschnittspreis in Euro</strong>.</li>
              <li><strong className="text-foreground">Verlustausgleich</strong> prüfen: Verrechenbare Gewinne und Verluste getrennt nach Kennzahlen erfassen und bereits durchgeführte Verlustausgleiche berücksichtigen.</li>
              <li>Einbehaltene ausländische Quellensteuer aus dem Broker-Bericht entnehmen und den tatsächlich anrechenbaren Betrag prüfen.</li>
              <li>Alle Beträge in die entsprechenden E1kv-Kennzahlen in FinanzOnline eintragen.</li>
            </ol>
          </Section>

          <Section title="Warum reicht der Kontoauszug bei ETFs oft nicht?">
            <p>
              Ausschüttungsgleiche Erträge können bei thesaurierenden und ausschüttenden Fonds entstehen. Weil dabei nicht zwingend Geld auf deinem Konto eingeht, sind sie in reinen Transaktionsübersichten oft nicht ersichtlich.
            </p>
            <p>
              Für Meldefonds findest du die steuerlich relevanten Meldungen bei der OeKB (my.oekb.at). Das Nachschlagen der Meldungen, Währungsumrechnung und die Ermittlung des relevanten Anteilsbestands machen diesen Teil besonders aufwändig.
            </p>
          </Section>

          <Section title="Abgabefrist">
            <p>
              Die Einkommensteuererklärung mit E1kv muss bis <strong className="text-foreground">30. April</strong> (Papier) oder <strong className="text-foreground">30. Juni</strong> (elektronisch via FinanzOnline) des Folgejahres eingereicht werden. Eine Fristverlängerung kann beantragt werden; bei steuerlicher Vertretung können im Rahmen der Quotenregelung längere Fristen gelten.
            </p>
            <p>
              Quelle: <a href="https://www.bmf.gv.at/themen/steuern/fristen-verfahren/fristen-faelligkeiten.html" target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-2">BMF — Fristen & Fälligkeiten</a>
            </p>
          </Section>

          <GuideWaitlist placement="bottom" />

        </div>
      </article>

      <div className="mt-12 pt-8 border-t border-border">
        <p className="text-xs text-muted-foreground mb-4">Weitere Ratgeber</p>
        <div className="space-y-2">
          <Link href="/ratgeber/ausschuettungsgleiche-ertraege" className="block text-sm text-foreground hover:underline underline-offset-2">
            Ausschüttungsgleiche Erträge: Was sie sind und wie du sie versteuern musst →
          </Link>
          <Link href="/ratgeber/kest-berechnen" className="block text-sm text-foreground hover:underline underline-offset-2">
            KESt berechnen bei nicht-steuereinfachen Brokern →
          </Link>
        </div>
      </div>
    </main>
  );
}

function GuideWaitlist({ placement }: { placement: "top" | "bottom" }) {
  return (
    <aside className="border border-border bg-secondary p-4 sm:p-6 space-y-3">
      <h2 className="font-serif text-xl text-foreground">
        {placement === "top"
          ? "Vom Brokerbericht zur E1kv"
          : "Sollen wir dir zum Start schreiben?"}
      </h2>
      <p className="text-sm text-muted-foreground leading-relaxed">
        KestKlar soll deine Dividenden, ETF-Erträge und Verkäufe aus dem Brokerbericht
        den Kennzahlen in FinanzOnline zuordnen. Wir schreiben dir, sobald du es ausprobieren kannst.
      </p>
      <WaitlistForm
        size="large"
        source={placement === "top" ? "e1kv-guide-top" : "e1kv-guide-bottom"}
        submitLabel="Kostenlos auf die Warteliste"
        emailLabel="Deine E-Mail-Adresse"
        stackOnMobile
      />
      <p className="text-xs text-muted-foreground leading-relaxed">
        Unverbindlich. Du kannst dich jederzeit abmelden.{" "}
        <Link href="/datenschutz" className="underline underline-offset-2 hover:text-foreground">
          Datenschutz
        </Link>
      </p>
    </aside>
  );
}

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 id={id} className="scroll-mt-24 font-serif text-xl text-foreground mb-4">{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
