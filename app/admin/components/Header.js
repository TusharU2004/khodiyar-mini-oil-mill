'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut, User, Menu, XCircle, CheckCircle, ExternalLink } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const Header = ({ onMenuClick }) => {
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/admin/logout', { method: 'POST' });
      if (res.ok) {
        showToast('Logout successful!', 'success');
        setTimeout(() => router.push('/admin/login'), 800);
      } else {
        showToast('Logout failed.', 'error');
      }
    } catch (error) {
      showToast('An error occurred during logout.', 'error');
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  return (
    <>
      <header className="admin-header">
        <div className="header-left">
          <button
            className="menu-toggle-btn"
            onClick={onMenuClick}
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>
          <h1>Khodiyar Oil Mill Admin</h1>
        </div>

        <div className="header-right">
          <Link href="/" target="_blank" className="header-site-link">
            <ExternalLink size={14} />
            <span>Live Site</span>
          </Link>

          <div className="profile-menu-container" ref={dropdownRef}>
            <button
              className="profile-icon-btn"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              aria-label="Account menu"
            >
              <User size={19} />
            </button>

            {isDropdownOpen && (
              <div className="dropdown-menu">
                <button className="dropdown-item" type="button">
                  <User size={17} /> Admin Account
                </button>
                <button className="dropdown-item" type="button" onClick={handleLogout}>
                  <LogOut size={17} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {toast.show && (
        <div
          className={`toast ${toast.type === 'success' ? 'toast-success' : 'toast-error'}`}
        >
          {toast.type === 'success' ? <CheckCircle size={18} /> : <XCircle size={18} />}
          <span>{toast.message}</span>
        </div>
      )}
    </>
  );
};

export default Header;
