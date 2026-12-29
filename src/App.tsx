import { VisualEffectsProvider } from './components/VisualEffects'
import { Header } from './components/Header'
import { Hero, IdentityStrip } from './components/Hero'
import { Music } from './components/Music'
import { Artists } from './components/Artists'
import { Collaborators } from './components/Collaborators'
import { Events } from './components/Events'
import { Collective } from './components/Collective'
import { Merch } from './components/Merch'
import { Footer } from './components/Footer'

export default function App() {
  return <VisualEffectsProvider><a href="#contenido" className="skip-link">Saltar al contenido</a><Header /><main id="contenido"><Hero /><IdentityStrip /><Music /><Artists /><Collaborators /><Events /><Collective /><Merch /></main><Footer /></VisualEffectsProvider>
}
