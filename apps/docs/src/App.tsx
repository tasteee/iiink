import { Route, Switch } from 'wouter'
import { Splash } from './pages/Splash.tsx'
import { DocsLayout } from './components/DocsLayout.tsx'
const App = () => {
	return (
		<Switch>
			<Route path="/docs/:slug*" component={DocsLayout} />
			<Route component={Splash} />
		</Switch>
	)
}

export default App
