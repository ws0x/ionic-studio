import { describe, it, expect } from "vitest";
import { titleCaseEnglish as tc } from "@/lib/title-case";

describe("titleCaseEnglish", () => {
  it("capitalises headings but keeps small connector words lower-case", () => {
    expect(tc("The vision behind the work")).toBe("The Vision Behind the Work");
    expect(tc("We turn spaces into masterpieces")).toBe("We Turn Spaces Into Masterpieces");
    expect(tc("End-to-end finishing services")).toBe("End-to-End Finishing Services");
    expect(tc("Chat on WhatsApp")).toBe("Chat on WhatsApp");
    expect(tc("Experts & engineers")).toBe("Experts & Engineers");
  });

  it("leaves full sentences, long copy, e-mails, numbers and Arabic untouched", () => {
    expect(tc("One team owns every stage, no juggling contractors.")).toBe("One team owns every stage, no juggling contractors.");
    expect(tc("info@ionicdesignhouse.com")).toBe("info@ionicdesignhouse.com");
    expect(tc("7 Years Experience")).toBe("7 Years Experience");
    expect(tc("نحوّل المساحات")).toBe("نحوّل المساحات");
  });
});
