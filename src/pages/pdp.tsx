import type { GetServerSideProps } from 'next'

type Props = {}
const Pdp = (props: Props) => {
  console.log('TCL - Pdp - props:', props)
  return <div>PDP NEXT 15</div>
}
export default Pdp

export const getServerSideProps = (async () => {
  // Fetch data from external API
  const res = await fetch('https://api.github.com/repos/vercel/next.js?o=pdp')
  const repo = await res.json()
  // Pass data to the page via props

  return { props: { repo } }
}) satisfies GetServerSideProps
