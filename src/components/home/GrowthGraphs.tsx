import { Search, Sparkles, TrendingUp } from "lucide-react";
import { AreaChart, Bars, Frame } from "@/components/previews/Frame";

/** Search visibility, content performance and campaign analytics — sample data. */
export function GrowthGraphs() {
  return (
    <div className="grid w-full max-w-[28rem] grid-cols-2 gap-2.5">
      <Frame title="search / visibility" className="col-span-2">
        <div className="mb-1.5 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[10px] text-text">
            <Search className="size-3 text-lavender" /> Organic impressions
          </p>
          <span className="flex items-center gap-1 text-[9px] text-emerald-300">
            <TrendingUp className="size-3" /> sample trend
          </span>
        </div>
        <AreaChart id="growth" values={[10, 14, 13, 20, 24, 23, 31, 36, 40, 46, 55, 63]} className="h-16" />
      </Frame>
      <Frame title="content" label={false}>
        <p className="mb-1.5 text-[9px] text-muted">Top pages</p>
        {[78, 54, 36].map((w, i) => (
          <div key={i} className="mb-1.5 flex items-center gap-1.5">
            <span className="h-1.5 rounded-full bg-lavender/60" style={{ width: `${w}%` }} />
            <span className="font-mono text-[8px] text-text-2">{w * 12}</span>
          </div>
        ))}
      </Frame>
      <Frame title="campaigns" label={false}>
        <p className="mb-1 flex items-center gap-1 text-[9px] text-muted">
          <Sparkles className="size-2.5" /> AI mentions
        </p>
        <div className="h-10">
          <Bars values={[20, 34, 28, 46, 52, 70, 64]} animate />
        </div>
      </Frame>
    </div>
  );
}
