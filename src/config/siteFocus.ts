/**
 * Site-wide marketing switches.
 *
 * The navigation is now a single structure (Products / Solutions / Resources / Company, see
 * src/data/navDropdownMenus.ts), so the earlier general-vs-MEP menu switch and the unused
 * home-resources flag were removed. All `App.tsx` routes stay registered regardless of these flags.
 */

/** Hide Pricing nav/footer/CTA links and the `/pricing` route (page files stay in the repo). */
export const HIDE_PRICING = true;
