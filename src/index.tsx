import { render } from 'solid-js/web'
import { Router, Route } from '@solidjs/router'
import { AppProvider } from './store/app'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import CourseDetails from './pages/CourseDetails'
import CoursePlayer from './pages/CoursePlayer'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Auth from './pages/Auth'
import './index.css'

render(
  () => (
    <AppProvider>
      <Router>
        <Route path="/" component={Home} />
        <Route path="/catalog" component={Catalog} />
        <Route path="/course/:id" component={CourseDetails} />
        <Route path="/player/:id" component={CoursePlayer} />
        <Route path="/player" component={CoursePlayer} />
        <Route path="/dashboard" component={StudentDashboard} />
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/auth" component={Auth} />
        <Route path="*404" component={Home} />
      </Router>
    </AppProvider>
  ),
  document.getElementById('root')!
)
