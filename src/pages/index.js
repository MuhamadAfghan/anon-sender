// import IconLogo from "@/components/Logo";
// import GetStartedButton from "@/components/ui/get-started-button";
// import Link from "next/link";
// import gifBotolSurat from "../../public/botol-surat.gif";
// import gifKirimSurat from "../../public/kirim-surat.gif";
// import qr from "../../public/QR.png";
// import Image from "next/image";


import { useState, useEffect } from 'react';
// import ScrollToTopButton from "@/components/ScrollToTopButton";
import LandingPage from "@/view/LandingPage";

export default function Home() {

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <LandingPage isScrolled={isScrolled} />
  );
}
