"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { CheckCircle, Smile } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Over ons",
          id: "about",
        },
        {
          name: "Behandelingen",
          id: "treatments",
        },
        {
          name: "Tarieven",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Dentista"
      button={{
        text: "Afspraak maken",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="De tandarts waar jij je op je gemak voelt"
      description="Ervaar professionele tandzorg in een rustige en vriendelijke omgeving. Wij nemen de tijd voor je en zorgen voor een pijnvrije behandeling."
      buttons={[
        {
          text: "Afspraak maken",
          href: "#contact",
        },
        {
          text: "Lees meer",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-dentist-office-smiling_23-2148338134.jpg?_wi=1"
      imageAlt="Vriendelijke tandarts in praktijk"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-doctor-patient-clinic_23-2149103571.jpg",
          alt: "Tandarts team lid 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/female-dentist-showing-teeth-model-smiling-patient_23-2147879216.jpg",
          alt: "Tandarts team lid 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/patient-checking-her-teeth-mirror_107420-74171.jpg",
          alt: "Tandarts team lid 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/dentist-measuring-plastic-teeth-model-with-vernier-caliper-near-female-patient_23-2147862043.jpg",
          alt: "Tandarts team lid 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/dentist-process-dental-services-dental-office-dental-treatment_1321-2963.jpg",
          alt: "Tandarts team lid 5",
        },
      ]}
      avatarText="Ons professionele team staat voor u klaar"
      marqueeItems={[
        {
          type: "text",
          text: "Moderne praktijk",
        },
        {
          type: "text-icon",
          text: "Pijnvrije zorg",
          icon: Smile,
        },
        {
          type: "text",
          text: "Angstvrije methodes",
        },
        {
          type: "text-icon",
          text: "Gecertificeerde experts",
          icon: CheckCircle,
        },
        {
          type: "text",
          text: "Persoonlijk behandelplan",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Persoonlijke zorg staat centraal"
      description={[
        "Bij onze praktijk bent u geen nummer. Ons team van tandartsen en mondhygiënisten staat bekend om de rustige en persoonlijke benadering.",
        "Wij zijn gespecialiseerd in het behandelen van angstige patiënten en zorgen dat u altijd precies weet wat er gaat gebeuren.",
      ]}
    />
  </div>

  <div id="treatments" data-section="treatments">
      <FeatureCardNine
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Algemene controle",
          description: "Periodieke controle van uw gebit om problemen te voorkomen.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/two-young-beautiful-smiling-women-white-bathrobes-towels-head_158538-18109.jpg?_wi=1",
            imageAlt: "Controle",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/young-female-dentist-showing-patient-dental-xray-dentistry-concept_169016-66978.jpg",
            imageAlt: "Controle",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/woman-dentist-office-smiling_23-2148338134.jpg?_wi=2",
          imageAlt: "tandheelkundige controle modern",
        },
        {
          title: "Mondhygiëne",
          description: "Professionele reiniging voor gezond tandvlees en een frisse mond.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-dentist-instruments_23-2151053262.jpg",
            imageAlt: "Reinigen",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/dental-chair-with-medical-tools_140725-7681.jpg",
            imageAlt: "Reinigen",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-explaining-dental-hygiene-female-patient_23-2147862034.jpg?_wi=1",
          imageAlt: "tandheelkundige controle modern",
        },
        {
          title: "Kronen en bruggen",
          description: "Duurzame oplossingen om tanden te herstellen of vervangen.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-dental-instrument-with-surgical-gloves_23-2148338128.jpg",
            imageAlt: "Herstel",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/dentist-examining-patient-teeth-dental-office_651396-3413.jpg",
            imageAlt: "Herstel",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/male-dentist-showing-dental-jaw-happy-female-patient_23-2147862035.jpg?_wi=1",
          imageAlt: "tandheelkundige controle modern",
        },
      ]}
      showStepNumbers={false}
      title="Onze behandelingen"
      description="Van preventieve controles tot esthetische behandelingen, wij bieden zorg op maat."
    />
  </div>

  <div id="anxiety" data-section="anxiety">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Angst voor de tandarts?"
      description={[
        "U bent zeker niet de enige. Veel mensen ervaren spanning bij een tandartsbezoek.",
        "Wij hebben specifieke ervaring met angstige patiënten. We werken in uw tempo, leggen alles rustig uit en stoppen direct wanneer u dat aangeeft.",
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          title: "Periodieke controle",
          price: "€55,-",
          period: "",
          features: [
            "Mondonderzoek",
            "Advies",
            "Kort behandelplan",
          ],
          button: {
            text: "Afspraak maken",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-explaining-dental-hygiene-female-patient_23-2147862034.jpg?_wi=2",
          imageAlt: "tandarts team professioneel vriendelijk",
        },
        {
          id: "p2",
          title: "Mondhygiëne",
          price: "€95,-",
          period: "per sessie",
          features: [
            "Professionele reiniging",
            "Instructies",
            "Tandvlees controle",
          ],
          button: {
            text: "Afspraak maken",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/woman-dentist-office-smiling_23-2148338134.jpg?_wi=3",
          imageAlt: "tandarts team professioneel vriendelijk",
        },
        {
          id: "p3",
          title: "Intake (nieuwe patiënt)",
          price: "€120,-",
          period: "",
          features: [
            "Uitgebreide scan",
            "Intakegesprek",
            "Behandelplan",
          ],
          button: {
            text: "Afspraak maken",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/two-young-beautiful-smiling-women-white-bathrobes-towels-head_158538-18109.jpg?_wi=2",
          imageAlt: "tandarts team professioneel vriendelijk",
        },
      ]}
      title="Tarieven en vergoedingen"
      description="Wij hanteren de landelijk vastgestelde tarieven. Informeer bij uw verzekering naar de vergoedingen."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sophie",
          role: "Patiënt",
          company: "via Google",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/male-dentist-showing-dental-jaw-happy-female-patient_23-2147862035.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Mark",
          role: "Patiënt",
          company: "via Zorgkaart",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-young-woman-sitting-chair-dental-clinic_662251-2583.jpg",
        },
        {
          id: "3",
          name: "Fam. Jansen",
          role: "Gezin",
          company: "via Google",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-cleaning-child-s-teeth_23-2149195871.jpg",
        },
        {
          id: "4",
          name: "Annelies",
          role: "Patiënt",
          company: "via Google",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-female-patient_23-2148396133.jpg",
        },
        {
          id: "5",
          name: "Jan",
          role: "Patiënt",
          company: "via Zorgkaart",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/dentist-talking-with-female-patient-while-working-dental-jaw_23-2147862038.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "15+",
          label: "Jaar ervaring",
        },
        {
          value: "9.5",
          label: "Gemiddelde score",
        },
        {
          value: "2000+",
          label: "Tevreden patiënten",
        },
      ]}
      title="Wat patiënten zeggen"
      description="Wij zijn trots op de vele blije glimlachen die we dagelijks in de praktijk zien."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Wordt mijn behandeling vergoed?",
          content: "Dit hangt af van uw aanvullende verzekering. Wij kunnen u helpen de declaratie in te dienen.",
        },
        {
          id: "q2",
          title: "Hoe lang is de wachttijd?",
          content: "Wij streven naar een zo kort mogelijke wachttijd voor nieuwe patiënten.",
        },
        {
          id: "q3",
          title: "Doet de behandeling pijn?",
          content: "Wij doen er alles aan om behandelingen pijnvrij uit te voeren met moderne verdovingsmethoden.",
        },
      ]}
      title="Veelgestelde vragen"
      description="Heeft u andere vragen? Neem gerust contact met ons op."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact"
      title="Schrijf u direct in"
      description="Bel ons op 010-1234567 of vul het formulier in. We nemen binnen 24 uur contact met u op voor een afspraak."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Dentista Tandartspraktijk"
      columns={[
        {
          title: "Praktijk",
          items: [
            {
              label: "Over ons",
              href: "#about",
            },
            {
              label: "Behandelingen",
              href: "#treatments",
            },
            {
              label: "Tarieven",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Bel: 010-1234567",
              href: "tel:0101234567",
            },
            {
              label: "Email ons",
              href: "mailto:info@dentista.nl",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
