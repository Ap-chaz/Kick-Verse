import { cn } from "@/lib/utils";
import { Avatar, RankBadge } from "./primitives";
import type { Player } from "@/lib/kickverse-data";

export function PlayerRow({
  player,
  index = 0,
  showPlayed = true,
}: {
  player: Player;
  index?: number;
  showPlayed?: boolean;
}) {
  return (
    <div
      className={cn(
        "animate-rise flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors",
        player.isYou
          ? "bg-cyan/10 ring-1 ring-cyan/40"
          : "bg-surface/50 hover:bg-surface-2/60",
      )}
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <RankBadge rank={player.rank} />
      <Avatar initials={player.initials} size={38} ring={!!player.isYou} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-sm font-bold">
          {player.username}
          {player.isYou ? (
            <span className="ml-2 rounded-full bg-cyan/20 px-2 py-0.5 text-[10px] text-cyan">
              YOU
            </span>
          ) : null}
        </p>
        {showPlayed ? (
          <p className="text-[11px] text-muted-foreground">{player.played} matches played</p>
        ) : null}
      </div>
      <div className="text-right">
        <p className="font-display text-base font-extrabold text-cyan">{player.points}</p>
        <p className="text-[10px] tracking-wide text-muted-foreground uppercase">pts</p>
      </div>
    </div>
  );
}
