import { getProjects } from '#lib/groq/getProjects.js';
import type { GetProjectsResult } from '#lib/groq/sanity.types.js';

export async function load({ locals }) {
  const initial = await locals.sanity.loadQuery<GetProjectsResult>(getProjects);

  return { query: getProjects, options: { initial } };
}
