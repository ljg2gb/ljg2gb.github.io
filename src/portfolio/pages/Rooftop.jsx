import Caption from "@/portfolio/components/Caption";

export default function Rooftop() {
  return (
    <figure className="m-auto w-204">
      <img
        src="/portfolio/la-linea-rooftop.jpg"
        alt="Watercolor of laundry hanging over a pale green railing on a rooftop in La Línea"
      />

      <figcaption className="mt-5">
        <Caption
          title="Laundry day in La Línea"
          medium="Watercolor"
          location="Andalucía, Spain"
          year="2019"
        />
      </figcaption>
    </figure>
  );
}
