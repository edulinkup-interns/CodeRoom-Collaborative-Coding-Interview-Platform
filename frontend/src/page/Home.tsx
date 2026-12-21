import React from 'react'
import { Link } from 'react-router-dom'
import {
    Menubar,
    MenubarContent,
    MenubarGroup,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar.tsx"

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { navigationMenuTriggerStyle } from '../components/shadcn/navigation-menu'



const Home = () => {
    return (
        <nav className="flex justify-evenly w-full p-2">

            {/* title name */}
            <div className=" text-black flex items-center justify-center text-center">
                <h1 className="text-2xl">
                    CodeRoom
                </h1>
            </div>


            {/*  manu bar  */}
            <Menubar className="">
                <MenubarMenu>
                    <MenubarTrigger>File</MenubarTrigger>
                    <MenubarContent>
                        <MenubarGroup>
                            <MenubarItem>
                                New Tab <MenubarShortcut>⌘T</MenubarShortcut>
                            </MenubarItem>
                            <MenubarItem>New Window</MenubarItem>
                        </MenubarGroup>
                        <MenubarSeparator />
                        <MenubarGroup>
                            <MenubarItem>Share</MenubarItem>
                            <MenubarItem>Print</MenubarItem>
                        </MenubarGroup>
                    </MenubarContent>
                </MenubarMenu>

                <MenubarMenu>
                    <MenubarTrigger>File</MenubarTrigger>
                    <MenubarContent>
                        <MenubarGroup>
                            <MenubarItem>
                                New Tab <MenubarShortcut>⌘T</MenubarShortcut>
                            </MenubarItem>
                            <MenubarItem>New Window</MenubarItem>
                        </MenubarGroup>
                        <MenubarSeparator />
                        <MenubarGroup>
                            <MenubarItem>Share</MenubarItem>
                            <MenubarItem>Print</MenubarItem>
                        </MenubarGroup>
                    </MenubarContent>
                </MenubarMenu>
            </Menubar>



            {/*  login button  */}
            <NavigationMenuItem>
                <NavigationMenuLink
                    render={<Link href="/login" />}
                    className={navigationMenuTriggerStyle()}
                >
                    Documentation
                </NavigationMenuLink>
            </NavigationMenuItem>
        </nav>
    )
}

            export default Home
