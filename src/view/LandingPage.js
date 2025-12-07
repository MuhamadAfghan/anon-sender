import IconLogo from "@/components/Logo";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import GetStartedButton from "@/components/ui/get-started-button";
import { Toaster } from "@/components/ui/sonner";  
import gifBotolSurat from "../../public/botol-surat.gif";
import gifKirimSurat from "../../public/kirim-surat.gif";

import Link from "next/link";
import qr from "../../public/QR.png";
import Image from "next/image";

export default function LandingPage({ isScrolled }) {
    return (
        <main className="p-4 mx-auto overflow-hidden bg-white max-md:px-3">
      
      <nav className={`${isScrolled ? "shadow-lg " : " -translate-y-28 "} sm:ellipse  sm:h-28 w-full  bg-white transition-transform duration-500 ease-in-out fixed z-40 px-5 py-5 top-0 left-0 right-0`}>
        <div className="flex items-center justify-between">
          <Link href="/">
          <section className="flex items-center gap-2">
              <IconLogo fill="#e81cff" width={60} height={60} />
              <h1 className="text-[30px] font-bold text-[#e81cff] max-sm:hidden">Anon<span className="">Sender</span></h1>
          </section>
            </Link>
          <div className="">
            <Link href="/auth/login" className="w-full font-bold">
              <GetStartedButton text="Login/Register" />
            </Link>
          </div>
        </div> 
      </nav>

      <div className="">
        <div className="relative  font-rebond p-3 md:py-7 md:px-8 text-white  rounded-[2.2rem]  sm:rounded-b-none bg-gradient-to-b from-[#40c9ff]  to-[#e81cff]">
          <div className="relative ">
            <nav className="absolute top-0 left-0 right-0 flex items-center justify-between">
                <Link href="/">
              <section className="flex items-center gap-2">
                  <IconLogo fill="#f6d4f9 " width={60} height={60} />
                  <h1 className="text-[30px] font-bold text-[#f6d4f9] max-sm:hidden">Anon<span className="">Sender</span></h1>
              </section>
                </Link>
              <div className="">
                <Link href="/auth/login" className="w-full font-bold">
                  <GetStartedButton text="Login/Register" />
                </Link>
              </div>
            </nav>
            
            <div className="mx-auto text-center w-min"  style={{ padding: "130px 0 196px" }}>
            <Image src={gifBotolSurat} alt="" className="sm:absolute left-48 top-10  sm:hidden max-sm:mx-auto w-[250px]" />
              <h1 className="font-bold text-center text-6xl leading-[3.7rem] md:text-[5.5rem] md:leading-[5.4rem] lg:text-[7rem] md: lg:leading-[6.7rem]">Sampaikan Pesanmu dengan Satu Klik!</h1>
              {/* <div className="flex justify-center"  > */}
              <Link href="/auth/login">
              <button className="overflow-hidden w-[11.7rem] leading-[2.6rem]  px-6 rounded-[2rem] group transition-position duration-100 ease-in text-2xl mt-10 font-bold bg-white">
                <div className="relative flex flex-col items-start justify-center h-16">
                  <span className="absolute text-[#d397fa] transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                    Get Started
                  </span>
                  <span className="absolute text-[#40c9ff] transition-transform duration-300 ease-in-out translate-y-full group-hover:translate-y-0">
                    Get Started
                  </span>
                </div>
              </button>
              </Link>

              {/* </div> */}
            </div> 
          </div>

          <Image src={gifKirimSurat} alt="" className="absolute max-sm:hidden left-10 lg:left-48 top-20 lg:top-10 w-[150px] lg:w-[300px]"  />
          <Image src={gifBotolSurat} alt="" className="absolute max-sm:hidden right-20 lg:right-52 bottom-40 lg:bottom-20 w-[150px] lg:w-[350px]"  />
          <div className="absolute text-black bottom-[-350px] w-[3200px] left-[calc(50%-3200px/2)]">
            <div className="flex max-sm:hidden inset-0  font-rebond  justify-center text-2xl pt-5 h-[400px]  right-0 w-full   bg-white rounded-[100%]">
              {/* <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="w-10 h-10 text-white" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4"/>
              </svg>
                Lihat lainnya */}
            </div>
          </div>
        
        </div>
      </div>


      <div className="">
        <div className="relative font-rebond p-3 md:py-7 md:px-8 text-black  rounded-[2.2rem]  sm:rounded-b-none bg-white">
          <div className="relative "> 
            
            <div className="mx-auto text-center w-min"  style={{ padding: "50px 0" }}>
              <h1 className="font-bold text-center text-6xl leading-[3.7rem] md:text-[5.5rem] md:leading-[5.4rem] lg:text-[7rem] md: lg:leading-[6.7rem]">Bergabung sekarang</h1>
              <Image src={qr} alt="" id="qrcode" width={350} className="mx-auto mt-10" />
            </div> 
          </div>
{/* 
          <div className="absolute text-white bottom-[-350px] w-[3200px] left-[calc(50%-3200px/2)]">
            <div className="flex max-sm:hidden inset-0  font-rebond  justify-center text-2xl pt-5 h-[400px]  right-0 w-full   bg-white rounded-[100%]">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="w-10 h-10 text-white" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4"/>
              </svg>
                Lihat lainnya
            </div>
          </div> */}
        
        </div>

        <ScrollToTopButton />
      </div>


    </main>
    )
}