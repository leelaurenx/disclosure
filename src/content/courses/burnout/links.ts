// Exact resource URLs referenced across the Burnout course content.
// Every Prosper blog slug below was verified live (HTTP 200) against the real
// site; third-party resources point at the specific public page; product tools
// use their real (login-gated) portal paths. Anything without a confirmed
// public URL is marked comingSoon in the content instead of linking here.

export const BURNOUT_LINKS = {
  whatIsBurnout: "https://www.prosperhealth.io/blog/autistic-burnout",
  burnoutRecovery: "https://www.prosperhealth.io/blog/autistic-burnout-recovery",
  managingStress:
    "https://www.prosperhealth.io/blog/managing-stress-for-autistic-adults",
  executiveFunction:
    "https://www.prosperhealth.io/blog/executive-functioning-in-autism",
  overstimulated:
    "https://www.prosperhealth.io/blog/why-do-i-get-overstimulated-so-easily",
  dorsalVagal: "https://www.prosperhealth.io/blog/dorsal-vagal-shutdown",
  interoception: "https://www.prosperhealth.io/blog/interoception-in-autism",
  unmasking: "https://www.prosperhealth.io/blog/unmasking",
  relationships: "https://www.prosperhealth.io/blog/autism-and-relationships",
  sensoryOverload:
    "https://www.prosperhealth.io/blog/how-to-deal-with-sensory-overload-in-autistic-adults",
  sensoryFriendlyHome:
    "https://www.prosperhealth.io/blog/creating-a-sensory-friendly-home",
  accommodations:
    "https://www.prosperhealth.io/blog/autism-accommodations-at-work",
  organizedApps:
    "https://www.prosperhealth.io/blog/apps-and-tools-to-help-autistic-adults-stay-organized",
  regulateNervousSystem:
    "https://www.prosperhealth.io/blog/how-to-regulate-your-nervous-system",
  stimming: "https://www.prosperhealth.io/blog/autism-and-stimming",
  sensoryKit:
    "https://www.prosperhealth.io/blog/how-to-build-a-sensory-self-care-kit",
  mindfulness: "https://www.prosperhealth.io/blog/mindfulness-for-autistic-adults",
  selfCare: "https://www.prosperhealth.io/blog/autism-and-self-care",
  specialInterests:
    "https://www.prosperhealth.io/blog/special-interests-and-autism",
  dearMan:
    "https://www.prosperhealth.io/blog/dbt-skill-dear-man-for-autistic-adults",
  boundaries:
    "https://www.prosperhealth.io/blog/how-to-set-boundaries-as-an-autistic-adult",
  spoonTheory: "https://www.prosperhealth.io/blog/spoon-theory",
  burnoutVsDepression:
    "https://www.prosperhealth.io/blog/autistic-burnout-vs-depression",
  oarAntidotes:
    "https://researchautism.org/oaracle-newsletter/antidotes-to-autistic-burnout/",
  prosperTherapy: "https://app.prosperhealth.io/schedule-therapy",
};

// Resources with no confirmed public URL yet → rendered as a muted
// "Coming soon" chip in the content.
export const BURNOUT_COMING_SOON = {
  // Prosper's Discord invite is not a public link (same as the disclosure course).
  discord: true,
};
