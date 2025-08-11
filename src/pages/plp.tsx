import type { GetServerSideProps } from 'next'

type Props = {}
const Plp = (props: Props) => {
  console.log('TCL - Plp - props:', props)
  return <div>PLP NEXT 15</div>
}
export default Plp

export const getServerSideProps = (async () => {
  // Fetch data from external API
  const res = await fetch('https://api.github.com/repos/vercel/next.js?o=plp')
  const repo = await res.json()
  // Pass data to the page via props

  return { props: { repo } }
}) satisfies GetServerSideProps
