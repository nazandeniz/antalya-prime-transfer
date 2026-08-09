import { Card, CardContent } from "@/components/ui/card";

type ServicesProps = {
  t: any;
};

export default function Services({ t }: ServicesProps) {
  return (
    <section id="services" className="py-14 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold">
          {t.services.title}
        </h2>

        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {t.services.items.map((s: any, i: number) => (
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