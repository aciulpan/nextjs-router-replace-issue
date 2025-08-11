import Document, { DocumentContext, Head, Html, Main, NextScript } from 'next/document'

type DocumentProps = { language: string }
class MyDocument extends Document<DocumentProps> {
  static async getInitialProps(ctx: DocumentContext) {
    const initialProps = await Document.getInitialProps(ctx)

    return {
      ...initialProps,
    }
  }

  render() {
    return (
      <Html className='h-webkit-fill h-full min-h-fillAvailable antialiased' lang={this.props.language}>
        <Head>
          <meta name='viewport' content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0' />
          <meta name='format-detection' content='telephone=no' />
        </Head>
        <body
          className={`h-webkit-fill relative h-full min-h-fillAvailable bg-calcite text-obsidian antialiased custom-scroll`}
        >
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
