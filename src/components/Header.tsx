import Link from "next/link"
import Image from "next/image"
import ThemeSwitcher from "./ThemeSwitcher"

function header() {
    return (
        <header className="header">
            <nav>
                <div>
                    <div className="logo"><Link href="/"><Image src="https://majalahunesa.my.id/wp-content/uploads/2024/08/Logo12-1536x1536.png" width={30} height={30} alt="logo woy"/></Link></div>
                </div>
                <div className="nav-links">
                    <Link href="/">Home</Link>
                    <Link href="/about">About</Link>
                    <Link href="/posts">Posts</Link>
                </div>
                <ThemeSwitcher/>
            </nav>
        </header>
    )
}

export default header