import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Privacybeleid',
  description: 'Lees het privacybeleid van Invicta Group BV.',
  alternates: {
    canonical: 'https://invicta-group.nl/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacybeleid"
        description="Hoe wij omgaan met uw persoonsgegevens"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose prose-lg">
            <h2>1. Inleiding</h2>
            <p>
              Invicta Group BV, gevestigd aan Schietlood 14 D, 2495AN 's-Gravenhage,
              is verantwoordelijk voor de verwerking van persoonsgegevens zoals weergegeven
              in deze privacyverklaring.
            </p>

            <h2>2. Persoonsgegevens die wij verwerken</h2>
            <p>
              Invicta Group BV verwerkt uw persoonsgegevens doordat u gebruik maakt van onze
              diensten en/of omdat u deze zelf aan ons verstrekt. Hieronder vindt u een
              overzicht van de persoonsgegevens die wij verwerken:
            </p>
            <ul>
              <li>Voor- en achternaam</li>
              <li>Adresgegevens</li>
              <li>Telefoonnummer</li>
              <li>E-mailadres</li>
              <li>Bedrijfsnaam</li>
            </ul>

            <h2>3. Bijzondere en/of gevoelige persoonsgegevens</h2>
            <p>
              Onze website en/of dienst heeft niet de intentie gegevens te verzamelen over
              websitebezoekers die jonger zijn dan 16 jaar, tenzij ze toestemming hebben van
              ouders of voogd.
            </p>

            <h2>4. Doel en grondslag</h2>
            <p>
              Invicta Group BV verwerkt uw persoonsgegevens voor de volgende doelen:
            </p>
            <ul>
              <li>Het afhandelen van uw betaling</li>
              <li>Verzenden van onze nieuwsbrief en/of reclamefolder</li>
              <li>U te kunnen bellen of e-mailen indien dit nodig is</li>
              <li>U te informeren over wijzigingen van onze diensten</li>
              <li>Om goederen en diensten bij u af te leveren</li>
            </ul>

            <h2>5. Bewaartermijn</h2>
            <p>
              Invicta Group BV bewaart uw persoonsgegevens niet langer dan strikt nodig is
              om de doelen te realiseren waarvoor uw gegevens worden verzameld.
            </p>

            <h2>6. Delen van persoonsgegevens</h2>
            <p>
              Invicta Group BV verkoopt uw gegevens niet aan derden en verstrekt deze
              uitsluitend indien dit nodig is voor de uitvoering van onze overeenkomst
              met u of om te voldoen aan een wettelijke verplichting.
            </p>

            <h2>7. Cookies</h2>
            <p>
              Invicta Group BV gebruikt alleen technische en functionele cookies. Een cookie
              is een klein tekstbestand dat bij het eerste bezoek aan deze website wordt
              opgeslagen op uw computer, tablet of smartphone.
            </p>

            <h2>8. Uw rechten</h2>
            <p>
              U heeft het recht om uw persoonsgegevens in te zien, te corrigeren of te
              verwijderen. Daarnaast heeft u het recht om uw eventuele toestemming voor de
              gegevensverwerking in te trekken of bezwaar te maken tegen de verwerking van
              uw persoonsgegevens door Invicta Group BV.
            </p>

            <h2>9. Contact</h2>
            <p>
              Als u vragen heeft over deze privacyverklaring, neem dan contact met ons op via:
            </p>
            <p>
              E-mail: info@invicta-group.nl<br />
              Telefoon: +31 6 00 00 00 00<br />
              Adres: Schietlood 14 D, 2495AN 's-Gravenhage
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
