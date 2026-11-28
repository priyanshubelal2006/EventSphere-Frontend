
import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "../ui/button";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router";
import { Badge } from "@/components/ui/badge";
import { formatEventDate, formatPrice } from "@/lib/utils";

function FeaturedCarousel({ events }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [
      Autoplay({
        delay: 4000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        rootNode: (emblaRoot) => emblaRoot.parentElement,
      }),
    ]
  );

  const goToPrev = () => {
    emblaApi?.scrollPrev();
    emblaApi?.plugins()?.autoplay?.reset();
  };

  const goToNext = () => {
    emblaApi?.scrollNext();
    emblaApi?.plugins()?.autoplay?.reset();
  };

  const scrollTo = (i) => {
    emblaApi?.scrollTo(i);
  };

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  if (!events?.length) return null;

  return (
    <div className="relative group">
      <div className="overflow-hidden rounded-3xl" ref={emblaRef}>
        <div className="flex">
          {events.map((event) => {
            const eventId = event._id || event.id;
            const eventLink = `/events/${event.slug || eventId}`;

            return (
              <div
                key={eventId}
                className="relative flex-[0_0_100%] min-w-0 h-85 sm:h-auto sm:aspect-video md:aspect-21/9 lg:aspect-24/9 sm:max-h-125"
              >
                {/* Background Image */}
                <div className="absolute inset-0 bg-[#161513]">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="object-cover w-full h-full opacity-60 mix-blend-luminosity brightness-95"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-[#141312] via-[#141312]/70 to-[#141312]/20" />

                  <div className="absolute inset-0 bg-linear-to-r from-[#141312] via-[#141312]/70 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col justify-end h-full max-w-3xl p-3 text-white sm:p-8 lg:p-12">
                  <div className="space-y-2 sm:space-y-3">

                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-[#E65100] text-white shadow-sm">
                        <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        Featured Spotlight
                      </span>

                      {event.category?.name && (
                        <Badge
                          variant="outline"
                          size="sm"
                          className="text-stone-200 border-white/20 bg-white/10 backdrop-blur-sm"
                        >
                          {event.category.name}
                        </Badge>
                      )}

                      <Badge variant="forest" size="sm">
                        {event.format === "online"
                          ? "Online"
                          : event.format === "hybrid"
                            ? "Hybrid"
                            : "In-Person"}
                      </Badge>
                    </div>

                    {/* Title */}
                    <h2 className="text-lg font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl line-clamp-2">
                      <Link
                        to={eventLink}
                        className="hover:underline underline-offset-4 decoration-[#E65100]"
                      >
                        {event.title}
                      </Link>
                    </h2>

                    {/* Description */}
                    <p className="max-w-2xl text-xs leading-relaxed text-stone-300 line-clamp-1 sm:line-clamp-2 sm:text-base">
                      {event.description}
                    </p>

                    {/* Event Information */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-medium sm:gap-5 sm:pt-2 sm:text-sm text-stone-300">

                      <span className="flex items-center gap-1.5 text-orange-300 font-semibold">
                        <Calendar className="w-4 h-4 shrink-0" />
                        {formatEventDate(event.startDate)}
                      </span>

                      <span className="flex items-center gap-1.5 text-stone-300">
                        <MapPin className="w-4 h-4 shrink-0 text-stone-400" />
                        {event.venue}, {event.city}
                      </span>

                      <span className="flex items-center gap-1.5 font-bold text-white bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">
                        {formatPrice(event.price, event.currency)}
                      </span>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 sm:gap-3 sm:pt-3">
                      <Link to={eventLink}>
                        <Button
                          variant="primary"
                          size="md"
                          className="gap-2 text-xs shadow-lg sm:text-sm"
                        >
                          <span>Explore Experience</span>
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>

                      <Button
                        variant="secondary"
                        size="md"
                        className="text-xs text-white sm:text-sm bg-white/20 border-white/30 hover:bg-white/30 backdrop-blur-sm"
                      >
                        Quick Register
                      </Button>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Previous Slide */}
      <button
        onClick={goToPrev}
        aria-label="Previous slide"
        className="absolute z-20 flex items-center justify-center transition-all -translate-y-1/2 rounded-full shadow-md opacity-0 cursor-pointer left-4 top-1/2 w-11 h-11 bg-white/80 hover:bg-white text-stone-800 group-hover:opacity-100 backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Slide */}
      <button
        onClick={goToNext}
        aria-label="Next slide"
        className="absolute z-20 flex items-center justify-center transition-all -translate-y-1/2 rounded-full shadow-md opacity-0 cursor-pointer right-4 top-1/2 w-11 h-11 bg-white/80 hover:bg-white text-stone-800 group-hover:opacity-100 backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Carousel Dots */}
      <div className="absolute z-20 flex items-center gap-2 bottom-3 right-4 sm:bottom-4 sm:right-6">
        {events.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`transition-all rounded-full ${
              i === selectedIndex
                ? "w-6 h-2 bg-[#E65100]"
                : "w-2 h-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default FeaturedCarousel;
