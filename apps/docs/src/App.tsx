import { Route, Switch } from 'wouter'
import { Splash } from './pages/Splash.tsx'
import { DocsLayout } from './components/DocsLayout.tsx'
import { DocsPage } from './pages/DocsPage.tsx'

function App() {
  return (
    <Switch>
      <Route path='/' component={Splash} />
      <Route path='/docs' component={DocsLayout} />
      <Route path='/docs/:slug' component={DocsLayout} />
    </Switch>
  )
}

export default App
