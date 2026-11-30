import { VelocityScroll } from "./ui/scroll-based-velocity";

export default function Slidetext() {
  return (
    <div className="bg-black section-rhythm">
      <VelocityScroll
        text="Let's Build Together ❋"
        default_velocity={3}
        className="mx-4 text-5xl md:text-7xl font-bold bg-gradient-to-r from-brand-light to-brand-strong bg-clip-text text-transparent"
      />
    </div>
  );
}
