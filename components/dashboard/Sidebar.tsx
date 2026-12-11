"use client"

import {
    CreditCard,
    History,
    LayoutDashboard,
    LogOut,
    Plus,
    Settings,
    User,
    X
} from "lucide-react"
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "New Chat", href : "/chat", icon: Plus},
    { name: "Chat History", href: "/chat", icon: History},
    { name: "Friend", href: "/friends", icon: User},
    { name: "Subscription", href: "/subscription", icon: CreditCard},
    { name: "Settings", href: "/settings", icon: Settings},
];


export default function Sidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const pathname = usePathname();
  return (
    <>
      { open && (
        <button
        aria-label="Close navigation overlay"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}
      <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-800 bg-slate-950 p-5 transition-transform lg:static lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="m-2 mb-19 flex items-center justify-between text-nowrap">
            <h1 className="text-xl font-bold text-white">
                AI Chat Platform
            </h1>
            <button
            onClick={onClose}
            className="text-slate-400 lg:hidden"
            aria-label="Close Sidebar"
            >
                <X className="bg-gray-900 rounded-sm text-white ml-8" size={25} />
            </button>
        </div>
        <Link
        href="/chat"
        onClick={onClose}
        className="mb-6 flex items-center justify-center gap-2 rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-500"
        >
        <Plus size={18}/>
        New Chat
        </Link>
        <nav className="flex-1 space-y-2">
            {navigation.map((item)=> {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                    <Link
                    key={item.name}
                    href={item.href}
                    onClick={onClose}
                    className={`flex item-center gap-3 rounded-lg px-3 py-3 text-sm transition ${ 
                        active
                        ? "bg-slate-800 text-white"
                        : "text-slate-400 hover:bg-slate-900 hover:text-white"
                    }`}
                    >
                    <Icon size={18} />
                    {item.name}
                    </Link>
                )
            })}
        </nav>
        <div>
            <button
            onClick={() => signOut({callbackUrl: "/login"})}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-400 hover:bg-slate-900"
            >
                <LogOut size={18} />
                Sign Out
            </button>
        </div>
      </aside>
    </>
  )
}
