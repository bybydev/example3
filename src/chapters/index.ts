import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { WhyWindowsRotChapter } from "./02-why-windows-rot";
import { CompactionLadderChapter } from "./03-the-compaction-ladder";
import { KvCacheTrapChapter } from "./04-kv-cache-trap";
import { BeyondCompactionChapter } from "./05-beyond-compaction";
import { RecapOutroChapter } from "./06-recap-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-why-windows-rot": WhyWindowsRotChapter,
  "03-the-compaction-ladder": CompactionLadderChapter,
  "04-kv-cache-trap": KvCacheTrapChapter,
  "05-beyond-compaction": BeyondCompactionChapter,
  "06-recap-outro": RecapOutroChapter,
};
