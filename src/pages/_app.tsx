import Layout from '@/components/layout'
import App, { type AppProps } from 'next/app'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  )
}

const getInitialProps: typeof App.getInitialProps = async (context) => {
  const appProps = await App.getInitialProps(context)

  return { ...appProps }
}

MyApp.getInitialProps = getInitialProps

export default MyApp
