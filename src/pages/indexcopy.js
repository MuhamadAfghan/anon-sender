import Image from "next/image";
// import { Inter } from "next/font/google";
import { WobbleCardDemo } from "@/components/WobbleCardDemo";
import { Jumbotron } from "@/components/Jumbotron"; 
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
// import { WobbleCard } from "@/components/ui/wobble-card";

// const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <BackgroundBeamsWithCollision>
      <main
        className={`flex  flex-col items-center justify-between `}
      >
          <Jumbotron />
          <div className="max-w-5xl mt-10 ">
            <WobbleCardDemo /> 
          </div>

      </main>
    </BackgroundBeamsWithCollision>
  );
}
