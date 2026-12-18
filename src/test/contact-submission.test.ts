import { describe, expect, it } from "vitest";

import { contactSubmissionSchema } from "@/lib/contact.functions";

describe("contact submission validation", () => {
  it("accepts a valid contact message", () => {
    const result = contactSubmissionSchema.safeParse({
      name: "A Community Member",
      email: "person@example.org",
      message: "Hello F&N Foundation.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects a blank name and names longer than 100 characters", () => {
    expect(contactSubmissionSchema.safeParse({ name: " ", email: "person@example.org", message: "Hello" }).success).toBe(false);
    expect(contactSubmissionSchema.safeParse({ name: "A".repeat(101), email: "person@example.org", message: "Hello" }).success).toBe(false);
  });

  it("rejects invalid email addresses and addresses longer than 255 characters", () => {
    expect(contactSubmissionSchema.safeParse({ name: "Member", email: "invalid", message: "Hello" }).success).toBe(false);
    expect(contactSubmissionSchema.safeParse({ name: "Member", email: `${"a".repeat(244)}@example.org`, message: "Hello" }).success).toBe(false);
  });

  it("rejects a blank message and messages longer than 2,000 characters", () => {
    expect(contactSubmissionSchema.safeParse({ name: "Member", email: "person@example.org", message: " " }).success).toBe(false);
    expect(contactSubmissionSchema.safeParse({ name: "Member", email: "person@example.org", message: "A".repeat(2001) }).success).toBe(false);
  });
});