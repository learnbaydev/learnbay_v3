
/**
 * FDE V4 syllabus (client, 9 Dec 2026: "Integrate the 'Induction & Orientation' with Module 1. i don't want a extra
 * tab"). The induction's unit and its topics open Module 1, ahead of Module 1's own units; nothing is dropped. Module
 * 1's duration carries both ("3 Days + 2 Weeks") so the time stays true. V4 only: the program data is unchanged.
 */
export function withInductionInModule1(modules) {
    const [first, second, ...rest] = modules;
    if (!first || !second || !/^Induction/i.test(first.title))
        return modules;
    return [{ ...second, duration: `${first.duration} + ${second.duration}`, chapters: [...first.chapters, ...second.chapters] }, ...rest];
}
