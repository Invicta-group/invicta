import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Algemene Voorwaarden',
  description: 'Lees de algemene voorwaarden van Invicta Group BV.',
  alternates: {
    canonical: 'https://invicta-group.nl/voorwaarden',
  },
}

export default function VoorwaardenPage() {
  return (
    <>
      <PageHero
        title="Algemene Voorwaarden"
        description="Onze leveringsvoorwaarden en bepalingen"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose prose-lg">
            <h2>Artikel 1 - Definities</h2>
            <p>
              In deze algemene voorwaarden wordt verstaan onder:
            </p>
            <ul>
              <li><strong>Invicta Group BV:</strong> de besloten vennootschap gevestigd te 's-Gravenhage.</li>
              <li><strong>Opdrachtgever:</strong> de natuurlijke of rechtspersoon die met Invicta Group BV een overeenkomst aangaat.</li>
              <li><strong>Overeenkomst:</strong> elke wederzijdse acceptatie van diensten.</li>
            </ul>

            <h2>Artikel 2 - Toepasselijkheid</h2>
            <p>
              Deze algemene voorwaarden zijn van toepassing op elk aanbod van Invicta Group BV
              en op elke tot stand gekomen overeenkomst tussen Invicta Group BV en de opdrachtgever.
            </p>

            <h2>Artikel 3 - Het aanbod</h2>
            <p>
              Alle aanbiedingen van Invicta Group BV zijn vrijblijvend, tenzij uitdrukkelijk
              anders is aangegeven. Een aanbod vervalt indien dit niet binnen de daarin
              gestelde termijn is aanvaard.
            </p>

            <h2>Artikel 4 - De overeenkomst</h2>
            <p>
              De overeenkomst komt tot stand op het moment van aanvaarding door de opdrachtgever
              van het aanbod en het voldoen aan de daarbij gestelde voorwaarden.
            </p>

            <h2>Artikel 5 - Uitvoering van de overeenkomst</h2>
            <p>
              Invicta Group BV zal de overeenkomst naar beste inzicht en vermogen en
              overeenkomstig de eisen van goed vakmanschap uitvoeren.
            </p>

            <h2>Artikel 6 - Prijzen</h2>
            <p>
              De in een offerte of aanbieding vermelde prijzen zijn exclusief BTW en andere
              heffingen van overheidswege, alsmede exclusief eventuele in het kader van de
              overeenkomst te maken kosten, tenzij anders aangegeven.
            </p>

            <h2>Artikel 7 - Betaling</h2>
            <p>
              Betaling dient steeds te geschieden binnen 14 dagen na factuurdatum, op een door
              Invicta Group BV aan te geven wijze in de valuta waarin is gefactureerd.
            </p>

            <h2>Artikel 8 - Aansprakelijkheid</h2>
            <p>
              De aansprakelijkheid van Invicta Group BV is beperkt tot het bedrag dat door de
              verzekeraar wordt uitgekeerd, vermeerderd met het bedrag van het eigen risico
              dat volgens de polisvoorwaarden niet ten laste van de verzekeraar is.
            </p>

            <h2>Artikel 9 - Overmacht</h2>
            <p>
              Onder overmacht wordt verstaan, naast hetgeen daaromtrent in de wet en
              jurisprudentie wordt begrepen, alle van buitenkomende oorzaken, voorzien of
              niet-voorzien, waarop Invicta Group BV geen invloed kan uitoefenen.
            </p>

            <h2>Artikel 10 - Geschillen</h2>
            <p>
              Op alle overeenkomsten tussen Invicta Group BV en de opdrachtgever is uitsluitend
              Nederlands recht van toepassing.
            </p>

            <h2>Contact</h2>
            <p>
              Voor vragen over deze voorwaarden kunt u contact opnemen met:
            </p>
            <p>
              Invicta Group BV<br />
              Schietlood 14 D<br />
              2495AN 's-Gravenhage<br />
              E-mail: info@invicta-group.nl
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
