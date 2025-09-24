//

import { imageChunks } from "@/utils/chunkArrayMaker";
import Image from "next/image";

export default function Home() {
  return (
    <div className="h-screen w-screen overflow-y-auto bg-black relative">
      {/* Crimson Core Glow */}
      <div
        className="fixed top-0 inset-0 z-0"
        style={{
          background:
            "linear-gradient(0deg, rgba(0,0,0,0.6), rgba(0,0,0,0.6)), radial-gradient(68% 58% at 50% 50%, #c81e3a 0%, #a51d35 16%, #7d1a2f 32%, #591828 46%, #3c1722 60%, #2a151d 72%, #1f1317 84%, #141013 94%, #0a0a0a 100%), radial-gradient(90% 75% at 50% 50%, rgba(228,42,66,0.06) 0%, rgba(228,42,66,0) 55%), radial-gradient(150% 120% at 8% 8%, rgba(0,0,0,0) 42%, #0b0a0a 82%, #070707 100%), radial-gradient(150% 120% at 92% 92%, rgba(0,0,0,0) 42%, #0b0a0a 82%, #070707 100%), radial-gradient(60% 50% at 50% 60%, rgba(240,60,80,0.06), rgba(0,0,0,0) 60%), #050505",
        }}
      />
      {/* Soft vignette to blend edges */}
      <div
        className="fixed top-0 inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)",
          opacity: 0.95,
        }}
      />

      {/* MAIN CONTENT */}
      <div className="font-sans min-h-screen w-full text-white relative z-50 px-4">
        <h2 className="text-4xl font-tangerine text-center mt-4 font-bold text-yellow-300">
          Happiness Means Henna
        </h2>

        <div className="border-b border-yellow-700 mt-1.5" />

        <div className="grid place-content-center my-10">
          <Image
            // src={"/luxury.jpg"}
            src={"https://i.ibb.co.com/wF7QFBMM/Nishat.jpg"}
            alt="logo"
            width={250}
            height={250}
            style={{ objectFit: "cover", width: "120px", height: "120px" }}
            className="rounded-full border border-[#E6AD5F]"
          />
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-center gap-2">
            <p className="text-3xl">✨</p>
            <p className="text-center font-bold font-mono">
              Step into the enchanting world of Happiness Means Henna
            </p>
            <p className="text-3xl">✨</p>
          </div>

          <div className="mt-3 text-center space-y-2">
            <p>
              Where tradition meets innovation, and every design tells a story.
              Our henna artistry blends the elegance of{" "}
              <span>Arabic, Indian, and Moghul styles</span> with a modern
              creative twist — delivering designs as unique as you are.
            </p>

            <p>
              Using only <span>natural ingredients</span> and our own signature
              techniques, we ensure your mehndi radiates with rich, long-lasting
              colour — perfect for making your special moments truly
              unforgettable.
            </p>

            <p>
              Whether it&apos;s a{" "}
              <span>
                wedding, mehndi party, hen party, fashion show, or corporate
                event
              </span>
              , Happiness Means Henna brings beauty, artistry, and a personal
              touch to every occasion.
            </p>

            <p>
              From intricate bridal patterns to chic contemporary designs, we
              create bespoke henna art tailored to your style, needs, and
              budget.
            </p>

            <p>
              Make your moments memorable. Make them magical with Happiness
              Means Henna.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 my-10 rounded-2xl overflow-hidden">
          {imageChunks.map((chunk, i) => (
            <div key={i} className="flex flex-col">
              {chunk.map((img, x) => (
                <div key={x} className="relative w-full">
                  <Image
                    src={img}
                    alt={`image ${x}`}
                    width={220}
                    height={0}
                    className="w-full h-auto object-contain border border-yellow-300"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
