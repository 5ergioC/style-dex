import type en from "@/messages/en.json";

/** Copy for the full-screen demos: the `demo` block of the messages files. */
export type DemoCopy = (typeof en)["demo"];
export type DemoProps = { name: string; copy: DemoCopy };
