/**
 * ============================================================================
 * DUCT TAPE DIGITAL — EASY-TO-EDIT SITE & APP CATALOG CONFIG
 * ============================================================================
 * Edit this file whenever you want to:
 *   • Rename an upcoming app or update its description
 *   • Change an app's status from "Coming Soon" to "Available"
 *   • Paste a live Google Play Store link (playStoreUrl)
 *   • Swap a placeholder icon for a real image path (e.g. "assets/weather-icon.png")
 *   • Add brand-new apps to the array below
 * ============================================================================
 */

window.STUDIO_CONFIG = {
  studioName: "Duct Tape Digital",
  tagline: "Practical Android apps built to stick.",
  email: "duct.tape.digital2026@gmail.com",
  githubUrl: "https://github.com/Chris-ctrl-paste",
  year: "2026",

  apps: [
    {
      id: "milestone",
      name: "Milestone",
      category: "Health & Fitness",
      status: "Flagship",        // Options: "Flagship", "Available", "In Development", "Coming Soon"
      filterGroup: "live",       // Options: "live" or "upcoming"
      featured: true,
      accent: "#f5b942",
      tagline: "Turn every workout into a journey across the world's greatest landmarks.",
      description:
        "Milestone is a modern workout and fitness tracker designed to keep you moving. Log your sessions, build lasting consistency, and watch your real-world effort unlock and construct iconic global landmarks along your path.",
      iconType: "image",
      iconSrc: "assets/milestone-icon.webp",
      iconFallback: "assets/milestone-icon.png",
      features: [
        "Workout & Progress Tracking",
        "Landmark Milestone Rewards",
        "Streaks & Personal Records",
        "Clean, Offline-Friendly UX"
      ],
      // Paste your Google Play URL here once published (leave "" to show "Launching on Google Play")
      playStoreUrl: ""
    },
    {
      id: "weather",
      name: "WeatherPulse",
      category: "Weather",
      status: "Launching Soon",
      filterGroup: "live",
      featured: false,
      accent: "#38bdf8",
      tagline: "Fast, uncluttered forecasts designed for quick everyday decisions.",
      description:
        "Fast, uncluttered hourly and multi-day weather conditions, severe alerts, and clean radar views without ads or clutter.",
      disclaimer:
        "Works best in Finland. Forecast accuracy and coverage for the rest of the world may vary and be hit-or-miss.",
      iconType: "image",
      iconSrc: "assets/weatherpulse-icon.png",
      features: [
        "Hourly & 7-Day Forecast",
        "Clean Minimal Interface",
        "Instant Local Conditions"
      ],
      footerNote: "Ready · Launching on Google Play",
      playStoreUrl: ""
    },
    {
      id: "calories",
      name: "Roast & Rise",
      category: "Health & Nutrition",
      status: "Launching Soon",
      filterGroup: "live",
      featured: false,
      accent: "#fb923c",
      tagline: "Count calories to fuel your prehistoric tribe with energy.",
      description:
        "Roast & Rise turns everyday calorie tracking into a prehistoric adventure. Log your meals in seconds, stay on top of your daily energy goals, and channel your calories into fueling and growing your prehistoric tribe.",
      iconType: "image",
      iconSrc: "assets/roast-and-rise-icon.webp",
      iconFallback: "assets/roast-and-rise-icon.png",
      features: [
        "Quick Calorie & Meal Logging",
        "Fuel Your Prehistoric Tribe",
        "Daily Energy & Macro Goals",
        "Tribe Progression"
      ],
      footerNote: "Ready · Launching on Google Play",
      playStoreUrl: ""
    },
    {
      id: "shifts",
      name: "Shift Planner",
      category: "Productivity",
      status: "Coming Soon",
      filterGroup: "upcoming",
      featured: false,
      accent: "#a78bfa",
      tagline: "Simple shift scheduling, rotation calendars, and pay estimates in one place.",
      description:
        "Placeholder description — easily editable in apps-data.js. Built for shift workers who need a clear monthly overview, custom shift patterns, reminders, and quick schedule sharing.",
      iconType: "svg",
      iconKey: "shifts",
      features: [
        "Custom Shift Rotations",
        "Clear Calendar Overview",
        "Smart Shift Reminders"
      ],
      playStoreUrl: ""
    }
  ]
};
