import { getCloudflareContext } from '@opennextjs/cloudflare'
import { joinWaitlist, type Mailer } from 'lib/waitlist-signup'

export const POST = (request: Request) =>
  joinWaitlist(request, (getCloudflareContext().env as { WAITLIST_EMAIL?: Mailer }).WAITLIST_EMAIL)
