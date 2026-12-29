import { media } from "@/lib/media";
import { CommerceDesktop, CommerceLegacy, FintechDesktop, FintechLegacy } from "./DesktopScreens";
import { CommerceMobile, FintechMobile, RecipeMap, SportFeed, SportLive, StayChat, TravelBooking, TravelHome } from "./PhoneScreens";

const screens: Record<string, () => React.ReactNode> = {
  "sport-feed": SportFeed,
  "sport-live": SportLive,
  "travel-home": TravelHome,
  "travel-booking": TravelBooking,
  "stay-chat": StayChat,
  "recipe-map": RecipeMap,
  "fintech-mobile": FintechMobile,
  "commerce-mobile": CommerceMobile,
  "fintech-desktop": FintechDesktop,
  "fintech-legacy": FintechLegacy,
  "commerce-desktop": CommerceDesktop,
  "commerce-legacy": CommerceLegacy,
};

const phoneKeys = ["sport-feed", "sport-live", "travel-home", "travel-booking", "stay-chat", "recipe-map", "fintech-mobile", "commerce-mobile"];

export function isPhoneSource(source: string) {
  return phoneKeys.includes(source.replace("screen:", ""));
}

export function Plate({ source, alt = "" }: { source: string; alt?: string }) {
  if (source.startsWith("screen:")) {
    const Screen = screens[source.slice(7)];
    return (
      <div className="h-full w-full" role="img" aria-label={alt}>
        {Screen ? <Screen /> : null}
      </div>
    );
  }
  return <img src={media(source)} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />;
}
