import React from "react";
import Image from "next/image";

const Terms = (): JSX.Element => {
  return (
    <>
      {/* Breadcucumber */}
      <div className="max-w-[1250px] mx-auto px-8 mt-[19px] flex flex-row gap-2">
        <div className="flex flex-row gap-1">
          <Image
            src="/images/home_nav.svg"
            alt="Home Navigator"
            width={24}
            height={24}
          />
          <label className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
            Tak24
          </label>
        </div>
        <Image
          src="/images/right_nav.svg"
          alt="Right Navigator"
          width={24}
          height={24}
        />
        <label className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427]">
          Vilkår & Personvern
        </label>
      </div>

      {/* Section 1 */}
      <div className="max-w-[1440px] mx-auto text-center px-4 mt-[37px]">
        <div className="max-w-[612px] mx-auto flex flex-col gap-2 items-center">
          <h1 className="font-inter font-bold text-[52px] leading-[62px] tracking-normal text-[#212427]">
            Vilkår og personvern
          </h1>
          <div className="flex flex-col gap-[22px]">
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427] text-center">
              Her finner du våre brukervilkår og personvernregler.
            </p>
            <p className="font-outfit font-regular text-[16px] leading-[24px] tracking-normal text-[#212427] text-center">
              Sist oppdatert: 22.09.2025
            </p>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="max-w-[1170px] mx-auto flex flex-col justify-center mt-[77px] mb-[98px]">
        <div className="flex flex-col gap-8">
          <h3 className="font-inter font-bold text-[28px] leading-[36px] tracking-normal text-[#212427]">
            Tjenestevilkår for sluttbrukere
          </h3>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              1. Beskrivelse, formål, partene
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Disse tjenestevilkår (heretter «Vilkårene») gjelder for tjenesten
              Tak24, som leveres av Tak24 AS («Selskapet») til deg. Tak24 er en
              tjeneste som hjelper oppdragsgivere med å finne kvalifiserte
              taktekkere til takarbeid og relaterte prosjekter. Tjenesten
              benyttes via flere innganger:{" "}
              <span className="underline">tak-kalkulator.no</span>,{" "}
              <span className="underline">Tak24.no</span> og tilknyttede lokale
              nettsider (for eksempel{" "}
              <span className="underline">taktekkeroslo.no</span>). Ved å
              registrere ditt prosjekt eller benytte tjenesten, aksepterer du de
              til enhver tid gjeldende Vilkår. <br />
              Ved vesentlige endringer av Vilkårene vil du motta varsel til din
              registrerte e-postadresse 30 dager før nye vilkår trer i kraft.
            </p>
          </div>
          <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
            2. Bruk av Tak24
          </h4>
          <div className="flex flex-col gap-1">
            <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-[#212427]">
              2.1 Bruk og begrensninger
            </h5>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Selskapet kan videreutvikle tjenesten med nye funksjoner, samt
              endre eller fjerne eksisterende funksjoner. Du skal ikke
              videreselge hele eller deler av tjenesten til andre og skal heller
              ikke benytte tjenesten til egne kommersielle formål uten skriftlig
              avtale med Selskapet. For all tekst, bilder og annen informasjon
              du legger inn i Tak24-tjenestene, gir du Selskapet og tredjeparter
              godkjent av Selskapet rett til å bruke materialet i opprinnelig
              eller bearbeidet form for å levere, forbedre og markedsføre Tak24.
              Du innestår for at innsendt materiale ikke er i strid med lov
              eller tredjeparts rettigheter.
              <br /> Dersom du bruker tjenesten i strid med Vilkårene, eller din
              bruk/misbruk medfører ulemper for Selskapet, leverandører eller
              andre brukere, kan Selskapet stenge tilgangen din og kreve
              erstatning for tap.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-[#212427]">
              2.2 Veiledning fra Tak24
            </h5>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Dersom du ønsker veiledning om bruk av tjenesten, kan du kontakte
              Selskapet gjennom tilgjengelige kanaler til oppgitte tidspunkter.
              Veiledning er ikke en del av en forbrukertjeneste mot vederlag,
              men gis som en generell støtte for riktig bruk av plattformen.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-[#212427]">
              2.3 Forespørsel om tilbud på arbeid
            </h5>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Forespørsel om tilbud på arbeid rettes til Selskapet via en av
              tjenestens innganger. Selskapet formidler forespørselen videre til
              utvalgte leverandører i nettverket.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-[#212427]">
              2.4 Tilbud på arbeid
            </h5>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Leverandøren gir tilbud direkte til deg. Selskapet er ikke
              involvert i utarbeidelsen av tilbudet og er ikke ansvarlig for
              innholdet. Du står fritt til å akseptere eller avslå leverandørens
              tilbud.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-[#212427]">
              2.5 Aksept av tilbud på arbeid
            </h5>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Ved å akseptere leverandørens tilbud inngår du en bindende avtale
              med leverandøren. Selskapet er ikke part i avtalen mellom deg og
              leverandøren.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-[#212427]">
              2.6 Betaling for arbeid
            </h5>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Betingelser for betaling av arbeidet fremgår av tilbudet du mottar
              fra leverandøren. Oppgjør skjer mellom deg og leverandøren.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-[#212427]">
              2.7 Leverandørens betaling
            </h5>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Leverandører betaler for å være en del av Tak24, enten for tilgang
              til leads eller for prosjekter som blir gjennomført. Vederlaget
              kan beregnes som en andel av prosjektets verdi eller etter annen
              avtalt modell.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h5 className="font-inter font-bold text-[20px] leading-[28px] tracking-normal text-[#212427]">
              2.8 Tilbakemelding på arbeid
            </h5>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Etter fullført prosjekt kan Selskapet innhente tilbakemelding på
              arbeidet som er utført for å sikre kvaliteten i nettverket.
              Selskapet kan publisere evalueringer med fullt navn og
              prosjektinformasjon når dette er nødvendig for å sikre transparens
              og kvalitet i tjenesten.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              3. Ansvar
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Selskapet er ikke del av avtalene som inngås mellom brukere og
              leverandører. Avtaler inngås på brukerens eget ansvar, og brukeren
              har et selvstendig ansvar for å vurdere leverandørens egnethet. Du
              kan ikke fremme krav mot Selskapet som følge av feil eller mangler
              ved arbeid utført av leverandør.
              <br /> Selskapet bestreber at informasjon i tjenesten er korrekt
              og nyttig, men kan ikke holdes ansvarlig for konsekvenser av råd
              og informasjon. Du må selv vurdere opplysningene og ved behov
              engasjere fagperson for grundigere vurdering.
              <br /> Selskapet er ikke ansvarlig for tekniske feil eller andre
              forhold som svekker eller forringer tjenesten, herunder nedetid,
              driftsavbrudd eller tilsvarende.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              4. Behandling av personopplysninger
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Som ledd i leveransen av tjenesten vil Selskapet behandle
              personopplysninger om deg. Behandlingen skjer i samsvar med
              gjeldende personvernlovgivning, inkludert GDPR. Hvilke
              personopplysninger som behandles og hvordan de behandles er
              beskrevet i Selskapets Personvernerklæring. Selskapet
              opprettholder nødvendige tekniske og organisatoriske tiltak for å
              sikre konfidensialitet, integritet og tilgjengelighet. Du
              samtykker til å motta e-poster relatert til oppdraget du
              registrerer hos Tak24. Du kan også samtykke til å motta nyhetsbrev
              fra Selskapet. Utsendelser kan inneholde informasjon fra
              samarbeidspartnere. Du kan når som helst melde deg av nyhetsbrev.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              5. Oppbevaring av opplysninger
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Du erkjenner at Selskapet kan være rettslig forpliktet til å
              oppbevare enkelte opplysninger også etter at prosjektet er
              avsluttet, for eksempel etter bokføringsregler eller ved
              tvisteløsning.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              6. Overføring av brukerinformasjon
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Selskapet kan overføre brukerinformasjon til virksomhet som
              overtar hele eller deler av Tak24, eller til annet selskap i samme
              konsern. Dette gjelder også ved navneendring på tjenesten.
            </p>
          </div>
          <h3 className="font-inter font-bold text-[28px] leading-[36px] tracking-normal text-[#212427]">
            Personvernerklæring (GDPR)
          </h3>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              1. Om erklæringen og behandlingsansvarlig
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Denne personvernerklæringen forklarer hvordan Tak24 AS
              («Selskapet») samler inn og behandler personopplysninger om
              sluttbrukere, samt hvilke rettigheter du har. Tak24 AS er
              behandlingsansvarlig. Kontaktpunkt for personvern:{" "}
              <span className="underline">privacy@tak24.no</span>. Klageorgan:
              Datatilsynet (<span className="underline">datatilsynet.no</span>).
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              2. Hvilke personopplysninger vi behandler
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Opplysninger du selv gir oss: Når du registrerer prosjekt eller
              kontakter oss, lagrer vi navn, telefonnummer, e&ndash;postadresse,
              adresse/prosjektadresse og prosjektbeskrivelse. Vi kan også lagre
              dokumenter/bilder knyttet til prosjektet og senere
              tilbakemeldinger/evalueringer.
              <br />
              Opplysninger som samles gjennom bruk av tjenesten: Vi registrerer
              teknisk informasjon om enhet og tilkobling (IP&ndash;adresse,
              nettleser, operativsystem), bruksmønster og logger. Vi benytter
              informasjonskapsler (cookies) og lignende teknologier.
              <br />
              Opplysninger fra andre kilder: Vi kan motta data fra analyse- og
              måleverktøy eller andre tredjeparter som hjelper oss å forstå
              brukeraktivitet og forbedre tjenesten.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              3. Formål og rettslig grunnlag
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Levering av tjenesten: Vi behandler personopplysninger for å motta
              din forespørsel, kvalitetssikre den og formidle til relevante
              leverandører. Grunnlag: GDPR art. 6(1)(b) (avtale/foranstaltninger
              før avtale).
              <br />
              Kundeservice og drift: Feilretting, sikkerhet, forebygging av
              misbruk og tvister. Grunnlag: art. 6(1)(f) (berettiget interesse).
              <br />
              Forbedring og analyse: Statistikk og produktutvikling, herunder
              måling av bruk og kjededata for å forbedre tjenesten. Grunnlag:
              art. 6(1)(f).
              <br />
              Markedsføring og kommunikasjon: Nyhetsbrev og relevante
              råd/tilbud. Grunnlag: art. 6(1)(a) (samtykke) og
              markedsføringsloven. Du kan når som helst trekke samtykke tilbake.
              <br />
              Rettslige forpliktelser: Regnskapsføring, myndighetspålegg,
              håndtering av rettskrav. Grunnlag: art. 6(1)(c) (rettslig plikt).
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              4. Utlevering og mottakere
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Leverandører i nettverket mottar nødvendige opplysninger for å
              kunne gi tilbud.
              <br />
              Databehandlere (IT&ndash;drift, skjemaverktøy, analyse,
              e&ndash;post, CRM) kan behandle data på våre vegne etter
              databehandleravtaler i tråd med GDPR art. 28.
              <br />
              Opplysninger kan utleveres til offentlige myndigheter når det
              følger av lov eller for å ivareta rettskrav, forebygge svindel
              eller sikre trygghet for brukere.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              5. Internasjonale overføringer
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Dersom personopplysninger overføres utenfor EØS, sikrer vi lovlig
              overføringsgrunnlag, for eksempel EUs standardkontraktbestemmelser
              (SCCs) og nødvendige tilleggs­tiltak. Informasjon om aktuelle
              overføringer kan fås ved henvendelse til{" "}
              <span className="underline">personvern@tak24.no</span>.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              6. Lagringstid
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Vi lagrer personopplysninger så lenge det er nødvendig for
              formålene over. Prosjektdata lagres normalt i inntil 36 måneder
              etter siste aktivitet, med mindre videre lagring er nødvendig for
              rettskrav eller lovpålagte plikter (f.eks. bokføring i 5 år).
              Opplysninger behandlet på grunnlag av samtykke slettes når
              samtykke trekkes tilbake, med mindre annet lovgrunnlag foreligger.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              7. Dine rettigheter
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Du har rett til innsyn, retting og sletting, samt rett til å
              begrense behandling og protestere mot behandling, og rett til
              dataportabilitet, jf. GDPR art. 15&ndash;21. Når behandlingen er
              basert på samtykke, kan samtykke trekkes tilbake når som helst. Du
              kan klage til Datatilsynet dersom du mener at behandlingen er i
              strid med regelverket.
              <br />
              Henvendelser om rettigheter rettes til personvern@tak24.no. Vi
              besvarer normalt innen 30 dager.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              8. Informasjonskapsler (cookies) og teknologi
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Vi bruker informasjonskapsler og lignende teknologier for å holde
              tjenesten sikker og funksjonell, huske valg, forbedre ytelse og
              gjennomføre analyser. Du kan selv styre bruken via
              nettleserinnstillinger og eventuelle samtykkebannere. Deaktivering
              kan medføre redusert funksjonalitet.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              9. Sikkerhet
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Vi iverksetter tekniske og organisatoriske tiltak for å beskytte
              personopplysninger mot uautorisert tilgang, endring, tap og
              misbruk. Tilgang er rolle&ndash; og behovsstyrt, og data krypteres
              der det er hensiktsmessig.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              10. Endringer i erklæringen
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Vi kan oppdatere denne personvernerklæringen ved endringer i
              behandling eller regelverk. Vesentlige endringer varsles per
              e-post med 30 dagers varsel før ikrafttredelse.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-inter font-bold text-[24px] leading-[34px] tracking-normal text-[#212427]">
              11. Kontaktinformasjon
            </h4>
            <p className="font-outfit font-regular text-[18px] leading-[26px] tracking-normal text-[#212427]">
              Behandlingsansvarlig: Tak24 AS
              <br />
              E&ndash;post (personvern):{" "}
              <span className="underline">personvern@tak24.no</span>
              <br />
              Generell kontakt:{" "}
              <span className="underline">kontakt@tak24.no</span>
              <br />
              Postadresse: Haldo Kalvhåggåns veg 38, 7340 Oppdal
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default function Policy() {
  return <Terms />;
}
