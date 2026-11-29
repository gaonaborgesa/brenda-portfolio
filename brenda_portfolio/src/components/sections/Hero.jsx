import { profile } from '../../data/projects'
import Section from '../layout/Section'

export default function Hero() {
  return (
    <Section id="about" className="pt-32 pb-20">
      <div className="flex flex-col-reverse md:flex-row items-center gap-12">

        {/* Text content */}
        <div className="flex-1 flex flex-col gap-5 text-center md:text-left">
          <div>
            <p className="text-accent text-sm font-medium tracking-widest uppercase mb-3">
              Portfolio
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-tight tracking-tight">
              {profile.name}
            </h1>
            <p className="mt-3 text-xl text-text-secondary font-light">
              {profile.title}
            </p>
          </div>

          <p className="text-text-secondary leading-relaxed max-w-lg mx-auto md:mx-0">
            {profile.bio}
          </p>

          {/* CTA links */}
          <div className="flex flex-wrap gap-3 justify-center md:justify-start mt-2">
            <a
              href="#models"
              className="px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-lg transition-colors"
            >
              View Work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="px-5 py-2.5 border border-border hover:border-accent text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Profile photo */}
        <div className="flex-shrink-0">
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden border-2 border-border bg-bg-card">
            <img
              src={profile.photoPath}
              alt={`Portrait of ${profile.name}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback placeholder if photo isn't uploaded yet
                e.currentTarget.style.display = 'none'
                e.currentTarget.parentElement.classList.add('flex', 'items-center', 'justify-center')
                e.currentTarget.insertAdjacentHTML(
                  'afterend',
                  '<span class="text-text-secondary text-sm text-center px-4">Add your photo to<br/>public/assets/about-photo.jpg</span>'
                )
              }}
            />
          </div>
        </div>

      </div>
    </Section>
  )
}
