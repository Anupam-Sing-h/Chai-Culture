import { Instagram, Facebook, Twitter } from "lucide-react"

const socials = [
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
]

export default function SocialIcons() {
  return (
    <div className="flex items-center gap-4">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          aria-label={social.name}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-chai-gold/40 text-chai-gold hover:bg-chai-gold hover:text-chai-brown-dark transition-all duration-300 hover:scale-110"
        >
          <social.icon className="w-5 h-5" />
        </a>
      ))}
    </div>
  )
}
