import { redirect } from "@sveltejs/kit";
import { isValidLocale } from "$lib/i18n";
import type { LayoutLoad } from "./$types";

export const prerender = true;

export const load: LayoutLoad = ({ params }) => {
  if (!isValidLocale(params.lang)) {
    throw redirect(302, "/");
  }
  return { locale: params.lang };
};
