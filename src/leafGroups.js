import { CURRICULUM } from './curriculum';

/* Level one is five numbered icons, six leaves each, thirty leaves in all.
   A leaf is one stage: one ayah, holding the four sections. The ayat run on
   across the icons in reverse-mushaf order, so leaf 7 opens the second icon.
   Any leaf past the real ayat is marked as coming next and stays locked. */
export const LEAVES_PER_ICON = 6;
export const ICONS_PER_LEVEL = 5;

/* One table to change when the split moves: which curriculum levels make up
   level one, in order. */
const LEVEL_ONE_SOURCE = [1, 2, 3, 4, 5, 6];

export const levelOneLeaves = () => {
  const leaves = [];
  LEVEL_ONE_SOURCE.forEach((levelId) => {
    const level = CURRICULUM.find((entry) => entry.id === levelId);
    if (!level) return;
    level.stages.forEach((stage) => {
      leaves.push({
        levelId: level.id,
        stageId: stage.id,
        surah: level.name,
        ayah: stage.ayah,
        text: stage.text,
        comingNext: false,
      });
    });
  });
  const total = LEAVES_PER_ICON * ICONS_PER_LEVEL;
  while (leaves.length < total) {
    leaves.push({ comingNext: true });
  }
  return leaves.slice(0, total);
};

export const levelOneIcons = () => {
  const leaves = levelOneLeaves();
  return Array.from({ length: ICONS_PER_LEVEL }, (_, index) => ({
    id: index + 1,
    leaves: leaves.slice(index * LEAVES_PER_ICON, (index + 1) * LEAVES_PER_ICON),
  }));
};
