'use client';

import Script from 'next/script';
import { useEffect } from 'react';

/*
 * PreLaunch Waitlist SDK init options.
 *
 * STEP 1 — Get your Project ID
 *   Sign in to https://app.prelaunchwaitlist.com/, open your project, and
 *   copy the Project ID shown at the top of the page.
 *
 * STEP 2 — Replace YOUR_PROJECT_ID below with the ID you copied.
 *
 * Full Next.js guide: https://prelaunchwaitlist.com/docs/embed/#platform-nextjs
 * All init options:   https://prelaunchwaitlist.com/docs/embed/#init-options
 * Callbacks:         https://prelaunchwaitlist.com/docs/embed/#callbacks
 */
function initPLW() {
  (window as any).PLW?.init({
    projectId: 'YOUR_PROJECT_ID',       // ← paste your Project ID here
    formSelector: '#waitlist-form',
    emailInputSelector: '#email',

    /**
     * onSuccess — called after a visitor is successfully added to your waitlist.
     * Swap the form out for a friendly confirmation message.
     * Also a good place to fire analytics (e.g. gtag, Plausible).
     * Docs: https://prelaunchwaitlist.com/docs/embed/#callbacks
     */
    onSuccess() {
      const form = document.getElementById('waitlist-form');
      if (form) {
        form.outerHTML =
          '<div class="rounded-xl border border-brand-100 bg-brand-50 px-6 py-5 text-brand-700 font-medium text-base">' +
          "🎉 You're on the list! We'll be in touch when early access opens." +
          '</div>';
      }
    },

    /**
     * onError — called if the API request fails.
     * Show an inline message and log the error for debugging.
     */
    onError(err: unknown) {
      const msg = document.getElementById('error-msg');
      if (msg) {
        msg.textContent = 'Something went wrong — please try again.';
        msg.classList.remove('hidden');
      }
      console.error('[PreLaunch Waitlist]', err);
    },
  });
}

export default function WaitlistForm() {
  // Fallback: if the SDK script was already cached and loaded before this
  // component mounted (e.g. during client-side navigation), init immediately.
  useEffect(() => {
    if (typeof (window as any).PLW !== 'undefined') {
      initPLW();
    }
  }, []);

  return (
    <>
      {/*
        Load the PreLaunch Waitlist SDK (~5 KB gzipped) after the page hydrates.
        onLoad is the primary init point — fires as soon as the SDK is ready.
        Docs: https://prelaunchwaitlist.com/docs/embed/#platform-nextjs
      */}
      <Script
        src="https://prelaunchwaitlist.com/v1/plw.js"
        strategy="afterInteractive"
        onLoad={initPLW}
      />

      <div id="waitlist" className="mx-auto max-w-md">
        <form
          id="waitlist-form"
          className="flex flex-col sm:flex-row gap-3"
          noValidate
        >
          <input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-base text-slate-900 placeholder-slate-400 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
          <button
            type="submit"
            className="rounded-xl bg-brand-500 px-6 py-3 font-semibold text-white shadow-sm hover:bg-brand-600 active:bg-brand-700 transition-colors whitespace-nowrap"
          >
            Join the waitlist
          </button>
        </form>

        {/* Inline error message — shown by the onError callback above */}
        <p id="error-msg" className="mt-3 text-sm text-red-500 hidden" />

        <p className="mt-4 text-sm text-slate-400">
          No spam. No credit card. Unsubscribe any time.&nbsp;·&nbsp;
          <a
            href="https://prelaunchwaitlist.com/docs/embed/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-slate-600 transition-colors"
          >
            Powered by PreLaunch Waitlist
          </a>
        </p>
      </div>
    </>
  );
}
