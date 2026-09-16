import type { ReactNode } from "react";
import ScrollFade from "./ScrollFade";

type ContactCTAProps = {
  title: ReactNode;
  actions: ReactNode;
  note?: ReactNode;
};

export default function ContactCTA({ title, actions, note }: ContactCTAProps) {
  return (
    <ScrollFade>
      <div className="bg-white p-8 md:p-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <h2 className="max-w-xl text-4xl font-semibold uppercase leading-[0.95] tracking-[-0.05em] text-zinc-900 md:text-5xl pb-1">
            {title}
          </h2>
          <div className="flex flex-col gap-4">{actions}</div>
        </div>
        {note ? <div className="mt-6">{note}</div> : null}
      </div>
    </ScrollFade>
  );
}
