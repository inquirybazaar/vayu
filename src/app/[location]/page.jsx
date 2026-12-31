import { notFound } from "next/navigation";

import City from "@/Components/city";
import locations from "@/lib/locations";

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map(({ slug }) => ({ location: slug }));
}

const findLocation = (location) =>
  locations.find((item) => item.slug === location);

export async function generateMetadata({ params }) {
  const { location } = await params;
  const loc = findLocation(location);
  if (!loc) return {};

  return {
    title: loc.heading,
    description: loc.intro,
    alternates: { canonical: `/${loc.slug}` },
  };
}

export default async function LocationPage({ params }) {
  const { location } = await params;
  const loc = findLocation(location);
  if (!loc) notFound();

  return (
    <City
      loc={loc}
      others={locations.filter((item) => item.slug !== location)}
    />
  );
}
