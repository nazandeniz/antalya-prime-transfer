import { Card, CardContent } from "@/components/ui/card";
import type { LandingContent } from "@/lib/content-types";

type FAQProps = {
  t: LandingContent;
};

export default function FAQ({ t }: FAQProps) {
  return (
    <section
      id="faq"
      className="scroll-mt-[100px] py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl md:text-3xl font-semibold">
          {t.faq.title}
        </h2>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {t.faq.items.map((f, i) => (
            <Card key={i} className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <div className="font-semibold">
                  {f.q}
                </div>

                <p className="mt-2 text-slate-600 text-sm">
                  {f.a}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}