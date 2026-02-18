import {Navbar, NavbarCollapse, NavbarLink, NavbarToggle} from "flowbite-react";
import {Link, Outlet} from "react-router";

export default function MainLayout() {

    return (
        <>
            <Navbar fluid>
                <NavbarToggle/>
                <NavbarCollapse>
                    <Link to={'/'}>
                        <NavbarLink as={'div'}>Home</NavbarLink>
                    </Link>
                </NavbarCollapse>

            </Navbar>

            <main className="min-h-screen bg-white pb-4 px-4 dark:bg-gray-900">
                <div className="container mx-auto px-4">
                    <Outlet/>
                </div>
            </main>
        </>
    )
}