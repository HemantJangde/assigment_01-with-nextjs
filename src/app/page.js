
import Header from "./header/page";
import './globals.css'
import ContactSection from "./contactSection/page";
import ChargerInstallers from "./chargerInstallers/page";
import ElectriciansSection from "./electriciansSection/page";
import CustomerReviews from "./customerReviews/page";
import Footer from "./footer/page";
import TeamDifferent from "./teamDifferent/page";
import HeroSection from "./heroSection/page";
import SolarSection from "./solarSection/page";
import StepsSection from "./stepsSection/page";
import MCSCertified from "./mCSCertified/page";
import HeatPumpSection from "./heatPumpSection/page";
import QuoteSection from "./quoteSection/page";
export default function Home() {
  return (
   <div>
      <Header/>
      <HeroSection/>
      <SolarSection/>
      <StepsSection/>
      <MCSCertified/>
      <TeamDifferent/>
      <TeamDifferent/>
      <HeatPumpSection/>
      <QuoteSection/>
      <ElectriciansSection/>
      <CustomerReviews/>
      <ChargerInstallers/>
      <ContactSection/>


      <Footer/>

      
    </div>
  );
}
