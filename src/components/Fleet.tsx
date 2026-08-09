"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChevronRight,
  Star,
  X,
  ChevronLeft,
} from "lucide-react";

type FleetProps = {
  t: any;
};

const carImages: Record<string, string[]> = {
  vito: [
    "/images/vito/drivers.png",
    "/images/vito/customer.png",
    "/images/vito/customers.png",
    "/images/vito/couplecustomer.png",
  ],

  maybach: [
    "/images/maybach/maybach3.png",
    "/images/maybach/maybach1.jpg",
    "/images/maybach/maybach2.jpg",
    "/images/maybach/maybach4.png",
  ],

  minibus: [
    "/images/minibus/minibus1.png",
    "/images/minibus/minibus2.png",
  ],
};

export default function Fleet({ t }: FleetProps) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedCar, setSelectedCar] = useState<string | null>(null);

  const openGallery = (carKey: string) => {
    setSelectedCar(carKey);
    setActiveImage(0);
    setGalleryOpen(true);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
    setSelectedCar(null);
    setActiveImage(0);
  };

  const currentImages =
    selectedCar && carImages[selectedCar]
      ? carImages[selectedCar]
      : [];

  const nextImage = () => {
    if (currentImages.length === 0) return;

    setActiveImage((prev) =>
      prev === currentImages.length - 1 ? 0 : prev + 1
    );
  };

  const previousImage = () => {
    if (currentImages.length === 0) return;

    setActiveImage((prev) =>
      prev === 0 ? currentImages.length - 1 : prev - 1
    );
  };

  /*
   * "Our Vehicles · Best Price Guaranteed"
   * veya
   * "Araçlarımız · En İyi Fiyat Garantisi"
   *
   * şeklindeki başlığı iki ayrı parçaya ayırıyoruz.
   */
  const fleetTitle = t?.fleet?.title || "";

  const [mainTitle, guaranteeTitle] = fleetTitle.includes("·")
    ? fleetTitle.split("·").map((part: string) => part.trim())
    : [fleetTitle, ""];

  return (
    <>
      {/* FLEET SECTION */}

      <section
        id="fleet"
        className="py-20 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* SECTION HEADER */}

          <div className="text-center">

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                {mainTitle}
              </h2>

              {guaranteeTitle && (
                <>
                  <span className="text-slate-300 text-2xl font-light">
                    •
                  </span>

                  <span
                    className="
                      text-sm
                      md:text-base
                      font-semibold
                      tracking-wide
                      text-amber-500
                      whitespace-nowrap
                    "
                  >
                    {guaranteeTitle}
                  </span>
                </>
              )}

            </div>

            <p className="mt-3 text-slate-600 text-sm md:text-base">
              {t.fleet.note}
            </p>

          </div>

          {/* VEHICLE CARDS */}

          <div className="mt-8 grid md:grid-cols-3 gap-6">

            {t.fleet.cars.map((c: any, i: number) => {

              const carName = c.name.toLowerCase();

              let carKey = "";

              if (carName.includes("vito")) {
                carKey = "vito";
              } else if (carName.includes("maybach")) {
                carKey = "maybach";
              } else if (
                carName.includes("minibüs") ||
                carName.includes("minibus")
              ) {
                carKey = "minibus";
              }

              const hasGallery =
                Boolean(carKey) &&
                Boolean(carImages[carKey]?.length);

              return (
                <Card
                  key={i}
                  onClick={
                    hasGallery
                      ? () => openGallery(carKey)
                      : undefined
                  }
                  className={`
                    group
                    rounded-2xl
                    border-slate-200
                    shadow-sm
                    overflow-hidden
                    transition-all
                    duration-300
                    ${
                      hasGallery
                        ? `
                          cursor-pointer
                          hover:-translate-y-1
                          hover:shadow-xl
                          hover:border-amber-200
                        `
                        : ""
                    }
                  `}
                >
                  <CardContent className="p-6">

                    {/* CARD HEADER */}

                    <div className="flex items-start justify-between gap-4">

                      <div className="font-semibold text-lg text-slate-900">
                        {c.name}
                      </div>

                      <div
                        className="
                          flex
                          gap-1
                          text-amber-500
                          shrink-0
                        "
                        aria-label="5 star rating"
                      >
                        {[...Array(5)].map(
                          (_, starIndex) => (
                            <Star
                              key={starIndex}
                              className="
                                w-4
                                h-4
                                fill-current
                              "
                            />
                          )
                        )}
                      </div>

                    </div>

                    {/* FEATURES */}

                    <ul className="mt-4 space-y-2 text-sm text-slate-600">

                      {c.features.map(
                        (f: string, j: number) => (
                          <li
                            key={j}
                            className="flex items-start gap-2"
                          >
                            <ChevronRight
                              className="
                                w-4
                                h-4
                                mt-0.5
                                shrink-0
                                text-amber-500
                              "
                            />

                            <span>{f}</span>
                          </li>
                        )
                      )}

                    </ul>

                    {/* PRICES */}

                    <div
                      className="
                        mt-5
                        rounded-xl
                        bg-slate-50
                        border
                        border-slate-100
                        p-4
                      "
                    >
                      <p
                        className="
                          whitespace-pre-line
                          text-sm
                          leading-6
                          text-slate-800
                        "
                      >
                        {c.price}
                      </p>
                    </div>

                    {/* GALLERY BUTTON */}

                    {hasGallery && (
                      <div
                        className="
                          mt-5
                          flex
                          items-center
                          justify-between
                          text-sm
                          font-semibold
                          text-amber-600
                          transition-colors
                          group-hover:text-amber-500
                        "
                      >
                        <span>
                          {t.fleet.viewImages}
                        </span>

                        <ChevronRight
                          className="
                            w-4
                            h-4
                            transition-transform
                            group-hover:translate-x-1
                          "
                        />
                      </div>
                    )}

                  </CardContent>
                </Card>
              );
            })}

          </div>

        </div>
      </section>

      {/* GALLERY MODAL */}

      {galleryOpen && currentImages.length > 0 && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            bg-black/90
            flex
            items-center
            justify-center
            p-4
          "
          onClick={closeGallery}
        >

          <div
            className="
              relative
              w-full
              max-w-6xl
            "
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE BUTTON */}

            <button
              onClick={closeGallery}
              aria-label="Close gallery"
              className="
                absolute
                right-2
                top-2
                z-20
                w-11
                h-11
                rounded-full
                bg-white/10
                backdrop-blur-md
                text-white
                flex
                items-center
                justify-center
                hover:bg-white/20
                transition
              "
            >
              <X className="w-6 h-6" />
            </button>

            {/* MAIN IMAGE */}

            <div
              className="
                relative
                overflow-hidden
                rounded-2xl
                bg-black
              "
            >

              <img
                src={currentImages[activeImage]}
                alt="Antalya Prime Transfers vehicle"
                className="
                  w-full
                  max-h-[75vh]
                  object-contain
                  rounded-2xl
                "
              />

              {/* PREVIOUS */}

              {currentImages.length > 1 && (
                <button
                  onClick={previousImage}
                  aria-label="Previous image"
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    w-12
                    h-12
                    rounded-full
                    bg-black/40
                    backdrop-blur-md
                    text-white
                    flex
                    items-center
                    justify-center
                    hover:bg-black/60
                    transition
                  "
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* NEXT */}

              {currentImages.length > 1 && (
                <button
                  onClick={nextImage}
                  aria-label="Next image"
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    w-12
                    h-12
                    rounded-full
                    bg-black/40
                    backdrop-blur-md
                    text-white
                    flex
                    items-center
                    justify-center
                    hover:bg-black/60
                    transition
                  "
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}

            </div>

            {/* THUMBNAILS */}

            {currentImages.length > 1 && (
              <div
                className="
                  mt-4
                  flex
                  gap-3
                  overflow-x-auto
                  pb-2
                  scrollbar-thin
                "
              >

                {currentImages.map(
                  (image, index) => (

                    <button
                      key={image}
                      onClick={() =>
                        setActiveImage(index)
                      }
                      aria-label={`View image ${index + 1}`}
                      className={`
                        shrink-0
                        w-24
                        h-16
                        overflow-hidden
                        rounded-lg
                        border-2
                        transition
                        ${
                          activeImage === index
                            ? "border-amber-400"
                            : `
                              border-transparent
                              opacity-60
                              hover:opacity-100
                            `
                        }
                      `}
                    >

                      <img
                        src={image}
                        alt={`Vehicle image ${index + 1}`}
                        className="
                          w-full
                          h-full
                          object-cover
                        "
                      />

                    </button>

                  )
                )}

              </div>
            )}

            {/* COUNTER */}

            <div
              className="
                text-center
                text-white/70
                text-sm
                mt-2
              "
            >
              {activeImage + 1} / {currentImages.length}
            </div>

          </div>
        </div>
      )}
    </>
  );
}