import { getContacts } from '#lib/groq/getContacts.js';
import type { GetContactsResult } from '#lib/groq/sanity.types.js';

export async function load({ locals }) {
  const initial = await locals.sanity.loadQuery<GetContactsResult>(getContacts);

  return { query: getContacts, options: { initial } };
}
