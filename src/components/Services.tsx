import { Card, CardContent } from "@/components/ui/card";
import type { LandingContent } from "@/lib/content-types";

type ServicesProps = {
  t: LandingContent;
};

export default function Services({ t }: ServicesProps) {
  return (
    <section
      id="services"
      className="scroll-mt-[100px] py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-center">
          {t.services.title}
        </h2>

        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {t.services.items.map((s, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  {s.icon}
                  <div className="font-semibold">{s.title}</div>
                </div>

                <p className="mt-3 text-slate-600 text-sm">
                  {s.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}