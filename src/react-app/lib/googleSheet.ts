

const GOOGLE_SHEETS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbzakBKVN3QeUjxyyGAMhnEU0ay2lqtHDCilHNgsaNwX0gDwEvj0mdDmS80_2WADmlQixg/exec";

export type GoogleSheetPayload = Record<string, string | number | null | undefined>;

export async function submitToGoogleSheet(
  payload: GoogleSheetPayload
): Promise<void> {
  if (!GOOGLE_SHEETS_WEB_APP_URL || GOOGLE_SHEETS_WEB_APP_URL.startsWith("PASTE_")) {
    throw new Error(
      "Google Sheets Web App URL is not configured. Please set GOOGLE_SHEETS_WEB_APP_URL in googleSheet.ts"
    );
  }

  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    formData.append(key, String(value));
  });

  // We submit as a normal form POST. If your Apps Script Web App is deployed as
  // "Anyone" / "Anyone with the link", this will return 200.
  // If it redirects to a Google sign-in page, you'll see it as a non-OK response.
  const res = await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
    method: "POST",
    // NOTE: Requires Apps Script to allow cross-origin requests if your site is on a different origin.
    // If you haven't added CORS support in Apps Script, we fall back to no-cors below.
    mode: "cors",
    body: formData,
  });

  // If CORS blocks, fetch will throw and be caught by callers.
  // If it doesn't throw but isn't ok, we surface an error so the UI doesn't lie.
  if (!res.ok) {
    throw new Error(`Google Sheets submission failed: ${res.status} ${res.statusText}`);
  }
}