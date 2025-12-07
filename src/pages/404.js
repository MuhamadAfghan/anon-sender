import IconLogo from "@/components/Logo";
import GetStartedButton from "@/components/ui/get-started-button";
import Link from "next/link";

export default function Home() {
  return (
    <main className=" bg- p-4 max-md:px-1 mx-auto w-full max-w-[120rem] ">
      
      <div className="  max-h-fit font-rebond p-4 md:py-7 md:px-8 text-white  rounded-[2.2rem]  sm:rounded-b-none bg-gradient-to-b from-[#40c9ff]  to-[#e81cff]">
        <div className="relative h-[50rem]">
          <nav className="absolute top-0 left-0 right-0 flex items-center justify-between">
              <Link href="/">
            <section className="flex items-center gap-2">
                <IconLogo fill="#f6d4f9 " width={60} height={60} />
                <h1 className="text-3xl font-bold text-[#f6d4f9] max-sm:hidden">Anon<span className="">Sender</span></h1>
            </section>
              </Link> 
          </nav>
          <div className="flex flex-col items-center justify-center h-full m-auto text-center ">
            <h1 className="font-bold text-6xl leading-[3.7rem] md:text-[5.5rem] md:leading-[5.4rem] lg:text-[7rem] md: lg:leading-[6.7rem]">
                404 <br/> Page Not Found
            </h1>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              
            <div className="flex justify-center"  >
              <Link href="/">
              <button className="overflow-hidden w-[13.1rem] leading-[2.6rem]  px-6 rounded-[2rem] group transition-position duration-100 ease-in text-2xl mt-10 font-bold bg-white">
                <div className="relative flex flex-col items-start justify-center h-16">
                  <span className="absolute text-[#d397fa] transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
                    Back to Home
                  </span>
                  <span className="absolute text-[#40c9ff] transition-transform duration-300 ease-in-out translate-y-full group-hover:translate-y-0">
                    Back to Home
                  </span>
                </div>
              </button>
              </Link>
              </div>
          </div> 
        </div>
      </div>
       
    </main>
  );
}
