import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

import type { Database } from "@/integrations/supabase/types";

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Please keep your name under 100 characters."),
  email: z.string().trim().email("Enter a valid email address.").max(255, "Email address is too long."),
  message: z.string().trim().min(1, "Please enter a message.").max(2000, "Please keep your message under 2,000 characters."),
});

export const saveContactSubmission = createServerFn({ method: "POST" })
  .validator((input) => contactSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];

    if (!url || !key) {
      return { success: false };
    }

    const client = createClient<Database>(url, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await client.from("contact_submissions").insert(data);
    if (error) {
      console.error(`Contact form submission failed [${error.code}]: ${error.message}`);
    }
    return { success: !error };
  });