import OpenGraphImage from "@/app/OpenGraphImage";

export const dynamic = "force-static";

export async function GET() {
  return OpenGraphImage();
}
