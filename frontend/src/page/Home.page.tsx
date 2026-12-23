
import Header from "@/components/ui/header"
import { Link } from "react-router-dom"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card.tsx"
import { Button } from "@/components/shadcn/button.tsx"

const Home = () => {
  return (
    <>
      <Header />

      <div className="flex w-full items-center justify-center p-4">
        <Card>
          <CardHeader>
            <CardTitle className="align-text-top">New to CoodRoom?</CardTitle>

          </CardHeader>
          <CardContent>
            <p>Thanks for joining CoodRoom! Get started by creating your first project.</p>
          </CardContent>
          <CardFooter>
            <Button>
              <Link to="/register">Register </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  )
}

export default Home
