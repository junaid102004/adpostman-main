// import { Metadata } from 'next'
// import ClientPage from './ClientPage'

// export async function generateStaticParams() {
//   // This is a placeholder. Replace with your actual data fetching logic
//   const slugs = ['article-1', 'article-2', 'article-3']

//   return slugs.map((slug) => ({
//     slug: slug,
//   }))
// }

// export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
//   // This is a placeholder. Replace with your actual data fetching logic
//   // const article = await fetchArticleData(params.slug)
//   return {
//     title: `Article: ${params.slug}`, // Replace with actual article title
//     description: 'Article description', // Replace with actual article description
//   }
// }

// export default async function Page({ params }: { params: { slug: string } }) {
//   // This is a placeholder. Replace with your actual data fetching logic
//   // const articleData = await fetchArticleData(params.slug)
//   // For now, we'll pass a dummy articleData object
//   const articleData = {
//     title: `Lorem Ipsum is simply dummy text the printing and typesetting industry. `,
//     content: 'This is the article content.',
//     author: 'John Doe',
//     date: '2023-06-20',
//   }

//   return <ClientPage slug={params.slug} articleData={articleData} />
// }

// import React from 'react'
// import ClientPage from './ClientPage'

import React from 'react'
import ClientPage from './ClientPage'

function page() {
  return (
    <div>
      <ClientPage/>
    </div>
  )
}

export default page
