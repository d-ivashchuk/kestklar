import type { Metadata } from "next";
import Link from "next/link";

const title = "Steuerreporting Österreich: Welche Unterlagen brauchst du fürs E1kv?";
const description =
  "Welche Unterlagen du für Kapitalerträge aus österreichischen und ausländischen Depots brauchst, wie du das Steuerreporting anforderst und wann die Jahressumme nicht reicht.";

export const metadata: Metadata = {
  title: `${title} – KestKlar`,
  description,
  alternates: { canonical: "https://kestklar.at/ratgeber/steuerreporting-oesterreich" },
};

export default function SteuerreportingPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <Link href="/ratgeber" className="text-sm underline underline-offset-4">Alle Ratgeber</Link>
      <article className="mt-8 space-y-8 text-sm leading-relaxed">
        <header className="space-y-4">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Steuerreporting · E1kv · Depot</p>
          <h1 className="font-serif text-3xl sm:text-4xl">{title}</h1>
          <p className="text-base">
            Wenn du ein österreichisches Depot und zusätzlich ein Depot ohne österreichischen KESt-Abzug hast,
            brauchst du meist zwei unterschiedliche Unterlagen: das österreichische Steuerreporting und den
            Jahres- oder Transaktionsbericht des anderen Brokers. Sie sind nicht austauschbar.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl">1. Bei österreichischem KESt-Abzug: Steuerreporting anfordern</h2>
          <p>
            Seit dem Steuerjahr 2025 stellen zum österreichischen KESt-Abzug verpflichtete Anbieter für
            unbeschränkt steuerpflichtige Privatpersonen auf Verlangen ein einheitliches Steuerreporting aus.
            Frag nach dem <strong>Steuerreporting für das konkrete Kalenderjahr</strong>, nicht nur nach
            einer allgemeinen Jahresübersicht. Laut Finanzministerium ist das Reporting bis zum 31. März
            des Folgejahres bereitzustellen. Für das Kalenderjahr 2026 ist das der 31. März 2027.
          </p>
          <p>
            Im Reporting findest du unter anderem Erträge, realisierte Verluste, einbehaltene österreichische
            KESt und angerechnete ausländische Quellensteuer. Die ausgewiesenen Kennzahlen beziehen sich
            auf das E1kv. Das Dokument allein bedeutet aber nicht, dass du diese Beträge erklären musst.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl">2. Ohne österreichischen KESt-Abzug: Broker-Unterlagen sichern</h2>
          <p>
            Ein Jahresreport des ausländischen Brokers ist nicht automatisch ein österreichisches
            Steuerreporting. Prüfe, ob dein Anbieter österreichische KESt abgeführt hat, statt nur
            auf seinen Sitz zu schauen. Für ein Depot ohne diesen Abzug sind insbesondere diese
            Unterlagen hilfreich:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Jahresübersicht und vollständiger Transaktionsexport für das Steuerjahr</li>
            <li>Abrechnungen für Käufe und Verkäufe, bei Bedarf auch aus früheren Jahren</li>
            <li>Dividendenbelege mit Bruttobetrag und separat ausgewiesener Quellensteuer</li>
            <li>Bei Fonds und ETFs die ISIN und gegebenenfalls die österreichischen ÖEKB-Steuerdaten</li>
          </ul>
          <p>
            Für Interactive Brokers findest du den Einstieg im{" "}
            <Link href="/ratgeber/interactive-brokers-steuer-oesterreich" className="underline underline-offset-4">IBKR-Ratgeber</Link>.
            Bei Fremdwährungen oder Depotüberträgen können zusätzliche Belege nötig sein.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl">3. Bei mehreren Depots: Nicht einfach die letzte Zeile übernehmen</h2>
          <p>
            Beispiel: Im österreichischen Depot hat die Bank bereits Verluste verrechnet. Im zweiten Depot
            gab es weitere Verkäufe und Dividenden. Die Schlusszeile des ersten Reports kann bereits gekürzte
            KESt- und Quellensteuerbeträge enthalten. Wenn du Erträge und Verluste mehrerer Depots in der
            Veranlagung zusammenführst, sind die Einzelzeilen wichtig. Sonst kann etwa dieselbe ausländische
            Quellensteuer zu hoch angesetzt werden, obwohl der zugehörige Ertrag durch Verluste gekürzt wurde.
          </p>
          <p>
            Sortiere die Unterlagen zuerst je Broker und Kalenderjahr. Gleiche dann mit dem{" "}
            <Link href="/ratgeber/e1kv-ausfuellen" className="underline underline-offset-4">E1kv-Ratgeber</Link>{" "}
            und den amtlichen Hinweisen für dein Steuerjahr ab, welche Erträge und Steuerbeträge überhaupt
            einzubeziehen sind. Bei unklarer Zuordnung lass den konkreten Fall prüfen.
          </p>
        </section>

        <footer className="space-y-2 border-t border-border pt-5 text-muted-foreground">
          <p>Stand: 6. Dezember 2026. Allgemeine Information, keine individuelle Steuerberatung.</p>
          <p>Quelle:{" "}
            <a href="https://www.bmf.gv.at/themen/steuern/sparen-veranlagen/steuerreporting.html" className="underline underline-offset-4">
              Bundesministerium für Finanzen: Steuerreporting für Einkünfte aus Kapitalvermögen
            </a>.
          </p>
        </footer>
      </article>
    </main>
  );
}
