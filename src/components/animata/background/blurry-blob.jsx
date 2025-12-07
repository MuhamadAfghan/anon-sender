import { cn } from "@/lib/utils"; 

export default function BlurryBlob({
  className,
  firstBlobColor,
  secondBlobColor,
}) {
  return (
    <div className="fixed -z-10 inset-x-0 bottom-0 items-center justify-center w-full h-full mx-auto max-w-[80%] ">
      <div className="relative w-full h-full">
        <div
          className={cn(
            "absolute -right-24 -top-0  h-72 w-72 animate-pop-blob rounded-sm bg-blue-400 p-8 opacity-45 mix-blend-multiply blur-3xl filter",
            className,
            firstBlobColor,
          )}
        ></div>
        <div
          className={cn(
            "absolute -left-60  bottom-0  h-72 w-72 animate-pop-blob rounded-sm bg-purple-400 p-8 opacity-45 mix-blend-multiply blur-3xl filter",
            className,
            secondBlobColor,
          )}
        ></div>
      </div>
    </div>
  );
}
