import Link from 'next/link';
import DropDown from './DropDown';

export default function Nav({ setMobileToggle }: { setMobileToggle: (val: boolean) => void }) {
  return (
    <ul className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-8 font-medium">
      <li className="relative group hover:text-primary">
        <Link href="/">Home</Link>
        <DropDown>
          <ul className="flex flex-col px-4 py-2 space-y-2 lg:p-0">
            <li className="hover:text-primary lg:px-4 lg:py-2">
              <Link href="/" onClick={() => setMobileToggle(false)}>
              Home Version 1
              </Link>
            </li>
            <li className="hover:text-primary lg:px-4 lg:py-2">
              <Link href="/home2" onClick={() => setMobileToggle(false)}>
              Home Version 2
              </Link>
            </li>
            <li className="hover:text-primary lg:px-4 lg:py-2">
              <Link href="/home3" onClick={() => setMobileToggle(false)}>
                Home Version 3
              </Link>
            </li>            
          </ul>
        </DropDown>
      </li>
      <li className="relative group hover:text-primary">
        <Link href="#">Pages</Link>
        <DropDown>
          <ul className="flex flex-col px-4 py-2 space-y-2 lg:p-0">
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/about" onClick={() => setMobileToggle(false)}>About Us</Link></li>
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/team" onClick={() => setMobileToggle(false)}>Our Team</Link></li>            
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/team/team-details" onClick={() => setMobileToggle(false)}>Team Details</Link></li>             
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/pricing" onClick={() => setMobileToggle(false)}>Pricing</Link></li> 
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/faq" onClick={() => setMobileToggle(false)}>Faq</Link></li> 
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/contact" onClick={() => setMobileToggle(false)}>Contact</Link></li>                         
          </ul>
        </DropDown>
      </li>  

      <li className="relative group hover:text-primary">
        <Link href="/project" onClick={() => setMobileToggle(false)}>Project</Link>
        <DropDown>
          <ul className="flex flex-col px-4 py-2 space-y-2 lg:p-0">
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/project" onClick={() => setMobileToggle(false)}>Project 1</Link></li>
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/project2" onClick={() => setMobileToggle(false)}>Project 2</Link></li>           
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/project/project-details" onClick={() => setMobileToggle(false)}>Project Details</Link></li>
          </ul>
        </DropDown>
      </li> 
      
      <li className="relative group hover:text-primary">
        <Link href="/service" onClick={() => setMobileToggle(false)}>Services</Link>
        <DropDown>
          <ul className="flex flex-col px-4 py-2 space-y-2 lg:p-0">
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/service" onClick={() => setMobileToggle(false)}>Services</Link></li>
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/service/service-details" onClick={() => setMobileToggle(false)}>Service Details</Link></li>
          </ul>
        </DropDown>
      </li>      
      
      <li className="relative group hover:text-primary">
        <Link href="/blog" onClick={() => setMobileToggle(false)}>Blog</Link>
        <DropDown>
          <ul className="flex flex-col px-4 py-2 space-y-2 lg:p-0">
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/blog" onClick={() => setMobileToggle(false)}>Blog</Link></li>
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/blog-sidebar" onClick={() => setMobileToggle(false)}>Blog With Sidebar</Link></li>
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/blog-left-sidebar" onClick={() => setMobileToggle(false)}>Blog Left Sidebar</Link></li>                         
            <li className="hover:text-primary lg:px-4 lg:py-2"><Link href="/blog/blog-details" onClick={() => setMobileToggle(false)}>Blog Details</Link></li>
          </ul>
        </DropDown>
      </li>
      <li className="hover:text-primary">
        <Link href="/contact" onClick={() => setMobileToggle(false)}>Contact</Link>
      </li>
    </ul>
  );
}
