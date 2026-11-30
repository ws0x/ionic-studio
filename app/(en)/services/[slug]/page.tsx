import ServicePage, { serviceMetadata, serviceParams } from "@/app/ServicePage";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceParams();
}

export async function generateMetadata({ params }: Props) {
  return serviceMetadata((await params).slug, "en");
}

export default async function Page({ params }: Props) {
  return <ServicePage slug={(await params).slug} locale="en" />;
}
