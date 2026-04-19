import { Studio } from 'sanity'
import config from '../../../sanity.config'
import './StudioPage.css'

export default function StudioPage() {
  return (
    <div className="studio-wrapper">
      <Studio config={config} basePath="/studio" />
    </div>
  )
}
