import {
  ArrowRight, Building2, Check, Cog, Compass, Factory, Globe, HardHat,
  House, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone,
  Shield, Star, Trees, UnfoldHorizontal, Wrench, Facebook, PanelTop,
} from "lucide-react";

const icons = {
  "arrow-right": ArrowRight, basement: UnfoldHorizontal, building: Building2,
  check: Check, cog: Cog, compass: Compass, engineer: HardHat, factory: Factory,
  globe: Globe, interior: PanelTop, landscape: Trees, tower: Building2,
  wrench: Wrench, shield: Shield, star: Star, pin: MapPin, phone: Phone,
  mail: Mail, whatsapp: MessageCircle, instagram: Instagram, linkedin: Linkedin,
  facebook: Facebook, home: House,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = icons[name as keyof typeof icons] ?? Compass;
  return <Component className={className} aria-hidden="true" strokeWidth={1.7} />;
}
