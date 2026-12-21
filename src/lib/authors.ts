// Placeholder bylines. These people are fictional and the portraits are stock placeholders:
// replace names, roles, bios and photos with the real editorial team before the site is indexed.
export type Person = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
};

const people = {
  "maya-ellison": { slug: "maya-ellison", name: "Maya Ellison", role: "Senior editor, cards and payments", bio: "Writes about choosing cards, reading statements and keeping payment routines simple.", image: "/images/people/maya-ellison.jpg" },
  "daniel-okafor": { slug: "daniel-okafor", name: "Daniel Okafor", role: "Rewards writer", bio: "Covers how rewards are earned, redeemed and weighed against annual fees.", image: "/images/people/daniel-okafor.jpg" },
  "priya-raman": { slug: "priya-raman", name: "Priya Raman", role: "Credit and repayment writer", bio: "Explains credit reports, utilization and practical ways to pay down balances.", image: "/images/people/priya-raman.jpg" },
  "theo-marchetti": { slug: "theo-marchetti", name: "Theo Marchetti", role: "Security and fraud writer", bio: "Writes about card alerts, disputes and protecting a credit file.", image: "/images/people/theo-marchetti.jpg" },
  "lena-park": { slug: "lena-park", name: "Lena Park", role: "News editor", bio: "Tracks consumer-credit research, rule changes and official data releases.", image: "/images/people/lena-park.jpg" },
} satisfies Record<string, Person>;

export type PersonSlug = keyof typeof people;

const writerByTopic: Record<string, PersonSlug> = {
  "credit-cards": "maya-ellison",
  "payments-costs": "maya-ellison",
  rewards: "daniel-okafor",
  "credit-health": "priya-raman",
  "debt-repayment": "priya-raman",
  "security-disputes": "theo-marchetti",
};

export function getPerson(slug: PersonSlug): Person {
  return people[slug];
}

export function getByline(topic = "credit-cards", news = false) {
  return {
    author: getPerson(news ? "lena-park" : writerByTopic[topic] || "maya-ellison"),
  };
}
