import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { skillCategories, skills } from "../data/portfolio";

/**
 * Skills with animated category filter.
 * The tablist is fully keyboard-operable (← / → / Home / End) and the grid is
 * a single tabpanel, so filtering never loses keyboard context.
 */
export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");
  const tabRefs = useRef([]);

  const visibleSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const accentFor = (categoryId) =>
    skillCategories.find((category) => category.id === categoryId)?.accent ?? "#a5b4fc";

  const labelFor = (categoryId) =>
    skillCategories.find((category) => category.id === categoryId)?.label ?? categoryId;

  const handleTabKeyDown = (event, index) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % skillCategories.length;
    if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + skillCategories.length) % skillCategories.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = skillCategories.length - 1;

    setActiveCategory(skillCategories[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="The toolkit, by category."
          description="Filter the stack I reach for most. Percentages are a self-assessed comfort level, not a ranking."
        />

        {/* Filter tabs */}
        <Reveal className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="glass flex w-full snap-x gap-1 overflow-x-auto rounded-2xl p-1.5 [scrollbar-width:none] sm:w-auto sm:rounded-full"
          >
            {skillCategories.map((category, index) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  role="tab"
                  type="button"
                  id={`skills-tab-${category.id}`}
                  aria-selected={isActive}
                  aria-controls="skills-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveCategory(category.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`relative shrink-0 snap-start rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors duration-300 ${
                    isActive ? "text-night" : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="skills-tab-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-200 via-glow to-glow-2"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-haze">
            {visibleSkills.length} {visibleSkills.length === 1 ? "skill" : "skills"} shown
          </p>
        </Reveal>

        {/* Skill grid */}
        <div
          role="tabpanel"
          id="skills-panel"
          aria-labelledby={`skills-tab-${activeCategory}`}
          tabIndex={0}
          className="rounded-3xl focus-visible:outline-offset-8"
        >
          <motion.ul layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleSkills.map((skill, index) => {
                const accent = accentFor(skill.category);
                return (
                  <motion.li
                    key={skill.name}
                    layout
                    initial={{ opacity: 0, scale: 0.94, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: -8 }}
                    transition={{
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                      delay: Math.min(index * 0.025, 0.25),
                    }}
                    className="glass glass-hover spotlight group relative overflow-hidden rounded-2xl p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.05] font-mono text-[10.5px] font-medium tracking-tight"
                        style={{ color: accent }}
                      >
                        {skill.abbr}
                      </span>
                      <span className="font-mono text-[10px] text-haze">{skill.level}%</span>
                    </div>

                    <p className="mt-3 text-[13px] font-medium leading-tight text-ink">
                      {skill.name}
                    </p>
                    <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-haze">
                      {labelFor(skill.category)}
                    </p>

                    {/* Proficiency meter */}
                    <div
                      className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]"
                      role="progressbar"
                      aria-label={`${skill.name} proficiency`}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <motion.span
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                        className="block h-full rounded-full"
                        style={{
                          backgroundImage: `linear-gradient(90deg, ${accent}, ${accent}55)`,
                          boxShadow: `0 0 10px ${accent}55`,
                        }}
                      />
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
