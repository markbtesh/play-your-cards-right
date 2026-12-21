import type { Person } from "@/lib/authors";

const initials = (name: string) => name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();

// Portrait when the person has one, otherwise their initials on a tinted disc.
export function PersonAvatar({ person, size = 40, className = "" }: { person: Pick<Person, "name" | "image">; size?: number; className?: string }) {
  return person.image
    ? <img className={`person-avatar ${className}`} src={person.image} alt="" width={size} height={size} loading="lazy" />
    : <span className={`person-avatar person-avatar-initials ${className}`} style={{ width: size, height: size }} aria-hidden="true">{initials(person.name)}</span>;
}
