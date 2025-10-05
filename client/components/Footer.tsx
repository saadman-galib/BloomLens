import Link from "next/link";
import { Leaf, Github, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-green-500" />
              <h3 className="text-xl font-bold text-white">BloomLens</h3>
            </div>
            <p className="text-sm mb-4">
              Visualizing Earth&apos;s blooming life through NASA satellite
              data. Making environmental science accessible to everyone.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://earthdata.nasa.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="hover:text-white transition-colors"
                >
                  Explore Map
                </Link>
              </li>
              <li>
                <Link
                  href="/stories"
                  className="hover:text-white transition-colors"
                >
                  Bloom Stories
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://earthdata.nasa.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  NASA Earthdata
                </a>
              </li>
              <li>
                <a
                  href="https://modis.gsfc.nasa.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  MODIS Data
                </a>
              </li>
              <li>
                <a
                  href="https://www.earthdata.nasa.gov/learn/webinars-and-tutorials"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Tutorials
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>
            &copy; 2025 BloomLens. NASA Space Apps Challenge 2025. Built with
            open data and open source.
          </p>
        </div>
      </div>
    </footer>
  );
}
