// Centralised Formspree integration.
// IMPORTANT:
//  - Create 3 forms in your Formspree account.
//  - Copy their endpoints (e.g. https://formspree.io/f/abcd1234)
//  - Paste them below.

export const FORMSPREE_ENDPOINTS = {
  // Currently all forms use the same Formspree endpoint.
  // If you later create separate Formspree forms, update these individually.
  newConnection: "https://formspree.io/f/mojkwdyy",
  support: "https://formspree.io/f/mojkwdyy",
  feedback: "https://formspree.io/f/mojkwdyy",
} as const;

type FormKey = keyof typeof FORMSPREE_ENDPOINTS;

export async function submitToFormspree(
  form: FormKey,
  payload: Record<string, unknown>
): Promise<void> {
  const endpoint = FORMSPREE_ENDPOINTS[form];

  if (!endpoint || endpoint.includes("YOUR_")) {
    throw new Error(
      `Formspree endpoint for "${form}" is not configured. Update FORMSPREE_ENDPOINTS in formspree.ts.`
    );
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Formspree submission failed: ${res.status} ${res.statusText}`);
  }
}


