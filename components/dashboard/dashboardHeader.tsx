"use client"

import { Menu } from 'lucide-react';

export default function dashboardHeader({
  name,
  onMenuClick,
}: {
  name: string;
  onMenuClick: () => void;
}) {
  return (
    <header className='flex h-16 items-center justify-between border-b border-slate-800 bg-slate-950 px-5'>
      <div className='flex items-center gap-3'>
        <button
        onClick={onMenuClick}
        className='text-slate-300 lg:hidden'
        aria-label='Open navigation'
        >
          <Menu className='hover:bg-slate-800' size={22}/>
        </button>
        <h2 className='font-semibold text-white'>
          Workspace
        </h2>
      </div>
      <div className='flex items-center gap-3'>
        <div className='flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-semibold text-white'>
          {name.charAt(0).toUpperCase()}
        </div>
        <span className='hidden text-sm text-slate-300 sm:block'>
          {name.toUpperCase()}
        </span>
      </div>
    </header>
  )
}
