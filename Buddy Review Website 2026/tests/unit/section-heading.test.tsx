import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeading } from "@/components/common/SectionHeading";

describe("SectionHeading", () => {
  it("renders title and optional description", () => {
    render(<SectionHeading description="Supporting copy" title="Campaign Planning" />);

    expect(screen.getByRole("heading", { name: "Campaign Planning" })).toBeInTheDocument();
    expect(screen.getByText("Supporting copy")).toBeInTheDocument();
  });

  it("can render centered alignment classes", () => {
    const { container } = render(<SectionHeading align="center" title="Centered" />);

    expect(container.firstChild).toHaveClass("text-center");
  });
});
