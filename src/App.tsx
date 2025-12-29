import "./App.css";
import {
  motion,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
} from "motion/react";
import { TbDeviceDesktop } from "react-icons/tb";
import { CiMobile1 } from "react-icons/ci";
import { FiClock } from "react-icons/fi";
import { IoIosSearch } from "react-icons/io";
import { BsIncognito, BsThreeDots } from "react-icons/bs";
import { BiCommand } from "react-icons/bi";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { CiMail } from "react-icons/ci";
import { LuFolderSymlink } from "react-icons/lu";
import xbox from "../public/svg/xbox.svg";
import creativeCloud from "../public/svg/creative-cloud-cc-logo-svgrepo-com.svg";
import ethereum from "../public/svg/ethereum-logo-svgrepo-com.svg";
import forbes from "../public/svg/forbes-logo-svgrepo-com.svg";
import googlePlay from "../public/svg/google-play-download-android-app-logo-svgrepo-com.svg";
import heinken from "../public/svg/heineken-14-logo-svgrepo-com.svg";
import instagram from "../public/svg/instagram-logo-svgrepo-com.svg";
import microsoft from "../public/svg/microsoft-logo-svgrepo-com.svg";
import reddit from "../public/svg/reddit-1-logo-svgrepo-com.svg";
import soundcloud from "../public/svg/soundcloud-logo-svgrepo-com.svg";
import spotify from "../public/svg/spotify-1-logo-svgrepo-com.svg";
import wedgeClamp from "../public/svg/wedge-clamp-system-logo-svgrepo-com.svg";
import { useRef, useState } from "react";
import { animate } from "motion";

const topLayerBrands = [
  xbox,
  creativeCloud,
  ethereum,
  forbes,
  googlePlay,
  heinken,
  xbox,
  creativeCloud,
  ethereum,
  forbes,
  googlePlay,
  heinken,
];

const bottomLayerBrands = [
  instagram,
  microsoft,
  reddit,
  soundcloud,
  spotify,
  wedgeClamp,
  instagram,
  microsoft,
  reddit,
  soundcloud,
  spotify,
  wedgeClamp,
];

type PricingCategoryType = "monthly" | "yearly";

function App() {
  const features = [
    {
      title: "You choose your sources",
      description:
        "Add your favourite news sources, blogs, Substacks – anything that supports RSS.",
      icons: [<HiOutlineClipboardDocumentList />],
    },
    {
      title: "Works on every device",
      description:
        "Use across all devices with the MacOS and web app. iOS and Android coming soon.",
      icons: [<TbDeviceDesktop />, <CiMobile1 />],
    },
    {
      title: "Chronological feed",
      description:
        "All your news aggregated in one feed. Check the latest articles whenever you like.",
      icons: [<FiClock />],
    },
    {
      title: "No ads, no cookies, no sketchy tracking",
      description:
        "We charge money instead of showing ads and selling your data.",
      icons: [<BsIncognito />],
    },
    {
      title: "Search and filter",
      description:
        "Filter by feed, mark articles to read later, find anything with our search.",
      icons: [<IoIosSearch />],
    },
    {
      title: "Keyboard shortcuts",
      description: "Navigate and read faster with simple keyboard shortcuts.",
      icons: [<BiCommand />],
    },
  ];

  const [pricingCategory, setPricingCategory] =
    useState<PricingCategoryType>("monthly");

  const price = useMotionValue(5);
  const roundedPrice = useTransform(price, (v) => Math.round(v));
  const animationRef = useRef<AnimationPlaybackControls | null>(null);

  const handlePricingChange = (category: PricingCategoryType) => {
    setPricingCategory(category);
    animationRef.current?.stop();
    animationRef.current = animate(price, category === "monthly" ? 5 : 50, {
      type: "tween",
      duration: 0.3,
      ease: "easeOut",
    });
  };
  return (
    <>
      <motion.header className="flex gap-1 w-full justify-center items-center py-18 cursor-pointer">
        <motion.span className="inline-block size-2 bg-neutral-950 rounded-full"></motion.span>
        <span className="inline-block size-2 bg-neutral-950 rounded-full"></span>
        <span className="inline-block size-2 bg-neutral-950 rounded-full"></span>
      </motion.header>
      <div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mx-auto text-center flex flex-col gap-4 items-center py-12"
        >
          <div className="w-125 flex flex-col gap-6">
            <span className="text-zinc-500 font-sans italic">
              Available on Web & MacOS – iOS & Android soon
            </span>
            <h1 className="font-serif text-neutral-900 text-4xl">
              Your distraction-free reader
            </h1>
            <p className="text-zinc-500 font-sans text-xl font">
              Add your favorite sources. Save articles to read later. Bringing
              RSS into the modern age.
            </p>
          </div>
          <button className="px-4 py-2 font-semibold bg-neutral-900 text-neutral-100 rounded-md relative ">
            Start 7 day free trial
            <motion.span
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.2 }}
              className="absolute inset-0 cursor-pointer bg-neutral-100"
            ></motion.span>
          </button>
        </motion.div>
      </div>

      <main className="bg-[url('https://framerusercontent.com/images/cGBv6mu7LCLwV1E5NgorrO0osIs.png?width=1536&height=1024')]">
        <video
          src="https://framerusercontent.com/assets/oHMAfikoZHINE6M6DdwaAGRVCGo.mp4"
          muted
          autoPlay
          poster="https://framerusercontent.com/images/4wV72jSt2aH3DBSKpqPKCdII19g.jpg?width=2880&height=1672"
          loop
          playsInline
          className="w-10/12 py-30 h-full object-fill bg-transparent object-center mx-auto"
        ></video>
      </main>
      <div className="grid grid-cols-3 p-16">
        {features.map((feature, index) => (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            key={index}
            className="flex flex-col items-center gap-4 p-8 justify-center"
          >
            <div className="flex items-center gap-1 text-3xl text-neutral-900">
              {feature.icons[0]}{" "}
              {feature.icons[1] && <> + {feature.icons[1]}</>}
            </div>
            <div className="flex flex-col gap-2 items-center">
              <h3 className="text-neutral-900 text-lg font-medium">
                {feature.title}
              </h3>
              <p className="text-zinc-500 text-center text-base tracking-tight leading-relaxed">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="flex p-32 gap-16 border-t border-t-neutral-200 border-b border-b-neutral-200">
        <div className="p-12 border border-neutral-200 rounded-xl flex-1">
          <div className="relative p-10 overflow-hidden mask-r-from-50% mask-l-from-50%">
            <motion.ul
              initial={{ translateX: 0 }}
              animate={{ translateX: "-50%" }}
              whileHover={{ animationPlayState: "paused" }}
              transition={{
                duration: 30,
                repeatType: "loop",
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex gap-2 mb-4"
            >
              {topLayerBrands.map((brand, index) => (
                <li key={index} className="shrink-0">
                  <img src={brand} alt="" className="w-20 h-12 grayscale" />
                </li>
              ))}
            </motion.ul>
            <motion.ul
              initial={{ translateX: "-50%" }}
              animate={{ translateX: "0%" }}
              whileHover={{ animationPlayState: "paused" }}
              transition={{
                duration: 30,
                repeatType: "loop",
                repeat: Infinity,
                ease: "linear",
              }}
              className="flex gap-2 "
            >
              {bottomLayerBrands.map((brand, index) => (
                <li key={index} className="shrink-0">
                  <img src={brand} alt="" className="w-20 h-12 grayscale" />
                </li>
              ))}
            </motion.ul>
            <div className="absolute inset-0 z-2 bg-linear-to-r from-transparent via-white/50 to-transparent"></div>
          </div>

          <div className="text-center flex flex-col gap-2 ">
            <h4 className="text-neutral-900 text-lg font-medium">
              No excerpts
            </h4>
            <p className="text-zinc-500 tracking-tight leading-relaxed">
              Many feeds only show an excerpt. Sort can load the full article,
              so you can read everything in one place.
            </p>
          </div>
        </div>
        <div className="p-12 border border-neutral-200 rounded-xl flex-1">
          <div className="relative p-10 ">
            <ul className="flex gap-6 ">
              <li>
                <motion.img
                  initial={{ scale: 1 }}
                  animate={{ scale: 1.2 }}
                  transition={{
                    duration: 3,
                    delay: 1.5,
                    repeatType: "reverse",
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  src="https://framerusercontent.com/images/2oTuvzfJiZ7K2hmlI46ljlXDFNI.png?width=240&height=240"
                  alt="framer-logo"
                  className="grayscale size-16 -rotate-10"
                />
              </li>
              <li>
                <motion.img
                  initial={{ scale: 1 }}
                  animate={{ scale: 1.2 }}
                  transition={{
                    duration: 3,
                    repeatType: "reverse",
                    repeat: Infinity,
                  }}
                  src="https://framerusercontent.com/images/LcocfHfZAUbaVZ9yS0MCN8eHA.png?width=240&height=240"
                  alt="burger"
                  className="grayscale size-16 -translate-y-8"
                />
              </li>
              <li>
                <motion.img
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1.3 }}
                  transition={{
                    duration: 3,
                    repeatType: "reverse",
                    repeat: Infinity,
                  }}
                  src="https://framerusercontent.com/images/rxf6zfVRs5VkYDExEaMvJRLOJiw.png?width=192&height=192"
                  alt="stripe-logo"
                  className="grayscale size-16 -rotate-4"
                />
              </li>
              <li>
                <motion.img
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1.3 }}
                  transition={{
                    duration: 3,
                    delay: 1.5,
                    repeatType: "reverse",
                    repeat: Infinity,
                  }}
                  src="https://framerusercontent.com/images/iDcE1Yumpb7Qzc615po6kxrY98.png?width=240&height=240"
                  alt="bowling"
                  className="grayscale size-16 rotate-8 -translate-x-4 -translate-y-6"
                />
              </li>
            </ul>
            <div className="absolute inset-0 z-2 bg-linear-to-r from-transparent via-white/50 to-transparent"></div>
          </div>

          <div className="text-center  flex flex-col gap-2">
            <h4 className="text-neutral-900 text-lg font-medium">
              Import your feeds
            </h4>
            <p className="text-zinc-500 tracking-tight leading-relaxed">
              Already using another reader? Import your OPML file and continue
              without starting over.
            </p>
          </div>
        </div>
      </div>

      <div className="p-32  border-b border-b-neutral-200 text-center flex flex-col items-center gap-16">
        <h3 className="font-serif text-4xl font-light">Simple pricing</h3>
        <div className="flex flex-col gap-6">
          <div className="flex border border-neutral-200 rounded-full w-fit p-1">
            <p
              className="relative rounded-full px-4 py-2 cursor-pointer z-2 text-balance"
              onClick={() => handlePricingChange("monthly")}
            >
              Monthly{" "}
              {pricingCategory === "monthly" && (
                <motion.span
                  layoutId="pricingCategory"
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 border border-neutral-200 rounded-full bg-neutral-300/10 flex justify-center items-center"
                ></motion.span>
              )}
            </p>
            <p
              className="relative rounded-full px-4 py-2 cursor-pointer z-2"
              onClick={() => handlePricingChange("yearly")}
            >
              Yearly{" "}
              {pricingCategory === "yearly" && (
                <motion.span
                  layoutId="pricingCategory"
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 border border-neutral-200 rounded-full bg-neutral-300/10 flex justify-center items-center"
                ></motion.span>
              )}
            </p>
          </div>
          <motion.pre className="text-7xl font-sans flex items-center justify-center text-neutral-900">
            $<motion.span>{roundedPrice}</motion.span>
          </motion.pre>
          <p className="text-neutral-500 ">Per month, including VAT</p>
        </div>

        <button className="px-4 py-2 font-semibold bg-neutral-900 text-neutral-100 rounded-md relative ">
          Start 7 day free trial
          <motion.span
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 0.2 }}
            className="absolute inset-0 cursor-pointer bg-neutral-100"
          ></motion.span>
        </button>
      </div>

      <div className="p-32 border-b border-b-neutral-200 flex flex-col gap-16 items-center">
        <h3 className="font-serif text-4xl font-light">Coming soon</h3>
        <div className="flex flex-col gap-6 items-center">
          <div className="border border-neutral-200 rounded-lg p-8 w-5/10 flex flex-col gap-2">
            <div className="flex gap-3 items-center text-neutral-900">
              <LuFolderSymlink className="size-7" /> Read later extension
            </div>
            <p className="text-neutral-400 leading-relaxed">
              Quickly save articles to read later. One click with our browser
              extensionon desktop and mobile
            </p>
          </div>

          <div className="border border-neutral-200 rounded-lg p-8 pb-12 w-5/10 flex flex-col gap-2 relative">
            <div className="flex gap-3 items-center text-neutral-900">
              <CiMail className="size-7" /> Personal email digest
            </div>
            <p className="text-neutral-400 leading-relaxed">
              Set a schedule to receive a personal email digest with the One
              click with our browser extensionon desktop and mobile
            </p>

            <div className="absolute -inset-px flex items-end justify-center rounded-md bg-linear-to-t from-white to-white/30">
              <button className="px-6 py-2 border z-20 border-neutral-400 text-neutral-500 transition hover:text-neutral-400 duration-300 cursor-pointer rounded-md">
                View Roadmap
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="flex justify-between px-24 py-16 bg-[url('https://framerusercontent.com/images/cGBv6mu7LCLwV1E5NgorrO0osIs.png?width=1536&height=1024')] bg-bottom  font-medium text-lg ">
        <div className="text-neutral-200 transition hover:text-neutral-400 duration-300 cursor-pointer flex gap-1 items-center">
          <BsThreeDots className="text-xl" />
          Sort
        </div>
        <div className="flex gap-8">
          <div className="text-neutral-200 transition hover:text-neutral-400 duration-300 cursor-pointer">
            Roadmap
          </div>
          <div className="text-neutral-200 transition hover:text-neutral-400 duration-300 cursor-pointer">
            Contact
          </div>
          <div className="text-neutral-200 transition hover:text-neutral-400 duration-300 cursor-pointer">
            Legal Notice
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
