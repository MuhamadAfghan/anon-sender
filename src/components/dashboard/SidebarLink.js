import Link from "next/link"
import { useRouter } from "next/router"
import styles from "./sidebar.module.css" 

export default function SidebarLink({ href, children, className }) {
    const router = useRouter()
    const isActive = router.pathname === href

    return (
        <Link href={href} className={`relative ${isActive ? styles.current_page : ""} ${className}`}>
            <div className="flex items-center gap-3 px-7">
                {children}
            </div>
        </Link>
    )
}
