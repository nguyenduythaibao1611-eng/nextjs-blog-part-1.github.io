import { getSortedPostsData } from '../lib/posts';
import Link from 'next/link';
import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import Date from '../components/date';

// Next.js gọi hàm này lúc build, KHÔNG phải lúc user request
export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: { allPostsData }, // → truyền vào Home component qua props
  };
}

// Component nhận data đã được chuẩn bị sẵn qua props
export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section>
        <p>[Your Self Introduction]</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
      <section>
        <h2>Blog</h2>
        <ul>
          {allPostsData.map(({ id, date, title }) => (
            <li key={id}>
              <Link href={`/posts/${id}`}>{title}</Link>
              <br />
              <small>
                <Date dateString={date} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}