// components/Footer.jsx
import Image from "next/image";
import {
  Facebook,
  Youtube,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#2C8E84] text-white ">
      <div className=" mx-auto py-10 grid grid-cols-1 md:grid-cols-2 gap-10 px-6 md:px-16">
        {/* Left Column - Logo + Newsletter */}
        <div>
          <Image
            src="/bano-qabil(footer).png" // put logo in /public/logo.png
            alt="Alkhidmat Logo"
            width={120}
            height={120}
            className="mb-4"
            priority={false}
          />
          <p className="mb-4 text-sm md:text-base">
            Join Palestine Student Registration and get skilled to dominate the tech world.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-full">
            <input
              type="email"
              placeholder="Email"
              className="px-4 bg-white  py-2 rounded-3xl border border-gray-300 text-black w-full outline-none"
            />
            <button className="bg-black hover:bg-gray-900 text-white text-nowrap px-6 py-2 rounded-3xl text-sm font-medium transition-colors duration-200">
              Register Now
            </button>
          </div>
          <p className="text-xs mt-2 max-w-md text-wrap md:text-nowrap ">
            By subscribing you agree to with our Privacy Policy and provide
            consent to receive updates from our<br></br> company.
          </p>
        </div>

        {/* Right Column - Quick Links + Contact + Socials */}
        {/* Right Column - Quick Links + Contact + Socials */}
        <div className="flex flex-col sm:flex-row justify-between gap-8">
          {/* Left Group: Quick Links + Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {/* Quick Links */}
            {/* <div>
      <h4 className="font-semibold mb-4">Quick Links</h4>
      <ul className="space-y-2 text-sm">
        <li><a href="#">FAQs</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Programs</a></li>
        <li><a href="#">Courses</a></li>
        <li><a href="#">Our Presence</a></li>
      </ul>
    </div> */}

            {/* Contact Details */}
            <div className="space-y-2">
              <h4 className="font-semibold mb-4">Contact Details</h4>
              <p className="text-sm">Alkhidmat Complex, 3 km Khayaban-e-Jinnah, Lahore.</p>
              <p className="text-sm mt-2">0800 44448</p>
              <p className="text-sm">+92 328 8888515</p>
              <p className="text-sm">info@alkhidmat.org</p>
              <p className="text-sm mt-2">Charity No. FATF/HD/16/316/NOC/24</p>
            </div>
          </div>

          {/* Follow Us (aligned right) */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Facebook size={18} />
                <Link
                  href="https://web.facebook.com/alkhidmat.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Facebook
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Youtube size={18} />
                <Link
                  href="https://www.youtube.com/@alkhidmatpakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  YouTube
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Instagram size={18} />
                <Link
                  href="https://www.instagram.com/alkhidmatpakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Twitter size={18} />
                <Link
                  href="https://twitter.com/AlkhidmatOrg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-nowrap"
                >
                  (X) Twitter
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin size={18} />
                <Link
                  href="https://www.linkedin.com/company/alkhidmat-foundation-pakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn
                </Link>
              </li>
            </ul>
          </div>
        </div>

      </div>

      {/* Divider Line */}
      <div className="border-t border-white/20 w-full" />

      {/* Bottom Bar */}
      <div className=" mx-auto flex flex-col md:flex-row justify-between items-center text-xs py-6">
        <p>©2025, All right reserved.</p>
        <div className="flex space-x-4 mt-3 md:mt-0">
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
          <a href="/cookies">Cookies Settings</a>
        </div>
      </div>
    </footer>
  );
}
