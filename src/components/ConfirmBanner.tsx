export function ConfirmBanner() {
  return (
    <aside className="rounded-2xl border border-gold/50 bg-gold/10 p-4 text-sm leading-6 text-soft">
      <p className="font-bold text-gold">Developer confirmation still required</p>
      <p className="mt-1">
        The game source code does not contain a developer or company name, a
        support email, or a country. Those details must be added here before
        this policy is submitted to Google Play or the App Store.
      </p>
    </aside>
  );
}
