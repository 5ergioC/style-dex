import type { Metadata } from "next";
import { Picker } from "@/components/Picker";
import { MOODS } from "@/lib/derive";
import { getMessages } from "@/lib/i18n";
import { getStyles } from "@/lib/styles";
import { oneLine, toView } from "@/lib/view";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getMessages(locale).pick.title };
}

export default async function PickPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const m = getMessages(locale);
  const r = m.common.ratings as Record<string, string>;
  const styles = getStyles().map((s) => {
    const view = toView(s, locale);
    return { ...view, line: oneLine(view) };
  });
  const present = <T extends string>(values: (T | undefined | null)[]) => [...new Set(values.filter(Boolean) as T[])];
  const ordered = (order: string[], values: string[]) => order.filter((v) => values.includes(v));

  const questions = [
    { key: "mood" as const, legend: m.pick.mood, options: MOODS.filter((mood) => styles.some((s) => s.moods.includes(mood))).map((v) => ({ value: v, label: m.common.moods[v] })) },
    { key: "era" as const, legend: m.pick.era, options: present(styles.map((s) => s.decade)).sort().map((v) => ({ value: v, label: v })) },
    { key: "complexity" as const, legend: m.pick.complexity, options: ordered(["low", "medium", "high"], present(styles.map((s) => s.complexity))).map((v) => ({ value: v, label: r[v] })) },
    { key: "performance" as const, legend: m.pick.performance, options: ordered(["excellent", "good", "moderate", "heavy"], present(styles.map((s) => s.performance))).map((v) => ({ value: v, label: r[v] })) },
    { key: "accessibility" as const, legend: m.pick.accessibility, options: ordered(["aaa", "aa", "needs-care", "risky"], present(styles.map((s) => s.accessibility))).map((v) => ({ value: v, label: r[v] })) },
    { key: "tech" as const, legend: m.pick.tech, options: present(styles.map((s) => s.tech)).map((v) => ({ value: v, label: m.common.tech[v] })) },
  ].filter((q) => q.options.length > 0);

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{m.pick.title}</h1>
        <p className="lead">{m.pick.lead}</p>
      </div>
      <Picker locale={locale} styles={styles} questions={questions} sampleCopy={m.sample} labels={{ ...m.pick, any: m.common.any }} />
    </div>
  );
}
