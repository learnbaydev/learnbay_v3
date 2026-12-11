import { moreReviews, realReviews } from "@/v3/content/reviews-real";

/**
 * Each FDE location page's own written reviews (client, 7 Dec 2026: "try adding some different testimonials than
 * ones present in other pages"): 3 of the site's original reviews plus 7-8 of the newer ones, and no review
 * appears on two FDE pages. Indexes into realReviews and moreReviews (content/reviews-real.ts).
 */
const pick = (orig, more) => [...orig.map((i) => realReviews[i]), ...more.map((i) => moreReviews[i])];

export const FDE_REVIEWS = {
    india: pick([0, 6, 12], [0, 6, 12, 18, 23, 29, 35, 41]),
    bangalore: pick([1, 7, 13], [1, 7, 13, 19, 24, 30, 36, 42]),
    hyderabad: pick([2, 8, 14], [2, 8, 14, 25, 31, 37, 43]),
    pune: pick([3, 9, 15], [3, 10, 15, 20, 26, 32, 38]),
    delhi: pick([4, 10, 16], [4, 9, 16, 21, 27, 33, 39]),
    chennai: pick([5, 11, 17], [5, 11, 17, 22, 28, 34, 40]),
};
