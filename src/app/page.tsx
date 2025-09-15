
import React from "react";
import Image from "next/image";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { CheckCircle, Shield, Users, Clock, Star } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Kvalitetssikrede taktekkere",
    description: "Vi sjekker fagbrev, økonomi, referanser og godkjenninger – kun seriøse aktører får være med."
  },
  {
    icon: Users,
    title: "Trygg konkurranse",
    description: "Opptil 3 taktekkere konkurrerer om oppdraget ditt. Du får bedre pris – uten å gå på kompromiss med kvalitet."
  },
  {
    icon: Clock,
    title: "Full oversikt",
    description: "Du mottar konkrete tilbud og kan sammenligne pris, erfaring og tilgjengelighet – helt uforpliktende."
  }
];

const processSteps = [
  {
    number: "1",
    title: "Beskriv prosjektet",
    description: "Fortell oss om takprosjektet ditt i et enkelt skjema"
  },
  {
    number: "2", 
    title: "Få tilbud",
    description: "Motta opptil 3 tilbud fra kvalitetssikrede taktekkere"
  },
  {
    number: "3",
    title: "Velg den beste",
    description: "Sammenlign og velg den taktekkeren som passer best for deg"
  }
];

const benefits = [
  "Kun kvalitetssikrede taktekkere",
  "Sammenlign opptil 3 tilbud",
  "Helt gratis og uforpliktende",
  "Rask og enkel prosess",
  "Trygg betaling og garanti",
  "Kundeservice på norsk"
];

const LandingPage = (): JSX.Element => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold text-[#212427]">
            Tak24
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-[#212427]">Prisguider</a>
            <a href="#" className="text-gray-600 hover:text-[#212427]">Prosjektguider</a>
            <a href="#" className="text-gray-600 hover:text-[#212427]">Byer</a>
            <a href="#" className="text-gray-600 hover:text-[#212427]">Kvalitetssikring</a>
            <a href="#" className="text-gray-600 hover:text-[#212427]">Om oss</a>
          </nav>

          <Button className="bg-[#212427] hover:bg-[#212427]/90 text-white">
            Få 3 tilbud
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-[#212427] mb-6">
              Spar tid og penger –<br />
              få 3 tilbud fra kvalitetssikrede<br />
              taktekkere
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Tak24 kobler deg med de beste taktekkerne i ditt område. Helt gratis og uforpliktende.
            </p>

            <Button size="lg" className="bg-[#4CAF50] hover:bg-[#4CAF50]/90 text-white px-8 py-4 text-lg">
              Start her - få tilbud på 2 minutter
            </Button>
          </div>

          {/* Illustrations */}
          <div className="flex justify-center items-center space-x-12 mb-16">
            <div className="text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Users className="w-12 h-12 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600">Kunde</p>
            </div>
            
            <div className="flex-1 h-px bg-gray-300 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white px-4">
                  <div className="w-8 h-8 bg-[#4CAF50] rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Shield className="w-12 h-12 text-orange-600" />
              </div>
              <p className="text-sm text-gray-600">Taktekker</p>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="text-center">
            <p className="text-gray-600 mb-4">Stol på oss</p>
            <div className="flex justify-center items-center space-x-8">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-semibold">4.8/5</span>
                <span className="text-gray-600">rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="font-semibold">10,000+</span>
                <span className="text-gray-600">fornøyde kunder</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-600" />
                <span className="font-semibold">500+</span>
                <span className="text-gray-600">godkjente taktekkere</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#212427] mb-4">
              Hvorfor Tak24?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Vi vet at det kan være tidkrevende og risikabelt å velge håndverker. 
              Derfor har vi laget en tjeneste som filtrerer ut useriøse aktører.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center p-8 border-0 shadow-lg">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-[#212427] mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#212427] mb-4">
              Slik fungerer det
            </h2>
            <p className="text-xl text-gray-600">
              Enkelt, trygt og effektivt
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#4CAF50] rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-[#212427] mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#212427] mb-6">
                Vi gjør takprosjekter enkle
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Med Tak24 får du tilgang til Norges beste taktekkere. 
                Vi har gjort jobben med å kvalitetssikre dem for deg.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-[#4CAF50] flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="bg-[#4CAF50] hover:bg-[#4CAF50]/90 text-white">
                Få tilbud nå
              </Button>
            </div>

            <div className="relative">
              <Image 
                src="https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Rødt hus med nytt tak"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#212427] py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Klar til å starte takprosjektet?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Få 3 tilbud fra kvalitetssikrede taktekkere i ditt område. 
            Helt gratis og uforpliktende.
          </p>
          
          <Button size="lg" className="bg-[#4CAF50] hover:bg-[#4CAF50]/90 text-white px-8 py-4 text-lg">
            Start her - få tilbud på 2 minutter
          </Button>
          
          <p className="text-gray-400 mt-4">
            ✓ Gratis og uforpliktende ✓ Kun kvalitetssikrede taktekkere ✓ Svar innen 24 timer
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Tak24</h3>
              <p className="text-gray-400 mb-6">
                Norges ledende plattform for å finne kvalitetssikrede taktekkere. 
                Gratis, trygt og effektivt.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">TAK24</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Om oss</a></li>
                <li><a href="#" className="hover:text-white">Eksperter</a></li>
                <li><a href="#" className="hover:text-white">Kvalitetssikring</a></li>
                <li><a href="#" className="hover:text-white">Samarbeid</a></li>
                <li><a href="#" className="hover:text-white">Anmeldelser</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">FINN HJELP</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Slik fungerer det</a></li>
                <li><a href="#" className="hover:text-white">Ofte stilte spørsmål</a></li>
                <li><a href="#" className="hover:text-white">Kontakt oss</a></li>
                <li><a href="#" className="hover:text-white">Få 3 tilbud</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">INNHOLD</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Områder</a></li>
                <li><a href="#" className="hover:text-white">Prosjektguider</a></li>
                <li><a href="#" className="hover:text-white">Prisguider</a></li>
                <li><a href="#" className="hover:text-white">Alle Artikler</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              © 2025 TAK24.NO | Alle rettigheter
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white">Personvernerklæring</a>
              <a href="#" className="text-gray-400 hover:text-white">Vilkår og betingelser</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function Home() {
  return <LandingPage />;
}