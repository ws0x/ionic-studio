import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LocaleProvider } from "@/lib/i18n";
import { Stats } from "@/components/Stats";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { Testimonials } from "@/components/Testimonials";
import { FoundersTeaser } from "@/components/FoundersTeaser";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import FoundersClient from "@/app/founders/FoundersClient";
import Recovery from "@/app/Recovery";
import {
  getFounders,
  getProjects,
  getServices,
  getSiteMedia,
  getStats,
  getTestimonials,
} from "@/lib/cms";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const wrap = (ui: React.ReactElement) => render(<LocaleProvider>{ui}</LocaleProvider>);

describe("restored (original) UI fed by the Keystatic content", () => {
  it("Stats renders the CMS stats", () => {
    wrap(<Stats stats={getStats()} />);
    expect(screen.getAllByText(/\d/).length).toBeGreaterThanOrEqual(4);
  });

  it("Services renders every CMS service title", () => {
    wrap(<Services services={getServices()} />);
    for (const s of getServices()) expect(screen.getByText(s.title.en)).toBeInTheDocument();
  });

  it("Portfolio lists projects and filters by sector", () => {
    wrap(<Portfolio showFilters projects={getProjects()} />);
    const first = getProjects()[0];
    expect(screen.getByText(first.title.en)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hospitality" }));
    for (const p of getProjects().filter((p) => p.categoryKey !== "hospitality")) {
      expect(screen.queryByText(p.title.en)).not.toBeInTheDocument();
    }
  });

  it("Testimonials renders quotes", () => {
    wrap(<Testimonials testimonials={getTestimonials()} />);
    expect(screen.getByText(getTestimonials()[0].name.en)).toBeInTheDocument();
  });

  it("Founders teaser and page show all three founders", () => {
    wrap(<FoundersTeaser founders={getFounders()} />);
    expect(screen.getByText("Mahmoud El-Najjar")).toBeInTheDocument();
    render(<FoundersClient founders={getFounders()} video={getSiteMedia().foundersVideo} />);
    expect(screen.getAllByText("Mohamed Ashraf").length).toBeGreaterThan(0);
  });

  it("Hero shows the still without a film and autoplays a configured film", () => {
    const { container, unmount } = wrap(<Hero />);
    expect(container.querySelector("video")).toBeNull();
    unmount();
    const withVideo = wrap(<Hero video={{ src: "/videos/x.mp4", poster: null }} />);
    const video = withVideo.container.querySelector("video");
    expect(video).not.toBeNull();
    expect(video?.autoplay).toBe(true);
    expect(video?.loop).toBe(true);
    expect(video?.muted).toBe(true);
  });

  it("English copy keeps its original sentence case (no global capitalize)", () => {
    const { container } = wrap(<Hero />);
    expect(container.querySelector(".capitalize")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("We turn spaces into masterpieces");
  });

  it("Nav lists Founders and no Team / Careers / Track / Simulate", () => {
    wrap(<Nav />);
    const text = document.body.textContent?.toLowerCase() ?? "";
    expect(text).toContain("founders");
    for (const gone of ["careers", "track", "simulate", "leadership team"]) {
      expect(text).not.toContain(gone);
    }
  });

  it("Recovery enables retry after the browser reconnects", () => {
    const report = vi.spyOn(console, "error").mockImplementation(() => {});
    const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    try {
      const retry = vi.fn();
      render(<Recovery error={new Error("Synthetic failure")} unstable_retry={retry} locale="ar" />);
      expect(screen.getByRole("status")).toHaveTextContent("تحقّق من اتصالك بالإنترنت");
      expect(screen.getByRole("button", { name: "أعد المحاولة" })).toBeDisabled();
      online.mockReturnValue(true);
      fireEvent(window, new Event("online"));
      const button = screen.getByRole("button", { name: "أعد المحاولة" });
      expect(button).toBeEnabled();
      fireEvent.click(button);
      expect(retry).toHaveBeenCalledOnce();
    } finally {
      online.mockRestore();
      report.mockRestore();
    }
  });
});
