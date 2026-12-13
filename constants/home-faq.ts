/** A question and answer, as FAQPage JSON-LD reads it. */
export type HomeFaqItem = {
  question: string
  answer: string
  /** When true, keep visible on the page but omit from FAQPage JSON-LD. */
  excludeFromSchema?: boolean
}

export function createFaqPageSchema(items: HomeFaqItem[], url?: string) {
  const schemaItems = items.filter((item) => !item.excludeFromSchema)
  return {
    '@type': 'FAQPage',
    ...(url ? { '@id': `${url}#faq` } : {}),
    mainEntity: schemaItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}
