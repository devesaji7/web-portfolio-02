import { portfolioConfig } from "../../../config/portfolio.config";
import { PageHead } from "@/components/ui/Section";

export default function UsesPage() {
  return (
    <>
      <PageHead light="Studio kit" title="Uses" lead="Hardware, calibration, software, plugins and type." image="studio" />
      <div className="wrap grid gap-px pt-12 md:grid-cols-3">
        {portfolioConfig.uses.map((group, i) => (
          <section key={group.group} className={`p-6 ${["bg-surface", "bg-brand text-on-brand", "bg-accent text-on-accent"][i % 3]}`}>
            <h2 className="display text-3xl">{group.group}</h2>
            <dl className="mt-4">
              {group.items.map(([name, note]) => (
                <div key={name} className="border-t border-current/20 py-3">
                  <dt className="font-bold">{name}</dt>
                  <dd className="text-xs opacity-75">{note}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}
