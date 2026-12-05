import React from 'react';

const DashboardLayout = ({children}) => {
    return (
        <div className='drawer lg:drawer-open'>
            <input id="my-drawer-3" type="checkbox" className="my-toggle"/>
            <div className='drawer-content flex flex-col  items-center justify-center'>
                {children}
                <label htmlFor="my-drawer-3" className='btn drawer-button lg:hidden'>Open Drawer</label>
            </div>
            <div className='drawer-side'>
                <label htmlFor="my-drawer-3" aria-label='close-sidebar' className='drawer-overlay'></label>
                <ul className='menu bg-green-200 min-h-full w-80 p-4'>
                    {/* Sidebar content here */}
                    <li><a>sidebar Item 1</a></li>
                    <li><a>sidebar Item 2</a></li>
                </ul>
            </div>
        </div>
    );
};

export default DashboardLayout;