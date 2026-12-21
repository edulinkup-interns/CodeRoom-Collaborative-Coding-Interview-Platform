import { Link } from "react-router-dom"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/shadcn/navigation-menu"

const Home = () => {
  return (
    <nav className="flex w-full items-center justify-between p-2 px-6">
      <h1 className="text-2xl font-semibold">CodeRoom</h1>

      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink
              render={<Link to="/login" />}
              className={navigationMenuTriggerStyle()}
            >
              Login
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  )
}

export default Home
