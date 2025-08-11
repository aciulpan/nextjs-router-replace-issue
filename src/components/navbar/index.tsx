import Link from 'next/link'
import { useRouter } from 'next/router'
import { stringify, type ParsedUrlQuery, parse } from 'querystring'

export const parseAsPath = (path: string): ParsedPath => {
  const splittedPath = path.split('?')
  const basePath = splittedPath[0]
  const query = splittedPath.length > 1 ? parse(splittedPath[1]) : parse('')
  return { basePath: basePath, query }
}

export type ParsedPath = { basePath: string; query: ParsedUrlQuery }

export const toPath = (parsedPath: ParsedPath): string => {
  const { basePath, query } = parsedPath
  const serializedQuery = stringify(query)
  return `${basePath}${serializedQuery.length > 0 ? '?' : ''}${serializedQuery}`
}

export const safeMultiValueQueryParamValue = (
  queryParams: ParsedUrlQuery,
  queryParamName: string,
): string[] | undefined => {
  const values = safeArray(queryParams[queryParamName])

  const isEmpty = values.length === 0

  return isEmpty ? undefined : values
}

const safeArray = (value: string | string[] | undefined): string[] => {
  if (!value) {
    return []
  }

  return Array.isArray(value) ? value : [value]
}

export const removeKeyFromParsed = (parsed: ParsedUrlQuery, keys: string | string[]) => {
  safeArray(keys).forEach((item) => {
    delete parsed[item]
  })
}

export const addToParsed = (parsed: ParsedUrlQuery, key: string, value: string) => {
  const currValues = safeMultiValueQueryParamValue(parsed, key) ?? []
  if (currValues.indexOf(value) < 0) {
    parsed[key] = currValues.concat(value)
    return
  }
}

type Props = {}
const Navbar = (props: Props) => {
  const { asPath, replace } = useRouter()
  return (
    <nav style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '25px' }}>
      <Link href='/'>Home</Link>
      <Link href='/plp'>PLP</Link>
      <Link
        onClick={async () => {
          console.log('clicked')
          const { basePath, query: currQuery } = parseAsPath(asPath)
          removeKeyFromParsed(currQuery, 't')

          addToParsed(currQuery, 't', new Date().getTime().toString())
          const newUrl = toPath({ basePath, query: currQuery })
          await replace(newUrl, undefined, { shallow: true, scroll: false })
        }}
        href='/pdp'
      >
        PDP
      </Link>
    </nav>
  )
}
export default Navbar
