import React, {useEffect, useState} from 'react';
import clsx from 'clsx';

export type PixelFrames = readonly [readonly string[], readonly string[]];

/** 7×7 (or any square) pixel icons; '#' = lit. Two frames: rest + hover. */
export const PIXEL_ICONS = {
  hapi: [
    ['..#.#..', '..#.#..', '.#####.', '.#####.', '..###..', '...#...', '...#...'],
    ['#.#.#.#', '..#.#..', '.#####.', '.#####.', '..###..', '...#...', '.#.#.#.'],
  ],
  qontent: [
    ['.#.....', '.##....', '.###...', '.####..', '.###...', '.##....', '.#.....'],
    ['...#...', '...#..#', '.#.#..#', '##.##.#', '.#.#..#', '...#..#', '...#...'],
  ],
  apicove: [
    ['..#.#..', '.#...#.', '.#...#.', '#.....#', '.#...#.', '.#...#.', '..#.#..'],
    ['..#.#..', '.#...#.', '.#.#.#.', '#.###.#', '.#.#.#.', '.#...#.', '..#.#..'],
  ],
  heart: [
    ['.........', '.##...##.', '####.####', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....'],
    ['.........', '.........', '..##.##..', '.#######.', '.#######.', '..#####..', '...###...', '....#....', '.........'],
  ],
} satisfies Record<string, PixelFrames>;

type PixelIconProps = {
  frames: PixelFrames;
  /** Animate between frames while true. */
  active?: boolean;
  /** Animate continuously, regardless of `active`. */
  loop?: boolean;
  interval?: number;
  className?: string;
};

export default function PixelIcon({
  frames,
  active = false,
  loop = false,
  interval = 240,
  className,
}: PixelIconProps) {
  const [tick, setTick] = useState(0);
  const animating = active || loop;

  useEffect(() => {
    if (!animating || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTick(active ? 1 : 0);
      return undefined;
    }
    setTick(1);
    const id = window.setInterval(() => setTick((t) => t + 1), interval);
    return () => window.clearInterval(id);
  }, [animating, active, interval]);

  const rows = animating && tick % 2 === 1 ? frames[1] : frames[0];
  const size = rows.length;

  return (
    <span
      className={clsx('lr-pixel', {'lr-pixel--on': animating}, className)}
      style={{gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`}}
      aria-hidden="true">
      {rows.flatMap((row, r) =>
        row.split('').map((cell, c) => {
          const lit = cell === '#';
          const spark = animating && !lit && ((r * 31 + c * 17 + tick * 13) % 11 === 0);
          return (
            <i
              key={`${r}-${c}`}
              className={clsx({'lr-pixel__lit': lit, 'lr-pixel__spark': spark})}
            />
          );
        }),
      )}
    </span>
  );
}
