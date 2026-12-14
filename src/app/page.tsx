import EventStrip from '@/components/sections/EventStrip';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import MobileActionBar from '@/components/layout/MobileActionBar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Menus from '@/components/sections/Menus';
import Gallery from '@/components/sections/Gallery';
import Inquiry from '@/components/sections/Inquiry';
import Contact from '@/components/sections/Contact';

export default function Page() {
  return <><Navigation/><main><Hero/><EventStrip/><About/><Services/><Menus/><Gallery/><Inquiry/><Contact/></main><Footer/><MobileActionBar/></>;
}
