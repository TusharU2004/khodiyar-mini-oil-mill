'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  DollarSign,
  Star,
  MessageSquare,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';

const Sidebar = ({ isOpen }) => {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={19} /> },
    { name: 'Products', path: '/admin/product', icon: <Package size={19} /> },
    { name: 'Purchases', path: '/admin/purchases', icon: <ShoppingCart size={19} /> },
    { name: 'Sales', path: '/admin/sales', icon: <DollarSign size={19} /> },
    { name: 'Reviews', path: '/admin/review', icon: <Star size={19} /> },
    { name: 'Messages', path: '/admin/messages', icon: <MessageSquare size={19} /> },
    { name: 'FAQs', path: '/admin/faqs', icon: <HelpCircle size={19} /> },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-logo">
        <Image src="/global/logo.png" alt="Khodiyar Oil Mill Logo" width={38} height={38} />
        {isOpen && (
          <div>
            <h2>Khodiyar Admin</h2>
            <div className="sidebar-logo-sub">Oil Mill Portal</div>
          </div>
        )}
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`menu-item ${pathname.startsWith(item.path) ? 'active' : ''}`}
            title={!isOpen ? item.name : undefined}
          >
            {item.icon}
            {isOpen && <span className="menu-item-text">{item.name}</span>}
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <Link href="/" className="menu-item" target="_blank" title="View Live Website">
          <ExternalLink size={18} />
          {isOpen && <span className="menu-item-text">View Live Site</span>}
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
