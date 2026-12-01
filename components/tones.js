// Shared colour treatments so category cards and empty cover slots stay in step.

export const cardTones = {
  olive: { box: "bg-olive-deep text-ivory", sub: "text-ivory/85", meta: "text-ivory/75", icon: "text-gold" },
  cream: { box: "bg-cream text-ink", sub: "text-ink-soft", meta: "text-olive-deep", icon: "text-olive-deep" },
  charcoal: { box: "bg-ink text-ivory", sub: "text-beige", meta: "text-beige/80", icon: "text-gold" },
  gold: { box: "bg-gold text-ink", sub: "text-ink/85", meta: "text-ink/75", icon: "text-ink" },
  beige: { box: "bg-beige text-ink", sub: "text-ink-soft", meta: "text-olive-deep", icon: "text-olive-deep" },
};

// Empty cover slot: background + the colour of its inner frame and mark.
export const coverTones = {
  olive: "bg-olive text-ivory/70",
  cream: "bg-cream text-olive-deep/60",
  charcoal: "bg-ink text-gold/70",
  gold: "bg-gold text-ink/50",
  beige: "bg-beige text-olive-deep/60",
};
