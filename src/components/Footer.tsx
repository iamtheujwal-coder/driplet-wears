import { Facebook, Twitter, Youtube, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-16 pb-8 border-t border-[#eaeaec]">
      <div className="max-w-[1600px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1 */}
          <div>
            <h4 className="text-[12px] font-bold text-[#282c3f] uppercase tracking-wider mb-6">Online Shopping</h4>
            <ul className="space-y-2 text-[14px] text-[#696b79]">
              <li><Link to="/shop?cat=men" className="hover:text-[#282c3f]">Men</Link></li>
              <li><Link to="/shop?cat=women" className="hover:text-[#282c3f]">Women</Link></li>
              <li><Link to="/shop?cat=kids" className="hover:text-[#282c3f]">Kids</Link></li>
              <li><Link to="/shop?cat=home" className="hover:text-[#282c3f]">Home & Living</Link></li>
              <li><Link to="/shop?cat=beauty" className="hover:text-[#282c3f]">Beauty</Link></li>
              <li><Link to="/shop" className="hover:text-[#282c3f]">Gift Cards</Link></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-[12px] font-bold text-[#282c3f] uppercase tracking-wider mb-6">Customer Policies</h4>
            <ul className="space-y-2 text-[14px] text-[#696b79]">
              <li><Link to="/contact" className="hover:text-[#282c3f]">Contact Us</Link></li>
              <li><Link to="/about" className="hover:text-[#282c3f]">FAQ</Link></li>
              <li><Link to="/about" className="hover:text-[#282c3f]">T&C</Link></li>
              <li><Link to="/about" className="hover:text-[#282c3f]">Terms Of Use</Link></li>
              <li><Link to="/tracking" className="hover:text-[#282c3f]">Track Orders</Link></li>
              <li><Link to="/about" className="hover:text-[#282c3f]">Shipping</Link></li>
              <li><Link to="/about" className="hover:text-[#282c3f]">Cancellation</Link></li>
              <li><Link to="/about" className="hover:text-[#282c3f]">Returns</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-[12px] font-bold text-[#282c3f] uppercase tracking-wider mb-6">Experience Driplet App</h4>
            <div className="flex gap-4 mb-8">
               <img src="https://constant.myntassets.com/web/assets/img/80cc4d35-d333-4dec-b770-2401d69421391532342741453-google_play.png" alt="Google Play" className="h-10 cursor-pointer" />
               <img src="https://constant.myntassets.com/web/assets/img/bc5e1ad5-728e-4284-8288-7ad397a3a4741532342741444-apple_store.png" alt="Apple Store" className="h-10 cursor-pointer" />
            </div>
            
            <h4 className="text-[12px] font-bold text-[#282c3f] uppercase tracking-wider mb-6">Keep In Touch</h4>
            <div className="flex gap-4">
              <a href="#" className="text-[#696b79] hover:text-[#282c3f]"><Facebook size={20} /></a>
              <a href="#" className="text-[#696b79] hover:text-[#282c3f]"><Twitter size={20} /></a>
              <a href="#" className="text-[#696b79] hover:text-[#282c3f]"><Youtube size={20} /></a>
              <a href="#" className="text-[#696b79] hover:text-[#282c3f]"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Column 4 */}
          <div>
            <div className="flex items-start gap-4 mb-8">
               <img src="https://constant.myntassets.com/web/assets/img/6c338bc4-b611-4c04-9989-9941193165ec1524735201997-original.png" alt="Original" className="h-12" />
               <p className="text-[14px] leading-tight text-[#696b79]">
                 <strong className="text-[#282c3f]">100% ORIGINAL</strong> guarantee for all products at driplet.com
               </p>
            </div>
            <div className="flex items-start gap-4">
               <img src="https://constant.myntassets.com/web/assets/img/ef05d6ec-95d1-45a0-9c30-0248245b469d1524735201940-return.png" alt="Return" className="h-12" />
               <p className="text-[14px] leading-tight text-[#696b79]">
                 <strong className="text-[#282c3f]">Return within 14days</strong> of receiving your order
               </p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-[#eaeaec] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[14px] text-[#696b79]">
            © {currentYear} www.driplet.com. All rights reserved.
          </p>
          <div className="flex gap-4">
             <img src="https://constant.myntassets.com/web/assets/img/55b08493-9c86-4da5-b040-028bc7412e8c1532342741544-pci_dss.png" alt="PCI" className="h-8" />
             <img src="https://constant.myntassets.com/web/assets/img/05139bc8-53e3-47a8-b6df-20163351d4541532342741513-visa.png" alt="Visa" className="h-8" />
             <img src="https://constant.myntassets.com/web/assets/img/2800de21-0309-4113-942f-87d3e660506e1532342741513-master_card.png" alt="MasterCard" className="h-8" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
