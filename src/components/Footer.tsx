import { Logo } from './Logo'
export function Footer({onPrivacy}: {onPrivacy: () => void}) { return <footer className="bg-[#14234b] text-white py-8">
      <div className="wrap flex flex-wrap items-center justify-between gap-5"><Logo/><div className="flex gap-5 text-sm text-[#d4cce0]"><button onClick={() => onPrivacy()}>Privacy</button><a href="#home">Back to top ↑</a></div><p className="text-sm text-[#d4cce0]">© {new Date().getFullYear()} AIT Technology</p></div>
    </footer> }
