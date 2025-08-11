import type { GetServerSideProps } from 'next'

type Props = {}
const HomePage = (props: Props) => {
  console.log('TCL - HomePage - props:', props)
  return <div>HOME NEXT 15</div>
}
export default HomePage

export const getServerSideProps = (async () => {
  // Fetch data from external API
  const res = await fetch('https://api.github.com/repos/vercel/next.js?o=home')
  const repo = await res.json()
  // Pass data to the page via props

  return { props: { repo } }
}) satisfies GetServerSideProps
