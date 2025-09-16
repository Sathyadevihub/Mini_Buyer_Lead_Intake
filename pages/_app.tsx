
import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { ErrorBoundary } from '../components/ErrorBoundary'

function Header(){
  return (
    <header style={{marginBottom:20}}>
      <a href="/">Home</a> | <a href="/buyers">Leads</a> | <a href="/buyers/new">Create</a> | <a href="/api/auth/demo">Demo Login</a>
    </header>
  )
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary>
      <Header />
      <main>
        <Component {...pageProps} />
      </main>
    </ErrorBoundary>
  )
}
