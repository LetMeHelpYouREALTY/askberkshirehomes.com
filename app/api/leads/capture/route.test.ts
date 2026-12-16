/**
 * Test: /api/leads/capture Route Handler
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST } from "./route";

const mockFindPerson = vi.fn();
const mockUpsertPerson = vi.fn();
const mockAddTag = vi.fn();
const mockCreateEvent = vi.fn();

vi.mock("@/lib/fub/client", () => ({
  FollowUpBossClient: class MockFollowUpBossClient {
    findPerson = mockFindPerson;
    upsertPerson = mockUpsertPerson;
    addTag = mockAddTag;
    createEvent = mockCreateEvent;
  },
}));

vi.mock("@/lib/fub-config", () => ({
  getFubApiKey: () => "test-key",
  getFubSystemKey: () => "test-system",
}));

vi.mock("@/lib/rate-limit", () => ({
  leadFormLimiter: {},
  getClientId: () => "test-client",
  checkRateLimit: async () => ({
    success: true,
    reset: Date.now() + 60_000,
  }),
  getRateLimitHeaders: () => ({}),
}));

describe("POST /api/leads/capture", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockFindPerson.mockResolvedValue(null);
    mockUpsertPerson.mockResolvedValue({ id: 123 });
    mockAddTag.mockResolvedValue(undefined);
    mockCreateEvent.mockResolvedValue(undefined);
    delete process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    delete process.env.TURNSTILE_SECRET_KEY;
  });

  it("creates lead with valid data", async () => {
    const request = new Request("http://localhost:3000/api/leads/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "7025551234",
        message: "Interested in buying",
        source: "website-form",
        stage: "New Lead",
        tags: ["website"],
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.personId).toBe(123);
    expect(mockUpsertPerson).toHaveBeenCalled();
  });

  it("returns 400 for missing contact info", async () => {
    const request = new Request("http://localhost:3000/api/leads/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: "John",
        lastName: "Doe",
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toMatch(/email or phone/i);
  });

  it("returns 400 for missing name", async () => {
    const request = new Request("http://localhost:3000/api/leads/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "john@example.com",
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toMatch(/name/i);
  });

  it("handles FUB API errors gracefully", async () => {
    mockUpsertPerson.mockRejectedValueOnce(new Error("FUB API unavailable"));

    const request = new Request("http://localhost:3000/api/leads/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
      }),
    });

    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBeDefined();
  });

  it("enriches lead with source and stage", async () => {
    const request = new Request("http://localhost:3000/api/leads/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: "Jane",
        lastName: "Smith",
        email: "jane@example.com",
        source: "hero-section",
        stage: "Hot Lead",
        tags: ["website", "hero-cta"],
      }),
    });

    await POST(request);

    expect(mockUpsertPerson).toHaveBeenCalledWith(
      expect.objectContaining({
        source: expect.stringContaining("hero-section"),
        stage: "Hot Lead",
      }),
    );
  });

  it("handles property search criteria", async () => {
    const request = new Request("http://localhost:3000/api/leads/capture", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: "Buyer",
        lastName: "Jones",
        email: "buyer@example.com",
        priceMin: 400000,
        priceMax: 600000,
        bedrooms: 3,
        bathrooms: 2.5,
        timeline: "1-3 months",
        preApproved: true,
      }),
    });

    await POST(request);

    expect(mockUpsertPerson).toHaveBeenCalledWith(
      expect.objectContaining({
        customFields: expect.objectContaining({
          priceMin: 400000,
          priceMax: 600000,
          bedrooms: 3,
          bathrooms: 2.5,
        }),
      }),
    );
  });
});
