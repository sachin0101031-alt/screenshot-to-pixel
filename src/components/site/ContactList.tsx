import { isSet, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const link = "underline-offset-4 hover:underline";
const tel = (value: string) => `tel:+1${value.replace(/\D/g, "")}`;

export function ContactList({ className }: { className?: string }) {
  const { phone, officePhone, email, office } = site.contact;
  return (
    <ul className={cn("space-y-3", className)}>
      <li>
        Direct{" "}
        <a className={link} href={tel(phone)}>
          {phone}
        </a>
      </li>
      <li>
        Office{" "}
        <a className={link} href={tel(officePhone)}>
          {officePhone}
        </a>
      </li>
      <li className="break-words">
        {isSet(email) ? (
          <a className={link} href={`mailto:${email}`}>
            {email}
          </a>
        ) : (
          email
        )}
      </li>
      <li>{office}</li>
    </ul>
  );
}
