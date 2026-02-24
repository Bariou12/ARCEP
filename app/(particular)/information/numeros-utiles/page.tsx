//
import { ContactInfoSection } from "@/components/pages/contact/ContactInfoSection";
import { ContactFormSection } from "@/components/pages/contact/ContactFormSection";
import { LocationSection } from "@/components/pages/contact/LocationSection";
import { FAQSection } from "@/components/pages/contact/FAQSection";
import { SecondBanner } from "@/components/banners/SecondBanner";

export default function ContactPage() {
    return (
        <main>
            <SecondBanner
                title="Contact"
                description="Retrouvez toutes les informations pour contacter l'ARCEP Togo : adresses, numéros, formulaires et services dédiés."
                imageSrc="/images/contact1.png"
                bgColor="#00667E"
            />

                <ContactInfoSection />

                <ContactFormSection />

                <LocationSection />

                <FAQSection />
        </main>
    );
}
